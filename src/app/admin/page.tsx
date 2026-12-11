"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  FolderKanban,
  LogOut,
  Mic,
  PhoneCall,
  Settings,
  Shield,
  Users,
} from "lucide-react";
import { GlassPanel3D } from "@/components/ui/GlassPanel3D";
import { useVisionX } from "@/components/providers/VisionXProvider";

interface OverviewData {
  stats: {
    totalProjects: number;
    activeProjects: number;
    totalConsultations: number;
    totalVoiceMessages: number;
    totalInquiries: number;
    totalCustomers: number;
    totalAiSessions: number;
  };
  projects: Array<{
    id: string;
    referenceId: string;
    serviceCategory: string;
    title: string;
    customerName: string;
    customerEmail: string;
    budgetAmount: string;
    budgetCurrency: string;
    status: string;
    quotationAmount: string | null;
    quotationNotes: string | null;
  }>;
  consultations: Array<{
    id: string;
    referenceId: string;
    type: string;
    meetingPlatform: string | null;
    meetingLink: string | null;
    meetingStatus: string;
    fullName: string;
    email: string;
    preferredDate: string;
    preferredTime: string;
    projectCategory: string;
  }>;
  voiceMessages: Array<{
    id: string;
    referenceId: string;
    senderName: string;
    senderEmail: string;
    subject: string;
    durationSeconds: number;
    status: string;
    createdAt: string;
  }>;
  inquiries: Array<{
    id: string;
    referenceId: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    channel: string;
    status: string;
  }>;
  customers: Array<{
    id: string;
    name: string;
    email: string;
    role: string;
    companyName: string | null;
    country: string | null;
  }>;
  products: Array<{
    id: string;
    name: string;
    status: string;
    category: string;
  }>;
  services: Array<{
    id: string;
    titleEn: string;
    active: boolean;
  }>;
  portfolio: Array<{
    id: string;
    titleEn: string;
    clientName: string;
    category: string;
    status: string;
  }>;
  testimonials: Array<{
    id: string;
    authorName: string;
    company: string;
    quoteEn: string;
    verified: boolean;
  }>;
  settings: Array<{ key: string; value: string }>;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, refreshUser } = useVisionX();
  const [data, setData] = useState<OverviewData | null>(null);
  const [tab, setTab] = useState<
    "projects" | "consultations" | "voice" | "inquiries" | "customers" | "cms"
  >("projects");
  const [forbidden, setForbidden] = useState(false);

  // CMS & Action Drafts
  const [whatsappInput, setWhatsappInput] = useState("");
  const [newPortfolio, setNewPortfolio] = useState({
    titleEn: "",
    clientName: "",
    category: "AI & Software",
    summaryEn: "",
  });
  const [newTestimonial, setNewTestimonial] = useState({
    authorName: "",
    authorRole: "",
    company: "",
    quoteEn: "",
  });
  const [notifForm, setNotifForm] = useState({
    userId: "",
    title: "",
    message: "",
  });

  const loadAdminData = useCallback(async () => {
    const res = await fetch("/api/admin/overview", { cache: "no-store" });
    if (res.status === 403 || res.status === 401) {
      setForbidden(true);
      return;
    }
    if (res.ok) {
      const json = (await res.json()) as OverviewData;
      setData(json);
      const wa = json.settings.find((s) => s.key === "whatsapp_number")?.value || "";
      setWhatsappInput(wa);
    }
  }, []);

  useEffect(() => {
    // This starts an async fetch; the state updates happen after its response.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadAdminData();
  }, [loadAdminData]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    await refreshUser();
    router.push("/login");
  };

  if (forbidden || (!data && user && user.role !== "ADMIN")) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <GlassPanel3D className="p-8">
          <Shield className="mx-auto h-10 w-10 text-amber-400" />
          <h1 className="mt-4 font-display text-2xl font-bold text-white">
            Administrator Access Required
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            Sign in with an administrator account to manage projects, consultations, voicemails, products, and CMS settings.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-block rounded-full bg-cyan-400 px-6 py-2.5 text-xs font-semibold text-slate-950"
          >
            Sign In as Admin
          </Link>
        </GlassPanel3D>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-20 text-center text-sm text-slate-400">
        Loading VisionX Command Console...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs tracking-widest text-violet-300 uppercase">
            VISIONX ENTERPRISE ADMIN CONSOLE
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold text-white">
            Operations & Innovation Lab Control
          </h1>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-slate-200 hover:text-white"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>

      {/* Analytics Summary */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Project Requests", val: data.stats.totalProjects, icon: FolderKanban },
          { label: "Consultations", val: data.stats.totalConsultations, icon: PhoneCall },
          { label: "Voice Messages", val: data.stats.totalVoiceMessages, icon: Mic },
          { label: "AI Sessions / Inquiries", val: `${data.stats.totalAiSessions} / ${data.stats.totalInquiries}`, icon: Activity },
        ].map((card) => (
          <GlassPanel3D key={card.label} className="p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">{card.label}</span>
              <card.icon className="h-4 w-4 text-cyan-400" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-white">
              {card.val}
            </p>
          </GlassPanel3D>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "projects", label: `Projects (${data.projects.length})` },
          { id: "consultations", label: `Consultations (${data.consultations.length})` },
          { id: "voice", label: `Voice Messages (${data.voiceMessages.length})` },
          { id: "inquiries", label: `Inquiries (${data.inquiries.length})` },
          { id: "customers", label: `Customers (${data.customers.length})` },
          { id: "cms", label: "Catalog, Products & Settings" },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id as typeof tab)}
            className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
              tab === t.id
                ? "border-cyan-400 bg-cyan-500/20 text-cyan-200"
                : "border-white/10 bg-white/5 text-slate-300 hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* PROJECTS TAB */}
      {tab === "projects" && (
        <div className="space-y-4">
          {data.projects.map((p) => (
            <GlassPanel3D key={p.id} className="p-5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-cyan-300">{p.referenceId}</span>
                  <h3 className="mt-1 font-display text-lg font-bold text-white">
                    {p.title}
                  </h3>
                  <p className="text-slate-400">
                    {p.customerName} ({p.customerEmail}) · {p.serviceCategory} · {p.budgetAmount} {p.budgetCurrency}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    defaultValue={p.status}
                    onChange={async (e) => {
                      await fetch(`/api/projects/${p.id}`, {
                        method: "PATCH",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ status: e.target.value }),
                      });
                      loadAdminData();
                    }}
                    className="rounded-xl border border-white/15 bg-slate-950 px-3 py-2 text-xs text-white"
                  >
                    <option value="SUBMITTED">SUBMITTED</option>
                    <option value="UNDER_REVIEW">UNDER REVIEW</option>
                    <option value="QUOTATION_SENT">QUOTATION SENT</option>
                    <option value="IN_PROGRESS">IN PROGRESS</option>
                    <option value="COMPLETED">COMPLETED</option>
                    <option value="ARCHIVED">ARCHIVED</option>
                  </select>
                  <button
                    type="button"
                    onClick={async () => {
                      const amount = window.prompt(
                        `Enter Quotation Amount (${p.budgetCurrency}):`,
                        p.quotationAmount || ""
                      );
                      if (amount === null) return;
                      const notes =
                        window.prompt("Quotation Notes:", p.quotationNotes || "") ||
                        "";
                      await fetch(`/api/projects/${p.id}`, {
                        method: "PATCH",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          status: "QUOTATION_SENT",
                          quotationAmount: amount,
                          quotationNotes: notes,
                          updateTitle: "Official Quotation Issued",
                          updateDescription: `Quotation prepared: ${amount} ${p.budgetCurrency}. ${notes}`,
                        }),
                      });
                      loadAdminData();
                    }}
                    className="rounded-xl bg-cyan-400 px-3.5 py-2 font-semibold text-slate-950"
                  >
                    Set Quotation
                  </button>
                </div>
              </div>
            </GlassPanel3D>
          ))}
        </div>
      )}

      {/* CONSULTATIONS TAB */}
      {tab === "consultations" && (
        <div className="space-y-4">
          {data.consultations.map((c) => (
            <GlassPanel3D key={c.id} className="p-5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-cyan-300">{c.referenceId}</span>
                  <h3 className="mt-1 font-display text-base font-bold text-white">
                    {c.fullName} — {c.projectCategory}
                  </h3>
                  <p className="text-slate-400">
                    {c.email} · {c.type} ({c.meetingPlatform}) · {c.preferredDate} {c.preferredTime}
                  </p>
                  {c.meetingLink && (
                    <p className="mt-1 text-emerald-300">Link: {c.meetingLink}</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={async () => {
                      const link = window.prompt(
                        "Attach Verified Meeting URL:",
                        c.meetingLink || ""
                      );
                      if (link === null) return;
                      await fetch("/api/consultations", {
                        method: "PATCH",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          id: c.id,
                          meetingStatus: "CONFIRMED",
                          meetingLink: link,
                        }),
                      });
                      loadAdminData();
                    }}
                    className="rounded-xl bg-violet-500 px-3.5 py-2 font-semibold text-white"
                  >
                    Attach Meeting Link & Confirm
                  </button>
                </div>
              </div>
            </GlassPanel3D>
          ))}
        </div>
      )}

      {/* VOICE MESSAGES TAB */}
      {tab === "voice" && (
        <div className="space-y-4">
          {data.voiceMessages.map((vm) => (
            <GlassPanel3D key={vm.id} className="p-5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-violet-300">{vm.referenceId}</span>
                  <h3 className="mt-1 font-display text-base font-bold text-white">
                    {vm.senderName} — {vm.subject}
                  </h3>
                  <p className="text-slate-400">
                    {vm.senderEmail} · {vm.durationSeconds}s · Status: {vm.status}
                  </p>
                </div>
                <audio
                  controls
                  src={`/api/voice-messages/${vm.id}/audio`}
                  className="h-9"
                />
              </div>
            </GlassPanel3D>
          ))}
        </div>
      )}

      {/* INQUIRIES TAB */}
      {tab === "inquiries" && (
        <div className="space-y-4">
          {data.inquiries.map((inq) => (
            <GlassPanel3D key={inq.id} className="p-5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-cyan-300">
                  {inq.referenceId} · {inq.channel}
                </span>
                <select
                  defaultValue={inq.status}
                  onChange={async (e) => {
                    await fetch("/api/admin/catalog", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        entity: "inquiry",
                        action: "updateStatus",
                        data: { id: inq.id, status: e.target.value },
                      }),
                    });
                    loadAdminData();
                  }}
                  className="rounded-lg border border-white/15 bg-slate-950 px-2.5 py-1 text-white"
                >
                  <option value="NEW">NEW</option>
                  <option value="IN_PROGRESS">IN PROGRESS</option>
                  <option value="RESOLVED">RESOLVED</option>
                </select>
              </div>
              <h3 className="mt-2 font-bold text-white">
                {inq.subject} — {inq.name} ({inq.email})
              </h3>
              <p className="mt-1 whitespace-pre-wrap text-slate-300">
                {inq.message}
              </p>
            </GlassPanel3D>
          ))}
        </div>
      )}

      {/* CUSTOMERS & NOTIFICATIONS TAB */}
      {tab === "customers" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <GlassPanel3D className="p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
              <Users className="h-5 w-5 text-cyan-300" />
              Registered Accounts
            </h2>
            <div className="mt-4 space-y-2.5 text-xs">
              {data.customers.map((u) => (
                <div
                  key={u.id}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950/60 p-3"
                >
                  <div>
                    <p className="font-semibold text-white">
                      {u.name} <span className="text-cyan-300">({u.role})</span>
                    </p>
                    <p className="text-slate-400">{u.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setNotifForm((prev) => ({ ...prev, userId: u.id }))
                    }
                    className="rounded-lg border border-cyan-400/35 px-3 py-1 text-[11px] text-cyan-200"
                  >
                    Notify
                  </button>
                </div>
              ))}
            </div>
          </GlassPanel3D>

          <GlassPanel3D className="p-6">
            <h2 className="font-display text-lg font-bold text-white">
              Send Customer Notification (Portal + Email)
            </h2>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await fetch("/api/admin/catalog", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    entity: "notification",
                    action: "send",
                    data: notifForm,
                  }),
                });
                setNotifForm({ userId: "", title: "", message: "" });
                loadAdminData();
              }}
              className="mt-4 space-y-3 text-xs"
            >
              <select
                required
                value={notifForm.userId}
                onChange={(e) =>
                  setNotifForm((p) => ({ ...p, userId: e.target.value }))
                }
                className="w-full rounded-xl border border-white/15 bg-slate-950 px-3 py-2.5 text-white"
              >
                <option value="">Select Customer Account *</option>
                {data.customers.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.email})
                  </option>
                ))}
              </select>
              <input
                type="text"
                required
                placeholder="Notification Title *"
                value={notifForm.title}
                onChange={(e) =>
                  setNotifForm((p) => ({ ...p, title: e.target.value }))
                }
                className="w-full rounded-xl border border-white/15 bg-slate-950 px-3 py-2.5 text-white"
              />
              <textarea
                rows={4}
                required
                placeholder="Message to client *"
                value={notifForm.message}
                onChange={(e) =>
                  setNotifForm((p) => ({ ...p, message: e.target.value }))
                }
                className="w-full rounded-xl border border-white/15 bg-slate-950 px-3 py-2.5 text-white"
              />
              <button
                type="submit"
                className="rounded-xl bg-cyan-400 px-5 py-2.5 font-semibold text-slate-950"
              >
                Dispatch Notification
              </button>
            </form>
          </GlassPanel3D>
        </div>
      )}

      {/* CMS, PRODUCTS, SERVICES, PORTFOLIO & SETTINGS TAB */}
      {tab === "cms" && (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Innovation Lab Product Statuses */}
          <GlassPanel3D className="p-6">
            <h2 className="font-display text-lg font-bold text-white">
              Manage Innovation Lab Products
            </h2>
            <div className="mt-4 space-y-3 text-xs">
              {data.products.map((prod) => (
                <div
                  key={prod.id}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950/60 p-3"
                >
                  <div>
                    <p className="font-semibold text-white">{prod.name}</p>
                    <p className="text-slate-400">{prod.category}</p>
                  </div>
                  <select
                    defaultValue={prod.status}
                    onChange={async (e) => {
                      await fetch("/api/admin/catalog", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          entity: "product",
                          action: "updateStatus",
                          data: { id: prod.id, status: e.target.value },
                        }),
                      });
                      loadAdminData();
                    }}
                    className="rounded-lg border border-white/15 bg-slate-950 px-2.5 py-1.5 text-white"
                  >
                    <option value="CONCEPT">CONCEPT</option>
                    <option value="DEVELOPMENT">DEVELOPMENT</option>
                    <option value="BETA">BETA</option>
                    <option value="LAUNCHED">LAUNCHED</option>
                  </select>
                </div>
              ))}
            </div>
          </GlassPanel3D>

          {/* Site Settings (WhatsApp Verified Business Number) */}
          <GlassPanel3D className="p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
              <Settings className="h-5 w-5 text-cyan-300" />
              Channel & Business Configuration
            </h2>
            <div className="mt-4 space-y-3 text-xs">
              <label className="block text-slate-300">
                Verified WhatsApp Business Number (E.164 digits without +, leave empty if unconfigured)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. 971501234567"
                  value={whatsappInput}
                  onChange={(e) => setWhatsappInput(e.target.value)}
                  className="flex-1 rounded-xl border border-white/15 bg-slate-950 px-3 py-2 text-white"
                />
                <button
                  type="button"
                  onClick={async () => {
                    await fetch("/api/admin/catalog", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        entity: "setting",
                        action: "upsert",
                        data: { key: "whatsapp_number", value: whatsappInput },
                      }),
                    });
                    loadAdminData();
                  }}
                  className="rounded-xl bg-cyan-400 px-4 py-2 font-semibold text-slate-950"
                >
                  Save
                </button>
              </div>
            </div>

            <h3 className="mt-6 font-display text-sm font-bold text-white">
              Toggle Active Service Divisions
            </h3>
            <div className="mt-3 space-y-2 text-xs">
              {data.services.map((srv) => (
                <div
                  key={srv.id}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950/50 px-3 py-2"
                >
                  <span>{srv.titleEn}</span>
                  <button
                    type="button"
                    onClick={async () => {
                      await fetch("/api/admin/catalog", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          entity: "service",
                          action: "toggleActive",
                          data: { id: srv.id, active: !srv.active },
                        }),
                      });
                      loadAdminData();
                    }}
                    className={`rounded-lg px-2.5 py-1 font-mono text-[10px] ${
                      srv.active
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    {srv.active ? "ACTIVE" : "HIDDEN"}
                  </button>
                </div>
              ))}
            </div>
          </GlassPanel3D>

          {/* Add Verified Portfolio Project */}
          <GlassPanel3D className="p-6">
            <h2 className="font-display text-lg font-bold text-white">
              Publish Verified Portfolio Case Study
            </h2>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await fetch("/api/admin/catalog", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    entity: "portfolio",
                    action: "create",
                    data: newPortfolio,
                  }),
                });
                setNewPortfolio({
                  titleEn: "",
                  clientName: "",
                  category: "AI & Software",
                  summaryEn: "",
                });
                loadAdminData();
              }}
              className="mt-4 space-y-3 text-xs"
            >
              <input
                type="text"
                required
                placeholder="Project Title *"
                value={newPortfolio.titleEn}
                onChange={(e) =>
                  setNewPortfolio((p) => ({ ...p, titleEn: e.target.value }))
                }
                className="w-full rounded-xl border border-white/15 bg-slate-950 px-3 py-2 text-white"
              />
              <input
                type="text"
                required
                placeholder="Verified Client / Division Name *"
                value={newPortfolio.clientName}
                onChange={(e) =>
                  setNewPortfolio((p) => ({ ...p, clientName: e.target.value }))
                }
                className="w-full rounded-xl border border-white/15 bg-slate-950 px-3 py-2 text-white"
              />
              <textarea
                rows={3}
                required
                placeholder="Verified Architecture Summary *"
                value={newPortfolio.summaryEn}
                onChange={(e) =>
                  setNewPortfolio((p) => ({ ...p, summaryEn: e.target.value }))
                }
                className="w-full rounded-xl border border-white/15 bg-slate-950 px-3 py-2 text-white"
              />
              <button
                type="submit"
                className="rounded-xl bg-cyan-400 px-4 py-2 font-semibold text-slate-950"
              >
                Publish Project
              </button>
            </form>
          </GlassPanel3D>

          {/* Add Verified Testimonial */}
          <GlassPanel3D className="p-6">
            <h2 className="font-display text-lg font-bold text-white">
              Publish Verified Client Testimonial
            </h2>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await fetch("/api/admin/catalog", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    entity: "testimonial",
                    action: "create",
                    data: { ...newTestimonial, verified: true },
                  }),
                });
                setNewTestimonial({
                  authorName: "",
                  authorRole: "",
                  company: "",
                  quoteEn: "",
                });
                loadAdminData();
              }}
              className="mt-4 space-y-3 text-xs"
            >
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  placeholder="Client Name *"
                  value={newTestimonial.authorName}
                  onChange={(e) =>
                    setNewTestimonial((p) => ({ ...p, authorName: e.target.value }))
                  }
                  className="rounded-xl border border-white/15 bg-slate-950 px-3 py-2 text-white"
                />
                <input
                  type="text"
                  required
                  placeholder="Role & Company *"
                  value={newTestimonial.company}
                  onChange={(e) =>
                    setNewTestimonial((p) => ({
                      ...p,
                      company: e.target.value,
                      authorRole: "Verified Client",
                    }))
                  }
                  className="rounded-xl border border-white/15 bg-slate-950 px-3 py-2 text-white"
                />
              </div>
              <textarea
                rows={3}
                required
                placeholder="Verified Testimonial Quote *"
                value={newTestimonial.quoteEn}
                onChange={(e) =>
                  setNewTestimonial((p) => ({ ...p, quoteEn: e.target.value }))
                }
                className="w-full rounded-xl border border-white/15 bg-slate-950 px-3 py-2 text-white"
              />
              <button
                type="submit"
                className="rounded-xl bg-violet-500 px-4 py-2 font-semibold text-white"
              >
                Save Verified Testimonial
              </button>
            </form>
          </GlassPanel3D>
        </div>
      )}
    </div>
  );
}
