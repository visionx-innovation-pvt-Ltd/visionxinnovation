import type { Metadata } from "next";
import { SERVICE_PILLARS } from "@/lib/visionx-data";
import { ServiceDivisionView } from "@/components/sections/ServiceDivisionView";

export const metadata: Metadata = {
  title: "Smart Technology & AR Solutions",
  description:
    "AI-powered smart glasses, Augmented Reality apps, assistive technology, IoT hubs, and intelligent navigation systems.",
};

export default function SmartTechServicesPage() {
  return (
    <ServiceDivisionView
      badge="SPATIAL COMPUTING & IOT LAB"
      headline="Smart Technology, Wearables & Augmented Reality"
      summary="Pioneering optical HUD experiences, assistive spatial tools, smart device ecosystems, and real-time edge IoT intelligence."
      services={[SERVICE_PILLARS[4]]}
    />
  );
}
