"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Calendar, CheckCircle2, PhoneCall, Video } from "lucide-react";
import { GlassPanel3D } from "@/components/ui/GlassPanel3D";
import { VoiceMessageRecorder } from "@/components/communication/VoiceMessageRecorder";
import { WIZARD_SERVICES } from "@/lib/visionx-data";
import { useVisionX } from "@/components/providers/VisionXProvider";

function BookConsultationInner() {
  const searchParams = useSearchParams();
  const { integrations, user } = useVisionX();

  const [type, setType] = useState<"VOICE_CALL" | "VIDEO_CALL">("VIDEO_CALL");
  const [meetingPlatform, setMeetingPlatform] = useState<"GOOGLE_MEET" | "ZOOM">(
    "GOOGLE_MEET"
  );
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("11:00");
  const [timeZone, setTimeZone] = useState("UTC+04:00 (Dubai / GST)");
  const [projectCategory, setProjectCategory] = useState<string>(
    WIZARD_SERVICES[0]
  );
  const [purpose, setPurpose] = useState("");
  const [additionalRequirements, setAdditionalRequirements] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [bookingResult, setBookingResult] = useState<{
    referenceId: string;
    integrationNote: string;
    meetingLink: string | null;
    emailStatus: string;
  } | null>(null);

  useEffect(() => {
    // Apply URL-driven defaults when navigation changes the query parameters.
    const tParam = searchParams.get("type");
    if (tParam === "VOICE_CALL" || tParam === "VIDEO_CALL") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setType(tParam);
    }
    const catParam = searchParams.get("category");
    if (catParam) setProjectCategory(catParam);
  }, [searchParams]);

  useEffect(() => {
    if (user) {
      // Prefill only blank fields, preserving anything the customer entered.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFullName((p) => p || user.name);
      setEmail((p) => p || user.email);
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          meetingPlatform: type === "VIDEO_CALL" ? meetingPlatform : "PHONE",
          fullName,
          email,
          phone,
          country,
          preferredDate,
          preferredTime,
          timeZone,
          projectCategory,
          purpose,
          additionalRequirements,
          website_hp: honeypot,
        }),
      });
      const data = (await res.json()) as {
        referenceId?: string;
        integrationNote?: string;
        booking?: { meetingLink?: string | null };
        emailStatus?: string;
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || "Failed to book consultation.");
      } else {
        setBookingResult({
          referenceId: data.referenceId || "",
          integrationNote: data.integrationNote || "",
          meetingLink: data.booking?.meetingLink || null,
          emailStatus: data.emailStatus || "",
        });
      }
    } catch {
      setError("Network error scheduling consultation.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6">
      <div className="text-center">
        <span className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase">
          EXECUTIVE CONSULTATION SCHEDULER
        </span>
        <h1 className="vx-text-gradient mt-2 font-display text-3xl font-bold sm:text-5xl">
          Book a Voice or Video Consultation
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300">
          Connect directly with VisionX engineering architects via scheduled voice call, Google Meet/Zoom video session, or send an instant recorded voice message.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <GlassPanel3D className="p-6 sm:p-8 lg:col-span-7">
          {bookingResult ? (
            <div className="space-y-4 py-6 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
              <h2 className="font-display text-2xl font-bold text-white">
                Consultation Scheduled
              </h2>
              <p className="font-mono text-lg text-cyan-300">
                Reference: {bookingResult.referenceId}
              </p>
              <p className="text-sm text-slate-300">
                {bookingResult.integrationNote}
              </p>
              {bookingResult.meetingLink && (
                <a
                  href={bookingResult.meetingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-full bg-cyan-400 px-6 py-2.5 text-xs font-semibold text-slate-950"
                >
                  Open Live Meeting Link
                </a>
              )}
              <div>
                <button
                  type="button"
                  onClick={() => setBookingResult(null)}
                  className="mt-4 text-xs text-cyan-300 underline"
                >
                  Schedule Another Consultation
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                tabIndex={-1}
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              {/* Mode Selector */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setType("VOICE_CALL")}
                  className={`flex items-center justify-center gap-2 rounded-2xl border py-3.5 text-xs font-semibold transition ${
                    type === "VOICE_CALL"
                      ? "border-cyan-400 bg-cyan-500/20 text-cyan-200"
                      : "border-white/10 bg-slate-950/60 text-slate-300"
                  }`}
                >
                  <PhoneCall className="h-4 w-4" />
                  Voice Call Booking
                </button>
                <button
                  type="button"
                  onClick={() => setType("VIDEO_CALL")}
                  className={`flex items-center justify-center gap-2 rounded-2xl border py-3.5 text-xs font-semibold transition ${
                    type === "VIDEO_CALL"
                      ? "border-violet-400 bg-violet-500/20 text-violet-200"
                      : "border-white/10 bg-slate-950/60 text-slate-300"
                  }`}
                >
                  <Video className="h-4 w-4" />
                  Video Call Booking
                </button>
              </div>

              {type === "VIDEO_CALL" && (
                <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                  <p className="mb-2 text-xs font-medium text-slate-300">
                    Preferred Video Platform
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setMeetingPlatform("GOOGLE_MEET")}
                      className={`rounded-xl border px-4 py-2 text-xs font-semibold ${
                        meetingPlatform === "GOOGLE_MEET"
                          ? "border-cyan-400 bg-cyan-500/15 text-cyan-200"
                          : "border-white/10 text-slate-300"
                      }`}
                    >
                      Google Meet{" "}
                      {integrations.googleMeetConfigured
                        ? "(Auto-Link Active)"
                        : "(Team Dispatch)"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setMeetingPlatform("ZOOM")}
                      className={`rounded-xl border px-4 py-2 text-xs font-semibold ${
                        meetingPlatform === "ZOOM"
                          ? "border-violet-400 bg-violet-500/15 text-violet-200"
                          : "border-white/10 text-slate-300"
                      }`}
                    >
                      Zoom{" "}
                      {integrations.zoomConfigured
                        ? "(Auto-Link Active)"
                        : "(Team Dispatch)"}
                    </button>
                  </div>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address *"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
                />
                <input
                  type="text"
                  required
                  placeholder="Phone with Country Code (e.g. +971...) *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
                />
                <input
                  type="text"
                  required
                  placeholder="Country *"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
                />
                <div>
                  <label className="mb-1 block text-[11px] text-slate-400">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-slate-400">
                    Preferred Time *
                  </label>
                  <input
                    type="time"
                    required
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
                  />
                </div>
                <select
                  value={timeZone}
                  onChange={(e) => setTimeZone(e.target.value)}
                  className="rounded-xl border border-white/15 bg-slate-950/90 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
                >
                  <option value="UTC+04:00 (Dubai / GST)">UTC+04:00 (Dubai / GST)</option>
                  <option value="UTC+03:00 (Riyadh / AST)">UTC+03:00 (Riyadh / AST)</option>
                  <option value="UTC+05:30 (India / IST)">UTC+05:30 (India / IST)</option>
                  <option value="UTC+00:00 (London / GMT)">UTC+00:00 (London / GMT)</option>
                  <option value="UTC-05:00 (New York / EST)">UTC-05:00 (New York / EST)</option>
                </select>
                <input
                  type="text"
                  required
                  placeholder="Project / Product Category *"
                  value={projectCategory}
                  onChange={(e) => setProjectCategory(e.target.value)}
                  className="rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
                />
                <div className="sm:col-span-2">
                  <textarea
                    rows={3}
                    required
                    placeholder="Purpose of the Call *"
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
                  />
                </div>
                <div className="sm:col-span-2">
                  <textarea
                    rows={2}
                    placeholder="Additional Requirements (Optional)"
                    value={additionalRequirements}
                    onChange={(e) => setAdditionalRequirements(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              {error && (
                <p className="rounded-xl border border-rose-400/35 bg-rose-500/10 px-4 py-2 text-xs text-rose-200">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 py-3 text-xs font-bold text-slate-950 transition hover:brightness-110 disabled:opacity-50"
              >
                <Calendar className="h-4 w-4" />
                {submitting
                  ? "Scheduling Consultation..."
                  : "Confirm Consultation Booking"}
              </button>
            </form>
          )}
        </GlassPanel3D>

        <div className="space-y-6 lg:col-span-5">
          <VoiceMessageRecorder />
        </div>
      </div>
    </div>
  );
}

export default function BookConsultationPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-20 text-center text-sm text-slate-400">
          Loading Consultation Scheduler...
        </div>
      }
    >
      <BookConsultationInner />
    </Suspense>
  );
}
