import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { escapeHtml, notifyCustomerAndCompany } from "@/lib/email";
import {
  checkRateLimit,
  generateReferenceId,
  getClientIp,
  isHoneypotTriggered,
} from "@/lib/rate-limit";
import { ensureSeeded } from "@/lib/seed";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(150),
  phone: z.string().trim().max(50).optional(),
  company: z.string().trim().max(120).optional(),
  subject: z.string().trim().min(2).max(200),
  message: z.string().trim().min(5).max(4000),
  channel: z
    .enum(["CONTACT_FORM", "AI_ESCALATION", "WHATSAPP_INTENT"])
    .optional(),
  website_hp: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    await ensureSeeded();
    const ip = getClientIp(request);
    const rl = checkRateLimit(`contact:${ip}`, 10, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many messages sent. Please wait a minute." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid contact form input", details: parsed.error.flatten() },
        { status: 400 }
      );
    }
    if (isHoneypotTriggered(parsed.data.website_hp)) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const referenceId = generateReferenceId("INQ");
    const inquiry = await prisma.contactInquiry.create({
      data: {
        referenceId,
        name: parsed.data.name,
        email: parsed.data.email.toLowerCase(),
        phone: parsed.data.phone || null,
        company: parsed.data.company || null,
        subject: parsed.data.subject,
        message: parsed.data.message,
        channel: parsed.data.channel || "CONTACT_FORM",
      },
    });

    const emailResult = await notifyCustomerAndCompany({
      customerEmail: parsed.data.email.toLowerCase(),
      customerName: parsed.data.name,
      subject: parsed.data.subject,
      referenceId,
      summaryText: `Subject: ${parsed.data.subject}\nMessage:\n${parsed.data.message}`,
      summaryHtml: `<p>We have received your message regarding <strong>${escapeHtml(parsed.data.subject)}</strong>.</p><blockquote style="border-left:3px solid #00d4ff;padding-left:12px;">${escapeHtml(parsed.data.message)}</blockquote>`,
    });

    return NextResponse.json(
      {
        inquiry,
        referenceId,
        emailStatus: emailResult.customerRes.status,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/contact error:", err);
    return NextResponse.json(
      { error: "Failed to submit contact inquiry" },
      { status: 500 }
    );
  }
}
