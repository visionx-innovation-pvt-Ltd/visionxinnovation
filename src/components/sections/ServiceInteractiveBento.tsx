"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICE_PILLARS, ServiceDefinition } from "@/lib/visionx-data";
import { useVisionX } from "@/components/providers/VisionXProvider";
import { Service3DVisual } from "@/components/three/Service3DVisual";
import { GlassPanel3D } from "@/components/ui/GlassPanel3D";

export function ServiceInteractiveBento({
  services = SERVICE_PILLARS,
}: {
  services?: ServiceDefinition[];
}) {
  const { locale, t } = useVisionX();
  const [activeSlug, setActiveSlug] = useState(services[0]?.slug || "");
  const activeService =
    services.find((s) => s.slug === activeSlug) || services[0];

  return (
    <div className="space-y-8">
      {/* Interactive Division Selector Strip */}
      <div className="flex flex-wrap gap-2">
        {services.map((srv, idx) => {
          const isSelected = srv.slug === activeService?.slug;
          return (
            <button
              key={srv.slug}
              type="button"
              onClick={() => setActiveSlug(srv.slug)}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                isSelected
                  ? "border-cyan-400 bg-cyan-400/15 text-cyan-200 shadow-[0_0_25px_rgba(0,212,255,0.2)]"
                  : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white"
              }`}
            >
              <span className="mr-1.5 font-mono text-[10px] text-cyan-400">
                0{idx + 1}
              </span>
              {locale === "ar" ? srv.titleAr : srv.titleEn}
            </button>
          );
        })}
      </div>

      {/* Featured Interactive 3D Stage for Selected Service */}
      {activeService && (
        <GlassPanel3D
          glowColor={`${activeService.accentColor}26`}
          className="p-6 sm:p-10"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                <Service3DVisual
                  visualType={activeService.visualType}
                  accentColor={activeService.accentColor}
                />
                <p className="mt-2 text-center font-mono text-[10px] tracking-widest text-slate-400 uppercase">
                  Interactive 3D Division Core · Move Cursor
                </p>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <span
                className="inline-block rounded-full border px-3 py-1 font-mono text-[11px] uppercase"
                style={{
                  borderColor: `${activeService.accentColor}55`,
                  color: activeService.accentColor,
                  backgroundColor: `${activeService.accentColor}15`,
                }}
              >
                {activeService.categoryKey}
              </span>
              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                {locale === "ar" ? activeService.titleAr : activeService.titleEn}
              </h3>
              <p className="text-sm font-medium text-cyan-300">
                {locale === "ar"
                  ? activeService.subtitleAr
                  : activeService.subtitleEn}
              </p>
              <p className="text-sm leading-relaxed text-slate-300">
                {locale === "ar"
                  ? activeService.descriptionAr
                  : activeService.descriptionEn}
              </p>

              <div className="grid gap-3 pt-2 sm:grid-cols-2">
                {activeService.capabilities.map((cap) => (
                  <div
                    key={cap.titleEn}
                    className="rounded-2xl border border-white/10 bg-slate-950/55 p-3.5"
                  >
                    <div className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: activeService.accentColor }}
                      />
                      <div>
                        <p className="text-xs font-semibold text-white">
                          {locale === "ar" ? cap.titleAr : cap.titleEn}
                        </p>
                        <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                          {locale === "ar" ? cap.detailAr : cap.detailEn}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-4">
                <Link
                  href={`/start-project?service=${encodeURIComponent(
                    activeService.categoryKey
                  )}`}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-2.5 text-xs font-semibold text-slate-950 transition hover:brightness-110"
                >
                  {t.common.inquireService}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={activeService.route}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-medium text-slate-200 hover:border-cyan-400/40 hover:text-cyan-200"
                >
                  {t.common.learnMore}
                </Link>
              </div>
            </div>
          </div>
        </GlassPanel3D>
      )}
    </div>
  );
}
