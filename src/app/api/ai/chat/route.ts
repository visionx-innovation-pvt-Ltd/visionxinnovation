import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { notifyCustomerAndCompany } from "@/lib/email";
import {
  checkRateLimit,
  generateReferenceId,
  getClientIp,
} from "@/lib/rate-limit";
import { ensureSeeded } from "@/lib/seed";
import { INNOVATION_PRODUCTS, SERVICE_PILLARS } from "@/lib/visionx-data";

const chatSchema = z.object({
  sessionId: z.string().min(4).max(120),
  message: z.string().trim().min(1).max(3000),
  language: z.enum(["en", "ar"]).optional(),
  channel: z.enum(["CHAT", "VOICE"]).optional(),
  customerName: z.string().trim().max(120).optional(),
  customerEmail: z.string().trim().email().optional(),
  escalateToHuman: z.boolean().optional(),
  convertToProjectRequest: z.boolean().optional(),
});

function buildSystemPrompt(language: "en" | "ar") {
  const servicesSummary = SERVICE_PILLARS.map(
    (s) => `- ${s.titleEn}: ${s.subtitleEn}`
  ).join("\n");
  const productsSummary = INNOVATION_PRODUCTS.map(
    (p) => `- ${p.name} [Status: ${p.status}]: ${p.taglineEn}`
  ).join("\n");

  return `You are the official VisionX Innovations AI Assistant ("VisionX AI Core").
Company: VisionX Innovations — Tagline: "Empowering Vision. Enhancing Reality."
Official Business Email: innovationvisionx@gmail.com
Role: Understand client business goals in natural language, explain VisionX services and Innovation Lab products accurately, recommend the best technical architecture/services, gather project requirements (service, goals, features, budget currency USD/SAR/AED/INR, timeline, contact details), and guide them to Start Your Project (/start-project) or Book a Consultation (/book-consultation).
Language preference: Respond primarily in ${
    language === "ar" ? "Arabic (natural professional Arabic)" : "English"
  }, or seamlessly match whatever language the visitor writes in.

VisionX Services:
${servicesSummary}

VisionX Innovation Lab Products (NEVER claim Concept, Development, or Beta products are commercially launched):
${productsSummary}

Guidelines:
- Be concise, authoritative, visionary, and helpful.
- Never invent fake phone numbers, fake pricing commitments, or fake client testimonials.
- When the user describes what they want to build, recommend specific VisionX services, suggest practical technical components, and ask clarifying questions to help prepare a quotation request.`;
}

