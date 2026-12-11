import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser, requireAdmin } from "@/lib/auth";
import { escapeHtml, sendEmailNotification } from "@/lib/email";
import { isBlobConfigured, uploadPrivateFile } from "@/lib/storage";

const patchSchema = z.object({
  status: z
    .enum([
      "SUBMITTED",
      "UNDER_REVIEW",
      "QUOTATION_SENT",
      "IN_PROGRESS",
      "COMPLETED",
      "ARCHIVED",
    ])
    .optional(),
  quotationAmount: z.string().max(80).optional(),
  quotationCurrency: z.enum(["SAR", "INR", "USD", "AED"]).optional(),
  quotationNotes: z.string().max(3000).optional(),
  adminNotes: z.string().max(3000).optional(),
  updateTitle: z.string().max(150).optional(),
  updateDescription: z.string().max(1000).optional(),
});

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await context.params;
  const project = await prisma.projectRequest.findUnique({
    where: { id },
    include: {
      documents: true,
      messages: { orderBy: { createdAt: "asc" } },
      updates: { orderBy: { createdAt: "desc" } },
    },
  });
  if (!project) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  if (
    user.role !== "ADMIN" &&
    project.userId !== user.id &&
    project.customerEmail !== user.email
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  return NextResponse.json({ project });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }
  const { id } = await context.params;
  const body = await request.json();
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid update payload" }, { status: 400 });
  }

  const existing = await prisma.projectRequest.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  const updated = await prisma.projectRequest.update({
    where: { id },
    data: {
      status: parsed.data.status ?? existing.status,
      quotationAmount:
        parsed.data.quotationAmount !== undefined
          ? parsed.data.quotationAmount
          : existing.quotationAmount,
      quotationCurrency:
        parsed.data.quotationCurrency ?? existing.quotationCurrency,
      quotationNotes:
        parsed.data.quotationNotes !== undefined
          ? parsed.data.quotationNotes
          : existing.quotationNotes,
      adminNotes:
        parsed.data.adminNotes !== undefined
          ? parsed.data.adminNotes
          : existing.adminNotes,
    },
  });

  if (parsed.data.updateTitle || parsed.data.status) {
    await prisma.projectUpdate.create({
      data: {
        projectRequestId: id,
        title:
          parsed.data.updateTitle ||
          `Status Updated to ${updated.status.replace(/_/g, " ")}`,
        description:
          parsed.data.updateDescription ||
          parsed.data.quotationNotes ||
          "Project status updated by VisionX engineering team.",
        status: updated.status,
      },
    });
  }

  if (existing.userId) {
    await prisma.customerNotification.create({
      data: {
        userId: existing.userId,
        title: `Project ${existing.referenceId} Updated`,
        message:
          parsed.data.updateDescription ||
          `Your project status is now ${updated.status.replace(/_/g, " ")}.`,
      },
    });
  }

  await sendEmailNotification({
    to: existing.customerEmail,
    subject: `[VisionX] Project Update (${existing.referenceId})`,
    text: `Hello ${existing.customerName},\n\nYour project (${existing.title}) has been updated to: ${updated.status}.\n${
      updated.quotationAmount
        ? `Quotation: ${updated.quotationAmount} ${updated.quotationCurrency || existing.budgetCurrency}\n`
        : ""
    }${parsed.data.updateDescription || ""}`,
    html: `<p>Hello ${escapeHtml(existing.customerName)},</p><p>Your project <strong>${escapeHtml(existing.title)}</strong> (${escapeHtml(existing.referenceId)}) has been updated to <strong>${escapeHtml(updated.status)}</strong>.</p>`,
    referenceId: existing.referenceId,
  });

  return NextResponse.json({ project: updated });
}

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await context.params;
  const project = await prisma.projectRequest.findUnique({ where: { id } });
  if (!project) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  if (
    user.role !== "ADMIN" &&
    project.userId !== user.id &&
    project.customerEmail !== user.email
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const contentType = request.headers.get("content-type") || "";
  if (contentType.includes("multipart/form-data")) {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }
    if (file.size > 15 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File exceeds 15MB limit" },
        { status: 400 }
      );
    }
    if (!isBlobConfigured()) {
      return NextResponse.json(
        { error: "File storage is not configured. Please contact the VisionX team." },
        { status: 503 }
      );
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const stored = await uploadPrivateFile({
      pathname: `projects/${project.id}/${safeName}`,
      file,
    });

    const doc = await prisma.projectDocument.create({
      data: {
        projectRequestId: project.id,
        userId: user.id,
        fileName: file.name,
        storedPath: stored.url,
        mimeType: file.type || "application/octet-stream",
        sizeBytes: stored.sizeBytes,
        uploadedByRole: user.role,
      },
    });
    return NextResponse.json({ document: doc }, { status: 201 });
  }

  const body = (await request.json()) as { message?: string };
  const text = (body.message || "").trim();
  if (text.length < 1 || text.length > 3000) {
    return NextResponse.json(
      { error: "Message must be between 1 and 3000 characters" },
      { status: 400 }
    );
  }

  const msg = await prisma.projectMessage.create({
    data: {
      projectRequestId: project.id,
      userId: user.id,
      senderName: user.name,
      senderRole: user.role,
      message: text,
    },
  });

  return NextResponse.json({ message: msg }, { status: 201 });
}
