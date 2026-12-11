import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { ensureSeeded } from "@/lib/seed";

export async function GET() {
  await ensureSeeded();
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }

  const [
    projects,
    consultations,
    voiceMessages,
    inquiries,
    customers,
    aiConversations,
    emailLogs,
    services,
    products,
    portfolio,
    testimonials,
    settings,
  ] = await Promise.all([
    prisma.projectRequest.findMany({
      orderBy: { createdAt: "desc" },
      include: { documents: true, messages: true, updates: true },
    }),
    prisma.consultationBooking.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.voiceMessage.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.contactInquiry.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        companyName: true,
        phone: true,
        country: true,
        createdAt: true,
      },
    }),
    prisma.aiConversation.findMany({
      orderBy: { updatedAt: "desc" },
      include: { messages: true },
      take: 30,
    }),
    prisma.emailLog.findMany({ orderBy: { createdAt: "desc" }, take: 50 }),
    prisma.serviceItem.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.productItem.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.portfolioProject.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.testimonial.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.siteSetting.findMany(),
  ]);

  return NextResponse.json({
    stats: {
      totalProjects: projects.length,
      activeProjects: projects.filter((p) => p.status !== "ARCHIVED").length,
      totalConsultations: consultations.length,
      totalVoiceMessages: voiceMessages.length,
      totalInquiries: inquiries.length,
      totalCustomers: customers.filter((c) => c.role === "CUSTOMER").length,
      totalAiSessions: aiConversations.length,
    },
    projects,
    consultations,
    voiceMessages,
    inquiries,
    customers,
    aiConversations,
    emailLogs,
    services,
    products,
    portfolio,
    testimonials,
    settings,
  });
}