export async function POST(request: Request) {
  try {
    await ensureSeeded();
    const ip = getClientIp(request);
    const rl = checkRateLimit(`ai:${ip}`, 25, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "AI assistant rate limit reached. Please wait a moment." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = chatSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid AI request payload" },
        { status: 400 }
      );
    }

    const {
      sessionId,
      message,
      language = "en",
      channel = "CHAT",
      customerName,
      customerEmail,
      escalateToHuman,
      convertToProjectRequest,
    } = parsed.data;

    let conversation = await prisma.aiConversation.findUnique({
      where: { sessionId },
      include: { messages: { orderBy: { createdAt: "asc" }, take: 20 } },
    });

    if (!conversation) {
      conversation = await prisma.aiConversation.create({
        data: {
          sessionId,
          channel,
          language,
          customerName: customerName || null,
          customerEmail: customerEmail?.toLowerCase() || null,
        },
        include: { messages: true },
      });
    } else if (customerName || customerEmail) {
      await prisma.aiConversation.update({
        where: { id: conversation.id },
        data: {
          customerName: customerName || conversation.customerName,
          customerEmail:
            customerEmail?.toLowerCase() || conversation.customerEmail,
        },
      });
    }

    await prisma.aiMessage.create({
      data: {
        conversationId: conversation.id,
        role: "user",
        content: message,
      },
    });

    // Handle explicit human handoff / escalation
    if (escalateToHuman) {
      const refId = generateReferenceId("ESC");
      const transcript = [
        ...conversation.messages.map((m) => `${m.role.toUpperCase()}: ${m.content}`),
        `USER: ${message}`,
      ].join("\n");

      await prisma.aiConversation.update({
        where: { id: conversation.id },
        data: { escalated: true },
      });

      const emailAddr =
        customerEmail?.toLowerCase() ||
        conversation.customerEmail ||
        "visitor-pending-email@visionx-inquiry.local";
      const displayName =
        customerName || conversation.customerName || "Website Visitor";

      await prisma.contactInquiry.create({
        data: {
          referenceId: refId,
          name: displayName,
          email: emailAddr,
          subject: `AI Assistant Escalation (${channel})`,
          message: transcript,
          channel: "AI_ESCALATION",
        },
      });

      if (customerEmail || conversation.customerEmail) {
        await notifyCustomerAndCompany({
          customerEmail: emailAddr,
          customerName: displayName,
          subject: "AI Conversation Transferred to VisionX Engineering Team",
          referenceId: refId,
          summaryText: `Your AI session transcript has been transferred to our human engineering specialists.\n\nTranscript:\n${transcript}`,
          summaryHtml: `<p>Your conversation has been escalated to a VisionX specialist. Reference ID: <strong>${refId}</strong></p>`,
        });
      }

      return NextResponse.json({
        configured: true,
        escalated: true,
        referenceId: refId,
        reply:
          language === "ar"
            ? `تم تحويل محادثتك إلى فريق المهندسين البشريين بنجاح. الرقم المرجعي: ${refId}`
            : `Your conversation and requirements have been securely transferred to our human engineering team. Reference ID: ${refId}.`,
      });
    }

    // Handle explicit conversion of voice/chat session to a structured ProjectRequest
    if (convertToProjectRequest && customerEmail && customerName) {
      const refId = generateReferenceId("PRJ");
      const transcript = [
        ...conversation.messages.map((m) => `${m.role}: ${m.content}`),
        `user: ${message}`,
      ].join("\n");

      const prj = await prisma.projectRequest.create({
        data: {
          referenceId: refId,
          serviceCategory:
            conversation.detectedService || "Custom Technology Solution",
          title: `${channel === "VOICE" ? "Voice" : "AI Chat"} Discovery Inquiry`,
          description: transcript.slice(0, 4000),
          problemStatement: message.slice(0, 1500),
          targetAudience: "Captured via VisionX AI Assistant",
          requiredFeatures: message.slice(0, 2000),
          budgetAmount: conversation.detectedBudget || "To be scoped",
          budgetCurrency: "USD",
          timeline: "Flexible timeline",
          customerName,
          customerEmail: customerEmail.toLowerCase(),
          customerPhone: "Provided via follow-up",
          country: "International",
          preferredComm: "Email",
          source: channel === "VOICE" ? "VOICE_ASSISTANT" : "AI_CHAT",
        },
      });

      await prisma.projectUpdate.create({
        data: {
          projectRequestId: prj.id,
          title: "Captured via AI Assistant",
          description: "Structured project request generated from AI conversation.",
          status: "SUBMITTED",
        },
      });

      return NextResponse.json({
        configured: true,
        projectReferenceId: refId,
        reply:
          language === "ar"
            ? `تم تحويل طلبك إلى طلب مشروع رسمي برقم مرجعي: ${refId}.`
            : `I have converted your requirements into an official VisionX project inquiry (${refId}). Our engineering team will review it and prepare your quotation.`,
      });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          configured: false,
          savedSession: true,
          error:
            "Live AI provider is not configured yet. Add OPENAI_API_KEY in .env to enable real-time LLM responses. Your message has been saved securely, and you can escalate to our human team or submit the Project Wizard anytime.",
        },
        { status: 503 }
      );
    }

    const baseUrl = (
      process.env.AI_BASE_URL || "https://api.openai.com/v1"
    ).replace(/\/$/, "");
    const model = process.env.AI_MODEL || "gpt-4o-mini";

    const historyMessages = conversation.messages.map((m) => ({
      role: m.role as "user" | "assistant" | "system",
      content: m.content,
    }));

    const llmResponse = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        temperature: 0.5,
        max_tokens: 700,
        messages: [
          { role: "system", content: buildSystemPrompt(language) },
          ...historyMessages,
          { role: "user", content: message },
        ],
      }),
    });

    if (!llmResponse.ok) {
      const errText = await llmResponse.text();
      console.error("AI provider error:", llmResponse.status, errText);
      return NextResponse.json(
        {
          configured: true,
          error: "AI provider returned an error. Please try again or escalate to our team.",
        },
        { status: 502 }
      );
    }

    const data = (await llmResponse.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const reply =
      data.choices?.[0]?.message?.content?.trim() ||
      "I received your message, please share a bit more detail about what you would like to build.";

    await prisma.aiMessage.create({
      data: {
        conversationId: conversation.id,
        role: "assistant",
        content: reply,
      },
    });

    return NextResponse.json({
      configured: true,
      reply,
      sessionId,
    });
  } catch (err) {
    console.error("POST /api/ai/chat error:", err);
    return NextResponse.json(
      { error: "AI assistant error" },
      { status: 500 }
    );
  }
}
