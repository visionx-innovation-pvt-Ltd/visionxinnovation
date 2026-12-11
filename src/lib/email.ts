import nodemailer from "nodemailer";
import { prisma } from "./prisma";

export const OFFICIAL_BUSINESS_EMAIL =
  process.env.BUSINESS_EMAIL || "innovationvisionx@gmail.com";

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[char];
  });
}

export function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS
  );
}

export async function sendEmailNotification(params: {
  to: string;
  subject: string;
  html: string;
  text: string;
  referenceId?: string;
}): Promise<{ sent: boolean; status: "SENT" | "QUEUED_NO_SMTP" | "FAILED"; error?: string }> {
  const { to, subject, html, text, referenceId } = params;

  if (!isSmtpConfigured()) {
    await prisma.emailLog.create({
      data: {
        recipientEmail: to,
        subject,
        bodyPreview: text.slice(0, 400),
        status: "QUEUED_NO_SMTP",
        errorMessage: "SMTP environment variables not configured",
        referenceId,
      },
    });
    return { sent: false, status: "QUEUED_NO_SMTP" };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from:
        process.env.SMTP_FROM ||
        `VisionX Innovations <${OFFICIAL_BUSINESS_EMAIL}>`,
      to,
      subject,
      text,
      html,
    });

    await prisma.emailLog.create({
      data: {
        recipientEmail: to,
        subject,
        bodyPreview: text.slice(0, 400),
        status: "SENT",
        referenceId,
      },
    });

    return { sent: true, status: "SENT" };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown SMTP error";
    await prisma.emailLog.create({
      data: {
        recipientEmail: to,
        subject,
        bodyPreview: text.slice(0, 400),
        status: "FAILED",
        errorMessage: message,
        referenceId,
      },
    });
    return { sent: false, status: "FAILED", error: message };
  }
}

export async function notifyCustomerAndCompany(params: {
  customerEmail: string;
  customerName: string;
  subject: string;
  summaryText: string;
  summaryHtml: string;
  referenceId: string;
}) {
  const safeName = escapeHtml(params.customerName);
  const safeEmail = escapeHtml(params.customerEmail);
  const safeReference = escapeHtml(params.referenceId);
  const customerRes = await sendEmailNotification({
    to: params.customerEmail,
    subject: `[VisionX Innovations] ${params.subject} (${params.referenceId})`,
    text: `Hello ${params.customerName},\n\n${params.summaryText}\n\nReference ID: ${params.referenceId}\n\nVisionX Innovations\nEmpowering Vision. Enhancing Reality.\n${OFFICIAL_BUSINESS_EMAIL}`,
    html: `<div style="font-family:Arial,sans-serif;background:#050816;color:#e2e8f0;padding:24px;border-radius:12px;">
      <h2 style="color:#00d4ff;margin-top:0;">VisionX Innovations</h2>
      <p>Hello ${safeName},</p>
      ${params.summaryHtml}
      <p style="margin-top:16px;padding:12px;background:#0f172a;border:1px solid #1e293b;border-radius:8px;">
        <strong>Reference ID:</strong> ${safeReference}
      </p>
      <p style="color:#94a3b8;font-size:12px;margin-top:24px;">Empowering Vision. Enhancing Reality. | ${OFFICIAL_BUSINESS_EMAIL}</p>
    </div>`,
    referenceId: params.referenceId,
  });

  const companyRes = await sendEmailNotification({
    to: OFFICIAL_BUSINESS_EMAIL,
    subject: `[New Submission] ${params.subject} (${params.referenceId})`,
    text: `Customer: ${params.customerName} (${params.customerEmail})\nReference ID: ${params.referenceId}\n\n${params.summaryText}`,
    html: `<div style="font-family:Arial,sans-serif;padding:20px;">
      <h3>New VisionX Submission (${params.referenceId})</h3>
      <p><strong>Customer:</strong> ${safeName} (${safeEmail})</p>
      ${params.summaryHtml}
    </div>`,
    referenceId: params.referenceId,
  });

  return { customerRes, companyRes };
}
