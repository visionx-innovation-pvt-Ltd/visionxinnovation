import type { Metadata } from "next";
import { GlassPanel3D } from "@/components/ui/GlassPanel3D";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "VisionX Innovations data protection, AI interaction, and microphone privacy policy.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <GlassPanel3D className="space-y-6 p-8 sm:p-12">
        <span className="font-mono text-xs text-cyan-300 uppercase">
          LEGAL & DATA GOVERNANCE
        </span>
        <h1 className="font-display text-3xl font-bold text-white">
          Privacy Policy
        </h1>
        <p className="text-sm leading-relaxed text-slate-300">
          VisionX Innovations (“VisionX”, “we”, “our”) respects your privacy and safeguards all project inquiry, consultation, AI conversation, and voice recording data submitted through this platform.
        </p>
        <section className="space-y-2 text-sm text-slate-300">
          <h2 className="font-display text-lg font-bold text-white">
            1. Information We Collect
          </h2>
          <p>
            When you submit a project configuration, book a consultation, send a contact inquiry, or create a Customer Portal account, we collect the contact details, project specifications, uploaded specification files, and communication messages you voluntarily provide.
          </p>
        </section>
        <section className="space-y-2 text-sm text-slate-300">
          <h2 className="font-display text-lg font-bold text-white">
            2. Microphone, Voice Messages & AI Assistant Data
          </h2>
          <p>
            Microphone access is never activated automatically. Browser permissions are requested strictly after you accept the voice privacy notice and click to start speaking or recording a voice message. Voice messages are stored securely only when you explicitly submit them. AI chat transcripts may be stored to preserve session continuity and allow escalation to our human engineering team.
          </p>
        </section>
        <section className="space-y-2 text-sm text-slate-300">
          <h2 className="font-display text-lg font-bold text-white">
            3. Contact & Data Requests
          </h2>
          <p>
            To request access, correction, or deletion of your inquiry data, email us directly at{" "}
            <a
              href="mailto:innovationvisionx@gmail.com"
              className="text-cyan-300 underline"
            >
              innovationvisionx@gmail.com
            </a>
            .
          </p>
        </section>
      </GlassPanel3D>
    </div>
  );
}
