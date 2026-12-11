import type { Metadata } from "next";
import { SERVICE_PILLARS } from "@/lib/visionx-data";
import { ServiceDivisionView } from "@/components/sections/ServiceDivisionView";

export const metadata: Metadata = {
  title: "Technology & Services",
  description:
    "Explore all 7 VisionX Innovations technology divisions: AI, Chatbots & Voice, Web & SaaS, Mobile Apps, Smart Technology & AR, UI/UX, and Digital Transformation.",
};

export default function ServicesPage() {
  return (
    <ServiceDivisionView
      badge="COMPLETE TECHNOLOGY ECOSYSTEM"
      headline="Seven Specialized Engineering Divisions"
      summary="Every engagement combines enterprise software precision, applied artificial intelligence, and future-ready human-computer interaction."
      services={SERVICE_PILLARS}
    />
  );
}
