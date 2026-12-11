"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, MessageCircle, PhoneCall, ShieldCheck } from "lucide-react";
import { useVisionX } from "@/components/providers/VisionXProvider";

export function Footer() {
  const { t, locale, integrations, openAssistant } = useVisionX();

  const whatsappHref =
    integrations.whatsappConfigured && integrations.whatsappNumber
      ? `https://wa.me/${integrations.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
          "Hello VisionX Innovations, I would like to discuss a technology project."
        )}`
      : null;

  return (
    <footer className="relative mt-24 border-t border-white/10 bg-[#02040c]/90 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/visionx-logo.webp"
                alt="VisionX Innovations logo"
                width={64}
                height={64}
                className="h-12 w-12 rounded-full border border-cyan-400/40 object-cover shadow-[0_0_22px_rgba(0,212,255,0.2)]"
              />
              <div>
                <h3 className="font-display text-base font-bold tracking-wider text-white">
                  VISIONX INNOVATIONS
                </h3>
                <p className="text-xs text-cyan-300">{t.tagline}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              {locale === "ar"
                ? "شركة دولية متخصصة في الذكاء الاصطناعي، هندسة البرمجيات، والتقنيات الذكية وبناء المنتجات المستقبلية."
                : "International Artificial Intelligence, Software Engineering, and Smart Technology company architecting intelligent digital ecosystems."}
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <Mail className="h-4 w-4 text-cyan-400" />
              <a
                href="mailto:innovationvisionx@gmail.com"
                className="hover:text-cyan-300"
              >
                innovationvisionx@gmail.com
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-display text-xs font-semibold tracking-widest text-cyan-300 uppercase">
              {locale === "ar" ? "الأقسام والخدمات" : "Technology Divisions"}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/services/ai" className="hover:text-white">
                  Artificial Intelligence & Voice
                </Link>
              </li>
              <li>
                <Link href="/services/software" className="hover:text-white">
                  Web, SaaS & Enterprise Software
                </Link>
              </li>
              <li>
                <Link href="/services/mobile" className="hover:text-white">
                  Mobile Application Engineering
                </Link>
              </li>
              <li>
                <Link href="/services/smart-tech" className="hover:text-white">
                  Smart Technology & AR Lab
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white">
                  Products & Innovation Lab
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display text-xs font-semibold tracking-widest text-cyan-300 uppercase">
              {locale === "ar" ? "الشركة والبوابات" : "Company & Portals"}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/about" className="hover:text-white">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-white">
                  {t.nav.portfolio}
                </Link>
              </li>
              <li>
                <Link href="/process" className="hover:text-white">
                  {t.nav.process}
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white">
                  {t.nav.portal}
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white">
                  Admin Console
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="mb-4 font-display text-xs font-semibold tracking-widest text-cyan-300 uppercase">
              {locale === "ar" ? "قنوات التواصل المباشر" : "Direct Channels"}
            </h4>
            <Link
              href="/start-project"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-2.5 text-xs font-semibold text-slate-950"
            >
              {t.nav.startProject}
            </Link>
            <Link
              href="/book-consultation"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-2.5 text-xs font-medium text-cyan-200 hover:bg-cyan-500/20"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              {t.nav.bookCall}
            </Link>
            <button
              type="button"
              onClick={() => openAssistant("voice")}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-violet-400/35 bg-violet-500/10 px-4 py-2.5 text-xs font-medium text-violet-200 hover:bg-violet-500/20"
            >
              Voice AI Assistant
            </button>
            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-200 hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp Business
              </a>
            ) : (
              <Link
                href="/contact"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-[11px] text-slate-400 hover:text-slate-200"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp (Configure Business #)
              </Link>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-cyan-400" />
            <span>
              © {new Date().getFullYear()} VisionX Innovations. All rights reserved.
            </span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-slate-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-300">
              Terms & Conditions
            </Link>
            <Link href="/contact" className="hover:text-slate-300">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
