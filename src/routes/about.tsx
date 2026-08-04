import { cn } from "@/lib/utils";
import { btnPrimary, btnSecondary, actionRow, ctaHeading } from "@/components/site/actions";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  BrainCircuit,
  Compass,
  Cpu,
  Film,
  Hammer,
  Rocket,
  Sparkles,
  TrendingUp,
  Users,
  Wrench,
} from "lucide-react";

import heroBg from "@/assets/hero-bg.jpg";
import lab1 from "/public/about/about us.png";

import gantavyaHero from "@/assets/gantavya-hero.jpg";
import { FeatureCard } from "@/components/site/cards";
import { PageTransition, Reveal } from "@/components/site/motion-primitives";
import { Section, SectionHeading } from "@/components/site/section";
import { club } from "@/data/club";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Grobots — SRMCEM Robotics Club" },
      {
        name: "description",
        content:
          "Grobots is the official Robotics Club of SRMCEM Lucknow. Over a decade of hands-on robotics, national competitions, workshops and student innovation.",
      },
      { property: "og:title", content: "About Grobots" },
      {
        property: "og:description",
        content:
          "Our story, vision, mission, skills you'll learn and why students join the Grobots.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const reasons = [
  {
    icon: Hammer,
    title: "Learn by Building",
    text: "Gain practical experience through hands-on projects and real engineering challenges.",
  },
  {
    icon: Award,
    title: "Compete Nationally",
    text: "Represent SRMCEM at IITs, NITs, IIITs and other prestigious institutions.",
  },
  {
    icon: Users,
    title: "Grow as a Leader",
    text: "Develop teamwork, communication, leadership and problem-solving skills.",
  },
  {
    icon: TrendingUp,
    title: "Build Your Career",
    text: "Create an impressive portfolio, industry-ready skills and lifelong technical connections.",
  },
];

const skillGroups = [
  {
    icon: Wrench,
    title: "Mechanical Design",
    skills: ["CAD", "3D Printing", "STL Design", "Prototyping", "Rapid Manufacturing"],
  },
  {
    icon: Cpu,
    title: "Programming & Embedded",
    skills: ["C/C++", "Python", "Arduino", "ESP32", "Embedded Systems", "IoT"],
  },
  {
    icon: BrainCircuit,
    title: "Electronics & Robotics",
    skills: ["Robot Building", "Circuit Design", "Sensors", "Automation"],
  },
  {
    icon: Sparkles,
    title: "Professional Skills",
    skills: ["Research", "Documentation", "Innovation", "Problem Solving", "Team Collaboration"],
  },
  {
    icon: Film,
    title: "Creative Media",
    skills: ["Video Editing", "Premiere Pro", "CapCut", "Motion Graphics", "Content Creation"],
  },
];

const mission = [
  "Deliver hands-on learning in robotics, embedded systems, AI and automation.",
  "Encourage innovation through projects, workshops and competitions.",
  "Organize national-level robotics events through GANTAVYA.",
  "Represent SRMCEM at leading technical competitions across India.",
  "Build confident engineers, innovators and future technology leaders.",
];

