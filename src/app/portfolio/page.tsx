import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ensureSeeded } from "@/lib/seed";
import { GlassPanel3D } from "@/components/ui/GlassPanel3D";
import { ShieldCheck } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portfolio & Verified Projects",
  description:
    "Explore verified VisionX Innovation Lab architectures, systems, and published client testimonials.",
};

export default async function PortfolioPage() {
  await ensureSeeded();
  const [projects, testimonials] = await Promise.all([
    prisma.portfolioProject.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.testimonial.findMany({
      where: { verified: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6">
      <div className="text-center">
        <span className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase">
          VERIFIED SYSTEMS & LAB ARCHITECTURES
        </span>
        <h1 className="vx-text-gradient mt-2 font-display text-3xl font-bold sm:text-5xl">
          Portfolio & Verified Initiatives
        </h1>
        <p className="mx-auto mt-3 max-w-3xl text-sm text-slate-300">
          We publish only verified internal R&D milestones and confirmed client engagements managed through our administrative registry.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((proj) => {
          const stack = JSON.parse(proj.techStackJson || "[]") as string[];
          return (
            <GlassPanel3D key={proj.id} className="flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-cyan-300 uppercase">
                    {proj.category}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-200">
                    <ShieldCheck className="h-3 w-3" />
                    {proj.status === "VERIFIED_CLIENT"
                      ? "Verified Client"
                      : "Verified Lab R&D"}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-xl font-bold text-white">
                  {proj.titleEn}
                </h2>
                <p className="mt-1 text-xs font-medium text-violet-300">
                  {proj.clientName}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-slate-300">
                  {proj.summaryEn}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                {stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </GlassPanel3D>
          );
        })}
      </div>

      <section className="space-y-6">
        <h2 className="font-display text-2xl font-bold text-white">
          Verified Client Testimonials
        </h2>
        {testimonials.length === 0 ? (
          <GlassPanel3D className="p-8 text-center">
            <p className="text-sm text-slate-300">
              No external client testimonials have been published yet—VisionX displays only verified testimonials approved by our administrators.
            </p>
            <Link
              href="/start-project"
              className="mt-4 inline-block rounded-full bg-cyan-400 px-5 py-2 text-xs font-semibold text-slate-950"
            >
              Partner With VisionX
            </Link>
          </GlassPanel3D>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <GlassPanel3D key={t.id} className="p-6">
                <p className="text-sm text-slate-200">“{t.quoteEn}”</p>
                <p className="mt-4 text-xs font-semibold text-cyan-300">
                  {t.authorName} · {t.company}
                </p>
              </GlassPanel3D>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
