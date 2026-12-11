"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  Calendar,
  Download,
  FileUp,
  LogOut,
  MessageSquare,
  Send,
} from "lucide-react";
import { GlassPanel3D } from "@/components/ui/GlassPanel3D";
import { useVisionX } from "@/components/providers/VisionXProvider";

interface ProjectDoc {
  id: string;
  fileName: string;
  sizeBytes: number;
  uploadedByRole: string;
  createdAt: string;
}

interface ProjectMsg {
  id: string;
  senderName: string;
  senderRole: string;
  message: string;
  createdAt: string;
}

interface ProjectUpdate {
  id: string;
  title: string;
  description: string;
  status: string;
  createdAt: string;
}

interface CustomerProject {
  id: string;
  referenceId: string;
  serviceCategory: string;
  title: string;
  description: string;
  budgetAmount: string;
  budgetCurrency: string;
  timeline: string;
  status: string;
  quotationAmount: string | null;
  quotationCurrency: string | null;
  quotationNotes: string | null;
  createdAt: string;
  documents: ProjectDoc[];
  messages: ProjectMsg[];
  updates: ProjectUpdate[];
}

interface ConsultationItem {
  id: string;
  referenceId: string;
  type: string;
  meetingPlatform: string | null;
  meetingLink: string | null;
  meetingStatus: string;
  preferredDate: string;
  preferredTime: string;
  timeZone: string;
  projectCategory: string;
}

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export default function CustomerDashboardPage() {
  const router = useRouter();
  const { user, refreshUser } = useVisionX();
  const [projects, setProjects] = useState<CustomerProject[]>([]);
  const [consultations, setConsultations] = useState<ConsultationItem[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [messageDrafts, setMessageDrafts] = useState<Record<string, string>>({});
  const [uploadingId, setUploadingId] = useState<string | null>(null);

  const loadPortalData = useCallback(async () => {
    setLoading(true);
    try {
      const [pRes, cRes, nRes] = await Promise.all([
        fetch("/api/projects", { cache: "no-store" }),
        fetch("/api/consultations", { cache: "no-store" }),
        fetch("/api/customer/notifications", { cache: "no-store" }),
      ]);
      if (pRes.status === 401) {
        setLoading(false);
        return;
      }
      if (pRes.ok) {
        const pd = (await pRes.json()) as { projects: CustomerProject[] };
        setProjects(pd.projects || []);
      }
      if (cRes.ok) {
        const cd = (await cRes.json()) as { consultations: ConsultationItem[] };
        setConsultations(cd.consultations || []);
      }
      if (nRes.ok) {
        const nd = (await nRes.json()) as { notifications: NotificationItem[] };
        setNotifications(nd.notifications || []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // This starts async requests; the state updates happen after they resolve.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadPortalData();
  }, [loadPortalData]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    await refreshUser();
    router.push("/login");
  };

  const sendMessage = async (projectId: string) => {
    const text = (messageDrafts[projectId] || "").trim();
    if (!text) return;
    const res = await fetch(`/api/projects/${projectId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text }),
    });
    if (res.ok) {
      setMessageDrafts((prev) => ({ ...prev, [projectId]: "" }));
      await loadPortalData();
    }
  };

  const uploadDoc = async (projectId: string, file: File) => {
    setUploadingId(projectId);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch(`/api/projects/${projectId}`, {
        method: "POST",
        body: fd,
      });
      if (res.ok) {
        await loadPortalData();
      }
    } finally {
      setUploadingId(null);
    }
  };

  if (!loading && !user) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <GlassPanel3D className="p-8">
          <h1 className="font-display text-2xl font-bold text-white">
            Customer Portal Authentication Required
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            Please sign in or register with the email used on your project inquiry to track status, quotations, documents, and team messages.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-block rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-2.5 text-xs font-semibold text-slate-950"
          >
            Go to Portal Login
          </Link>
        </GlassPanel3D>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
            VISIONX CLIENT PORTAL
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold text-white">
            Welcome, {user?.name || "Client"}
          </h1>
          <p className="text-xs text-slate-400">
            {user?.email} {user?.companyName ? `· ${user.companyName}` : ""}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/start-project"
            className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2 text-xs font-semibold text-slate-950"
          >
            + New Project Request
          </Link>
          <Link
            href="/book-consultation"
            className="rounded-full border border-cyan-400/35 bg-cyan-500/10 px-5 py-2 text-xs text-cyan-200"
          >
            Schedule Call
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-slate-300 hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Notifications */}
      {notifications.length > 0 && (
        <GlassPanel3D className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-sm font-bold text-white">
              <Bell className="h-4 w-4 text-cyan-300" />
              Team Notifications
            </h2>
            <button
              type="button"
              onClick={async () => {
                await fetch("/api/customer/notifications", { method: "PATCH" });
                loadPortalData();
              }}
              className="text-[11px] text-cyan-300 hover:underline"
            >
              Mark all read
            </button>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {notifications.slice(0, 4).map((n) => (
              <div
                key={n.id}
                className={`rounded-xl border p-3 text-xs ${
                  n.read
                    ? "border-white/10 bg-slate-950/40 text-slate-400"
                    : "border-cyan-400/35 bg-cyan-500/10 text-cyan-100"
                }`}
              >
                <p className="font-semibold">{n.title}</p>
                <p className="mt-0.5">{n.message}</p>
              </div>
            ))}
          </div>
        </GlassPanel3D>
      )}

      {/* Project Requests */}
      <section className="space-y-5">
        <h2 className="font-display text-xl font-bold text-white">
          Submitted Project Requests & Quotations ({projects.length})
        </h2>

        {projects.length === 0 ? (
          <GlassPanel3D className="p-8 text-center">
            <p className="text-sm text-slate-300">
              No project requests linked to your account yet.
            </p>
            <Link
              href="/start-project"
              className="mt-4 inline-block rounded-full bg-cyan-400 px-5 py-2 text-xs font-semibold text-slate-950"
            >
              Configure Your First Project
            </Link>
          </GlassPanel3D>
        ) : (
          projects.map((prj) => (
            <GlassPanel3D key={prj.id} className="p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-cyan-300">
                      {prj.referenceId}
                    </span>
                    <span className="rounded-full border border-violet-400/35 bg-violet-500/15 px-2.5 py-0.5 font-mono text-[10px] text-violet-200">
                      {prj.status.replace(/_/g, " ")}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-xl font-bold text-white">
                    {prj.title}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {prj.serviceCategory} · Budget: {prj.budgetAmount} ({prj.budgetCurrency}) · Timeline: {prj.timeline}
                  </p>
                </div>

                {prj.quotationAmount && (
                  <div className="rounded-2xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-2.5 text-right">
                    <p className="font-mono text-[10px] text-emerald-300 uppercase">
                      Official Quotation
                    </p>
                    <p className="font-mono text-lg font-bold text-white">
                      {prj.quotationAmount} {prj.quotationCurrency || prj.budgetCurrency}
                    </p>
                    {prj.quotationNotes && (
                      <p className="mt-0.5 max-w-xs text-[11px] text-emerald-200">
                        {prj.quotationNotes}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-5 grid gap-6 lg:grid-cols-3">
                {/* Updates Timeline */}
                <div>
                  <h4 className="mb-2.5 font-display text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                    Project Updates
                  </h4>
                  <div className="space-y-2.5">
                    {prj.updates.map((u) => (
                      <div
                        key={u.id}
                        className="rounded-xl border border-white/10 bg-slate-950/60 p-3 text-xs"
                      >
                        <p className="font-semibold text-white">{u.title}</p>
                        <p className="mt-1 text-slate-400">{u.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Documents */}
                <div>
                  <h4 className="mb-2.5 font-display text-xs font-semibold tracking-wider text-violet-300 uppercase">
                    Project Documents ({prj.documents.length})
                  </h4>
                  <div className="space-y-2">
                    {prj.documents.map((doc) => (
                      <a
                        key={doc.id}
                        href={`/api/documents/${doc.id}`}
                        className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-xs text-slate-200 hover:border-cyan-400/40"
                      >
                        <span className="truncate">{doc.fileName}</span>
                        <Download className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
                      </a>
                    ))}
                    <label className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-cyan-400/40 bg-cyan-500/5 px-3 py-2.5 text-xs text-cyan-200 hover:bg-cyan-500/15">
                      <FileUp className="h-4 w-4" />
                      <span>
                        {uploadingId === prj.id
                          ? "Uploading..."
                          : "Upload Additional Document"}
                      </span>
                      <input
                        type="file"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) uploadDoc(prj.id, f);
                        }}
                      />
                    </label>
                  </div>
                </div>

                {/* Team Communication */}
                <div className="flex flex-col justify-between">
                  <div>
                    <h4 className="mb-2.5 flex items-center gap-1.5 font-display text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                      <MessageSquare className="h-3.5 w-3.5" />
                      Team Communication
                    </h4>
                    <div className="max-h-44 space-y-2 overflow-y-auto pr-1">
                      {prj.messages.length === 0 ? (
                        <p className="text-xs text-slate-500">
                          No messages yet. Ask a question to our engineering team.
                        </p>
                      ) : (
                        prj.messages.map((m) => (
                          <div
                            key={m.id}
                            className={`rounded-xl p-2.5 text-xs ${
                              m.senderRole === "ADMIN"
                                ? "border border-cyan-400/30 bg-cyan-500/10 text-cyan-100"
                                : "border border-white/10 bg-slate-950/65 text-slate-200"
                            }`}
                          >
                            <p className="font-mono text-[10px] text-slate-400">
                              {m.senderName} ({m.senderRole})
                            </p>
                            <p className="mt-0.5">{m.message}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="mt-3 flex gap-2">
                    <input
                      type="text"
                      placeholder="Write a message to VisionX..."
                      value={messageDrafts[prj.id] || ""}
                      onChange={(e) =>
                        setMessageDrafts((prev) => ({
                          ...prev,
                          [prj.id]: e.target.value,
                        }))
                      }
                      className="flex-1 rounded-xl border border-white/15 bg-slate-950/75 px-3 py-2 text-xs text-white outline-none focus:border-cyan-400"
                    />
                    <button
                      type="button"
                      onClick={() => sendMessage(prj.id)}
                      aria-label="Send team message"
                      className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400 text-slate-950"
                    >
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </GlassPanel3D>
          ))
        )}
      </section>

      {/* Consultations */}
      <section className="space-y-4">
        <h2 className="flex items-center gap-2 font-display text-xl font-bold text-white">
          <Calendar className="h-5 w-5 text-violet-300" />
          Meeting & Consultation Schedules ({consultations.length})
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {consultations.map((c) => (
            <GlassPanel3D key={c.id} className="p-5 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono text-cyan-300">{c.referenceId}</span>
                <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10px]">
                  {c.meetingStatus}
                </span>
              </div>
              <p className="mt-2 font-display text-base font-bold text-white">
                {c.projectCategory} ({c.type.replace("_", " ")})
              </p>
              <p className="mt-1 text-slate-300">
                {c.preferredDate} · {c.preferredTime} ({c.timeZone})
              </p>
              {c.meetingLink && (
                <a
                  href={c.meetingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block rounded-lg bg-cyan-400 px-3 py-1.5 font-semibold text-slate-950"
                >
                  Join {c.meetingPlatform}
                </a>
              )}
            </GlassPanel3D>
          ))}
        </div>
      </section>
    </div>
  );
}
