import { cn } from "@/lib/utils";
import { btnPrimary, btnSecondary, actionRow, ctaHeading } from "@/components/site/actions";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, Bot, Cpu, Trophy, Users, Wrench, Zap } from "lucide-react";

import heroBg from "@/assets/hero-bg.jpg";
import lab1 from "@/assets/lab-1.jpg";

import roborace from "@/assets/event-roborace.jpg";
import drone from "@/assets/drone.jpg";
import gantavyaHero from "@/assets/gantavya-hero.jpg";
const LOGO_SRC = "/logo/grobots-logo.png";
import { FeatureCard, GalleryGrid } from "@/components/site/cards";
import { Counter, PageTransition, Reveal, TextReveal } from "@/components/site/motion-primitives";
import { Section, SectionHeading, Stat, StatBlock } from "@/components/site/section";
import { ProjectPreviewCard } from "@/components/site/project-parts";
import { club, faculty, mentors, chairpersons } from "@/data/club";
import { hallOfFame } from "@/data/achievements";
import { projects } from "@/data/projects";

const coreTeamCount = faculty.length + mentors.length + chairpersons.length;
const highlightIcons = [Trophy, Award, Zap] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Grobots | SRMCEM Robotics Club" },
      {
        name: "description",
        content:
          "Official Robotics Club of SRMCEM, Lucknow. Workshops, national competitions, robotics projects and the GANTAVYA robotics events.",
      },
      { property: "og:title", content: "Grobots" },
      {
        property: "og:description",
        content:
          "A student-driven robotics community building intelligent machines and competing nationally.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const reasons = [
  {
    icon: Wrench,
    title: "Hands-On Engineering",
    text: "Move from theory to hardware with real builds, tools and lab access.",
  },
  {
    icon: Trophy,
    title: "National Exposure",
    text: "Represent SRMCEM at prestigious robotics competitions across India.",
  },
  {
    icon: Users,
    title: "Strong Community",
    text: "Work alongside mentors, seniors and faculty coordinators who back you.",
  },
  {
    icon: Cpu,
    title: "Multi-Domain Skills",
    text: "Embedded systems, automation, AI, mechanical design and fabrication.",
  },
];

