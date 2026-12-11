import { prisma } from "./prisma";
import { hashPassword } from "./auth";
import { INNOVATION_PRODUCTS, SERVICE_PILLARS } from "./visionx-data";

let seededPromise: Promise<void> | null = null;

export async function ensureSeeded(): Promise<void> {
  if (!seededPromise) {
    seededPromise = runSeed().catch((err) => {
      seededPromise = null;
      console.error("Seed error:", err);
      throw err;
    });
  }
  await seededPromise;
}

async function runSeed(): Promise<void> {
  const existingAdmin = await prisma.user.findFirst({
    where: { role: "ADMIN" },
  });

  const adminEmail = process.env.ADMIN_BOOTSTRAP_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_BOOTSTRAP_PASSWORD;
  if (!existingAdmin && adminEmail && adminPassword) {
    const passwordHash = await hashPassword(adminPassword);
    await prisma.user.upsert({
      where: { email: adminEmail },
      update: { role: "ADMIN" },
      create: {
        name: "VisionX Administrator",
        email: adminEmail,
        passwordHash,
        role: "ADMIN",
        companyName: "VisionX Innovations",
        country: "International",
      },
    });
  }

  const serviceCount = await prisma.serviceItem.count();
  if (serviceCount === 0) {
    for (let i = 0; i < SERVICE_PILLARS.length; i += 1) {
      const s = SERVICE_PILLARS[i];
      await prisma.serviceItem.create({
        data: {
          slug: s.slug,
          categoryKey: s.categoryKey,
          titleEn: s.titleEn,
          titleAr: s.titleAr,
          subtitleEn: s.subtitleEn,
          subtitleAr: s.subtitleAr,
          descriptionEn: s.descriptionEn,
          descriptionAr: s.descriptionAr,
          capabilitiesJson: JSON.stringify(s.capabilities),
          accentColor: s.accentColor,
          sortOrder: i,
          active: true,
        },
      });
    }
  }

  const productCount = await prisma.productItem.count();
  if (productCount === 0) {
    for (let i = 0; i < INNOVATION_PRODUCTS.length; i += 1) {
      const p = INNOVATION_PRODUCTS[i];
      await prisma.productItem.create({
        data: {
          slug: p.slug,
          name: p.name,
          taglineEn: p.taglineEn,
          taglineAr: p.taglineAr,
          overviewEn: p.overviewEn,
          overviewAr: p.overviewAr,
          featuresJson: JSON.stringify(p.features),
          techStackJson: JSON.stringify(p.techStack),
          status: p.status,
          category: p.category,
          accentColor: p.accentColor,
          sortOrder: i,
          featured: true,
        },
      });
    }
  }

  const portfolioCount = await prisma.portfolioProject.count();
  if (portfolioCount === 0) {
    await prisma.portfolioProject.createMany({
      data: [
        {
          slug: "x-translate-neural-pipeline",
          titleEn: "X-Translate Real-Time Speech Architecture",
          titleAr: "معمارية X-Translate للترجمة الصوتية الفورية",
          clientName: "VisionX Innovation Lab (Internal R&D — Beta)",
          category: "AI & Multilingual Speech",
          summaryEn:
            "Streaming bilingual speech-to-speech pipeline engineered inside VisionX Lab for low-latency English/Arabic enterprise communication.",
          summaryAr:
            "نظام ترجمة صوتية فورية بين العربية والإنجليزية تم تطويره في مختبر VisionX لتواصل الأعمال.",
          techStackJson: JSON.stringify([
            "Neural ASR",
            "LLM Context Engine",
            "Streaming TTS",
            "WebSockets",
          ]),
          status: "VERIFIED_INTERNAL",
          featured: true,
        },
        {
          slug: "beautybook-multi-branch-saas",
          titleEn: "BeautyBook Cloud Booking & Operations Platform",
          titleAr: "منصة BeautyBook السحابية للحجوزات وإدارة المراكز",
          clientName: "VisionX Product Division (Beta Rollout)",
          category: "SaaS & Mobile Ecosystem",
          summaryEn:
            "Multi-tenant salon and clinic management SaaS featuring intelligent scheduling, automated customer notifications, and multi-currency analytics.",
          summaryAr:
            "منصة SaaS متعددة الفروع لجدولة المواعيد وإدارة العملاء والتقارير المالية بعدة عملات.",
          techStackJson: JSON.stringify([
            "Next.js",
            "PostgreSQL",
            "Flutter",
            "Automated Messaging",
          ]),
          status: "VERIFIED_INTERNAL",
          featured: true,
        },
        {
          slug: "smart-glasses-optical-hud-rd",
          titleEn: "VisionX Smart Glasses Assistive HUD Prototype",
          titleAr: "نموذج العرض البصري لنظارات VisionX الذكية",
          clientName: "VisionX Spatial Computing Lab (Concept R&D)",
          category: "Smart Technology & AR",
          summaryEn:
            "Ongoing hardware-software research initiative exploring lightweight assistive computer vision and real-time heads-up translation cues.",
          summaryAr:
            "مبادرة بحثية تجمع الرؤية الحاسوبية والترجمة الفورية في واجهة بصرية خفيفة.",
          techStackJson: JSON.stringify([
            "Computer Vision",
            "Spatial AR HUD",
            "Edge AI",
            "Voice Control",
          ]),
          status: "VERIFIED_INTERNAL",
          featured: true,
        },
      ],
    });
  }

  const settingDefaults: Record<string, string> = {
    whatsapp_number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
    official_email: "innovationvisionx@gmail.com",
    hero_announcement: "NEXT-GENERATION AI & SMART TECHNOLOGY LAB",
  };

  for (const [key, value] of Object.entries(settingDefaults)) {
    await prisma.siteSetting.upsert({
      where: { key },
      update: {},
      create: { key, value },
    });
  }
}
