import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, Cpu, Globe2, Layers, ShieldCheck, Users } from "lucide-react";
import { GlassPanel3D } from "@/components/ui/GlassPanel3D";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about VisionX Innovations — our mission, vision, innovation philosophy, global reach, and engineering divisions.",
};

export default function AboutPage() {
  const divisions = [
    {
      name: "AI & Neural Systems Lab",
      focus: "Generative AI, Autonomous Agents, NLP (EN/AR), Computer Vision & Speech",
    },
    {
      name: "Enterprise Cloud & SaaS Engineering",
      focus: "Next.js, TypeScript, Distributed APIs, CRM/ERP Systems & E-Commerce",
    },
    {
      name: "Mobile & Spatial Computing Division",
      focus: "iOS, Android, Flutter, Augmented Reality, Smart Glasses & IoT Hubs",
    },
    {
      name: "Design Systems & Security Governance",
      focus: "Futuristic UI/UX, 3D Interfaces, RBAC, Privacy & International SEO",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6">
      <div className="text-center">
        <span className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase">
          ABOUT VISIONX INNOVATIONS
        </span>
        <h1 className="vx-text-gradient mt-3 font-display text-3xl font-bold sm:text-5xl">
          Empowering Vision. Enhancing Reality.
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          VisionX Innovations is an international Artificial Intelligence, Software Engineering, and Smart Technology company dedicated to building intelligent digital systems, enterprise automation, and next-generation hardware-software products.
        </p>
      </div>

      <GlassPanel3D glowColor="rgba(0,212,255,0.2)" className="overflow-hidden p-0">
        <div className="grid items-center lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[420px] overflow-hidden sm:min-h-[540px]">
            <Image
              src="/visionx-founder.webp"
              alt="Jebin C, founder of VisionX Innovations"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-top"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030612]/75 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#030612]/35" />
            <span className="absolute bottom-5 left-5 rounded-full border border-cyan-300/30 bg-[#030612]/65 px-4 py-2 font-mono text-[10px] tracking-[0.2em] text-cyan-100 uppercase backdrop-blur-md">
              Founder · VisionX Innovations
            </span>
          </div>
          <div className="p-7 sm:p-10 lg:p-12">
            <span className="font-mono text-xs tracking-[0.25em] text-cyan-300 uppercase">
              A NOTE FROM THE FOUNDER
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Jebin C
            </h2>
            <p className="mt-2 text-sm font-medium text-violet-200">
              Founder, VisionX Innovations
            </p>
            <p className="mt-6 text-sm leading-7 text-slate-300">
              I started VisionX Innovations with a simple belief: technology should help people see new possibilities and turn them into useful, real-world experiences. Our work brings together artificial intelligence, software engineering, and smart technology to make that vision practical.
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              We build with curiosity, care, and a commitment to keep learning. Every idea begins with listening, then moves through thoughtful design and engineering toward technology that makes a meaningful difference.
            </p>
            <Link
              href="https://jebin-c-visionx-innovation.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-cyan-300/35 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:border-cyan-200/70 hover:bg-cyan-400/20"
            >
              Explore the Founder’s Website <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </GlassPanel3D>

      {/* Mission, Vision, Innovation Philosophy */}
      <div className="grid gap-6 md:grid-cols-3">
        <GlassPanel3D className="p-7">
          <Compass className="h-7 w-7 text-cyan-300" />
          <h2 className="mt-4 font-display text-xl font-bold text-white">
            Our Mission
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Deliver production-grade AI and software platforms that eliminate operational friction, uphold strict security standards, and unlock measurable growth for global enterprises.
          </p>
        </GlassPanel3D>

        <GlassPanel3D glowColor="rgba(139,92,246,0.22)" className="p-7">
          <Cpu className="h-7 w-7 text-violet-300" />
          <h2 className="mt-4 font-display text-xl font-bold text-white">
            Our Vision
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Shape a human-centric technological future where ambient AI, spatial computing, and multilingual interfaces seamlessly enhance everyday life and enterprise execution.
          </p>
        </GlassPanel3D>

        <GlassPanel3D glowColor="rgba(16,185,129,0.2)" className="p-7">
          <ShieldCheck className="h-7 w-7 text-emerald-300" />
          <h2 className="mt-4 font-display text-xl font-bold text-white">
            Innovation Philosophy
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Engineering honesty first: real architectures over superficial hype, transparent product lifecycle labels, and measurable performance across desktop and mobile.
          </p>
        </GlassPanel3D>
      </div>

      {/* Multidisciplinary Team & Engineering Divisions */}
      <GlassPanel3D className="p-8 sm:p-10">
        <div className="flex items-center gap-2 font-mono text-xs text-cyan-300 uppercase">
          <Users className="h-4 w-4" />
          OUR ENGINEERING TEAM & DIVISIONS
        </div>
        <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
          Cross-Functional Specialists Built Around Your System
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-slate-300">
          Every VisionX project is staffed by specialists across four integrated engineering units rather than isolated contractors.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {divisions.map((d) => (
            <div
              key={d.name}
              className="rounded-2xl border border-white/10 bg-slate-950/60 p-5"
            >
              <Layers className="h-5 w-5 text-cyan-400" />
              <h3 className="mt-3 font-display text-base font-bold text-white">
                {d.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {d.focus}
              </p>
            </div>
          ))}
        </div>
      </GlassPanel3D>

      {/* Global Reach */}
      <GlassPanel3D glowColor="rgba(139,92,246,0.2)" className="p-8 sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-violet-300 uppercase">
              <Globe2 className="h-4 w-4" />
              GLOBAL REACH
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              International Delivery Across Time Zones & Languages
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              We support international engagements across the GCC & Middle East, India, Europe, and North America—with native English and Arabic (RTL) experiences and multi-currency scoping (USD, SAR, AED, INR).
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <MagneticButton href="/start-project" variant="primary">
                Start Your Project
              </MagneticButton>
              <Link
                href="/book-consultation"
                className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-xs font-semibold text-white hover:border-cyan-400/50"
              >
                Book Consultation
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            {[
              { region: "Middle East & GCC", detail: "Arabic RTL & SAR / AED Scoping" },
              { region: "India & APAC", detail: "R&D Engineering & INR Support" },
              { region: "Europe & UK", detail: "Privacy-First GDPR Architecture" },
              { region: "North America", detail: "Enterprise SaaS & USD Scoping" },
            ].map((item) => (
              <div
                key={item.region}
                className="rounded-2xl border border-white/10 bg-slate-950/65 p-4"
              >
                <p className="font-display font-bold text-cyan-300">
                  {item.region}
                </p>
                <p className="mt-1 text-slate-400">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </GlassPanel3D>
    </div>
  );
}
