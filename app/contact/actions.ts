"use server";

import { z } from "zod";
import { Resend } from "resend";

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

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Development fallback: no email provider configured yet.
    console.info("[contact] New brief (RESEND_API_KEY not set, not emailed):\n" + text);
    return { status: "success" };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM ?? "Echobeam Website <onboarding@resend.dev>",
      to: process.env.CONTACT_TO ?? "info@echobeamdigital.com",
      replyTo: b.email,
      subject: `New project brief — ${b.name}${b.company ? ` (${b.company})` : ""}`,
      text,
      html: `<pre style="font-family:system-ui,sans-serif;white-space:pre-wrap">${escape(text)}</pre>`,
    });
    if (error) throw new Error(error.message);
    return { status: "success" };
  } catch (err) {
    console.error("[contact] Failed to send brief", err);
    return { status: "error", message: "Something went wrong sending your brief. Please email or call us instead." };
  }
}
