"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** Rise-in on scroll: 28px up + fade, 700ms, staggered by `index`. */
export function Reveal({
  children,
  index = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  index?: number;
  className?: string;
  as?: "div" | "li" | "section";
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  const classes = `motion-reduce:opacity-100! motion-reduce:transform-none! ${className ?? ""}`;
  return (
    <Comp
      className={classes}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : index * 0.1, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </Comp>
  );
}

/** Photo settle: scale 1.06 → 1 over 1.4s. */
export function Settle({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const classes = `motion-reduce:opacity-100! motion-reduce:transform-none! ${className ?? ""}`;
  return (
    <motion.div
      className={classes}
      initial={{ scale: 1.06, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: reduce ? 0 : 1.4, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
