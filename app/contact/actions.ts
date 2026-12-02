"use server";

import { z } from "zod";
import nodemailer from "nodemailer";

export type BriefState = { status: "idle" | "success" | "error"; message?: string; errors?: Record<string, string> };

const brief = z.object({
  name: z.string().trim().min(2, "Please tell us your name."),
  email: z.email("Please enter a valid email."),
  phone: z.string().trim().max(40).optional(),
  company: z.string().trim().max(120).optional(),
  services: z.array(z.string()).default([]),
  budget: z.string().max(60).optional(),
  timeline: z.string().max(60).optional(),
  message: z.string().trim().min(10, "A sentence or two about the project helps us reply properly.").max(5000),
});

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function submitBrief(_prev: BriefState, formData: FormData): Promise<BriefState> {
  // Honeypot: real people never fill this hidden field.
  if (formData.get("website")) return { status: "success" };

  const parsed = brief.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") || undefined,
    company: formData.get("company") || undefined,
    services: formData.getAll("services").map(String),
    budget: formData.get("budget") || undefined,
    timeline: formData.get("timeline") || undefined,
    message: formData.get("message"),
  });

  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) errors[String(issue.path[0])] = issue.message;
    return { status: "error", message: "Please check the highlighted fields.", errors };
  }

  const b = parsed.data;
  const lines: [string, string | undefined][] = [
    ["Name", b.name],
    ["Email", b.email],
    ["Phone", b.phone],
    ["Company", b.company],
    ["Services", b.services.join(", ") || undefined],
    ["Budget", b.budget],
    ["Timeline", b.timeline],
  ];
  const text = `${lines.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${b.message}`;

  const emailReady = Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
  const sheetReady = Boolean(process.env.SHEET_WEBHOOK_URL && process.env.SHEET_WEBHOOK_TOKEN);

  if (!emailReady && !sheetReady) {
    // Development fallback: nothing configured yet (see docs/contact-form-setup.md).
    console.info("[contact] New brief (email and sheet not configured, only logged):\n" + text);
    return { status: "success" };
  }

  // Deliver to Zoho inbox and Google Sheet in parallel. The brief counts as received if either succeeds.
  const results = await Promise.allSettled([
    emailReady ? sendEmail(b, text) : Promise.reject(new Error("email not configured")),
    sheetReady ? saveToSheet(b) : Promise.reject(new Error("sheet not configured")),
  ]);
  results.forEach((r, i) => {
    if (r.status === "rejected" && !String(r.reason).includes("not configured")) {
      console.error(`[contact] ${i === 0 ? "Email" : "Sheet"} delivery failed`, r.reason);
    }
  });

  if (results.some((r) => r.status === "fulfilled")) return { status: "success" };
  return { status: "error", message: "Something went wrong sending your brief. Please email or call us instead." };
}

type Brief = z.infer<typeof brief>;

/** Send the brief through Echobeam's Zoho Mail account (SMTP). */
async function sendEmail(b: Brief, text: string) {
  const port = Number(process.env.SMTP_PORT ?? 465);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "smtppro.zoho.com",
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  await transport.sendMail({
    from: `"Echobeam Website" <${process.env.SMTP_USER}>`,
    to: process.env.CONTACT_TO ?? process.env.SMTP_USER,
    replyTo: `"${b.name.replace(/"/g, "")}" <${b.email}>`,
    subject: `New project brief — ${b.name}${b.company ? ` (${b.company})` : ""}`,
    text,
    html: `<pre style="font-family:system-ui,sans-serif;white-space:pre-wrap">${escape(text)}</pre>`,
  });
}

/** Append the brief as a row in the Google Sheet (via its Apps Script web app). */
async function saveToSheet(b: Brief) {
  const res = await fetch(process.env.SHEET_WEBHOOK_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      token: process.env.SHEET_WEBHOOK_TOKEN,
      submittedAt: new Date().toISOString(),
      name: b.name,
      email: b.email,
      phone: b.phone ?? "",
      company: b.company ?? "",
      services: b.services.join(", "),
      budget: b.budget ?? "",
      timeline: b.timeline ?? "",
      message: b.message,
    }),
    redirect: "follow",
    signal: AbortSignal.timeout(10_000),
  });
  const body = (await res.json().catch(() => null)) as { ok?: boolean } | null;
  if (!res.ok || !body?.ok) throw new Error(`Sheet webhook responded ${res.status}`);
}
