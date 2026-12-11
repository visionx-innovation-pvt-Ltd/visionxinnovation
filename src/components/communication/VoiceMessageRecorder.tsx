"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Mic,
  RotateCcw,
  Send,
  Square,
  Trash2,
} from "lucide-react";

export function VoiceMessageRecorder({
  projectRequestId,
  defaultName = "",
  defaultEmail = "",
}: {
  projectRequestId?: string;
  defaultName?: string;
  defaultEmail?: string;
}) {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [senderName, setSenderName] = useState(defaultName);
  const [senderEmail, setSenderEmail] = useState(defaultEmail);
  const [senderPhone, setSenderPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const startRecording = async () => {
    setError(null);
    setSubmittedRef(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });
        setAudioBlob(blob);
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
        stream.getTracks().forEach((t) => t.stop());
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setSeconds(0);
      setRecording(true);
      timerRef.current = setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    } catch {
      setError(
        "Microphone access is required to record a voice message. Please enable permissions or use the contact form."
      );
    }
  };

  const stopRecording = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    mediaRecorderRef.current?.stop();
    setRecording(false);
  };

  const resetRecording = () => {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioBlob(null);
    setAudioUrl(null);
    setSeconds(0);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!audioBlob) {
      setError("Please record a voice message first.");
      return;
    }
    setSubmitting(true);
    setError(null);

    try {
      const fd = new FormData();
      fd.append("audio", audioBlob, `voicemail-${Date.now()}.webm`);
      fd.append("senderName", senderName);
      fd.append("senderEmail", senderEmail);
      fd.append("senderPhone", senderPhone);
      fd.append("subject", subject || "Direct Voice Inquiry");
      fd.append("durationSeconds", String(seconds));
      if (projectRequestId) {
        fd.append("projectRequestId", projectRequestId);
      }

      const res = await fetch("/api/voice-messages", {
        method: "POST",
        body: fd,
      });
      const data = (await res.json()) as {
        referenceId?: string;
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || "Failed to upload voice message.");
      } else {
        setSubmittedRef(data.referenceId || "SUBMITTED");
        resetRecording();
        setSubject("");
      }
    } catch {
      setError("Network error while uploading voice message.");
    } finally {
      setSubmitting(false);
    }
  };

  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");

  return (
    <div className="vx-glass rounded-3xl p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] tracking-widest text-violet-300 uppercase">
            Direct Audio Channel
          </span>
          <h3 className="mt-1 font-display text-xl font-bold text-white">
            Record & Send a Voice Message
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Explain your vision in your own voice. Playback, delete & re-record before submitting.
          </p>
        </div>
        <div className="rounded-xl border border-violet-400/30 bg-violet-500/15 px-3 py-1.5 font-mono text-sm text-violet-200">
          {mins}:{secs}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        {!recording && !audioUrl && (
          <button
            type="button"
            onClick={startRecording}
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-5 py-2.5 text-xs font-semibold text-slate-950 shadow-[0_0_24px_rgba(139,92,246,0.4)] transition hover:brightness-110"
          >
            <Mic className="h-4 w-4" />
            Start Recording
          </button>
        )}

        {recording && (
          <button
            type="button"
            onClick={stopRecording}
            className="flex items-center gap-2 rounded-full bg-rose-500 px-5 py-2.5 text-xs font-semibold text-white animate-pulse"
          >
            <Square className="h-4 w-4" />
            Stop Recording
          </button>
        )}

        {audioUrl && (
          <div className="flex w-full flex-col gap-3 rounded-2xl border border-white/10 bg-slate-950/70 p-4 sm:flex-row sm:items-center">
            <audio src={audioUrl} controls className="h-9 flex-1" />
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={resetRecording}
                className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-slate-200 hover:border-rose-400/50 hover:text-rose-300"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
              <button
                type="button"
                onClick={() => {
                  resetRecording();
                  startRecording();
                }}
                className="flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-3 py-2 text-xs text-cyan-200"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Re-record
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Metadata & Submit */}
      <form onSubmit={handleSubmit} className="mt-6 grid gap-3 sm:grid-cols-2">
        <input
          type="text"
          required
          value={senderName}
          onChange={(e) => setSenderName(e.target.value)}
          placeholder="Your Full Name *"
          className="rounded-xl border border-white/15 bg-slate-950/70 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
        />
        <input
          type="email"
          required
          value={senderEmail}
          onChange={(e) => setSenderEmail(e.target.value)}
          placeholder="Business Email *"
          className="rounded-xl border border-white/15 bg-slate-950/70 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
        />
        <input
          type="text"
          value={senderPhone}
          onChange={(e) => setSenderPhone(e.target.value)}
          placeholder="Phone / WhatsApp (Optional)"
          className="rounded-xl border border-white/15 bg-slate-950/70 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
        />
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Topic / Project Subject"
          className="rounded-xl border border-white/15 bg-slate-950/70 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
        />
        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={!audioBlob || submitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-3 text-xs font-semibold text-slate-950 transition hover:brightness-110 disabled:opacity-40"
          >
            <Send className="h-4 w-4" />
            {submitting ? "Uploading Voice Message..." : "Submit Voice Message"}
          </button>
        </div>
      </form>

      {error && (
        <p className="mt-3 rounded-xl border border-rose-400/35 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-200">
          {error}
        </p>
      )}
      {submittedRef && (
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>
            Voice message securely saved! Reference ID:{" "}
            <strong className="font-mono">{submittedRef}</strong>
          </span>
        </div>
      )}
    </div>
  );
}
