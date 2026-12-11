"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Bot,
  FileCheck2,
  Mic,
  MicOff,
  Send,
  ShieldAlert,
  Sparkles,
  UserCheck,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useVisionX } from "@/components/providers/VisionXProvider";
import { soundEngine } from "@/lib/sound";

interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function FloatingAiAssistant() {
  const {
    assistantOpen,
    assistantMode,
    openAssistant,
    closeAssistant,
    locale,
    integrations,
  } = useVisionX();

  const [tab, setTab] = useState<"chat" | "voice">(assistantMode);
  const [sessionId] = useState(
    () => `vx-sess-${Math.random().toString(36).slice(2, 10)}`
  );
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! Welcome to VisionX Innovations. I'm your AI assistant. Tell me what you want to build, and I'll help you discover the right technology solution.",
    },
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [showCaptureForm, setShowCaptureForm] = useState(false);

  // Voice Assistant States
  const [micPermissionGranted, setMicPermissionGranted] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voiceTtsEnabled, setVoiceTtsEnabled] = useState(true);
  const [voiceTranscript, setVoiceTranscript] = useState("");
  const [voiceSupported, setVoiceSupported] = useState(true);

  const orbCanvasRef = useRef<HTMLCanvasElement>(null);
  const audioLevelRef = useRef(0);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // The active tab follows the mode selected by the external assistant controls.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTab(assistantMode);
  }, [assistantMode]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, assistantOpen]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    if (!win.SpeechRecognition && !win.webkitSpeechRecognition) {
      // Browser capability is only known after accessing the client-side API.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVoiceSupported(false);
    }
  }, []);

  // Animated Holographic Voice Orb Canvas
  useEffect(() => {
    if (!assistantOpen || tab !== "voice") return;
    const canvas = orbCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let phase = 0;

    const render = () => {
      phase += 0.04;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const level = listening
        ? Math.max(0.15, audioLevelRef.current)
        : speaking
        ? 0.45 + Math.sin(phase * 3) * 0.2
        : 0.08;
      const baseR = 46 + level * 22;

      const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, baseR + 28);
      grad.addColorStop(0, "rgba(0, 212, 255, 0.95)");
      grad.addColorStop(0.5, "rgba(139, 92, 246, 0.55)");
      grad.addColorStop(1, "rgba(0, 212, 255, 0)");

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR + 26, 0, Math.PI * 2);
      ctx.fill();

      // Reactive harmonic rings
      for (let ring = 0; ring < 3; ring += 1) {
        ctx.beginPath();
        const r = baseR + ring * 10;
        for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.1) {
          const wave =
            Math.sin(a * (4 + ring) + phase * (1.5 + ring * 0.4)) *
            (3 + level * 12);
          const x = cx + (r + wave) * Math.cos(a);
          const y = cy + (r + wave) * Math.sin(a);
          if (a === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          ring === 0
            ? "rgba(0, 212, 255, 0.9)"
            : ring === 1
            ? "rgba(168, 85, 247, 0.75)"
            : "rgba(56, 189, 248, 0.45)";
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [assistantOpen, tab, listening, speaking]);

  const speakText = (text: string) => {
    if (
      !voiceTtsEnabled ||
      typeof window === "undefined" ||
      !("speechSynthesis" in window)
    ) {
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = locale === "ar" ? "ar-SA" : "en-US";
    utter.rate = 1.02;
    utter.onstart = () => setSpeaking(true);
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utter);
  };

  const interruptSpeech = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
    }
  };

  const sendMessage = async (
    textToSend: string,
    opts?: { escalateToHuman?: boolean; convertToProjectRequest?: boolean; viaVoice?: boolean }
  ) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    if (!opts?.escalateToHuman && !opts?.convertToProjectRequest) {
      setMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, role: "user", content: trimmed },
      ]);
      setInput("");
    }
    setSending(true);
    setStatusNotice(null);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          message: trimmed,
          language: locale,
          channel: opts?.viaVoice || tab === "voice" ? "VOICE" : "CHAT",
          customerName: customerName || undefined,
          customerEmail: customerEmail || undefined,
          escalateToHuman: opts?.escalateToHuman,
          convertToProjectRequest: opts?.convertToProjectRequest,
        }),
      });

      const data = (await res.json()) as {
        configured?: boolean;
        reply?: string;
        error?: string;
        referenceId?: string;
        projectReferenceId?: string;
      };

      if (!res.ok) {
        const notice =
          data.error ||
          "AI provider unavailable. Please verify OPENAI_API_KEY configuration.";
        setStatusNotice(notice);
        setMessages((prev) => [
          ...prev,
          { id: `sys-${Date.now()}`, role: "system", content: notice },
        ]);
      } else if (data.reply) {
        setMessages((prev) => [
          ...prev,
          { id: `a-${Date.now()}`, role: "assistant", content: data.reply! },
        ]);
        if (opts?.viaVoice || tab === "voice") {
          speakText(data.reply);
        }
      }
    } catch {
      setStatusNotice("Network error communicating with VisionX AI Core.");
    } finally {
      setSending(false);
    }
  };

  const startVoiceConversation = async () => {
    if (!privacyAccepted) {
      setStatusNotice("Please accept the voice privacy notice before enabling microphone.");
      return;
    }
    interruptSpeech();
    setStatusNotice(null);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      setMicPermissionGranted(true);

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const audioCtx = new AudioCtx();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 128;
      source.connect(analyser);
      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      const pollAudio = () => {
        if (!streamRef.current) return;
        analyser.getByteFrequencyData(dataArray);
        const avg =
          dataArray.reduce((acc, v) => acc + v, 0) / dataArray.length / 255;
        audioLevelRef.current = avg * 2.2;
        requestAnimationFrame(pollAudio);
      };
      pollAudio();

      const win = window as unknown as {
        SpeechRecognition?: new () => SpeechRecognitionLike;
        webkitSpeechRecognition?: new () => SpeechRecognitionLike;
      };
      const RecognitionCtor = win.SpeechRecognition || win.webkitSpeechRecognition;
      if (!RecognitionCtor) {
        setVoiceSupported(false);
        setStatusNotice(
          "Browser Speech-to-Text is unsupported on this browser. Please use the text input fallback below."
        );
        return;
      }

      const recognition = new RecognitionCtor();
      recognition.lang = locale === "ar" ? "ar-SA" : "en-US";
      recognition.continuous = false;
      recognition.interimResults = true;

      recognition.onresult = (event) => {
        const idx = event.results.length - 1;
        const transcript = event.results[idx]?.[0]?.transcript || "";
        setVoiceTranscript(transcript);
      };

      recognition.onerror = (ev) => {
        setStatusNotice(`Voice capture notice: ${ev.error}`);
        setListening(false);
      };

      recognition.onend = () => {
        setListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
      setListening(true);
    } catch {
      setStatusNotice(
        "Microphone access denied or unavailable. Use the text alternative below."
      );
      setListening(false);
    }
  };

  const stopVoiceAndSend = () => {
    recognitionRef.current?.stop();
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    setListening(false);
    if (voiceTranscript.trim()) {
      const text = voiceTranscript.trim();
      setVoiceTranscript("");
      sendMessage(text, { viaVoice: true });
    }
  };

  return (
    <>
      {/* Floating Launcher Button */}
      <div className="fixed right-5 bottom-5 z-40 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => openAssistant("voice")}
          aria-label="Open VisionX Voice AI"
          className="vx-glass flex h-12 w-12 items-center justify-center rounded-full border border-violet-400/50 text-violet-300 shadow-[0_0_25px_rgba(139,92,246,0.4)] transition hover:scale-105 hover:text-white"
        >
          <Mic className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => openAssistant("chat")}
          className="flex items-center gap-2.5 rounded-full bg-gradient-to-r from-cyan-400 via-sky-500 to-violet-600 px-4 py-3 text-xs font-semibold text-slate-950 shadow-[0_0_32px_rgba(0,212,255,0.45)] transition hover:scale-105"
        >
          <Bot className="h-4 w-4" />
          <span className="hidden sm:inline">VisionX AI</span>
        </button>
      </div>

      {/* Assistant Glass Console */}
      <AnimatePresence>
        {assistantOpen && (
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="vx-glass fixed right-4 bottom-20 z-50 flex h-[580px] max-h-[82vh] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-3xl border border-cyan-400/35 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-slate-950/60 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/30 to-violet-500/30 text-cyan-300">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-white">
                    VisionX AI Assistant
                  </h3>
                  <p className="font-mono text-[10px] text-cyan-300/80">
                    {integrations.aiConfigured
                      ? "NEURAL CORE ONLINE · EN/AR"
                      : "SETUP REQUIRED: ADD OPENAI_API_KEY"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeAssistant}
                aria-label="Close AI Assistant"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Mode Switcher */}
            <div className="grid grid-cols-2 gap-1.5 border-b border-white/10 bg-slate-950/40 p-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setTab("chat");
                }}
                className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-medium transition ${
                  tab === "chat"
                    ? "bg-cyan-500/20 text-cyan-200 border border-cyan-400/40"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Bot className="h-3.5 w-3.5" />
                AI Chat
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setTab("voice");
                }}
                className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-medium transition ${
                  tab === "voice"
                    ? "bg-violet-500/25 text-violet-200 border border-violet-400/40"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Mic className="h-3.5 w-3.5" />
                Voice AI Orb
              </button>
            </div>

            {/* Optional Customer Details Bar for Handoff / Project Conversion */}
            {showCaptureForm && (
              <div className="space-y-2 border-b border-white/10 bg-slate-900/80 p-3 text-xs">
                <p className="font-medium text-cyan-300">
                  Your Details (for Human Handoff or Project Quotation)
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="rounded-lg border border-white/15 bg-slate-950/80 px-2.5 py-1.5 text-xs text-white outline-none focus:border-cyan-400"
                  />
                  <input
                    type="email"
                    placeholder="Business Email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="rounded-lg border border-white/15 bg-slate-950/80 px-2.5 py-1.5 text-xs text-white outline-none focus:border-cyan-400"
                  />
                </div>
              </div>
            )}

            {/* Voice Orb Panel */}
            {tab === "voice" && (
              <div className="flex flex-col items-center border-b border-white/10 bg-slate-950/50 px-4 py-4">
                <canvas
                  ref={orbCanvasRef}
                  width={180}
                  height={150}
                  className="h-[135px] w-[165px]"
                />
                {!privacyAccepted ? (
                  <div className="mt-1 rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-[11px] text-amber-100">
                    <div className="flex items-start gap-2">
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                      <div>
                        <p className="font-semibold">Microphone Privacy Notice</p>
                        <p className="mt-0.5 text-amber-200/80">
                          Voice audio is processed only when active to transcribe your project inquiry. You may always use text fallback.
                        </p>
                        <button
                          type="button"
                          onClick={() => setPrivacyAccepted(true)}
                          className="mt-2 rounded-lg bg-amber-400 px-3 py-1 font-semibold text-slate-950"
                        >
                          Accept & Enable Voice Controls
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
                    {!listening ? (
                      <button
                        type="button"
                        onClick={startVoiceConversation}
                        disabled={!voiceSupported}
                        className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-4 py-2 text-xs font-semibold text-slate-950 disabled:opacity-40"
                      >
                        <Mic className="h-3.5 w-3.5" />
                        Start Speaking
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={stopVoiceAndSend}
                        className="flex items-center gap-1.5 rounded-full bg-rose-500 px-4 py-2 text-xs font-semibold text-white animate-pulse"
                      >
                        <MicOff className="h-3.5 w-3.5" />
                        Stop & Send Voice
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        if (speaking) interruptSpeech();
                        else setVoiceTtsEnabled((p) => !p);
                      }}
                      className="flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-[11px] text-slate-200"
                    >
                      {speaking ? (
                        <>
                          <VolumeX className="h-3.5 w-3.5 text-rose-400" />
                          Interrupt
                        </>
                      ) : voiceTtsEnabled ? (
                        <>
                          <Volume2 className="h-3.5 w-3.5 text-cyan-300" />
                          TTS On
                        </>
                      ) : (
                        <>
                          <VolumeX className="h-3.5 w-3.5 text-slate-400" />
                          TTS Off
                        </>
                      )}
                    </button>
                  </div>
                )}
                {voiceTranscript && (
                  <p className="mt-2 rounded-lg bg-white/5 px-3 py-1.5 text-center text-xs text-cyan-200">
                    “{voiceTranscript}”
                  </p>
                )}
                {micPermissionGranted && !voiceSupported && (
                  <p className="mt-1 text-[11px] text-slate-400">
                    Using text fallback mode.
                  </p>
                )}
              </div>
            )}

            {/* Message Stream */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${
                    m.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                      m.role === "user"
                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-medium"
                        : m.role === "system"
                        ? "border border-amber-400/35 bg-amber-500/10 text-amber-200"
                        : "border border-white/10 bg-white/5 text-slate-100"
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
              {sending && (
                <div className="flex justify-start">
                  <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/10 px-3.5 py-2 text-cyan-200">
                    VisionX AI is analyzing...
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {statusNotice && (
              <div className="mx-3 mb-2 flex items-start gap-2 rounded-xl border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-200">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{statusNotice}</span>
              </div>
            )}

            {/* Quick Handoff & Quotation Actions */}
            <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-slate-950/60 px-3 py-2">
              <button
                type="button"
                onClick={() => {
                  if (!customerEmail || !customerName) {
                    setShowCaptureForm(true);
                    setStatusNotice("Enter your name & email above to transfer to our team.");
                    return;
                  }
                  sendMessage("Please transfer my inquiry to the VisionX human team.", {
                    escalateToHuman: true,
                  });
                }}
                className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200"
              >
                <UserCheck className="h-3 w-3" />
                Human Team
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!customerEmail || !customerName) {
                    setShowCaptureForm(true);
                    setStatusNotice("Enter your name & email above to save as a structured project inquiry.");
                    return;
                  }
                  sendMessage(
                    messages
                      .filter((m) => m.role === "user")
                      .map((m) => m.content)
                      .join(" | ") || "AI Project Quotation Request",
                    { convertToProjectRequest: true }
                  );
                }}
                className="flex items-center gap-1 rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 text-[11px] text-cyan-200 hover:bg-cyan-500/20"
              >
                <FileCheck2 className="h-3 w-3" />
                Save as Project Request
              </button>
            </div>

            {/* Text Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 border-t border-white/10 bg-slate-950/80 p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  tab === "voice"
                    ? "Text fallback or follow-up message..."
                    : "Describe what you want to build..."
                }
                className="flex-1 rounded-xl border border-white/15 bg-slate-900/90 px-3 py-2 text-xs text-white placeholder:text-slate-500 outline-none focus:border-cyan-400"
              />
              <button
                type="submit"
                disabled={sending || !input.trim()}
                aria-label="Send message"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400 text-slate-950 transition hover:brightness-110 disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
