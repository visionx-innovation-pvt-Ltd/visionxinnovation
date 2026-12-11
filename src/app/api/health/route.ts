import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ensureSeeded } from "@/lib/seed";
import { isSmtpConfigured } from "@/lib/email";
import { isBlobConfigured } from "@/lib/storage";

export async function GET() {
  try {
    await ensureSeeded();
    await prisma.$queryRaw`SELECT 1`;
    const whatsappSetting = await prisma.siteSetting.findUnique({
      where: { key: "whatsapp_number" },
    });
    const whatsappNumber =
      whatsappSetting?.value || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";

    return NextResponse.json({
      ok: true,
      integrations: {
        database: true,
        blobConfigured: isBlobConfigured(),
        aiConfigured: Boolean(process.env.OPENAI_API_KEY),
        smtpConfigured: isSmtpConfigured(),
        googleMeetConfigured: Boolean(
          process.env.GOOGLE_CLIENT_ID &&
            process.env.GOOGLE_CLIENT_SECRET &&
            process.env.GOOGLE_REFRESH_TOKEN
        ),
        zoomConfigured: Boolean(
          process.env.ZOOM_ACCOUNT_ID &&
            process.env.ZOOM_CLIENT_ID &&
            process.env.ZOOM_CLIENT_SECRET
        ),
        whatsappConfigured: Boolean(whatsappNumber.trim()),
        whatsappNumber: whatsappNumber.trim(),
      },
    });
  } catch (err) {
    console.error("Health check error:", err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
