"use client";

import { motion, useInView, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

// Custom premium animation profiles
const EASE_SWIFT = [0.16, 1, 0.3, 1] as const;
const EASE_DECEL = [0.05, 0.7, 0.1, 1] as const;

export type MotionVariant = "swift" | "heavy" | "spring";

export function Reveal({
  children,
  delay = 0,
  y = 20,
  className,
  as = "div",
  variant = "swift",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "section" | "li" | "span";
  variant?: MotionVariant;
}) {
  const Comp = motion[as];

  // Define transition profile based on selected variant
  const transition =
    variant === "spring"
      ? {
          type: "spring",
          stiffness: 80,
          damping: 15,
          mass: 0.8,
          delay,
        }
      : variant === "heavy"
        ? {
            duration: 0.95,
            ease: EASE_DECEL,
            delay,
          }
        : {
            duration: 0.6,
            ease: EASE_SWIFT,
            delay,
          };

  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={transition}
    >
      {children}
    </Comp>
  );
}

export function TextReveal({
  text,
  className,
  wordClassName,
  delay = 0,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={cn("inline-block", className)}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.08em]">
          <motion.span
            className={cn("inline-block", wordClassName)}
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.8, delay: delay + i * 0.05, ease: EASE_SWIFT }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Counter({
  value,
  suffix = "",
  className,
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const raw = useMotionValue(0);
  const spring = useSpring(raw, { stiffness: 45, damping: 14 });

  useEffect(() => {
    if (inView) raw.set(value);
  }, [inView, raw, value]);

  useEffect(() => {
    return spring.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = `${Math.round(latest)}${suffix}`;
      }
    });
  }, [spring, suffix]);

  return (
    <span ref={ref} className={className} aria-label={`${value}${suffix}`}>
      0{suffix}
    </span>
  );
}

export function Parallax({
  children,
  className,
  amount = 12,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ y: amount }}
      whileInView={{ y: -amount }}
      viewport={{ margin: "-10%" }}
      transition={{ duration: 1.4, ease: "linear" }}
    >
      {children}
    </motion.div>
  );
}

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE_SWIFT }}
    >
      {children}
    </motion.div>
  );
}

