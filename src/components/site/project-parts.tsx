"use client";

import { Link } from "@tanstack/react-router";
import { ArrowRight, Cpu, Compass, Settings } from "lucide-react";

import { SiteImage } from "@/components/site/media";
import { Reveal } from "@/components/site/motion-primitives";
import type { Project, ProjectAchievement, ProjectImage, SpecItem } from "@/data/projects";
import { cn } from "@/lib/utils";

/** Preview card used on the Projects index and the home page showcase. */
export function ProjectPreviewCard({
  project,
  index = 0,
  className,
}: {
  project: Project;
  index?: number;
  className?: string;
}) {
  return (
    <Reveal delay={index * 0.08} className={cn("h-full", className)} variant="spring">
      <Link
        to="/projects/$slug"
        params={{ slug: project.slug }}
        className="tech-card group flex h-full flex-col overflow-hidden p-0"
      >
        <div className="relative">
          <SiteImage
            src={project.hero}
            alt={`${project.name} — ${project.category}`}
            label={`${project.name} hero`}
            className="aspect-16/10 rounded-none border-0 border-b border-border bg-black/60"
            imgClassName="object-contain object-center p-2 opacity-100 group-hover:scale-[1.03]"
            overlay={false}
          />
          {/* Cybernetic telemetry coordinate tag on image */}
          <span className="absolute top-3 right-3 z-10 tech-badge bg-background/80 backdrop-blur-xs opacity-75 group-hover:opacity-100 transition-opacity duration-300">
            SPEC.0{index + 1}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6 sm:p-7 relative">
          <p className="font-mono text-[0.625rem] tracking-[0.2em] text-accent uppercase">{project.category}</p>
          <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-foreground group-hover:text-accent transition-colors duration-300">
            {project.name}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
            {project.summary}
          </p>
          <div className="mt-6 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-display text-sm font-semibold text-accent/90 group-hover:text-accent">
              View Specs
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </span>
            <span className="font-mono text-[8px] text-muted-foreground/30">LNCH.V2</span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export function SpecGrid({ specs }: { specs: SpecItem[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {specs.map((spec, i) => (
        <Reveal key={spec.label} delay={i * 0.04} className="h-full" variant="spring">
          <div className="tech-card h-full p-5 relative overflow-hidden flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[0.625rem] font-mono tracking-[0.2em] text-muted-foreground uppercase">
                  {spec.label}
                </span>
                <Settings className="h-3.5 w-3.5 text-accent/40" />
              </div>
              <p className="font-display text-base leading-snug font-bold text-foreground">
                {spec.value}
              </p>
            </div>
            {/* Subtle micro grid decoration */}
            <div className="mt-4 h-0.5 w-8 bg-accent/30" />
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/** Single-column swipeable strip on mobile, grid from sm upward. */
export function SwipeGallery({ images }: { images: ProjectImage[] }) {
  return (
    <div className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
      {images.map((image, i) => (
        <Reveal
          key={image.src}
          delay={i * 0.05}
          className="w-[82%] shrink-0 snap-center sm:w-auto"
          variant="spring"
        >
          <figure className="group relative rounded-2xl border border-border bg-surface/30 p-2 transition-all duration-300 hover:border-accent/40">
            <SiteImage
              src={image.src}
              alt={image.alt}
              label={image.label}
              className="aspect-4/3 rounded-xl border-0"
            />
            <figcaption className="mt-3 px-1 text-[0.625rem] font-mono tracking-[0.2em] text-muted-foreground uppercase">
              {image.label}
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}

/** Reusable achievement card — populate per robot from data only. */
export function ProjectAchievementCard({
  achievement,
  index = 0,
}: {
  achievement: ProjectAchievement;
  index?: number;
}) {
  return (
    <Reveal delay={index * 0.06} className="h-full" variant="spring">
      <article className="tech-card group flex h-full flex-col overflow-hidden p-0">
        <SiteImage
          src={achievement.image}
          alt={`${achievement.competition} — ${achievement.position}`}
          label="Achievement image"
          className="aspect-16/10 rounded-none border-0 border-b border-border"
        />
        <div className="flex flex-1 flex-col p-6 relative">
          <div className="flex items-center gap-3">
            <span className="tech-badge">
              {achievement.position}
            </span>
            <span className="font-mono text-[0.6875rem] tracking-[0.18em] text-muted-foreground uppercase">
              {achievement.year}
            </span>
          </div>
          <h4 className="mt-4 font-display text-lg font-bold tracking-tight text-foreground group-hover:text-accent transition-colors duration-300">
            {achievement.competition}
          </h4>
          {achievement.description ? (
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              {achievement.description}
            </p>
          ) : null}
        </div>
      </article>
    </Reveal>
  );
}

export function EmptyState({ children }: { children: string }) {
  return (
    <Reveal>
      <p className="rounded-xl border border-dashed border-border px-6 py-10 text-center text-sm font-mono text-muted-foreground">
        {children}
      </p>
    </Reveal>
  );
}