function About() {
  return (
    <PageTransition>
      {/* SECTION 1 — Hero */}
      <section className="relative flex min-h-[82vh] items-end overflow-hidden px-6 pt-36 pb-24 sm:px-8">
        <img
          src={heroBg}
          alt=""
          aria-hidden="true"
          width={1920}
          height={1088}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35 filter saturate-[0.8]"
        />
        <div
          className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/85 to-background/40"
          aria-hidden="true"
        />
        <div className="mx-auto w-full max-w-6xl relative">
          <Reveal variant="spring">
            <div className="flex items-center gap-2 mb-4 font-mono text-[0.625rem] tracking-[0.25em] text-accent uppercase">
              <span className="text-accent/60">//</span>
              <span>About Grobots</span>
            </div>
            <h1 className="max-w-3xl font-display text-5xl leading-[1.02] font-black tracking-tight text-balance sm:text-7xl">
              About <span className="text-gradient">Grobots</span>
            </h1>
            <p className="mt-5 font-mono text-[0.6875rem] font-bold tracking-[0.3em] text-accent uppercase">
              INNOVATE · BUILD · COMPETE
            </p>
            <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Grobots is the official Robotics Club of Shri Ramswaroop Memorial College of
              Engineering and Management (SRMCEM), Lucknow. For over a decade, we have empowered
              students to step beyond textbook knowledge and create robust, competitive machinery.
            </p>
          </Reveal>

          {/* Cyber accents */}
          <span className="absolute bottom-0 right-0 font-mono text-[9px] text-muted-foreground/30 select-none hidden md:block">
            SYS.LOC.LKO // 26.892N 81.073E
          </span>
        </div>
      </section>

      {/* SECTION 2 — Our Story */}
      <Section className="border-y border-border">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal variant="spring">
            <div className="overflow-hidden rounded-2xl border border-border bg-surface/30 p-2">
              <img
                src={lab1}
                alt="Grobots members assembling a robot in the club lab"
                loading="lazy"
                width={1280}
                height={960}
                decoding="async"
                className="rounded-xl h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Our Story"
              title="Engineering Beyond the Classroom"
              description="For more than 10 years, Grobots has been a hub for innovation, collaboration and technical excellence at SRMCEM."
            />
            <Reveal delay={0.1} variant="heavy">
              <p className="mt-8 text-sm leading-relaxed text-muted-foreground sm:text-base">
                The club gives students the space to design robots, develop real-world engineering
                projects, join workshops and represent the college at prestigious robotics
                competitions across India.
              </p>
              <div className="tech-card mt-8 p-6">
                <span className="font-mono text-[9px] text-accent/60 tracking-wider font-semibold">
                  // FLAGSHIP PROGRAMME
                </span>
                <p className="mt-3 text-sm leading-relaxed">
                  Grobots proudly organizes the{" "}
                  <span className="font-semibold text-accent">
                    National-Level Robotics Events during GANTAVYA
                  </span>
                  , SRMCEM's annual technical festival.
                </p>
                <Link
                  to="/gantavya"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-transform duration-300 hover:translate-x-1"
                >
                  Explore GANTAVYA <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* SECTION 3 — Vision & Mission */}
      <Section>
        <SectionHeading eyebrow="Purpose" title="Vision & Mission" align="center" />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal variant="spring">
            <article className="tech-card h-full p-8 sm:p-10">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary/50 text-accent">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold sm:text-3xl">Vision</h3>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                To cultivate innovation, creativity and technical excellence by empowering students
                to design intelligent robotic systems that solve real-world challenges.
              </p>
            </article>
          </Reveal>
          <Reveal delay={0.1} variant="spring">
            <article className="tech-card h-full p-8 sm:p-10">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary/50 text-accent">
                <Rocket className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold sm:text-3xl">Mission</h3>
              <ul className="mt-5 space-y-4">
                {mission.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent animate-pulse"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </Section>

      {/* SECTION 4 — Why Join */}
      <Section className="border-y border-border">
        <SectionHeading
          eyebrow="Why Join Grobots"
          title="Build skills that outlast the semester"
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

      {/* SECTION 5 — Skills */}
      <Section>
        <SectionHeading
          eyebrow="Skills You'll Learn"
          title="From CAD to control loops to camera cuts"
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.06} className="h-full min-w-0" variant="spring">
              <article className="tech-card h-full min-w-0 p-6 sm:p-7 relative">
                <span className="absolute top-2 right-3 font-mono text-[8px] text-muted-foreground/30">
                  M.0{i + 1}
                </span>
                <div className="flex min-w-0 items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-accent">
                    <group.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="truncate font-display text-lg font-bold text-foreground">
                    {group.title}
                  </h3>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="max-w-full rounded-md border border-border bg-secondary/40 px-3 py-1.5 text-xs font-mono break-words text-muted-foreground transition-all duration-300 hover:border-accent/40 hover:text-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* SECTION 6 — What Makes Us Different */}
      <Section className="border-y border-border">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="What Makes Us Different"
              title="More Than a Robotics Club"
              description="Grobots is a community where ideas become prototypes, prototypes become robots, and students become innovators."
            />
            <Reveal delay={0.1} variant="heavy">
              <p className="mt-8 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Beyond competitions, we promote robotics education, research, technical workshops,
                innovation and collaborative learning while inspiring the next generation of
                engineers.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15} variant="spring">
            <div className="overflow-hidden rounded-2xl border border-border bg-surface/30 p-2">
              <img
                src={lab1}
                alt="Precision soldering work on a robot control board"
                loading="lazy"
                width={1280}
                height={960}
                decoding="async"
                className="rounded-xl h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* SECTION 7 — CTA */}
      <Section className="relative overflow-hidden">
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
            <span>Join Grobots</span>
          </div>

          <h2 className={cn("mt-4 text-foreground", ctaHeading)}>Ready to Build the Future?</h2>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Whether you're a beginner or an experienced builder, Grobots welcomes every curious mind
            ready to innovate, learn and compete.
          </p>
          <div className={actionRow}>
            <a
              href={club.whatsapp}
              target="_blank"
              rel="noreferrer noopener"
              className={btnPrimary}
            >
              Join Our Lab <ArrowRight className="h-4 w-4" />
            </a>
            <Link to="/achievements" className={btnSecondary}>
              Explore Achievements
            </Link>
          </div>
        </Reveal>
      </Section>
    </PageTransition>
  );
}
