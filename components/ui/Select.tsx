"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { cx } from "@/components/ui/primitives";

/**
 * Custom dropdown (no native <select>). Accessible listbox pattern:
 * button[aria-haspopup=listbox] + ul[role=listbox], keyboard support, outside-click close.
 * Submits its value through a hidden input so it works in plain <form> actions.
 */
export function Select({
  name,
  label,
  options,
  placeholder = "Select",
  defaultValue = "",
}: {
  name: string;
  label: string;
  options: string[];
  placeholder?: string;
  defaultValue?: string;
}) {
  const id = useId();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(defaultValue);
  const [active, setActive] = useState(Math.max(0, options.indexOf(defaultValue)));
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    listRef.current?.focus();
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const choose = (i: number) => {
    setValue(options[i]);
    setActive(i);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const onButtonKey = (e: KeyboardEvent) => {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      setOpen(true);
    }
  };

  const onListKey = (e: KeyboardEvent) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((i) => Math.min(options.length - 1, i + 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive((i) => Math.max(0, i - 1));
        break;
      case "Home":
        e.preventDefault();
        setActive(0);
        break;
      case "End":
        e.preventDefault();
        setActive(options.length - 1);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        choose(active);
        break;
      case "Escape":
      case "Tab":
        setOpen(false);
        buttonRef.current?.focus();
        break;
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <span id={`${id}-label`} className="eyebrow text-muted">{label}</span>
      <input type="hidden" name={name} value={value} />
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${id}-label ${id}-value`}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onButtonKey}
        className={cx(
          "flex w-full items-center justify-between border-b py-3 text-left text-lg transition-colors focus-visible:border-ink focus-visible:shadow-none focus-visible:outline-none",
          open ? "border-ink" : "border-ink/25 hover:border-ink",
        )}
      >
        <span id={`${id}-value`} className={value ? "text-ink" : "text-soft"}>{value || placeholder}</span>
        <svg aria-hidden viewBox="0 0 24 24" className={cx("size-5 transition-transform duration-300", open && "rotate-180")} fill="none">
          <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            ref={listRef}
            role="listbox"
            tabIndex={-1}
            aria-labelledby={`${id}-label`}
            aria-activedescendant={`${id}-opt-${active}`}
            onKeyDown={onListKey}
            initial={reduce ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
            className="absolute inset-x-0 top-full z-30 mt-2 border border-ink/15 bg-card p-1.5 shadow-[0_12px_40px_rgb(17_19_22/0.12)] outline-none focus-visible:shadow-[0_12px_40px_rgb(17_19_22/0.12)] focus-visible:outline-none"
          >
            {options.map((opt, i) => {
              const selected = opt === value;
              return (
                <li
                  key={opt}
                  id={`${id}-opt-${i}`}
                  role="option"
                  aria-selected={selected}
                  onPointerEnter={() => setActive(i)}
                  onClick={() => choose(i)}
                  className={cx(
                    "flex cursor-pointer items-center justify-between px-4 py-3 text-base transition-colors",
                    i === active ? "bg-ink text-chalk" : "text-ink",
                  )}
                >
                  {opt}
                  {selected && <span aria-hidden className={cx("size-2", i === active ? "bg-accent" : "bg-ink")} />}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
