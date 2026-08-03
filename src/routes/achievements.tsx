import { cn } from "@/lib/utils";
import { btnPrimary, btnSecondary, actionRow, ctaHeading } from "@/components/site/actions";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Medal, Sparkles, Trophy } from "lucide-react";

import heroBg from "@/assets/hero-bg.jpg";
import { SiteImage } from "@/components/site/media";
import { Counter, PageTransition, Reveal } from "@/components/site/motion-primitives";
import { Section, SectionHeading } from "@/components/site/section";
import { club } from "@/data/club";
import {
  clubStats,
  galleryImages,
  hallOfFame,
  milestones,
  nationalAchievements,
  timeline,
} from "@/data/achievements";

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Achievements — Grobots Hall of Fame" },
      {
        name: "description",
        content:
          "A decade of engineering excellence: AKTU State Gold Medals, national robotics competitions, championships and milestones of the Grobots.",
      },
      { property: "og:title", content: "Achievements — Grobots" },
      {
        property: "og:description",
        content:
          "Celebrating innovation, engineering excellence and national recognition at Grobots.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/achievements" },
    ],
    links: [{ rel: "canonical", href: "/achievements" }],
  }),
  component: Achievements,
});

function Achievements() {
  return (
    <PageTransition>
      {/* 1 — HERO */}
      <section className="relative isolate overflow-hidden px-5 pt-36 pb-24 sm:px-8 sm:pt-44 sm:pb-32">
        <img
          src={heroBg}
          alt=""
          aria-hidden="true"
          width={1920}
          height={1088}
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35 filter saturate-[0.8]"
        />
        <div
          className="absolute inset-0 -z-10 bg-linear-to-b from-background/80 via-background/70 to-background"
          aria-hidden="true"
        />
        <div className="hero-glow absolute inset-0 -z-10" aria-hidden="true" />
        <div className="mx-auto w-full max-w-6xl relative">
          <Reveal variant="spring">
            <div className="flex items-center gap-2 mb-4 font-mono text-[0.625rem] tracking-[0.25em] text-accent uppercase">
              <span className="text-accent/60">//</span>
              <span>Hall of Fame</span>
            </div>
            <h1 className="font-display text-5xl leading-[1.02] font-black tracking-tight text-balance sm:text-7xl">
              <span className="text-gradient">Achievements</span>
            </h1>
            <p className="mt-6 max-w-2xl font-display text-lg leading-snug text-foreground/90 sm:text-2xl font-bold">
              Celebrating Innovation, Engineering Excellence &amp; National Recognition
            </p>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              For more than a decade, Grobots has proudly represented SRMCEM at
              prestigious national robotics competitions while inspiring innovation through
              projects, technical events, and engineering excellence.
            </p>
          </Reveal>
          
          <span className="absolute bottom-0 right-0 font-mono text-[9px] text-muted-foreground/30 select-none hidden md:block">ROB.SYS.RECORDS // 2014_2026</span>
        </div>
      </section>

      {/* 2 — MAJOR MILESTONES */}
      <Section className="border-t border-border">
        <SectionHeading
          eyebrow="Major Milestones"
          title="State gold, twice over"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {milestones.map((m, i) => (
            <Reveal key={m.year} delay={i * 0.08} className="h-full">
              <article className="surface-card group flex h-full flex-col overflow-hidden rounded-3xl p-5 sm:p-7">
                <SiteImage
                  src={m.image}
                  alt={`${m.title} ${m.year}`}
                  label={m.imageLabel}
                  className="aspect-16/10 rounded-2xl"
                />
                <div className="mt-6 flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-secondary/70 text-accent">
                    <Medal className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-[0.6875rem] tracking-[0.22em] text-muted-foreground uppercase">
                    {m.year}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl leading-tight font-semibold tracking-[-0.02em] sm:text-3xl">
                  {m.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {m.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 3 — NATIONAL ACHIEVEMENTS */}
      <Section className="border-t border-border">
        <SectionHeading
          eyebrow="National Achievements"
          title="Representing SRMCEM across India"
          description="Records are added as official results are confirmed."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {nationalAchievements.map((a, i) => (
            <Reveal key={a.event + a.venue} delay={i * 0.05} className="h-full">
              <article className="surface-card group flex h-full flex-col overflow-hidden rounded-2xl">
                <SiteImage
                  src={a.image}
                  alt={a.event}
                  label={`Achievement ${String(i + 1).padStart(2, "0")}`}
                  className="aspect-4/3 rounded-none border-0 border-b border-border"
                />
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="text-[0.6875rem] font-mono font-semibold tracking-[0.2em] text-accent uppercase">
                      {a.position}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold tracking-[-0.01em]">
                    {a.event}
                  </h3>
                  <p className="mt-1.5 text-xs tracking-[0.08em] text-muted-foreground uppercase">
                    {a.venue} · {a.year}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {a.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 4 — TIMELINE */}
      <Section className="border-t border-border">
        <SectionHeading eyebrow="Recent Milestones" title="A decade of milestones" />
        <ol className="relative mt-12 space-y-8 before:absolute before:top-3 before:bottom-3 before:left-[0.4375rem] before:w-px before:bg-border sm:space-y-10">
          {timeline.map((t, i) => (
            <Reveal key={t.competition + t.year} as="li" delay={i * 0.05} className="relative pl-8 sm:pl-12">
              <span
                className="absolute top-3 left-0 h-3.5 w-3.5 rounded-full bg-accent ring-4 ring-accent/15"
                aria-hidden="true"
              />
              <div className="surface-card group grid gap-5 rounded-2xl p-4 sm:grid-cols-[14rem_1fr] sm:items-center sm:p-5">
                <SiteImage
                  src={t.image}
                  alt={t.competition}
                  label={`Timeline ${String(i + 1).padStart(2, "0")}`}
                  className="aspect-16/10 rounded-xl"
                />
                <div>
                  <p className="eyebrow">{t.year}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold sm:text-xl">
                    {t.competition}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {t.achievement}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* 5 — GALLERY */}
      <Section className="border-t border-border">
        <SectionHeading
          eyebrow="Gallery"
          title="Moments from the field"
          description="Portrait and landscape photographs both fit the layout."
        />
        <div className="mt-12 columns-2 gap-4 lg:columns-3 [&>*]:mb-4">
          {galleryImages.map((g, i) => (
            <Reveal key={g.src} delay={i * 0.04} className="block break-inside-avoid">
              <SiteImage
                src={g.src}
                alt={g.alt}
                label={`Gallery ${String(i + 1).padStart(2, "0")}`}
                className={
                  g.orientation === "portrait" ? "aspect-3/4" : "aspect-4/3"
                }
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 6 — STATISTICS */}
      <Section className="border-t border-border">
        <SectionHeading eyebrow="By the Numbers" title="Club statistics" />
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
          {clubStats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05} className="h-full">
              <div className="surface-card h-full rounded-2xl px-5 py-7 text-center sm:px-6 sm:py-9">
                <p className="text-gradient font-display text-3xl font-semibold tracking-tight sm:text-5xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-3 text-[0.6875rem] tracking-[0.18em] text-muted-foreground uppercase">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 7 — HALL OF FAME */}
      <Section className="border-t border-border">
        <SectionHeading
          eyebrow="Hall of Fame"
          title="Our proudest moments"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {hallOfFame.map((h, i) => (
            <Reveal key={h.title + h.year} delay={i * 0.06} className="h-full">
              <article className="surface-card group relative flex h-full flex-col overflow-hidden rounded-2xl">
                <SiteImage
                  src={h.image}
                  alt={h.title}
                  label={`Spotlight ${String(i + 1).padStart(2, "0")}`}
                  className="aspect-3/4 rounded-none border-0"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span className="inline-flex items-center gap-2 text-[0.6875rem] tracking-[0.2em] text-accent uppercase">
                    <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                    {h.year}
                  </span>
                  <h3 className="mt-2 font-display text-xl leading-tight font-semibold">
                    {h.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {h.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 8 — CTA */}
      <Section className="border-t border-border">
        <div className="absolute inset-0 -z-30 bg-background/90" />
        <Reveal className="tech-card relative overflow-hidden px-6 py-16 text-center sm:px-12 sm:py-20" variant="spring">
          {/* Cyber accents */}
          <span className="absolute top-3 left-4 font-mono text-[8px] text-muted-foreground/30">[SYS.CHPTR.NEXT]</span>
          <span className="absolute top-3 right-4 font-mono text-[8px] text-muted-foreground/30">[2026_RECRUIT]</span>

          <div className="flex items-center justify-center gap-2 mb-4 font-mono text-[0.625rem] tracking-[0.25em] text-accent uppercase justify-center">
            <span className="text-accent/60">//</span>
            <span>Next chapter</span>
          </div>

          <h2 className={cn("mt-4 text-foreground", ctaHeading)}>
            The Journey Continues
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Every competition, every robot, and every challenge pushes us one step closer to
            engineering excellence. Join Grobots and become part of the next
            chapter.
          </p>
          <div className={actionRow}>
            <a
              href={`mailto:${club.email}`}
              className={btnPrimary}
            >
              <Award className="mr-2 h-4 w-4" aria-hidden="true" />
              Join the Club
            </a>
            <Link
              to="/gantavya"
              className={btnSecondary}
            >
              Explore GANTAVYA
            </Link>
          </div>
        </Reveal>
      </Section>
    </PageTransition>
  );
}
