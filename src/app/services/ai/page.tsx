import type { Metadata } from "next";
import { SERVICE_PILLARS } from "@/lib/visionx-data";
import { ServiceDivisionView } from "@/components/sections/ServiceDivisionView";

export const metadata: Metadata = {
  title: "Artificial Intelligence & Voice Systems",
  description:
    "Custom AI solutions, Generative AI, Autonomous Agents, Computer Vision, NLP, AI Chatbots, and Real-Time Voice Assistants.",
};

export default function AiServicesPage() {
  return (
    <ServiceDivisionView
      badge="AI & NEURAL SYSTEMS DIVISION"
      headline="Artificial Intelligence, Chatbots & Voice Assistants"
      summary="From domain-adapted LLMs and computer vision to multilingual conversational voice agents integrated directly into enterprise workflows."
      services={SERVICE_PILLARS.slice(0, 2)}
    />
  );
}
