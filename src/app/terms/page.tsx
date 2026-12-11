import type { Metadata } from "next";
import { GlassPanel3D } from "@/components/ui/GlassPanel3D";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions governing inquiries, quotations, and services at VisionX Innovations.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <GlassPanel3D className="space-y-6 p-8 sm:p-12">
        <span className="font-mono text-xs text-violet-300 uppercase">
          TERMS OF SERVICE
        </span>
        <h1 className="font-display text-3xl font-bold text-white">
          Terms & Conditions
        </h1>
        <section className="space-y-2 text-sm text-slate-300">
          <h2 className="font-display text-lg font-bold text-white">
            1. Project Inquiries & Quotations
          </h2>
          <p>
            Submitting requirements through the VisionX Project Configuration Wizard constitutes an official request for technical scoping and quotation. It does not constitute a binding commercial contract or automated payment obligation until a formal Statement of Work (SOW) and quotation are mutually accepted.
          </p>
        </section>
        <section className="space-y-2 text-sm text-slate-300">
          <h2 className="font-display text-lg font-bold text-white">
            2. Innovation Lab Product Lifecycle Statuses
          </h2>
          <p>
            Products showcased in the VisionX Innovation Lab carry explicit lifecycle statuses (Concept, Development, Beta, or Launched). Concept and Development initiatives represent active R&D prototypes and are not marketed as commercially shipping hardware or general-availability products.
          </p>
        </section>
        <section className="space-y-2 text-sm text-slate-300">
          <h2 className="font-display text-lg font-bold text-white">
            3. Intellectual Property & Contact
          </h2>
          <p>
            All VisionX branding, 3D visuals, and software architectures remain the intellectual property of VisionX Innovations unless transferred under a signed client agreement. Inquiries may be directed to{" "}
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
