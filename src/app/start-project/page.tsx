"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileUp,
  Layers,
  Rocket,
  ShieldCheck,
} from "lucide-react";
import { CURRENCIES, TIMELINES, WIZARD_SERVICES } from "@/lib/visionx-data";
import { GlassPanel3D } from "@/components/ui/GlassPanel3D";
import { useVisionX } from "@/components/providers/VisionXProvider";

const BUDGET_PRESETS: Record<string, string[]> = {
  USD: ["$2,500 – $5,000", "$5,000 – $15,000", "$15,000 – $40,000", "$40,000+"],
  SAR: ["10,000 – 25,000 SAR", "25,000 – 60,000 SAR", "60,000 – 150,000 SAR", "150,000+ SAR"],
  AED: ["10,000 – 25,000 AED", "25,000 – 60,000 AED", "60,000 – 150,000 AED", "150,000+ AED"],
  INR: ["₹2L – ₹5L", "₹5L – ₹12L", "₹12L – ₹30L", "₹30L+"],
};

function ProjectWizardInner() {
  const searchParams = useSearchParams();
  const { user } = useVisionX();

  const [step, setStep] = useState(1);
  const [serviceCategory, setServiceCategory] = useState<string>(
    WIZARD_SERVICES[0]
  );
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [problemStatement, setProblemStatement] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [requiredFeatures, setRequiredFeatures] = useState("");
  const [preferredTech, setPreferredTech] = useState("");
  const [referenceUrls, setReferenceUrls] = useState("");
  const [additionalInstructions, setAdditionalInstructions] = useState("");
  const [files, setFiles] = useState<File[]>([]);

  const [budgetCurrency, setBudgetCurrency] = useState<
    "USD" | "SAR" | "AED" | "INR"
  >("USD");
  const [budgetAmount, setBudgetAmount] = useState(BUDGET_PRESETS.USD[1]);
  const [customBudget, setCustomBudget] = useState("");

  const [timeline, setTimeline] = useState<string>(TIMELINES[2]);

  const [customerName, setCustomerName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [country, setCountry] = useState("");
  const [preferredComm, setPreferredComm] = useState("Email & Video Call");
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    referenceId: string;
    emailStatus: string;
  } | null>(null);

  useEffect(() => {
    // Keep service preselection in sync with query-string navigation.
    const preselect = searchParams.get("service");
    if (preselect) {
      const match = WIZARD_SERVICES.find((s) =>
        s.toLowerCase().includes(preselect.toLowerCase())
      );
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (match) setServiceCategory(match);
    }
  }, [searchParams]);

  useEffect(() => {
    if (user) {
      // Prefill only blank fields, preserving anything the customer entered.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCustomerName((prev) => prev || user.name);
      setCustomerEmail((prev) => prev || user.email);
      setCompanyName((prev) => prev || user.companyName || "");
    }
  }, [user]);

  const effectiveBudget = customBudget.trim()
    ? `${customBudget.trim()} ${budgetCurrency}`
    : budgetAmount;

  const validateStep = (): boolean => {
    setError(null);
    if (step === 2) {
      if (title.trim().length < 3) {
        setError("Please enter a short project title (at least 3 characters).");
        return false;
      }
      if (description.trim().length < 10) {
        setError("Please describe what you want to build (at least 10 characters).");
        return false;
      }
      if (problemStatement.trim().length < 5) {
        setError("Please describe the problem this solution should solve.");
        return false;
      }
      if (targetAudience.trim().length < 2 || requiredFeatures.trim().length < 3) {
        setError("Please enter target audience and required features.");
        return false;
      }
    }
    if (step === 5) {
      if (
        customerName.trim().length < 2 ||
        !customerEmail.includes("@") ||
        customerPhone.trim().length < 5 ||
        country.trim().length < 2
      ) {
        setError("Please complete all required customer contact fields.");
        return false;
      }
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep()) setStep((s) => Math.min(6, s + 1));
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const payload = {
        serviceCategory,
        title,
        description,
        problemStatement,
        targetAudience,
        requiredFeatures,
        preferredTech,
        referenceUrls,
        additionalInstructions,
        budgetAmount: effectiveBudget,
        budgetCurrency,
        timeline,
        customerName,
        companyName,
        customerEmail,
        customerPhone,
        country,
        preferredComm,
        source: "WIZARD",
        website_hp: honeypot,
      };

      const fd = new FormData();
      fd.append("payload", JSON.stringify(payload));
      files.forEach((f) => fd.append("files", f));

      const res = await fetch("/api/projects", {
        method: "POST",
        body: fd,
      });
      const data = (await res.json()) as {
        referenceId?: string;
        emailStatus?: string;
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || "Failed to submit project request.");
      } else {
        setResult({
          referenceId: data.referenceId || "",
          emailStatus: data.emailStatus || "LOGGED",
        });
      }
    } catch {
      setError("Network error submitting your project inquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <GlassPanel3D className="border border-emerald-400/35 p-8 text-center sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="mt-5 font-display text-3xl font-bold text-white">
            Project Inquiry Registered
          </h1>
          <p className="mt-3 text-sm text-slate-300">
            Your technical requirements have been securely stored for quotation and architectural scoping.
          </p>
          <div className="mx-auto mt-6 max-w-md rounded-2xl border border-cyan-400/30 bg-slate-950/80 p-5">
            <p className="font-mono text-xs text-slate-400 uppercase">
              Official Reference ID
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-cyan-300">
              {result.referenceId}
            </p>
            <p className="mt-2 text-[11px] text-slate-400">
              Email Notification Status: {result.emailStatus}
            </p>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/dashboard"
              className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-2.5 text-xs font-semibold text-slate-950"
            >
              Track in Customer Portal
            </Link>
            <Link
              href="/book-consultation"
              className="rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-xs text-white"
            >
              Book a Follow-Up Call
            </Link>
          </div>
        </GlassPanel3D>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="mb-10 text-center">
        <span className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase">
          PROJECT CONFIGURATION WIZARD
        </span>
        <h1 className="vx-text-gradient mt-2 font-display text-3xl font-bold sm:text-5xl">
          Start Your Project with VisionX
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300">
          Configure your technical specifications in 6 structured steps to receive an engineering review and custom quotation. No automatic payment is charged.
        </p>
      </div>

      {/* Stepper */}
      <div className="mb-8 grid grid-cols-3 gap-2 sm:grid-cols-6">
        {[
          "Service",
          "Requirements",
          "Budget",
          "Timeline",
          "Contact",
          "Summary",
        ].map((label, i) => {
          const num = i + 1;
          const active = step === num;
          const done = step > num;
          return (
            <button
              key={label}
              type="button"
              onClick={() => {
                if (num < step) setStep(num);
              }}
              className={`rounded-xl border px-3 py-2 text-left transition ${
                active
                  ? "border-cyan-400 bg-cyan-500/20 text-cyan-200"
                  : done
                  ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
                  : "border-white/10 bg-white/5 text-slate-400"
              }`}
            >
              <span className="block font-mono text-[10px]">STEP 0{num}</span>
              <span className="text-xs font-semibold">{label}</span>
            </button>
          );
        })}
      </div>

      <GlassPanel3D className="p-6 sm:p-10">
        {/* Honeypot anti-spam */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          className="hidden"
          aria-hidden="true"
        />

        {/* STEP 1 */}
        {step === 1 && (
          <div className="space-y-5">
            <h2 className="font-display text-2xl font-bold text-white">
              Step 1: Choose Your Technology Service
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {WIZARD_SERVICES.map((srv) => (
                <button
                  key={srv}
                  type="button"
                  onClick={() => setServiceCategory(srv)}
                  className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
                    serviceCategory === srv
                      ? "border-cyan-400 bg-cyan-500/15 text-white shadow-[0_0_25px_rgba(0,212,255,0.2)]"
                      : "border-white/10 bg-slate-950/60 text-slate-300 hover:border-white/25"
                  }`}
                >
                  <Layers className="h-4 w-4 shrink-0 text-cyan-400" />
                  <span className="text-xs font-semibold">{srv}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-white">
              Step 2: Describe Your Requirements
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs text-slate-300">
                  Project Title *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Enterprise Bilingual AI Support & ERP Automation"
                  className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs text-slate-300">
                  What do you want to build? *
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the platform, product, or AI workflow..."
                  className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs text-slate-300">
                  What problem should the solution solve? *
                </label>
                <textarea
                  rows={3}
                  value={problemStatement}
                  onChange={(e) => setProblemStatement(e.target.value)}
                  placeholder="Operational bottleneck, manual workload, scaling challenge..."
                  className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs text-slate-300">
                  Target Audience *
                </label>
                <input
                  type="text"
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  placeholder="e.g., Enterprise teams, B2C shoppers, healthcare clinics"
                  className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
                />
                <label className="mt-3 mb-1.5 block text-xs text-slate-300">
                  Preferred Technology (Optional)
                </label>
                <input
                  type="text"
                  value={preferredTech}
                  onChange={(e) => setPreferredTech(e.target.value)}
                  placeholder="e.g., Next.js, Flutter, Python, OpenAI, PostgreSQL"
                  className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs text-slate-300">
                  Required Features *
                </label>
                <textarea
                  rows={3}
                  value={requiredFeatures}
                  onChange={(e) => setRequiredFeatures(e.target.value)}
                  placeholder="List core modules, integrations, dashboards, or multilingual needs..."
                  className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs text-slate-300">
                  Reference Websites (Optional)
                </label>
                <input
                  type="text"
                  value={referenceUrls}
                  onChange={(e) => setReferenceUrls(e.target.value)}
                  placeholder="https://example.com"
                  className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs text-slate-300">
                  Attachments (PDF, DOCX, Specs, Images — max 5 files)
                </label>
                <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-cyan-400/40 bg-cyan-500/5 px-4 py-2.5 text-xs text-cyan-200 hover:bg-cyan-500/10">
                  <FileUp className="h-4 w-4" />
                  <span>
                    {files.length > 0
                      ? `${files.length} file(s) attached`
                      : "Upload specification files"}
                  </span>
                  <input
                    type="file"
                    multiple
                    onChange={(e) =>
                      setFiles(Array.from(e.target.files || []).slice(0, 5))
                    }
                    className="hidden"
                  />
                </label>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs text-slate-300">
                  Additional Instructions (Optional)
                </label>
                <textarea
                  rows={2}
                  value={additionalInstructions}
                  onChange={(e) => setAdditionalInstructions(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-bold text-white">
              Step 3: Project Budget & Currency
            </h2>
            <div>
              <p className="mb-2 text-xs text-slate-300">Select Currency</p>
              <div className="flex flex-wrap gap-2">
                {CURRENCIES.map((cur) => (
                  <button
                    key={cur}
                    type="button"
                    onClick={() => {
                      setBudgetCurrency(cur);
                      setBudgetAmount(BUDGET_PRESETS[cur][1]);
                    }}
                    className={`rounded-xl border px-5 py-2 font-mono text-xs font-semibold transition ${
                      budgetCurrency === cur
                        ? "border-cyan-400 bg-cyan-500/20 text-cyan-200"
                        : "border-white/10 bg-white/5 text-slate-300"
                    }`}
                  >
                    {cur}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {BUDGET_PRESETS[budgetCurrency].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setBudgetAmount(preset);
                    setCustomBudget("");
                  }}
                  className={`rounded-2xl border p-4 text-left transition ${
                    budgetAmount === preset && !customBudget
                      ? "border-cyan-400 bg-cyan-500/15 text-white"
                      : "border-white/10 bg-slate-950/60 text-slate-300"
                  }`}
                >
                  <span className="font-mono text-sm font-bold">{preset}</span>
                </button>
              ))}
            </div>

            <div>
              <label className="mb-1.5 block text-xs text-slate-300">
                Or Enter Custom Estimated Budget ({budgetCurrency})
              </label>
              <input
                type="text"
                value={customBudget}
                onChange={(e) => setCustomBudget(e.target.value)}
                placeholder={`e.g. 35,000`}
                className="w-full max-w-sm rounded-xl border border-white/15 bg-slate-950/75 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
              />
            </div>
          </div>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <div className="space-y-5">
            <h2 className="font-display text-2xl font-bold text-white">
              Step 4: Target Project Timeline
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {TIMELINES.map((tl) => (
                <button
                  key={tl}
                  type="button"
                  onClick={() => setTimeline(tl)}
                  className={`rounded-2xl border p-5 text-left transition ${
                    timeline === tl
                      ? "border-violet-400 bg-violet-500/15 text-white shadow-[0_0_25px_rgba(139,92,246,0.2)]"
                      : "border-white/10 bg-slate-950/60 text-slate-300"
                  }`}
                >
                  <p className="font-display text-base font-bold">{tl}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 5 */}
        {step === 5 && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-white">
              Step 5: Customer Information
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Full Name *"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="rounded-xl border border-white/15 bg-slate-950/75 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
              />
              <input
                type="text"
                placeholder="Company / Organization Name"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="rounded-xl border border-white/15 bg-slate-950/75 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
              />
              <input
                type="email"
                placeholder="Business Email *"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="rounded-xl border border-white/15 bg-slate-950/75 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
              />
              <input
                type="text"
                placeholder="Phone Number with Country Code *"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="rounded-xl border border-white/15 bg-slate-950/75 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
              />
              <input
                type="text"
                placeholder="Country *"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="rounded-xl border border-white/15 bg-slate-950/75 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
              />
              <select
                value={preferredComm}
                onChange={(e) => setPreferredComm(e.target.value)}
                className="rounded-xl border border-white/15 bg-slate-950/90 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
              >
                <option value="Email & Video Call">Email & Video Call</option>
                <option value="Voice Call">Voice Call</option>
                <option value="WhatsApp">WhatsApp</option>
                <option value="Email Only">Email Only</option>
              </select>
            </div>
          </div>
        )}

        {/* STEP 6 */}
        {step === 6 && (
          <div className="space-y-5">
            <h2 className="font-display text-2xl font-bold text-white">
              Step 6: Review & Submit Quotation Request
            </h2>
            <div className="grid gap-4 rounded-2xl border border-white/10 bg-slate-950/65 p-5 text-xs sm:grid-cols-2">
              <div>
                <p className="text-slate-400">Service</p>
                <p className="font-semibold text-cyan-300">{serviceCategory}</p>
              </div>
              <div>
                <p className="text-slate-400">Project Title</p>
                <p className="font-semibold text-white">{title}</p>
              </div>
              <div>
                <p className="text-slate-400">Estimated Budget</p>
                <p className="font-mono font-semibold text-white">
                  {effectiveBudget} ({budgetCurrency})
                </p>
              </div>
              <div>
                <p className="text-slate-400">Target Timeline</p>
                <p className="font-semibold text-white">{timeline}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-slate-400">Description</p>
                <p className="mt-1 text-slate-200">{description}</p>
              </div>
              <div>
                <p className="text-slate-400">Client</p>
                <p className="text-white">
                  {customerName} {companyName ? `(${companyName})` : ""}
                </p>
              </div>
              <div>
                <p className="text-slate-400">Contact</p>
                <p className="text-white">
                  {customerEmail} · {customerPhone} ({country})
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl border border-cyan-400/25 bg-cyan-500/10 p-4 text-xs text-cyan-100">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
              <p>
                This submission creates an official VisionX Project Inquiry & Quotation Request with a unique Reference ID. It is not an automatic paid order.
              </p>
            </div>
          </div>
        )}

        {error && (
          <p className="mt-5 rounded-xl border border-rose-400/35 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-200">
            {error}
          </p>
        )}

        {/* Navigation Controls */}
        <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs text-slate-200 disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>

          {step < 6 ? (
            <button
              type="button"
              onClick={nextStep}
              className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-2.5 text-xs font-semibold text-slate-950"
            >
              Continue
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={submitting}
              onClick={handleSubmit}
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-sky-500 to-violet-500 px-7 py-3 text-xs font-bold text-slate-950 shadow-[0_0_30px_rgba(0,212,255,0.4)] disabled:opacity-50"
            >
              <Rocket className="h-4 w-4" />
              {submitting ? "Submitting Request..." : "Submit Project Request"}
            </button>
          )}
        </div>
      </GlassPanel3D>
    </div>
  );
}

export default function StartProjectPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-20 text-center text-sm text-slate-400">
          Initializing Project Configuration Wizard...
        </div>
      }
    >
      <ProjectWizardInner />
    </Suspense>
  );
}
