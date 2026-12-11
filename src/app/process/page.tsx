import type { Metadata } from "next";
import { PROCESS_STAGES } from "@/lib/visionx-data";
import { GlassPanel3D } from "@/components/ui/GlassPanel3D";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Lock, ShieldCheck, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Engineering Process",
  description:
    "How VisionX Innovations designs, builds, hardens, and launches enterprise AI and software systems.",
};

export default function ProcessPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6">
      <div className="text-center">
        <span className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase">
          ENGINEERING LIFECYCLE
        </span>
        <h1 className="vx-text-gradient mt-2 font-display text-3xl font-bold sm:text-5xl">
          Our Development Process
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300">
          Structured, transparent execution from architectural discovery to hardened global deployment.
        </p>
      </div>

      <div className="space-y-6">
        {PROCESS_STAGES.map((stage, i) => (
          <GlassPanel3D
            key={stage.step}
            glowColor={i % 2 === 0 ? "rgba(0,212,255,0.22)" : "rgba(139,92,246,0.22)"}
            className="p-6 sm:p-8"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/35 bg-cyan-500/15 font-mono text-xl font-bold text-cyan-300">
                  {stage.step}
                </span>
                <div>
                  <h2 className="font-display text-xl font-bold text-white">
                    {stage.titleEn}
                  </h2>
                  <p className="mt-1 max-w-2xl text-sm text-slate-300">
                    {stage.descEn}
                  </p>
                </div>
              </div>
            </div>
          </GlassPanel3D>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <GlassPanel3D className="p-6">
          <Lock className="h-6 w-6 text-cyan-300" />
          <h3 className="mt-3 font-display text-base font-bold text-white">
            Security & Validation First
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Zod schema validation, RBAC session checks, rate limiting, and encrypted credential storage on every endpoint.
          </p>
        </GlassPanel3D>
        <GlassPanel3D className="p-6">
          <Zap className="h-6 w-6 text-violet-300" />
          <h3 className="mt-3 font-display text-base font-bold text-white">
            Performance & Mobile Parity
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Capped WebGL pixel ratios, reduced-motion accessibility, and responsive layouts across desktop and mobile.
          </p>
        </GlassPanel3D>
        <GlassPanel3D className="p-6">
          <ShieldCheck className="h-6 w-6 text-emerald-300" />
          <h3 className="mt-3 font-display text-base font-bold text-white">
            Portal Transparency
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Track milestones, documents, quotations, and team messages directly through your VisionX Client Portal.
          </p>
        </GlassPanel3D>
      </div>

      <div className="text-center">
        <MagneticButton href="/start-project" variant="primary">
          Begin Step 01 · Configure Your Project
        </MagneticButton>
      </div>
    </div>
  );
}
