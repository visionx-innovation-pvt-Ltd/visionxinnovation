"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { ServiceDefinition } from "@/lib/visionx-data";
import { useVisionX } from "@/components/providers/VisionXProvider";
import { Service3DVisual } from "@/components/three/Service3DVisual";
import { GlassPanel3D } from "@/components/ui/GlassPanel3D";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ServiceDivisionView({
  badge,
  headline,
  summary,
  services,
}: {
  badge: string;
  headline: string;
  summary: string;
  services: ServiceDefinition[];
}) {
  const { locale, openAssistant } = useVisionX();

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6">
      <div className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-4 py-1.5 font-mono text-[11px] tracking-widest text-cyan-200 uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          {badge}
        </span>
        <h1 className="vx-text-gradient mt-4 font-display text-3xl font-bold sm:text-5xl">
          {headline}
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {summary}
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-4">
          <MagneticButton
            href={`/start-project?service=${encodeURIComponent(
              services[0]?.categoryKey || ""
            )}`}
            variant="primary"
          >
            Configure Your Project
          </MagneticButton>
          <MagneticButton
            onClick={() => openAssistant("chat")}
            variant="violet"
          >
            Consult VisionX AI
          </MagneticButton>
        </div>
      </div>

      <div className="space-y-10">
        {services.map((srv, idx) => (
          <GlassPanel3D
            key={srv.slug}
            glowColor={`${srv.accentColor}26`}
            className="p-6 sm:p-10"
          >
            <div
              className={`grid items-center gap-8 lg:grid-cols-12 ${
                idx % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 lg:col-span-5">
                <Service3DVisual
                  visualType={srv.visualType}
                  accentColor={srv.accentColor}
                />
              </div>

              <div className="space-y-4 lg:col-span-7">
                <span
                  className="inline-block rounded-full border px-3 py-1 font-mono text-[11px] uppercase"
                  style={{
                    borderColor: `${srv.accentColor}55`,
                    color: srv.accentColor,
                  }}
                >
                  {srv.categoryKey}
                </span>
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {locale === "ar" ? srv.titleAr : srv.titleEn}
                </h2>
                <p className="text-sm font-medium text-cyan-300">
                  {locale === "ar" ? srv.subtitleAr : srv.subtitleEn}
                </p>
                <p className="text-sm leading-relaxed text-slate-300">
                  {locale === "ar" ? srv.descriptionAr : srv.descriptionEn}
                </p>

                <div className="grid gap-3 pt-2 sm:grid-cols-2">
                  {srv.capabilities.map((cap) => (
                    <div
                      key={cap.titleEn}
                      className="rounded-2xl border border-white/10 bg-slate-950/55 p-3.5"
                    >
                      <div className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: srv.accentColor }}
                        />
                        <div>
                          <p className="text-xs font-semibold text-white">
                            {locale === "ar" ? cap.titleAr : cap.titleEn}
                          </p>
                          <p className="mt-1 text-[11px] text-slate-400">
                            {locale === "ar" ? cap.detailAr : cap.detailEn}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-3">
                  <Link
                    href={`/start-project?service=${encodeURIComponent(
                      srv.categoryKey
                    )}`}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-2.5 text-xs font-semibold text-slate-950"
                  >
                    Request Quotation for {srv.categoryKey}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </GlassPanel3D>
        ))}
      </div>
    </div>
  );
}
