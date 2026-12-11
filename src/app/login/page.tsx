"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Shield, UserPlus } from "lucide-react";
import { GlassPanel3D } from "@/components/ui/GlassPanel3D";
import { useVisionX } from "@/components/providers/VisionXProvider";

export default function LoginPage() {
  const router = useRouter();
  const { refreshUser } = useVisionX();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const endpoint =
        mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const payload =
        mode === "login"
          ? { email, password }
          : {
              name,
              email,
              password,
              companyName,
              phone,
              country,
              website_hp: honeypot,
            };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as {
        user?: { role: "CUSTOMER" | "ADMIN" };
        error?: string;
      };

      if (!res.ok) {
        setError(data.error || "Authentication failed.");
      } else {
        await refreshUser();
        router.push(data.user?.role === "ADMIN" ? "/admin" : "/dashboard");
      }
    } catch {
      setError("Network error authenticating.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-14">
      <GlassPanel3D className="w-full p-7 sm:p-9">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/35 bg-cyan-500/15 text-cyan-300">
            {mode === "login" ? (
              <Lock className="h-5 w-5" />
            ) : (
              <UserPlus className="h-5 w-5" />
            )}
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-white">
            {mode === "login" ? "VisionX Portal Access" : "Create Client Account"}
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            {mode === "login"
              ? "Sign in to track project requests, quotations, documents, and consultations."
              : "Register to link your project inquiries, upload specs, and message our engineers."}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-1.5 rounded-xl border border-white/10 bg-slate-950/60 p-1">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError(null);
            }}
            className={`rounded-lg py-2 text-xs font-semibold transition ${
              mode === "login"
                ? "bg-cyan-500/20 text-cyan-200"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setError(null);
            }}
            className={`rounded-lg py-2 text-xs font-semibold transition ${
              mode === "register"
                ? "bg-violet-500/20 text-violet-200"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
          <input
            type="text"
            tabIndex={-1}
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            className="hidden"
            aria-hidden="true"
          />

          {mode === "register" && (
            <>
              <input
                type="text"
                required
                placeholder="Full Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
              />
              <input
                type="text"
                placeholder="Company Name"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
                />
                <input
                  type="text"
                  placeholder="Country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
                />
              </div>
            </>
          )}

          <input
            type="email"
            required
            placeholder="Email Address *"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
          />
          <input
            type="password"
            required
            minLength={mode === "register" ? 8 : 1}
            placeholder={
              mode === "register"
                ? "Password (min 8 chars) *"
                : "Password *"
            }
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
          />

          {error && (
            <p className="rounded-xl border border-rose-400/35 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-200">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 py-3 text-xs font-bold text-slate-950 transition hover:brightness-110 disabled:opacity-50"
          >
            {loading
              ? "Authenticating..."
              : mode === "login"
              ? "Sign In to Portal"
              : "Create Client Account"}
          </button>
        </form>

        <div className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
          <Shield className="h-3.5 w-3.5 text-cyan-400" />
          <span>Role-based encrypted HTTP-only session</span>
        </div>
      </GlassPanel3D>
    </div>
  );
}
