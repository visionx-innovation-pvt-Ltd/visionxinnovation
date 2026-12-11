import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { escapeHtml, notifyCustomerAndCompany } from "@/lib/email";
import {
  checkRateLimit,
  generateReferenceId,
  getClientIp,
} from "@/lib/rate-limit";
import { ensureSeeded } from "@/lib/seed";
import { isBlobConfigured, uploadPrivateFile } from "@/lib/storage";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }
  const messages = await prisma.voiceMessage.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ voiceMessages: messages });
}

export async function POST(request: Request) {
  try {
    await ensureSeeded();
    const ip = getClientIp(request);
    const rl = checkRateLimit(`voicemail:${ip}`, 8, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please wait before submitting another voice message." },
        { status: 429 }
      );
    }

    const formData = await request.formData();
    const audio = formData.get("audio");
    const senderName = String(formData.get("senderName") || "").trim();
    const senderEmail = String(formData.get("senderEmail") || "").trim().toLowerCase();
    const senderPhone = String(formData.get("senderPhone") || "").trim();
    const subject = String(formData.get("subject") || "Voice Inquiry").trim();
    const transcript = String(formData.get("transcript") || "").trim();
    const projectRequestId = String(formData.get("projectRequestId") || "").trim() || null;
    const durationSeconds = Number(formData.get("durationSeconds") || "0") || 0;

    if (!(audio instanceof File) || audio.size === 0) {
      return NextResponse.json(
        { error: "Recorded audio file is required" },
        { status: 400 }
      );
    }
    if (audio.size > 20 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Audio exceeds 20MB maximum size" },
        { status: 400 }
      );
    }
    if (!isBlobConfigured()) {
      return NextResponse.json(
        { error: "Voice storage is not configured. Please contact the VisionX team." },
        { status: 503 }
      );
    }
    if (senderName.length < 2 || !senderEmail.includes("@")) {
      return NextResponse.json(
        { error: "Valid sender name and email are required" },
        { status: 400 }
      );
    }

    const referenceId = generateReferenceId("VOX");
    const ext = audio.type.includes("mp4")
      ? "m4a"
      : audio.type.includes("wav")
      ? "wav"
      : "webm";
    const stored = await uploadPrivateFile({
      pathname: `voice-messages/${referenceId}.${ext}`,
      file: audio,
    });

    const created = await prisma.voiceMessage.create({
      data: {
        referenceId,
        senderName,
        senderEmail,
        senderPhone: senderPhone || null,
        subject,
        transcript: transcript || null,
        audioPath: stored.url,
        mimeType: audio.type || "audio/webm",
        durationSeconds,
        projectRequestId,
        status: "NEW",
      },
    });

    await notifyCustomerAndCompany({
      customerEmail: senderEmail,
      customerName: senderName,
      subject: `Voice Message Received — ${subject}`,
      referenceId,
      summaryText: `We received your ${durationSeconds}s voice message (${subject}). Our engineering team will review the recording and follow up shortly.`,
      summaryHtml: `<p>We received your <strong>${durationSeconds}s</strong> voice message regarding <strong>${escapeHtml(subject)}</strong>.</p>`,
    });

    return NextResponse.json(
      { voiceMessage: created, referenceId },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/voice-messages error:", err);
    return NextResponse.json(
      { error: "Failed to save voice message" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }
  const body = (await request.json()) as { id?: string; status?: string };
  if (!body.id || !body.status) {
    return NextResponse.json({ error: "id and status required" }, { status: 400 });
  }
  const updated = await prisma.voiceMessage.update({
    where: { id: body.id },
    data: { status: body.status },
  });
  return NextResponse.json({ voiceMessage: updated });
}
