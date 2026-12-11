import { prisma } from "@/lib/prisma";
import { ensureSeeded } from "@/lib/seed";
import { HomeExperience } from "@/components/sections/HomeExperience";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  await ensureSeeded();
  const verifiedTestimonials = await prisma.testimonial.findMany({
    where: { verified: true },
    orderBy: { createdAt: "desc" },
  });

  return <HomeExperience verifiedTestimonials={verifiedTestimonials} />;
}
