import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

export function Eyebrow({ children, tone = "light", className }: { children: ReactNode; tone?: "light" | "dark"; className?: string }) {
  return (
    <p className={cx("eyebrow flex items-center gap-2", tone === "dark" ? "text-accent" : "text-muted", className)}>
      <span aria-hidden className={cx("inline-block size-1.5", tone === "dark" ? "bg-accent" : "bg-ink")} />
      {children}
    </p>
  );
}

/** Signature two-tone headline: statement + quieter follow-on (grey on light, yellow on dark). */
export function TwoTone({
  lead,
  follow,
  tone = "light",
  as: Tag = "h2",
  className = "t-h2",
  breakLine = false,
}: {
  lead: string;
  follow: string;
  tone?: "light" | "dark";
  as?: "h1" | "h2" | "h3";
  className?: string;
  breakLine?: boolean;
}) {
  return (
    <Tag className={cx(className, tone === "dark" ? "text-chalk" : "text-ink")}>
      {lead}
      {breakLine ? <br /> : " "}
      <span className={tone === "dark" ? "text-accent" : "text-soft"}>{follow}</span>
    </Tag>
  );
}

/** Figma-style selection frame with corner and mid handles. */
export function SelectionFrame({ children, tone = "light", className }: { children: ReactNode; tone?: "light" | "dark"; className?: string }) {
  const handle = cx("absolute size-2", tone === "dark" ? "bg-chalk" : "bg-ink");
  const border = tone === "dark" ? "border-chalk/40" : "border-ink/25";
  return (
    <div className={cx("relative border", border, className)}>
      <span aria-hidden className={cx(handle, "-left-1 -top-1")} />
      <span aria-hidden className={cx(handle, "-right-1 -top-1")} />
      <span aria-hidden className={cx(handle, "-bottom-1 -left-1")} />
      <span aria-hidden className={cx(handle, "-bottom-1 -right-1")} />
      <span aria-hidden className={cx(handle, "left-1/2 -top-1 -translate-x-1/2")} />
      <span aria-hidden className={cx(handle, "left-1/2 -bottom-1 -translate-x-1/2")} />
      {children}
    </div>
  );
}

/** Faint vertical grid lines behind light sections. */
export function GridLines() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <div className="container-x grid h-full grid-cols-4 md:grid-cols-6 lg:grid-cols-12">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className={cx(
              "border-l border-ink/[0.05]",
              i === 11 && "border-r",
              i >= 4 && "hidden md:block",
              i >= 6 && "md:hidden lg:block",
            )}
          />
        ))}
      </div>
    </div>
  );
}

type ButtonProps = ComponentProps<typeof Link> & { variant?: "dark" | "light" | "outline" | "outline-dark" };

export function Button({ variant = "dark", className, children, ...props }: ButtonProps) {
  const styles = {
    dark: "bg-ink text-chalk hover:bg-ink-2",
    light: "bg-chalk text-ink hover:bg-accent",
    outline: "border border-ink/25 text-ink hover:border-ink",
    "outline-dark": "border border-chalk/30 text-chalk hover:border-chalk",
  }[variant];
  const dot = variant === "dark" || variant === "outline-dark" ? "bg-accent" : "bg-ink";
  return (
    <Link
      className={cx(
        "group inline-flex items-center gap-3 px-6 py-3.5 text-[0.95rem] font-medium transition-colors duration-300",
        styles,
        className,
      )}
      {...props}
    >
      <span aria-hidden className={cx("size-2 transition-transform duration-300 group-hover:rotate-45", dot)} />
      {children}
    </Link>
  );
}

export function Pill({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <span
      className={cx(
        "inline-flex rounded-full border px-5 py-2.5 text-[0.95rem] font-medium md:text-base",
        tone === "dark" ? "border-chalk/25 text-chalk" : "border-ink/25 text-ink",
      )}
    >
      {children}
    </span>
  );
}

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M4 12h15m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" />
    </svg>
  );
}

export { cx };
