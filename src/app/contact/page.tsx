"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Mail,
  MessageCircle,
  PhoneCall,
  Send,
  Video,
} from "lucide-react";
import { GlassPanel3D } from "@/components/ui/GlassPanel3D";
import { VoiceMessageRecorder } from "@/components/communication/VoiceMessageRecorder";
import { useVisionX } from "@/components/providers/VisionXProvider";

export default function ContactPage() {
  const { integrations } = useVisionX();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentRef, setSentRef] = useState<string | null>(null);

  const whatsappHref =
    integrations.whatsappConfigured && integrations.whatsappNumber
      ? `https://wa.me/${integrations.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
          "Hello VisionX Innovations, I have an inquiry."
        )}`
      : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSentRef(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          subject,
          message,
          website_hp: honeypot,
        }),
      });
      const data = (await res.json()) as { referenceId?: string; error?: string };
      if (!res.ok) {
        setError(data.error || "Failed to send message.");
      } else {
        setSentRef(data.referenceId || "LOGGED");
        setSubject("");
        setMessage("");
      }
    } catch {
      setError("Network error submitting inquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6">
      <div className="text-center">
        <span className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase">
          GLOBAL COMMUNICATION CHANNELS
        </span>
        <h1 className="vx-text-gradient mt-2 font-display text-3xl font-bold sm:text-5xl">
          Connect with VisionX Innovations
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300">
          Reach our engineering and consulting teams via direct business email, structured inquiry form, recorded voice message, or scheduled consultation.
        </p>
      </div>

      {/* Quick Contact Channels */}
      <div className="grid gap-4 md:grid-cols-4">
        <a
          href="mailto:innovationvisionx@gmail.com"
          className="vx-glass vx-glass-hover rounded-2xl p-5"
        >
          <Mail className="h-6 w-6 text-cyan-300" />
          <p className="mt-3 font-display text-sm font-bold text-white">
            Official Email
          </p>
          <p className="mt-1 truncate text-xs text-cyan-300">
            innovationvisionx@gmail.com
          </p>
        </a>

        <Link
          href="/book-consultation?type=VOICE_CALL"
          className="vx-glass vx-glass-hover rounded-2xl p-5"
        >
          <PhoneCall className="h-6 w-6 text-violet-300" />
          <p className="mt-3 font-display text-sm font-bold text-white">
            Voice Call Booking
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Select timezone & date
          </p>
        </Link>

        <Link
          href="/book-consultation?type=VIDEO_CALL"
          className="vx-glass vx-glass-hover rounded-2xl p-5"
        >
          <Video className="h-6 w-6 text-sky-300" />
          <p className="mt-3 font-display text-sm font-bold text-white">
            Video Consultation
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Google Meet or Zoom session
          </p>
        </Link>

        {whatsappHref ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="vx-glass vx-glass-hover rounded-2xl border border-emerald-400/30 p-5"
          >
            <MessageCircle className="h-6 w-6 text-emerald-300" />
            <p className="mt-3 font-display text-sm font-bold text-white">
              WhatsApp Business
            </p>
            <p className="mt-1 text-xs text-emerald-300">
              Start verified chat
            </p>
          </a>
        ) : (
          <div className="vx-glass rounded-2xl border border-white/10 p-5">
            <MessageCircle className="h-6 w-6 text-slate-400" />
            <p className="mt-3 font-display text-sm font-bold text-white">
              WhatsApp Business
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Configurable in `.env` (`NEXT_PUBLIC_WHATSAPP_NUMBER`) or Admin Settings once verified.
            </p>
          </div>
        )}
      </div>

      {/* Contact Form & Voice Message */}
      <div className="grid gap-8 lg:grid-cols-2">
        <GlassPanel3D className="p-6 sm:p-8">
          <span className="font-mono text-[11px] tracking-widest text-cyan-300 uppercase">
            Email & Ticket Dispatch
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-white">
            Send a Direct Inquiry
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Confirmation and project notifications are sent to you and{" "}
            <span className="text-cyan-300">innovationvisionx@gmail.com</span>.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <input
              type="text"
              tabIndex={-1}
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Full Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
              />
              <input
                type="email"
                required
                placeholder="Business Email *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
              />
              <input
                type="text"
                placeholder="Phone (Optional)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
              />
              <input
                type="text"
                placeholder="Company (Optional)"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
              />
            </div>
            <input
              type="text"
              required
              placeholder="Inquiry Subject *"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
            />
            <textarea
              rows={5}
              required
              placeholder="Tell us about your project, goals, or question... *"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
            />

            {error && (
              <p className="rounded-xl border border-rose-400/35 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-200">
                {error}
              </p>
            )}
            {sentRef && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>
                  Inquiry received! Reference ID:{" "}
                  <strong className="font-mono">{sentRef}</strong>
                </span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 py-3 text-xs font-bold text-slate-950 transition hover:brightness-110 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              {submitting ? "Sending Inquiry..." : "Send Inquiry"}
            </button>
          </form>
        </GlassPanel3D>

        <div id="voicemail">
          <VoiceMessageRecorder />
        </div>
      </div>
    </div>
  );
}
