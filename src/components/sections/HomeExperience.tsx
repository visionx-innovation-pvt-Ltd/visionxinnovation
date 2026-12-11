"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowUpRight,
  Bot,
  ChevronDown,
  Compass,
  Cpu,
  Globe2,
  Layers,
  Mail,
  Mic,
  PhoneCall,
  Rocket,
  ShieldCheck,
  Sparkles,
  Video,
} from "lucide-react";
import { useVisionX } from "@/components/providers/VisionXProvider";
import { HeroCoreScene } from "@/components/three/HeroCoreScene";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GlassPanel3D } from "@/components/ui/GlassPanel3D";
import { ServiceInteractiveBento } from "@/components/sections/ServiceInteractiveBento";
import { InnovationLabShowcase } from "@/components/sections/InnovationLabShowcase";
import { FAQS, PROCESS_STAGES } from "@/lib/visionx-data";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface VerifiedTestimonial {
  id: string;
  authorName: string;
  authorRole: string;
  company: string;
  quoteEn: string;
  quoteAr: string;
}

export function HomeExperience({
  verifiedTestimonials = [],
}: {
  verifiedTestimonials?: VerifiedTestimonial[];
}) {
  const { t, locale, openAssistant, reducedMotion } = useVisionX();
  const heroRef = useRef<HTMLElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".vx-hero-stagger", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
      });
    }, heroRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div className="relative overflow-hidden">
      {/* 1. CINEMATIC 3D HERO SECTION */}
      <section
        ref={heroRef}
        className="relative -mt-20 flex min-h-screen items-center justify-center overflow-hidden px-4 pt-24 pb-16 sm:px-6"
      >
        <div className="vx-grid-overlay pointer-events-none absolute inset-0 opacity-60" />
        <HeroCoreScene />

        {/* Subtle ambient vignette for crisp text readability */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#030612]/40 via-transparent to-[#030612]" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="vx-hero-stagger inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-4 py-1.5 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
            <span className="font-mono text-[11px] font-medium tracking-[0.22em] text-cyan-200 uppercase">
              {t.hero.badge}
            </span>
          </div>

          <h1 className="vx-hero-stagger vx-text-gradient mt-7 font-display text-4xl leading-[1.06] font-bold tracking-tight sm:text-6xl lg:text-7xl">
            {t.hero.headline}
          </h1>

          <p className="vx-hero-stagger mx-auto mt-6 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {t.hero.supporting}
          </p>

          <p className="vx-hero-stagger mt-3 font-mono text-xs tracking-[0.28em] text-violet-300 uppercase">
            {t.tagline}
          </p>

          <div className="vx-hero-stagger mt-9 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton href="#technologies" variant="primary">
              <Cpu className="h-4 w-4" />
              {t.hero.ctaExplore}
            </MagneticButton>
            <MagneticButton href="/start-project" variant="secondary">
              <Rocket className="h-4 w-4" />
              {t.hero.ctaStart}
            </MagneticButton>
            <MagneticButton
              onClick={() => openAssistant("chat")}
              variant="violet"
            >
              <Bot className="h-4 w-4" />
              {t.hero.ctaAi}
            </MagneticButton>
          </div>

          {/* Glass Telemetry Bar */}
          <div className="vx-hero-stagger vx-glass mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-4 rounded-2xl p-4 sm:grid-cols-4">
            {[
              { label: "AI & Neural Lab", value: "LLM · Vision · Voice" },
              { label: "Software Division", value: "Web · SaaS · ERP" },
              { label: "Spatial & AR", value: "Smart Glasses · IoT" },
              { label: "Global Standards", value: "EN · AR (RTL) · Multi-Currency" },
            ].map((item) => (
              <div key={item.label} className="text-left">
                <p className="font-mono text-[10px] tracking-wider text-cyan-300 uppercase">
                  {item.label}
                </p>
                <p className="mt-1 text-xs font-semibold text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <a
            href="#technologies"
            className="mt-10 inline-flex flex-col items-center gap-1.5 text-xs text-slate-400 transition hover:text-cyan-300"
          >
            <span className="font-mono text-[10px] tracking-widest uppercase">
              {t.hero.scrollCue}
            </span>
            <ArrowDown className="h-4 w-4 animate-bounce text-cyan-400" />
          </a>
        </div>
      </section>

      {/* 2. COMPLETE TECHNOLOGY SERVICES */}
      <section
        id="technologies"
        className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6"
      >
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase">
              01 · ENGINEERING DIVISIONS
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
              {t.sections.servicesTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
              {t.sections.servicesSubtitle}
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
          >
            View All Service Pages <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <ServiceInteractiveBento />
      </section>

      {/* 3. PRODUCTS & INNOVATION LAB */}
      <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-violet-400 uppercase">
              02 · VISIONX INNOVATION LAB
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
              {t.sections.productsTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
              {t.sections.productsSubtitle}
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 hover:text-violet-200"
          >
            Enter Full Innovation Lab <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <InnovationLabShowcase />
      </section>

      {/* 4. DEVELOPMENT ARCHITECTURE & PROCESS */}
      <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mb-12 text-center">
          <span className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase">
            03 · PRECISION EXECUTION
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
            {t.sections.processTitle}
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STAGES.map((stage, i) => (
            <GlassPanel3D
              key={stage.step}
              glowColor={i % 2 === 0 ? "rgba(0,212,255,0.2)" : "rgba(139,92,246,0.2)"}
              className="p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-2xl font-bold text-cyan-400">
                  {stage.step}
                </span>
                <Layers className="h-5 w-5 text-violet-300" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-white">
                {locale === "ar" ? stage.titleAr : stage.titleEn}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {locale === "ar" ? stage.descAr : stage.descEn}
              </p>
            </GlassPanel3D>
          ))}
        </div>
      </section>

      {/* 5. VISION, MISSION & GLOBAL ENTERPRISE TRUST */}
      <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12">
          <GlassPanel3D className="p-8 lg:col-span-7">
            <span className="font-mono text-xs tracking-widest text-cyan-300 uppercase">
              04 · ABOUT VISIONX INNOVATIONS
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white">
              {t.sections.trustTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              VisionX Innovations operates at the convergence of Applied Artificial Intelligence, Enterprise Software Architecture, and Spatial Computing. We partner with forward-looking organizations to replace fragmented workflows with cohesive, secure, intelligent systems.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/5 p-4">
                <Compass className="h-5 w-5 text-cyan-300" />
                <h3 className="mt-2 font-display text-sm font-bold text-white">
                  Our Mission
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Empower organizations and individuals with transparent, high-reliability AI and software ecosystems engineered to international standards.
                </p>
              </div>
              <div className="rounded-2xl border border-violet-400/20 bg-violet-500/5 p-4">
                <ShieldCheck className="h-5 w-5 text-violet-300" />
                <h3 className="mt-2 font-display text-sm font-bold text-white">
                  Our Vision
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Pioneer human-centric intelligent reality where spatial hardware, bilingual AI, and cloud software amplify human capability.
                </p>
              </div>
            </div>
          </GlassPanel3D>

          <GlassPanel3D glowColor="rgba(139,92,246,0.22)" className="flex flex-col justify-between p-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-violet-300 uppercase">
                <Globe2 className="h-4 w-4" />
                International Reach & Standards
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold text-white">
                Built for Global Enterprise Delivery
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-300">
                Seamless bilingual English & Arabic (RTL) systems, multi-currency project scoping (USD, SAR, AED, INR), and dedicated engineering communication across time zones.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
                {[
                  "Middle East & GCC",
                  "India & APAC",
                  "Europe & UK",
                  "North America",
                ].map((region) => (
                  <div
                    key={region}
                    className="rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2.5 text-slate-200"
                  >
                    {region}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
              >
                Explore Leadership & Architecture Philosophy
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </GlassPanel3D>
        </div>

        {/* Verified Testimonials (Rendered strictly only when verified entries exist in DB) */}
        {verifiedTestimonials.length > 0 && (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {verifiedTestimonials.map((item) => (
              <GlassPanel3D key={item.id} className="p-6">
                <span className="font-mono text-[10px] text-emerald-300 uppercase">
                  Verified Client Review
                </span>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  “{locale === "ar" ? item.quoteAr : item.quoteEn}”
                </p>
                <div className="mt-4 border-t border-white/10 pt-3 text-xs">
                  <p className="font-semibold text-white">{item.authorName}</p>
                  <p className="text-slate-400">
                    {item.authorRole} · {item.company}
                  </p>
                </div>
              </GlassPanel3D>
            ))}
          </div>
        )}
      </section>

      {/* 6. MULTI-CHANNEL COMMUNICATION MATRIX */}
      <section className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/book-consultation?type=VOICE_CALL"
            className="vx-glass vx-glass-hover flex items-center gap-4 rounded-2xl p-5"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
              <PhoneCall className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white">
                Voice Consultation
              </p>
              <p className="text-xs text-slate-400">Schedule international call</p>
            </div>
          </Link>

          <Link
            href="/book-consultation?type=VIDEO_CALL"
            className="vx-glass vx-glass-hover flex items-center gap-4 rounded-2xl p-5"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
              <Video className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white">
                Video Consultation
              </p>
              <p className="text-xs text-slate-400">Google Meet / Zoom ready</p>
            </div>
          </Link>

          <Link
            href="/contact#voicemail"
            className="vx-glass vx-glass-hover flex items-center gap-4 rounded-2xl p-5"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-fuchsia-500/15 text-fuchsia-300">
              <Mic className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white">
                Send Voice Message
              </p>
              <p className="text-xs text-slate-400">Record directly in browser</p>
            </div>
          </Link>

          <a
            href="mailto:innovationvisionx@gmail.com"
            className="vx-glass vx-glass-hover flex items-center gap-4 rounded-2xl p-5"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white">
                Direct Business Email
              </p>
              <p className="truncate text-xs text-slate-400">
                innovationvisionx@gmail.com
              </p>
            </div>
          </a>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section className="relative mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <div className="mb-10 text-center">
          <span className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase">
            05 · CLARITY & GOVERNANCE
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            {t.sections.faqTitle}
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.qEn} className="vx-glass overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                >
                  <span className="font-display text-sm font-semibold text-white sm:text-base">
                    {locale === "ar" ? faq.qAr : faq.qEn}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-cyan-300 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="border-t border-white/10 px-6 py-4 text-xs leading-relaxed text-slate-300 sm:text-sm"
                  >
                    {locale === "ar" ? faq.aAr : faq.aEn}
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. FINAL CINEMATIC CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <GlassPanel3D
          glowColor="rgba(0, 212, 255, 0.28)"
          className="border border-cyan-400/30 p-8 text-center sm:p-14"
        >
          <h2 className="vx-text-gradient font-display text-3xl font-bold sm:text-5xl">
            {t.sections.ctaTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-300 sm:text-base">
            {t.sections.ctaSubtitle}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <MagneticButton href="/start-project" variant="primary">
              Launch 6-Step Project Wizard
            </MagneticButton>
            <MagneticButton href="/book-consultation" variant="secondary">
              Book Voice or Video Call
            </MagneticButton>
            <MagneticButton
              onClick={() => openAssistant("voice")}
              variant="violet"
            >
              Talk with Voice AI
            </MagneticButton>
          </div>
        </GlassPanel3D>
      </section>
    </div>
  );
}
