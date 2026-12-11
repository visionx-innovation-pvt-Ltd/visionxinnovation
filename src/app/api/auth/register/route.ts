import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { hashPassword, setSessionCookie, signSessionToken } from "@/lib/auth";
import {
  checkRateLimit,
  getClientIp,
  isHoneypotTriggered,
} from "@/lib/rate-limit";
import { ensureSeeded } from "@/lib/seed";

const registerSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(150),
  password: z.string().min(8).max(128),
  companyName: z.string().trim().max(120).optional(),
  phone: z.string().trim().max(40).optional(),
  country: z.string().trim().max(80).optional(),
  website_hp: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    await ensureSeeded();
    const ip = getClientIp(request);
    const rl = checkRateLimit(`register:${ip}`, 10, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many registration attempts. Please try again shortly." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid registration input", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    if (isHoneypotTriggered(parsed.data.website_hp)) {
      return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
    }

    const email = parsed.data.email.toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(parsed.data.password);
    const user = await prisma.user.create({
      data: {
        name: parsed.data.name,
        email,
        passwordHash,
        role: "CUSTOMER",
        companyName: parsed.data.companyName || null,
        phone: parsed.data.phone || null,
        country: parsed.data.country || null,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        companyName: true,
      },
    });

    // Link any previously submitted guest projects/bookings with matching email
    await prisma.projectRequest.updateMany({
      where: { customerEmail: email, userId: null },
      data: { userId: user.id },
    });
    await prisma.consultationBooking.updateMany({
      where: { email, userId: null },
      data: { userId: user.id },
    });

    const token = await signSessionToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: "CUSTOMER",
    });
    await setSessionCookie(token);

    return NextResponse.json({ user }, { status: 201 });
  } catch (err) {
    console.error("Register error:", err);
    return NextResponse.json(
      { error: "Failed to register account" },
      { status: 500 }
    );
  }
}
