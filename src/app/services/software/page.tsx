import type { Metadata } from "next";
import { SERVICE_PILLARS } from "@/lib/visionx-data";
import { ServiceDivisionView } from "@/components/sections/ServiceDivisionView";

export const metadata: Metadata = {
  title: "Software Development, UI/UX & Digital Transformation",
  description:
    "Enterprise web platforms, SaaS, CRM/ERP systems, e-commerce, APIs, UI/UX design, and end-to-end digital automation.",
};

export default function SoftwareServicesPage() {
  return (
    <ServiceDivisionView
      badge="SOFTWARE & DIGITAL TRANSFORMATION"
      headline="Web Engineering, SaaS, UI/UX & Automation"
      summary="Scalable full-stack web applications, custom CRM/ERP architectures, creative design systems, and automated enterprise transformation."
      services={[SERVICE_PILLARS[2], SERVICE_PILLARS[5], SERVICE_PILLARS[6]]}
    />
  );
}
