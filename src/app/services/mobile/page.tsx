import type { Metadata } from "next";
import { SERVICE_PILLARS } from "@/lib/visionx-data";
import { ServiceDivisionView } from "@/components/sections/ServiceDivisionView";

export const metadata: Metadata = {
  title: "Mobile Application Development",
  description:
    "Native iOS, Android, Flutter cross-platform, and enterprise mobile solutions by VisionX Innovations.",
};

export default function MobileServicesPage() {
  return (
    <ServiceDivisionView
      badge="MOBILE ENGINEERING DIVISION"
      headline="Next-Generation Mobile Applications"
      summary="High-frame-rate iOS, Android, and Flutter applications engineered with offline resilience, biometric security, and native AI integration."
      services={[SERVICE_PILLARS[3]]}
    />
  );
}
