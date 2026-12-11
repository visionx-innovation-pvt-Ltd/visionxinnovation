import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { escapeHtml, notifyCustomerAndCompany } from "@/lib/email";
import {
  checkRateLimit,
  generateReferenceId,
  getClientIp,
  isHoneypotTriggered,
} from "@/lib/rate-limit";
import { ensureSeeded } from "@/lib/seed";
import { isBlobConfigured, uploadPrivateFile } from "@/lib/storage";

const projectSchema = z.object({
  serviceCategory: z.string().trim().min(2).max(120),
  title: z.string().trim().min(3).max(200),
  description: z.string().trim().min(10).max(5000),
  problemStatement: z.string().trim().min(5).max(3000),
  targetAudience: z.string().trim().min(2).max(1000),
  requiredFeatures: z.string().trim().min(3).max(4000),
  preferredTech: z.string().trim().max(1000).optional(),
  referenceUrls: z.string().trim().max(1500).optional(),
  additionalInstructions: z.string().trim().max(3000).optional(),
  budgetAmount: z.string().trim().min(1).max(80),
  budgetCurrency: z.enum(["SAR", "INR", "USD", "AED"]),
  timeline: z.string().trim().min(2).max(100),
  customerName: z.string().trim().min(2).max(120),
  companyName: z.string().trim().max(150).optional(),
  customerEmail: z.string().trim().email().max(150),
  customerPhone: z.string().trim().min(5).max(50),
  country: z.string().trim().min(2).max(80),
  preferredComm: z.string().trim().min(2).max(60),
  source: z.enum(["WIZARD", "AI_CHAT", "VOICE_ASSISTANT"]).optional(),
  website_hp: z.string().optional(),
});

export async function GET() {
  try {
    await ensureSeeded();
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const where =
      user.role === "ADMIN"
        ? {}
        : {
            OR: [{ userId: user.id }, { customerEmail: user.email }],
          };

    const projects = await prisma.projectRequest.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        documents: true,
        messages: { orderBy: { createdAt: "asc" } },
        updates: { orderBy: { createdAt: "desc" } },
      },
    });

    return NextResponse.json({ projects });
  } catch (err) {
    console.error("GET /api/projects error:", err);
    return NextResponse.json(
      { error: "Failed to load project requests" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await ensureSeeded();
    const ip = getClientIp(request);
    const rl = checkRateLimit(`projects:${ip}`, 12, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please wait before submitting again." },
        { status: 429 }
      );
    }

    const contentType = request.headers.get("content-type") || "";
    let rawPayload: Record<string, unknown> = {};
    const uploadedFiles: File[] = [];

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const jsonStr = formData.get("payload");
      if (typeof jsonStr === "string") {
        rawPayload = JSON.parse(jsonStr) as Record<string, unknown>;
      } else {
        for (const [k, v] of formData.entries()) {
          if (typeof v === "string") rawPayload[k] = v;
        }
      }
      const files = formData.getAll("files");
      for (const item of files) {
        if (item instanceof File && item.size > 0) {
          uploadedFiles.push(item);
        }
      }
    } else {
      rawPayload = (await request.json()) as Record<string, unknown>;
    }

    const parsed = projectSchema.safeParse(rawPayload);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    if (isHoneypotTriggered(parsed.data.website_hp)) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const sessionUser = await getSessionUser();
    const referenceId = generateReferenceId("PRJ");
    const emailLower = parsed.data.customerEmail.toLowerCase();

    const matchedUser =
      sessionUser ||
      (await prisma.user.findUnique({ where: { email: emailLower } }));

    const created = await prisma.projectRequest.create({
      data: {
        referenceId,
        userId: matchedUser?.id ?? null,
        serviceCategory: parsed.data.serviceCategory,
        title: parsed.data.title,
        description: parsed.data.description,
        problemStatement: parsed.data.problemStatement,
        targetAudience: parsed.data.targetAudience,
        requiredFeatures: parsed.data.requiredFeatures,
        preferredTech: parsed.data.preferredTech || null,
        referenceUrls: parsed.data.referenceUrls || null,
        additionalInstructions: parsed.data.additionalInstructions || null,
        budgetAmount: parsed.data.budgetAmount,
        budgetCurrency: parsed.data.budgetCurrency,
        timeline: parsed.data.timeline,
        customerName: parsed.data.customerName,
        companyName: parsed.data.companyName || null,
        customerEmail: emailLower,
        customerPhone: parsed.data.customerPhone,
        country: parsed.data.country,
        preferredComm: parsed.data.preferredComm,
        source: parsed.data.source || "WIZARD",
        status: "SUBMITTED",
      },
    });

    const savedAttachments: Array<{ fileName: string; sizeBytes: number }> = [];
    if (uploadedFiles.length > 0) {
      if (!isBlobConfigured()) {
        return NextResponse.json(
          { error: "File storage is not configured. Please contact the VisionX team." },
          { status: 503 }
        );
      }
      for (const file of uploadedFiles.slice(0, 5)) {
        if (file.size > 10 * 1024 * 1024) continue; // 10MB cap per file
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        const stored = await uploadPrivateFile({
          pathname: `projects/${created.id}/${safeName}`,
          file,
        });

        await prisma.projectDocument.create({
          data: {
            projectRequestId: created.id,
            userId: matchedUser?.id ?? null,
            fileName: file.name,
            storedPath: stored.url,
            mimeType: file.type || "application/octet-stream",
            sizeBytes: stored.sizeBytes,
            uploadedByRole: "CUSTOMER",
          },
        });
        savedAttachments.push({ fileName: file.name, sizeBytes: file.size });
      }
      if (savedAttachments.length > 0) {
        await prisma.projectRequest.update({
          where: { id: created.id },
          data: { attachmentsJson: JSON.stringify(savedAttachments) },
        });
      }
    }

    await prisma.projectUpdate.create({
      data: {
        projectRequestId: created.id,
        title: "Project Inquiry Received",
        description:
          "Your project specification has been logged in the VisionX engineering queue for technical review and quotation preparation.",
        status: "SUBMITTED",
      },
    });

    const emailResult = await notifyCustomerAndCompany({
      customerEmail: emailLower,
      customerName: parsed.data.customerName,
      subject: `Project Inquiry Confirmation — ${parsed.data.serviceCategory}`,
      referenceId,
      summaryText: `Service: ${parsed.data.serviceCategory}\nProject: ${parsed.data.title}\nBudget: ${parsed.data.budgetAmount} ${parsed.data.budgetCurrency}\nTimeline: ${parsed.data.timeline}\n\nNote: This is a quotation and architectural discovery request, not a paid order.`,
      summaryHtml: `<p>Thank you for submitting your project requirements to VisionX Innovations.</p>
      <ul>
        <li><strong>Service:</strong> ${escapeHtml(parsed.data.serviceCategory)}</li>
        <li><strong>Project Title:</strong> ${escapeHtml(parsed.data.title)}</li>
        <li><strong>Estimated Budget:</strong> ${escapeHtml(parsed.data.budgetAmount)} ${parsed.data.budgetCurrency}</li>
        <li><strong>Target Timeline:</strong> ${escapeHtml(parsed.data.timeline)}</li>
      </ul>
      <p><em>Note: This is an official project inquiry and quotation request, not an automated paid order.</em></p>`,
    });

    return NextResponse.json(
      {
        project: created,
        referenceId,
        emailStatus: emailResult.customerRes.status,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/projects error:", err);
    return NextResponse.json(
      { error: "Failed to submit project request" },
      { status: 500 }
    );
  }
}
