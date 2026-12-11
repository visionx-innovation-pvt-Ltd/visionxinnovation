"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Cpu, Layers, Sparkles, X } from "lucide-react";
import { INNOVATION_PRODUCTS, ProductDefinition } from "@/lib/visionx-data";
import { useVisionX } from "@/components/providers/VisionXProvider";
import { Product3DShowcase } from "@/components/three/Product3DShowcase";
import { GlassPanel3D } from "@/components/ui/GlassPanel3D";

const statusStyles: Record<ProductDefinition["status"], string> = {
  CONCEPT: "border-violet-400/40 bg-violet-500/15 text-violet-200",
  DEVELOPMENT: "border-amber-400/40 bg-amber-500/15 text-amber-200",
  BETA: "border-cyan-400/40 bg-cyan-500/15 text-cyan-200",
  LAUNCHED: "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
};

export function InnovationLabShowcase({
  productsOverride,
}: {
  productsOverride?: ProductDefinition[];
}) {
  const { locale, t } = useVisionX();
  const products = productsOverride || INNOVATION_PRODUCTS;
  const [selected, setSelected] = useState<ProductDefinition | null>(null);

  const getStatusLabel = (status: ProductDefinition["status"]) => {
    if (status === "CONCEPT") return t.common.statusConcept;
    if (status === "DEVELOPMENT") return t.common.statusDevelopment;
    if (status === "BETA") return t.common.statusBeta;
    return t.common.statusLaunched;
  };

  return (
    <div className="space-y-8">
      {/* Featured Flagship Product Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {products.slice(0, 2).map((product) => (
          <GlassPanel3D
            key={product.slug}
            glowColor={`${product.accentColor}2b`}
            className="flex flex-col justify-between p-6 sm:p-8"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] tracking-widest text-slate-400 uppercase">
                  {product.category}
                </span>
                <span
                  className={`rounded-full border px-3 py-1 font-mono text-[11px] font-semibold uppercase ${statusStyles[product.status]}`}
                >
                  {getStatusLabel(product.status)}
                </span>
              </div>

              <div className="my-4 rounded-2xl border border-white/10 bg-slate-950/50 p-2">
                <Product3DShowcase
                  slug={product.slug}
                  accentColor={product.accentColor}
                />
              </div>

              <h3 className="font-display text-2xl font-bold text-white">
                {product.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-cyan-300">
                {locale === "ar" ? product.taglineAr : product.taglineEn}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {locale === "ar" ? product.overviewAr : product.overviewEn}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {product.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => setSelected(product)}
                className="flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-5 py-2.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {t.common.exploreProduct}
              </button>
              <Link
                href={`/book-consultation?category=${encodeURIComponent(product.name)}`}
                className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition hover:brightness-110"
              >
                {t.common.requestDemo}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </GlassPanel3D>
        ))}
      </div>

      {/* Software & Neural Lab Products Row */}
      <div className="grid gap-6 md:grid-cols-3">
        {products.slice(2).map((product) => (
          <GlassPanel3D
            key={product.slug}
            glowColor={`${product.accentColor}26`}
            className="flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                  {product.category}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${statusStyles[product.status]}`}
                >
                  {getStatusLabel(product.status)}
                </span>
              </div>

              <div className="my-3 rounded-2xl border border-white/10 bg-slate-950/45">
                <Product3DShowcase
                  slug={product.slug}
                  accentColor={product.accentColor}
                />
              </div>

              <h3 className="font-display text-xl font-bold text-white">
                {product.name}
              </h3>
              <p className="mt-1 text-xs font-medium text-cyan-300">
                {locale === "ar" ? product.taglineAr : product.taglineEn}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                {locale === "ar" ? product.overviewAr : product.overviewEn}
              </p>

              <ul className="mt-4 space-y-1.5">
                {product.features.slice(0, 3).map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 text-[11px] text-slate-300"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: product.accentColor }}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => setSelected(product)}
                className="flex-1 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-[11px] font-semibold text-white transition hover:border-cyan-400/50"
              >
                {t.common.exploreProduct}
              </button>
              <Link
                href={`/book-consultation?category=${encodeURIComponent(product.name)}`}
                className="flex-1 rounded-full bg-cyan-400 px-3.5 py-2 text-center text-[11px] font-semibold text-slate-950 transition hover:brightness-110"
              >
                {t.common.requestDemo}
              </Link>
            </div>
          </GlassPanel3D>
        ))}
      </div>

      {/* Interactive 3D Product Deep-Dive Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
          <div className="vx-glass relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-cyan-400/35 p-6 sm:p-8">
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close product modal"
              className="absolute top-5 right-5 rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`rounded-full border px-3 py-1 font-mono text-xs font-semibold uppercase ${statusStyles[selected.status]}`}
              >
                Status: {getStatusLabel(selected.status)}
              </span>
              <span className="font-mono text-xs text-slate-400">
                {selected.category} · Drag 3D model to inspect
              </span>
            </div>

            <h3 className="mt-3 font-display text-3xl font-bold text-white">
              {selected.name}
            </h3>
            <p className="mt-1 text-sm text-cyan-300">
              {locale === "ar" ? selected.taglineAr : selected.taglineEn}
            </p>

            <div className="my-5 rounded-2xl border border-white/10 bg-slate-950/70 p-2">
              <Product3DShowcase
                slug={selected.slug}
                accentColor={selected.accentColor}
                interactive
              />
            </div>

            <p className="text-sm leading-relaxed text-slate-200">
              {locale === "ar" ? selected.overviewAr : selected.overviewEn}
            </p>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <h4 className="mb-2.5 flex items-center gap-2 font-display text-xs font-semibold tracking-widest text-cyan-300 uppercase">
                  <Layers className="h-4 w-4" /> Key Capabilities
                </h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  {selected.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-400" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="mb-2.5 flex items-center gap-2 font-display text-xs font-semibold tracking-widest text-violet-300 uppercase">
                  <Cpu className="h-4 w-4" /> Core Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selected.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-violet-400/25 bg-violet-500/10 px-3 py-1.5 font-mono text-xs text-violet-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-full border border-white/15 px-5 py-2.5 text-xs text-slate-300 hover:text-white"
              >
                Close
              </button>
              <Link
                href={`/book-consultation?category=${encodeURIComponent(selected.name)}`}
                className="rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-2.5 text-xs font-semibold text-slate-950"
              >
                {t.common.requestDemo}
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
