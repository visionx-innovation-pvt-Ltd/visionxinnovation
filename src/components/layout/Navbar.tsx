"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  ChevronDown,
  Globe,
  Menu,
  Shield,
  Sparkles,
  User,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useVisionX } from "@/components/providers/VisionXProvider";
import { soundEngine } from "@/lib/sound";

export function Navbar() {
  const pathname = usePathname();
  const {
    t,
    locale,
    toggleLocale,
    soundEnabled,
    toggleSound,
    reducedMotion,
    toggleReducedMotion,
    openAssistant,
    user,
  } = useVisionX();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesHover, setServicesHover] = useState(false);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/products", label: t.nav.products },
    { href: "/portfolio", label: t.nav.portfolio },
    { href: "/process", label: t.nav.process },
    { href: "/contact", label: t.nav.contact },
  ];

  const serviceSubLinks = [
    {
      href: "/services",
      label: locale === "ar" ? "جميع التقنيات والخدمات" : "All 7 Technology Divisions",
    },
    {
      href: "/services/ai",
      label: locale === "ar" ? "الذكاء الاصطناعي والروبوتات" : "Artificial Intelligence & Voice",
    },
    {
      href: "/services/software",
      label: locale === "ar" ? "هندسة البرمجيات والويب" : "Software, Web & Transformation",
    },
    {
      href: "/services/mobile",
      label: locale === "ar" ? "تطبيقات الجوال" : "Mobile App Development",
    },
    {
      href: "/services/smart-tech",
      label: locale === "ar" ? "التقنيات الذكية والواقع المعزز" : "Smart Technology & AR",
    },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <div className="vx-glass mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-2.5">
        {/* Brand */}
        <Link
          href="/"
          onClick={() => soundEngine.playClick()}
          className="flex items-center gap-3"
        >
          <Image
            src="/visionx-logo.webp"
            alt="VisionX Innovations logo"
            width={48}
            height={48}
            priority
            className="h-10 w-10 rounded-full border border-cyan-400/40 object-cover shadow-[0_0_24px_rgba(0,212,255,0.25)]"
          />
          <div className="hidden sm:block">
            <p className="font-display text-sm font-bold tracking-[0.14em] text-white">
              VISIONX
            </p>
            <p className="text-[10px] tracking-widest text-cyan-300/80 uppercase">
              INNOVATIONS
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              pathname === "/"
                ? "bg-cyan-500/15 text-cyan-300"
                : "text-slate-300 hover:text-white"
            }`}
          >
            {t.nav.home}
          </Link>

          <Link
            href="/about"
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              pathname === "/about"
                ? "bg-cyan-500/15 text-cyan-300"
                : "text-slate-300 hover:text-white"
            }`}
          >
            {t.nav.about}
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setServicesHover(true)}
            onMouseLeave={() => setServicesHover(false)}
          >
            <Link
              href="/services"
              className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                pathname.startsWith("/services")
                  ? "bg-cyan-500/15 text-cyan-300"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {t.nav.services}
              <ChevronDown className="h-3.5 w-3.5" />
            </Link>
            {servicesHover && (
              <div className="vx-glass absolute top-full left-0 mt-2 w-64 rounded-xl p-2 shadow-2xl">
                {serviceSubLinks.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className="block rounded-lg px-3 py-2 text-xs text-slate-200 transition hover:bg-cyan-500/15 hover:text-cyan-300"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {navLinks.slice(2).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                pathname === item.href
                  ? "bg-cyan-500/15 text-cyan-300"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Controls & Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            title="Switch English / Arabic"
            className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-300"
          >
            <Globe className="h-3.5 w-3.5 text-cyan-400" />
            <span>{t.controls.langToggle}</span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            title={soundEnabled ? t.controls.soundOn : t.controls.soundOff}
            aria-label={soundEnabled ? t.controls.soundOn : t.controls.soundOff}
            className={`hidden rounded-lg border p-1.5 transition sm:flex ${
              soundEnabled
                ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-300"
                : "border-white/10 bg-white/5 text-slate-400 hover:text-white"
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleReducedMotion}
            title={
              reducedMotion ? t.controls.motionReduced : t.controls.motionFull
            }
            className={`hidden items-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] transition md:flex ${
              reducedMotion
                ? "border-amber-400/40 bg-amber-500/10 text-amber-300"
                : "border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/40"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{reducedMotion ? "2D" : "3D"}</span>
          </button>

          <button
            type="button"
            onClick={() => openAssistant("chat")}
            className="hidden items-center gap-1.5 rounded-full border border-violet-400/40 bg-violet-500/15 px-3 py-1.5 text-xs font-medium text-violet-200 transition hover:bg-violet-500/25 sm:flex"
          >
            <Bot className="h-3.5 w-3.5 text-violet-300" />
            <span>AI</span>
          </button>

          {user ? (
            <Link
              href={user.role === "ADMIN" ? "/admin" : "/dashboard"}
              className="hidden items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-200 transition hover:bg-cyan-500/20 sm:flex"
            >
              {user.role === "ADMIN" ? (
                <Shield className="h-3.5 w-3.5" />
              ) : (
                <User className="h-3.5 w-3.5" />
              )}
              <span>{user.role === "ADMIN" ? t.nav.admin : t.nav.portal}</span>
            </Link>
          ) : (
            <Link
              href="/login"
              className="hidden rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-slate-200 transition hover:border-cyan-400/40 sm:inline-block"
            >
              {t.nav.login}
            </Link>
          )}

          <Link
            href="/start-project"
            className="hidden rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 shadow-[0_0_20px_rgba(0,212,255,0.35)] transition hover:brightness-110 sm:inline-block"
          >
            {t.nav.startProject}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle Menu"
            className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-200 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="vx-glass mx-auto mt-2 max-w-7xl rounded-2xl p-4 lg:hidden">
          <div className="grid gap-1.5">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-cyan-500/15"
              >
                {item.label}
              </Link>
            ))}
            <div className="my-1 border-t border-white/10 pt-2">
              <p className="px-3 pb-1 text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
                {t.nav.services}
              </p>
              {serviceSubLinks.map((sub) => (
                <Link
                  key={sub.href}
                  href={sub.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-1.5 text-xs text-slate-300 hover:bg-cyan-500/15"
                >
                  {sub.label}
                </Link>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-2 border-t border-white/10 pt-3">
              <Link
                href="/start-project"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-full bg-cyan-400 px-4 py-2 text-center text-xs font-semibold text-slate-950"
              >
                {t.nav.startProject}
              </Link>
              <Link
                href="/book-consultation"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-full border border-cyan-400/40 px-4 py-2 text-center text-xs text-cyan-200"
              >
                {t.nav.bookCall}
              </Link>
              <Link
                href={user ? (user.role === "ADMIN" ? "/admin" : "/dashboard") : "/login"}
                onClick={() => setMobileOpen(false)}
                className="w-full rounded-full border border-white/15 px-4 py-2 text-center text-xs text-slate-200"
              >
                {user ? t.nav.portal : t.nav.login}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
