import { cn } from "@/lib/utils";
import { btnPrimary, btnSecondary, actionRow, ctaHeading } from "@/components/site/actions";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Cpu, Layers, Ruler } from "lucide-react";

import heroBg from "@/assets/hero-bg.jpg";
import { FeatureCard } from "@/components/site/cards";
import { PageTransition, Reveal, TextReveal } from "@/components/site/motion-primitives";
import { ProjectPreviewCard } from "@/components/site/project-parts";
import { Section, SectionHeading } from "@/components/site/section";
import { club } from "@/data/club";
import { projects } from "@/data/projects";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Robotics Portfolio | Grobots Robotics Club" },
      {
        name: "description",
        content:
          "Flagship robots engineered by Grobots — autonomous line follower, Airawat 30kg and Sharanga 15kg combat robots with full technical specifications.",
      },
      { property: "og:title", content: "Robotics Portfolio | Grobots Robotics Club" },
      {
        property: "og:description",
        content: "An engineering portfolio of the flagship robots built by Grobots.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/projects" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsIndex,
});

function ProjectsIndex() {
  return (
    <PageTransition>
      <section className="relative isolate flex min-h-[68dvh] items-end overflow-hidden px-5 pt-32 pb-16 sm:px-8">
        <img
          src={heroBg}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35 filter saturate-[0.8] contrast-[1.02]"
        />
        <div className="hero-glow absolute inset-0 -z-10" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-linear-to-t from-background to-transparent" />
        <div className="mx-auto w-full max-w-6xl relative">
          <Reveal variant="spring">
            <div className="flex items-center gap-2 mb-4 font-mono text-[0.625rem] tracking-[0.25em] text-accent uppercase">
              <span className="text-accent/60">//</span>
              <span>Engineering Portfolio</span>
            </div>
          </Reveal>
          <h1 className="mt-5 font-display text-4xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-6xl md:text-7xl">
            <TextReveal text="Robots we" delay={0.1} />{" "}
            <TextReveal text="build" wordClassName="text-gradient" delay={0.3} />
          </h1>
          <Reveal delay={0.4} variant="heavy">
            <p className="mt-6 max-w-[60ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
              From autonomous control systems to heavyweight arena machines — every build documented
              with specifications, engineering decisions and competition results.
            </p>
          </Reveal>

          <span className="absolute bottom-0 right-0 font-mono text-[9px] text-muted-foreground/30 select-none hidden md:block">
            SPEC.DB.ACTIVE // v2.6
          </span>
        </div>
      </section>

      <Section>
        <SectionHeading
          eyebrow="Flagship Builds"
          title="Three machines, three disciplines"
          description="Each project has its own dedicated page with specifications, engineering highlights, galleries and achievements."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectPreviewCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </Section>

      <Section className="border-y border-border">
        <SectionHeading
          eyebrow="How We Engineer"
          title="Design, fabricate, iterate"
          description="A repeatable process behind every robot on this page."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <FeatureCard icon={Ruler} title="Design & CAD" delay={0}>
            Chassis, drivetrain and weapon geometry modelled and stress-checked before a single part
            is cut.
          </FeatureCard>
          <FeatureCard icon={Layers} title="Fabrication" delay={0.06}>
            In-house machining and assembly using aluminium alloys and hardened steel paneling for
            arena-grade durability.
          </FeatureCard>
          <FeatureCard icon={Cpu} title="Control & Tuning" delay={0.12}>
            Embedded firmware, sensor calibration and control-loop tuning validated through repeated
            test runs.
          </FeatureCard>
        </div>
      </Section>

      <Section>
        <div className="absolute inset-0 -z-30 bg-background/90" />
        <Reveal variant="spring" className="w-full">
          <div className="tech-card px-6 py-16 text-center sm:px-12 sm:py-20 relative overflow-hidden">
            {/* Cyber accents */}
            <span className="absolute top-3 left-4 font-mono text-[8px] text-muted-foreground/30">
              [PORT.SYS.BLD]
            </span>
            <span className="absolute top-3 right-4 font-mono text-[8px] text-muted-foreground/30">
              [2026.NEXT]
            </span>

            <div className="flex items-center justify-center gap-2 mb-4 font-mono text-[0.625rem] tracking-[0.25em] text-accent uppercase justify-center">
              <span className="text-accent/60">//</span>
              <span>Next Build</span>
            </div>

            <h2 className={cn("text-foreground", ctaHeading)}>Want to build the next one?</h2>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              New robots join this portfolio every season. Join the club and put your name on a
              machine.
            </p>
            <div className={actionRow}>
              <a
                href={club.whatsapp}
                target="_blank"
                rel="noreferrer noopener"
                className={btnPrimary}
              >
                Join Our Lab
              </a>
              <Link to="/achievements" className={btnSecondary}>
                Explore achievements <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </Section>
    </PageTransition>
  );
}
