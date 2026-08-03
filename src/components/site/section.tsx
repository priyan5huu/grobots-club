import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "./motion-primitives";

export function Section({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn("relative px-5 py-24 sm:px-8 md:py-32 lg:py-36 overflow-hidden", className)}
    >
      {/* Subtle tech background grids in select sections */}
      <div className="absolute inset-0 -z-50 tech-grid-overlay opacity-30 pointer-events-none" />
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal
      className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}
      variant="heavy"
    >
      {eyebrow ? (
        <div
          className={cn(
            "flex items-center gap-2 mb-4 font-mono text-[0.6875rem] tracking-[0.25em] text-accent uppercase",
            align === "center" && "justify-center",
          )}
        >
          <span className="text-accent/60">//</span>
          <span>{eyebrow}</span>
          <span className="h-1 w-1 rounded-full bg-accent animate-pulse" />
        </div>
      ) : null}
      <h2 className="text-[1.875rem] leading-[1.05] font-bold tracking-[-0.03em] text-balance sm:text-4xl md:text-[3rem] text-foreground">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-[64ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      ) : null}

      {/* Handcrafted tech divider instead of generic gradient rule */}
      <div className={cn("mt-8 flex items-center gap-3", align === "center" && "justify-center")}>
        <span className="h-px w-12 bg-accent/40" />
        <span className="font-mono text-[9px] text-accent/60 tracking-wider font-semibold">
          SYS.grobots.v2
        </span>
        <span className="h-px w-4 bg-accent/40" />
      </div>
    </Reveal>
  );
}

export function StatBlock({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{children}</div>;
}

export function Stat({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="tech-card px-5 py-8 text-center transition-all duration-300 sm:px-6 sm:py-9">
      {/* Decorative tiny cyber corner markers */}
      <span className="absolute top-2 left-2 font-mono text-[8px] text-muted-foreground/30">+</span>
      <span className="absolute top-2 right-2 font-mono text-[8px] text-muted-foreground/30">
        +
      </span>
      <span className="absolute bottom-2 left-2 font-mono text-[8px] text-muted-foreground/30">
        +
      </span>
      <span className="absolute bottom-2 right-2 font-mono text-[8px] text-muted-foreground/30">
        +
      </span>

      <p className="text-gradient font-display text-4xl font-extrabold tracking-tight sm:text-5xl leading-none">
        {children}
      </p>
      <p className="mt-3 text-[0.625rem] font-mono tracking-[0.2em] text-muted-foreground uppercase font-medium">
        {label}
      </p>
    </div>
  );
}
