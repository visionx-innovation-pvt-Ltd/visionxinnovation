import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { ensureSeeded } from "@/lib/seed";
import { INNOVATION_PRODUCTS, ProductDefinition } from "@/lib/visionx-data";
import { InnovationLabShowcase } from "@/components/sections/InnovationLabShowcase";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Products & Innovation Lab",
  description:
    "Explore VisionX Smart Glasses, VisionX Smart Hub, X-Translate, XORA, and BeautyBook in our interactive 3D Innovation Lab.",
};

export default async function ProductsPage() {
  await ensureSeeded();
  const dbProducts = await prisma.productItem.findMany({
    orderBy: { sortOrder: "asc" },
  });

  const mapped: ProductDefinition[] = dbProducts.map((p) => {
    const fallback = INNOVATION_PRODUCTS.find((d) => d.slug === p.slug);
    return {
      slug: p.slug,
      name: p.name,
      category: p.category,
      status: p.status as ProductDefinition["status"],
      taglineEn: p.taglineEn,
      taglineAr: p.taglineAr,
      overviewEn: p.overviewEn,
      overviewAr: p.overviewAr,
      features: JSON.parse(p.featuresJson) as string[],
      techStack: JSON.parse(p.techStackJson) as string[],
      accentColor: p.accentColor,
      visualModel: fallback?.visualModel || "xora",
    };
  });

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6">
      <div className="text-center">
        <span className="font-mono text-xs tracking-[0.25em] text-violet-400 uppercase">
          VISIONX R&D & PRODUCT ECOSYSTEM
        </span>
        <h1 className="vx-text-gradient mt-2 font-display text-3xl font-bold sm:text-5xl">
          Products & Innovation Lab
        </h1>
        <p className="mx-auto mt-3 max-w-3xl text-sm text-slate-300 sm:text-base">
          Every product below displays its exact verified engineering lifecycle status—Concept, Development, Beta, or Launched—so partners and clients always know what is in R&D versus active beta rollout.
        </p>
      </div>

      <InnovationLabShowcase
        productsOverride={mapped.length > 0 ? mapped : INNOVATION_PRODUCTS}
      />
    </div>
  );
}
