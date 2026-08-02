import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { SiteImage } from "./media";
import { Reveal } from "./motion-primitives";

export function FeatureCard({
  icon: Icon,
  title,
  children,
  delay = 0,
  className,
}: {
  icon?: LucideIcon;
  title: string;
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <Reveal delay={delay} className="h-full" variant="spring">
      <article
        className={cn(
          "tech-card group h-full p-6 sm:p-7 flex flex-col justify-between overflow-hidden",
          className,
        )}
      >
        <div>
          <div className="flex items-center justify-between">
            {Icon ? (
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary/50 text-accent transition-all duration-300 group-hover:border-accent/50 group-hover:bg-accent/10 group-hover:text-primary-glow">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
            ) : null}
            <span className="font-mono text-[9px] text-muted-foreground/30 select-none group-hover:text-accent/30 transition-colors duration-300">// 0x{(title.charCodeAt(0) || 0).toString(16).toUpperCase()}</span>
          </div>
          <h3 className="mt-5 font-display text-[1.125rem] font-bold tracking-tight text-foreground group-hover:text-accent transition-colors duration-300">
            {title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{children}</p>
        </div>
        
        {/* Subtle engineering line decor at bottom of card */}
        <div className="mt-6 h-px w-full bg-linear-to-r from-transparent via-border to-transparent opacity-40 group-hover:via-accent/20 transition-all duration-300" />
      </article>
    </Reveal>
  );
}

export function TimelineItem({
  period,
  title,
  children,
  delay = 0,
}: {
  period: string;
  title: string;
  children: ReactNode;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} as="li" className="relative pl-10 pb-8 last:pb-0" variant="swift">
      {/* Refined Node: pulsing ring and dot */}
      <span
        className="absolute top-1.5 left-[0.22rem] z-10 flex h-4 w-4 items-center justify-center rounded-full bg-background border-2 border-accent"
        aria-hidden="true"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
      </span>
      <div className="flex flex-col gap-1">
        <span className="tech-badge w-fit">{period}</span>
        <h3 className="mt-2 font-display text-lg font-bold text-foreground sm:text-xl">{title}</h3>
        <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
          {children}
        </p>
      </div>
    </Reveal>
  );
}

export function Timeline({ children }: { children: ReactNode }) {
  return (
    <ol className="relative space-y-2 before:absolute before:top-2 before:bottom-2 before:left-[0.67rem] before:w-px before:border-l before:border-dashed before:border-accent/30 sm:space-y-4">
      {children}
    </ol>
  );
}

export function GalleryGrid({
  images,
}: {
  images: { src: string; alt: string; label?: string }[];
}) {
  return (
    // Introduce asymmetrical column sizes / heights using CSS grids for a bespoke layout feel
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((image, i) => (
        <Reveal key={image.src + i} delay={i * 0.08} variant="spring">
          <figure className="group relative overflow-hidden rounded-2xl border border-border bg-surface/30 p-2 transition-all duration-300 hover:border-accent/40">
            <SiteImage
              src={image.src}
              alt={image.alt}
              {...(image.label ? { label: image.label } : {})}
              className="aspect-4/3 rounded-xl border-0"
            />
            {image.label ? (
              <figcaption className="mt-3 px-1 text-[0.625rem] font-mono tracking-[0.2em] text-muted-foreground uppercase">
                {image.label}
              </figcaption>
            ) : null}
          </figure>
        </Reveal>
      ))}
    </div>
  );
}

