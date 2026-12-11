import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { escapeHtml, sendEmailNotification } from "@/lib/email";

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }

  const body = (await request.json()) as {
    entity: string;
    action: string;
    data: Record<string, unknown>;
  };

  const { entity, action, data } = body;

  try {
    if (entity === "product" && action === "updateStatus") {
      const updated = await prisma.productItem.update({
        where: { id: String(data.id) },
        data: { status: String(data.status) },
      });
      return NextResponse.json({ item: updated });
    }

    if (entity === "service" && action === "toggleActive") {
      const updated = await prisma.serviceItem.update({
        where: { id: String(data.id) },
        data: { active: Boolean(data.active) },
      });
      return NextResponse.json({ item: updated });
    }

    if (entity === "portfolio" && action === "create") {
      const created = await prisma.portfolioProject.create({
        data: {
          slug: String(data.slug || `proj-${Date.now()}`),
          titleEn: String(data.titleEn),
          titleAr: String(data.titleAr || data.titleEn),
          clientName: String(data.clientName),
          category: String(data.category),
          summaryEn: String(data.summaryEn),
          summaryAr: String(data.summaryAr || data.summaryEn),
          techStackJson: JSON.stringify(
            Array.isArray(data.techStack) ? data.techStack : []
          ),
          status: String(data.status || "VERIFIED_CLIENT"),
          featured: true,
        },
      });
      return NextResponse.json({ item: created }, { status: 201 });
    }

    if (entity === "portfolio" && action === "delete") {
      await prisma.portfolioProject.delete({ where: { id: String(data.id) } });
      return NextResponse.json({ ok: true });
    }

    if (entity === "testimonial" && action === "create") {
      const created = await prisma.testimonial.create({
        data: {
          authorName: String(data.authorName),
          authorRole: String(data.authorRole),
          company: String(data.company),
          quoteEn: String(data.quoteEn),
          quoteAr: String(data.quoteAr || data.quoteEn),
          verified: Boolean(data.verified ?? true),
        },
      });
      return NextResponse.json({ item: created }, { status: 201 });
    }

    if (entity === "testimonial" && action === "delete") {
      await prisma.testimonial.delete({ where: { id: String(data.id) } });
      return NextResponse.json({ ok: true });
    }

    if (entity === "setting" && action === "upsert") {
      const updated = await prisma.siteSetting.upsert({
        where: { key: String(data.key) },
        update: { value: String(data.value ?? "") },
        create: { key: String(data.key), value: String(data.value ?? "") },
      });
      return NextResponse.json({ item: updated });
    }

    if (entity === "inquiry" && action === "updateStatus") {
      const updated = await prisma.contactInquiry.update({
        where: { id: String(data.id) },
        data: { status: String(data.status) },
      });
      return NextResponse.json({ item: updated });
    }

    if (entity === "notification" && action === "send") {
      const userId = String(data.userId || "");
      const title = String(data.title || "Update from VisionX Innovations");
      const message = String(data.message || "");
      const targetUser = await prisma.user.findUnique({ where: { id: userId } });
      if (!targetUser) {
        return NextResponse.json({ error: "Customer not found" }, { status: 404 });
      }
      const notif = await prisma.customerNotification.create({
        data: { userId, title, message },
      });
      await sendEmailNotification({
        to: targetUser.email,
        subject: `[VisionX] ${title}`,
        text: message,
        html: `<p>${escapeHtml(message)}</p>`,
      });
      return NextResponse.json({ notification: notif }, { status: 201 });
    }

    return NextResponse.json({ error: "Unsupported catalog action" }, { status: 400 });
  } catch (err) {
    console.error("Admin catalog error:", err);
    return NextResponse.json(
      { error: "Failed to execute catalog operation" },
      { status: 500 }
    );
  }
}
