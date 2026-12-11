import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser, requireAdmin } from "@/lib/auth";
import { escapeHtml, notifyCustomerAndCompany } from "@/lib/email";
import { createConfiguredMeeting } from "@/lib/meetings";
import {
  checkRateLimit,
  generateReferenceId,
  getClientIp,
  isHoneypotTriggered,
} from "@/lib/rate-limit";
import { ensureSeeded } from "@/lib/seed";

const consultationSchema = z.object({
  type: z.enum(["VOICE_CALL", "VIDEO_CALL"]),
  meetingPlatform: z.enum(["GOOGLE_MEET", "ZOOM", "PHONE"]).optional(),
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(150),
  phone: z.string().trim().min(5).max(50),
  country: z.string().trim().min(2).max(80),
  preferredDate: z.string().trim().min(4).max(30),
  preferredTime: z.string().trim().min(2).max(30),
  timeZone: z.string().trim().min(2).max(80),
  projectCategory: z.string().trim().min(2).max(120),
  purpose: z.string().trim().min(5).max(2000),
  additionalRequirements: z.string().trim().max(2000).optional(),
  website_hp: z.string().optional(),
});

export async function GET() {
  await ensureSeeded();
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const where =
    user.role === "ADMIN"
      ? {}
      : { OR: [{ userId: user.id }, { email: user.email }] };

  const consultations = await prisma.consultationBooking.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ consultations });
}

export async function POST(request: Request) {
  try {
    await ensureSeeded();
    const ip = getClientIp(request);
    const rl = checkRateLimit(`consult:${ip}`, 10, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please wait before booking again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = consultationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid booking details", details: parsed.error.flatten() },
        { status: 400 }
      );
    }
    if (isHoneypotTriggered(parsed.data.website_hp)) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const sessionUser = await getSessionUser();
    const emailLower = parsed.data.email.toLowerCase();
    const matchedUser =
      sessionUser ||
      (await prisma.user.findUnique({ where: { email: emailLower } }));

    const referenceId = generateReferenceId(
      parsed.data.type === "VIDEO_CALL" ? "VID" : "CALL"
    );

    let meetingLink: string | null = null;
    let meetingStatus: string = "REQUESTED";
    let integrationNote =
      "Voice consultation request logged. Our team will reach out at your scheduled time.";

    const platform =
      parsed.data.type === "VIDEO_CALL"
        ? parsed.data.meetingPlatform || "GOOGLE_MEET"
        : "PHONE";

    if (parsed.data.type === "VIDEO_CALL") {
      const meetingRes = await createConfiguredMeeting({
        platform,
        title: `VisionX Consultation — ${parsed.data.projectCategory}`,
        description: `Client: ${parsed.data.fullName} | Purpose: ${parsed.data.purpose}`,
        date: parsed.data.preferredDate,
        time: parsed.data.preferredTime,
        timeZone: parsed.data.timeZone,
        attendeeEmail: emailLower,
      });
      meetingLink = meetingRes.meetingLink;
      meetingStatus = meetingRes.status;
      integrationNote = meetingRes.note;
    } else {
      meetingStatus = "CONFIRMED";
    }

    const booking = await prisma.consultationBooking.create({
      data: {
        referenceId,
        userId: matchedUser?.id ?? null,
        type: parsed.data.type,
        meetingPlatform: platform,
        meetingLink,
        meetingStatus,
        fullName: parsed.data.fullName,
        email: emailLower,
        phone: parsed.data.phone,
        country: parsed.data.country,
        preferredDate: parsed.data.preferredDate,
        preferredTime: parsed.data.preferredTime,
        timeZone: parsed.data.timeZone,
        projectCategory: parsed.data.projectCategory,
        purpose: parsed.data.purpose,
        additionalRequirements: parsed.data.additionalRequirements || null,
      },
    });

    const emailResult = await notifyCustomerAndCompany({
      customerEmail: emailLower,
      customerName: parsed.data.fullName,
      subject: `${
        parsed.data.type === "VIDEO_CALL" ? "Video" : "Voice"
      } Consultation Booking — ${parsed.data.preferredDate}`,
      referenceId,
      summaryText: `Type: ${parsed.data.type}\nPlatform: ${platform}\nDate: ${parsed.data.preferredDate} at ${parsed.data.preferredTime} (${parsed.data.timeZone})\nCategory: ${parsed.data.projectCategory}\nPurpose: ${parsed.data.purpose}\n${
        meetingLink ? `Meeting Link: ${meetingLink}\n` : `${integrationNote}\n`
      }`,
      summaryHtml: `<p>Your consultation booking with VisionX Innovations has been registered.</p>
      <ul>
        <li><strong>Type:</strong> ${parsed.data.type.replace("_", " ")} (${platform})</li>
        <li><strong>Date & Time:</strong> ${escapeHtml(parsed.data.preferredDate)} · ${escapeHtml(parsed.data.preferredTime)} (${escapeHtml(parsed.data.timeZone)})</li>
        <li><strong>Category:</strong> ${escapeHtml(parsed.data.projectCategory)}</li>
        ${
          meetingLink
            ? `<li><strong>Meeting Link:</strong> <a href="${escapeHtml(meetingLink)}">${escapeHtml(meetingLink)}</a></li>`
            : `<li><strong>Meeting Status:</strong> ${escapeHtml(integrationNote)}</li>`
        }
      </ul>`,
    });

    return NextResponse.json(
      {
        booking,
        referenceId,
        integrationNote,
        emailStatus: emailResult.customerRes.status,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/consultations error:", err);
    return NextResponse.json(
      { error: "Failed to schedule consultation" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }
  const body = (await request.json()) as {
    id?: string;
    meetingStatus?: string;
    meetingLink?: string;
  };
  if (!body.id) {
    return NextResponse.json({ error: "Booking id required" }, { status: 400 });
  }
  const updated = await prisma.consultationBooking.update({
    where: { id: body.id },
    data: {
      meetingStatus: body.meetingStatus,
      meetingLink: body.meetingLink,
    },
  });
  return NextResponse.json({ booking: updated });
}
