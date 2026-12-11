import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ensureSeeded } from "@/lib/seed";

export async function GET() {
  try {
    await ensureSeeded();
    const [services, products, portfolio, testimonials, settings] =
      await Promise.all([
        prisma.serviceItem.findMany({
          where: { active: true },
          orderBy: { sortOrder: "asc" },
        }),
        prisma.productItem.findMany({ orderBy: { sortOrder: "asc" } }),
        prisma.portfolioProject.findMany({ orderBy: { createdAt: "desc" } }),
        prisma.testimonial.findMany({
          where: { verified: true },
          orderBy: { createdAt: "desc" },
        }),
        prisma.siteSetting.findMany(),
      ]);

    const settingsMap: Record<string, string> = {};
    for (const s of settings) {
      settingsMap[s.key] = s.value;
    }

    return NextResponse.json({
      services,
      products,
      portfolio,
      testimonials,
      settings: settingsMap,
    });
  } catch (err) {
    console.error("GET /api/public-data error:", err);
    return NextResponse.json(
      { error: "Failed to load catalog data" },
      { status: 500 }
    );
  }
}