function Home() {
  return (
    <PageTransition>
      {/* Premium Hero section with cyber details */}
      <section className="relative isolate flex min-h-dvh items-center overflow-hidden px-6 pt-32 pb-24 sm:px-8">
        <img
          src={heroBg}
          alt=""
          aria-hidden="true"
          width={1920}
          height={1088}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35 filter saturate-[0.85] contrast-[1.05]"
        />
        <div className="hero-glow absolute inset-0 -z-10" aria-hidden="true" />
        <div className="grid-pattern absolute inset-0 -z-10" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-44 bg-linear-to-t from-background to-transparent" />

        <div className="mx-auto w-full max-w-6xl text-center relative">
          {/* Subtle Cyber Status Badge */}
          <Reveal y={-10} variant="spring">
            <div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-background/90 px-3 py-1 text-[0.625rem] font-mono tracking-widest text-accent uppercase backdrop-blur-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
              <span>Grobots Lab Active [v2.0.26]</span>
            </div>
          </Reveal>

          <Reveal y={12} variant="spring">
            <div className="relative mx-auto w-fit">
              <img
                src={LOGO_SRC}
                alt="Grobots logo"
                width={140}
                height={140}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="mx-auto h-24 w-24 rounded-full bg-foreground/95 object-contain ring-2 ring-accent/30 shadow-glow sm:h-28 sm:w-28"
              />
              <span className="absolute top-0 right-0 font-mono text-[9px] text-accent/50 select-none">
                [0x53]
              </span>
            </div>
          </Reveal>

          <h1 className="mt-8 font-display text-7xl leading-[0.9] font-black tracking-[-0.04em] text-balance sm:text-8xl md:text-[9.5rem]">
            <TextReveal text="GROBOTS" wordClassName="text-gradient" delay={0.12} />
          </h1>

          <Reveal delay={0.4} variant="heavy" className="mt-6">
            <p className="font-mono text-[0.6875rem] font-bold tracking-[0.45em] text-accent uppercase sm:text-xs">
              INNOVATE · BUILD · COMPETE
            </p>
          </Reveal>

          <Reveal delay={0.6} variant="heavy">
            <p className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base px-6">
              Grobots is the official Robotics Club of Shri Ramswaroop Memorial College of
              Engineering and Management, Lucknow. We empower students to bridge the gap between
              academic theory and high-performance engineering builds.
            </p>
          </Reveal>

          <Reveal delay={0.72} variant="spring">
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/about" className={btnPrimary}>
                Explore Club <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`mailto:${club.email}?subject=I%20want%20to%20join%20the%20Grobots`}
                className="inline-flex w-full items-center justify-center rounded-full border border-input bg-secondary/20 backdrop-blur-xs px-7 py-3.5 text-sm font-semibold tracking-wide text-foreground transition-all duration-300 hover:border-accent hover:text-accent hover:bg-secondary/40 sm:w-auto transform hover:-translate-y-0.5"
              >
                Join Our Club
              </a>
            </div>
          </Reveal>

          {/* Decorative tech crosshairs for hero bounds */}
          <span className="hidden md:block absolute -top-8 -left-8 font-mono text-[10px] text-muted-foreground/20 select-none">
            [SYS.INIT]
          </span>
          <span className="hidden md:block absolute -top-8 -right-8 font-mono text-[10px] text-muted-foreground/20 select-none">
            [LOC.26.89]
          </span>
        </div>
      </section>

      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Who We Are"
              title="A robotics laboratory culture, built by students"
              description="A student-driven technical community dedicated to fostering innovation, robotics and hands-on engineering — from first solder joint to national arena."
            />
            <Reveal delay={0.1}>
              <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
                The club organizes workshops, technical sessions and robotics competitions while
                representing SRMCEM at prestigious national-level competitions across India. Grobots
                also organizes the National-Level Robotics Events during Gantavya.
              </p>
              <Link
                to="/about"
                className="mt-8 inline-flex items-center gap-2 font-display text-sm font-semibold text-accent"
              >
                Read our story <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <div className="relative overflow-hidden rounded-3xl border border-border">
              <img
                src={lab1}
                alt="Grobots members assembling a robot chassis in the club lab"
                loading="lazy"
                width={1280}
                height={960}
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="border-y border-border">
        <SectionHeading
          eyebrow="Featured Achievements"
          title="Engineering that performs under pressure"
          description="Highlights from competitions, events and technical programmes led by the club."
          align="center"
        />
        <div className="mt-14">
          <StatBlock>
            <Stat label="National Competitions">
              <Counter value={80} />+
            </Stat>
            <Stat label="Podium Finishes">
              <Counter value={50} />+
            </Stat>
            <Stat label="First Place Titles">
              <Counter value={40} />+
            </Stat>
            <Stat label="Core Team Members">
              <Counter value={coreTeamCount} />
            </Stat>
          </StatBlock>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {hallOfFame.map((entry, i) => (
            <FeatureCard
              key={entry.title}
              icon={highlightIcons[i % highlightIcons.length]!}
              title={entry.title}
              delay={0.05 * (i + 1)}
            >
              {entry.year} — {entry.description}
            </FeatureCard>
          ))}
        </div>
        <Reveal delay={0.2} className="mt-10 text-center">
          <Link
            to="/achievements"
            className="inline-flex items-center gap-2 font-display text-sm font-semibold text-accent"
          >
            View all achievements <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Featured Projects"
          title="Flagship machines"
          description="A premium engineering portfolio — autonomous control systems and arena-grade combat robots, each with a dedicated project page."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectPreviewCard key={project.slug} project={project} index={i} />
          ))}
        </div>
        <Reveal delay={0.2} className="mt-10 text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-display text-sm font-semibold text-accent"
          >
            View full portfolio <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Why Join Grobots"
          title="Build the engineer you want to become"
          align="center"
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, i) => (
            <FeatureCard
              key={reason.title}
              icon={reason.icon}
              title={reason.title}
              delay={i * 0.06}
            >
              {reason.text}
            </FeatureCard>
          ))}
        </div>
      </Section>

      <Section className="border-t border-border">
        <SectionHeading
          eyebrow="Gallery"
          title="Inside the workshop"
          description="A glimpse of builds, arenas and events. Full gallery coming soon."
        />
        <div className="mt-14">
          <GalleryGrid
            images={[
              { src: lab1, alt: "Close-up of circuit board soldering work" },
              { src: roborace, alt: "Two combat robots facing off in an arena" },
              { src: drone, alt: "Quadcopter drone hovering in an indoor arena" },
            ]}
          />
        </div>
      </Section>

      <Section className="relative isolate overflow-hidden border-t border-border">
        <div className="absolute inset-0 -z-30 bg-background/90" />
        <img
          src={gantavyaHero}
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={1920}
          height={1088}
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-15 filter saturate-[0.8]"
        />
        <div className="hero-glow absolute inset-0 -z-10" aria-hidden="true" />

        <Reveal
          className="mx-auto max-w-3xl text-center tech-card px-6 py-16 sm:px-12 sm:py-20 overflow-hidden"
          variant="spring"
        >
          {/* Cyber accents inside CTA block */}
          <span className="absolute top-3 left-4 font-mono text-[8px] text-muted-foreground/30">
            [G.DEPT.INIT]
          </span>
          <span className="absolute top-3 right-4 font-mono text-[8px] text-muted-foreground/30">
            [2026.SYS]
          </span>

          <div className="flex items-center justify-center gap-2 mb-4 font-mono text-[0.625rem] tracking-[0.25em] text-accent uppercase justify-center">
            <span className="text-accent/60">//</span>
            <span>Join the Club</span>
          </div>

          <h2 className={cn("mt-4 text-foreground", ctaHeading)}>
            Ready to build something that moves?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Recruitment, workshops and event announcements go out through our channels. Reach out
            and we will get you into the lab.
          </p>
          <div className={actionRow}>
            <a
              href={club.whatsapp}
              target="_blank"
              rel="noreferrer noopener"
              className={btnPrimary}
            >
              Join Our Club <ArrowRight className="h-4 w-4" />
            </a>
            <Link to="/gantavya" className={btnSecondary}>
              Explore GANTAVYA
            </Link>
          </div>
        </Reveal>
      </Section>
    </PageTransition>
  );
}
