"use client";

import { useActionState } from "react";
import { submitBrief, type BriefState } from "@/app/contact/actions";
import { cx } from "@/components/ui/primitives";

const budgets = ["Under ₦500k", "₦500k – ₦2m", "₦2m – ₦5m", "₦5m+", "Not sure yet"];
const timelines = ["ASAP", "Within a month", "1–3 months", "Flexible"];

const field = "w-full border-0 border-b border-ink/25 bg-transparent px-0 py-3 text-lg outline-none transition-colors placeholder:text-soft focus:border-ink";

export function ContactForm({
  services,
  defaultService,
  defaultPackage,
}: {
  services: { slug: string; title: string }[];
  defaultService?: string;
  defaultPackage?: string;
}) {
  const [state, action, pending] = useActionState<BriefState, FormData>(submitBrief, { status: "idle" });

  if (state.status === "success") {
    return (
      <div className="rounded-3xl bg-ink p-10 text-chalk" role="status">
        <p className="eyebrow text-accent">Brief received</p>
        <p className="t-h2 mt-4">Thank you. <span className="text-accent">We’ll be in touch.</span></p>
        <p className="mt-4 text-mist">We usually reply within one working day.</p>
      </div>
    );
  }

  const err = (name: string) =>
    state.errors?.[name] ? <p className="mt-2 text-sm text-[#b42318]">{state.errors[name]}</p> : null;

  return (
    <form action={action} className="space-y-10" noValidate>
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow text-muted">Name *</span>
          <input name="name" required autoComplete="name" className={field} aria-invalid={!!state.errors?.name} />
          {err("name")}
        </label>
        <label className="block">
          <span className="eyebrow text-muted">Email *</span>
          <input name="email" type="email" required autoComplete="email" className={field} aria-invalid={!!state.errors?.email} />
          {err("email")}
        </label>
        <label className="block">
          <span className="eyebrow text-muted">Phone / WhatsApp</span>
          <input name="phone" type="tel" autoComplete="tel" className={field} />
        </label>
        <label className="block">
          <span className="eyebrow text-muted">Company</span>
          <input name="company" autoComplete="organization" className={field} />
        </label>
      </div>

      <fieldset>
        <legend className="eyebrow text-muted">What do you need?</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {services.map((s) => (
            <label key={s.slug} className="cursor-pointer">
              <input type="checkbox" name="services" value={s.title} defaultChecked={s.slug === defaultService} className="peer sr-only" />
              <span className="inline-flex rounded-full border border-ink/25 px-4 py-2 text-sm transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-chalk peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2">
                {s.title}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow text-muted">Budget</span>
          <select name="budget" className={cx(field, "cursor-pointer")} defaultValue="">
            <option value="" disabled>Select a range</option>
            {budgets.map((b) => <option key={b}>{b}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="eyebrow text-muted">Timeline</span>
          <select name="timeline" className={cx(field, "cursor-pointer")} defaultValue="">
            <option value="" disabled>Select a timeline</option>
            {timelines.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
      </div>

      <label className="block">
        <span className="eyebrow text-muted">Tell us about the project *</span>
        <textarea
          name="message"
          rows={5}
          required
          defaultValue={defaultPackage ? `I’m interested in the ${defaultPackage} package.\n\n` : ""}
          className={cx(field, "resize-y")}
          aria-invalid={!!state.errors?.message}
        />
        {err("message")}
      </label>

      {/* Honeypot */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="text-[#b42318]">{state.message}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="group inline-flex items-center gap-3 bg-ink px-7 py-4 font-medium text-chalk transition-colors hover:bg-ink-2 disabled:opacity-60"
      >
        <span aria-hidden className="size-2 bg-accent transition-transform group-hover:rotate-45" />
        {pending ? "Sending…" : "Send brief"}
      </button>
    </form>
  );
}
