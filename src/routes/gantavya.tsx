import { cn } from "@/lib/utils";
import { btnPrimary, btnSecondary, actionRow, ctaHeading } from "@/components/site/actions";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Bot,
  Gauge,
  Handshake,
  Lightbulb,
  Plane,
  Swords,
  Target,
  Trophy,
} from "lucide-react";

import gantavyaHero from "@/assets/gantavya-hero.jpg";
import robowars from "@/assets/robowars.jpg";
import drone from "@/assets/drone.jpg";
import lab1 from "@/assets/lab-1.jpg";
import lab2 from "@/assets/lab-2.jpg";
import autonomous from "@/assets/event-autonomous.jpg";
import soccer from "@/assets/event-soccer.jpg";
import roborace from "@/assets/event-roborace.jpg";
import robosumo from "@/assets/event-robosumo.jpg";
import workshop from "@/assets/gantavya-workshop.jpg";
import prizes from "@/assets/gantavya-prizes.jpg";
import { FeatureCard } from "@/components/site/cards";
import { LightboxGallery } from "@/components/site/lightbox-gallery";
import { Counter, PageTransition, Reveal } from "@/components/site/motion-primitives";
import { Section, SectionHeading } from "@/components/site/section";
import { club } from "@/data/club";

export const Route = createFileRoute("/gantavya")({
  head: () => ({
    meta: [
      { title: "GANTAVYA — National-Level Robotics Festival at SRMCEM" },
      {
        name: "description",
        content:
          "GANTAVYA is the flagship annual technical festival of SRMCEM, organised by Grobots — national-level robotics competitions, workshops and innovation experiences.",
      },
      { property: "og:title", content: "GANTAVYA — Where Innovation Meets Competition" },
      {
        property: "og:description",
        content:
          "Autonomous, Drone Challenge, Robowars, Soccer, Roborace and Robosumo — three days of robotics competition at SRMCEM, Lucknow.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/gantavya" },
    ],
    links: [{ rel: "canonical", href: "/gantavya" }],
  }),
  component: Gantavya,
});

const events = [
  {
    icon: Bot,
    image: autonomous,
    title: "Autonomous",
    text: "Design and program autonomous robots capable of navigating challenging tracks without human intervention.",
  },
  {
    icon: Plane,
    image: drone,
    title: "Drone Challenge",
    text: "Test precision flying, aerial navigation and piloting skills in exciting drone-based challenges.",
  },
  {
    icon: Swords,
    image: robowars,
    title: "Robowars",
    text: "The ultimate battle arena where powerful combat robots compete in intense one-on-one matches.",
  },
  {
    icon: Target,
    image: soccer,
    title: "Soccer",
    text: "Develop intelligent robots that compete in fast-paced robotic football matches emphasising teamwork and strategy.",
  },
  {
    icon: Gauge,
    image: roborace,
    title: "Roborace",
    text: "Build high-speed robots capable of navigating challenging racing tracks with precision and stability.",
  },
  {
    icon: Trophy,
    image: robosumo,
    title: "Robosumo",
    text: "Engineer compact yet powerful robots to push opponents out of the arena using intelligent mechanical design.",
  },
];

const reasons = [
  {
    icon: Award,
    title: "National-Level Competition",
    text: "Compete with talented students from colleges across India.",
  },
  {
    icon: Lightbulb,
    title: "Hands-on Learning",
    text: "Apply engineering concepts to solve real-world robotics challenges.",
  },
  {
    icon: Handshake,
    title: "Innovation & Networking",
    text: "Collaborate with passionate innovators, researchers and technology enthusiasts.",
  },
  {
    icon: Trophy,
    title: "Recognition",
    text: "Earn certificates, trophies, prizes and valuable technical experience.",
  },
];

const gallery = [
  {
    src: robowars,
    alt: "Combat robots facing off in the GANTAVYA arena",
    label: "Competition Arena",
    className: "col-span-2 row-span-2",
  },
  { src: workshop, alt: "Students at a robotics workshop", label: "Workshops" },
  { src: lab1, alt: "Technical session in progress", label: "Technical Sessions" },
  { src: prizes, alt: "Winners on stage during prize distribution", label: "Prize Distribution" },
  { src: lab2, alt: "Team repairing electronics in the pit area", label: "Behind the Scenes" },
  {
    src: gantavyaHero,
    alt: "Team gathered under the main event lighting",
    label: "Team Moments",
    className: "col-span-2",
  },
];

const timeline = [
  {
    day: "Day 1",
    items: ["Registration", "Opening Ceremony", "Technical Workshops", "Preliminary Rounds"],
  },
  {
    day: "Day 2",
    items: [
      "Robotics Competitions",
      "Technical Challenges",
      "Research Presentations",
      "Networking",
    ],
  },
  { day: "Day 3", items: ["Final Battles", "Award Ceremony", "Closing Ceremony"] },
];

const stats = [
  { value: 10, suffix: "+", label: "Years of Excellence" },
  { value: 1000, suffix: "+", label: "Participants" },
  { value: 50, suffix: "+", label: "Colleges" },
  { value: 20, suffix: "+", label: "Events Conducted" },
  { value: 100, suffix: "+", label: "Robots Competed" },
];

function Gantavya() {
  return (
    <PageTransition>
      {/* HERO */}
      <section className="relative isolate flex min-h-[92dvh] items-center overflow-hidden px-6 pt-32 pb-20 sm:px-8">
        <img
          src={gantavyaHero}
          alt=""
          aria-hidden="true"
          width={1920}
          height={1088}
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30 filter saturate-[0.8] contrast-[1.05]"
        />
        <div className="hero-glow absolute inset-0 -z-10" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-linear-to-t from-background to-transparent" />
        <div className="mx-auto w-full max-w-5xl text-center relative">
          <Reveal variant="spring">
            <div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-background/90 px-3 py-1 text-[0.625rem] font-mono tracking-widest text-accent uppercase backdrop-blur-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
              <span>GANTAVYA FESTIVAL ACTIVE</span>
            </div>
            <h1 className="mt-5 font-display text-6xl leading-[0.9] font-black tracking-tight text-balance sm:text-8xl md:text-9xl text-foreground">
              GANTAVYA
            </h1>
            <p className="mt-6 font-mono text-[0.6875rem] font-bold tracking-[0.3em] text-accent uppercase sm:text-xs">
              WHERE INNOVATION MEETS COMPETITION
            </p>
            <p className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base px-2">
              GANTAVYA is the flagship annual technical festival of Shri Ramswaroop Memorial
              College of Engineering and Management (SRMCEM), bringing together students,
              innovators and robotics enthusiasts from across India to compete, build, and celebrate engineering excellence.
            </p>
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#events"
                className={btnPrimary}
              >
                Explore Events <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#gallery"
                className={btnSecondary}
              >
                View Gallery
              </a>
            </div>
          </Reveal>
          
          <span className="hidden md:block absolute -top-8 -left-8 font-mono text-[10px] text-muted-foreground/20 select-none">[SYS.FST.INIT]</span>
          <span className="hidden md:block absolute -top-8 -right-8 font-mono text-[10px] text-muted-foreground/20 select-none">[LOC.SRMCEM.LKO]</span>
        </div>
      </section>

      {/* ABOUT */}
      <Section className="border-y border-border">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <SectionHeading eyebrow="About GANTAVYA" title="More Than a Technical Fest" />
          <Reveal delay={0.1} className="space-y-5 text-sm leading-relaxed text-muted-foreground sm:text-base" variant="heavy">
            <p>
              Held over two to three exciting days, GANTAVYA provides a platform for students
              from SRMCEM and institutions across the country to compete, innovate and showcase
              their technical talent. Beyond robotics competitions, the festival encourages
              collaboration, creativity and the exchange of ideas through workshops, technical
              activities and research-oriented events.
            </p>
            <p>
              The festival also supports academic excellence by hosting international conferences
              where emerging researchers and students can present their research papers and
              contribute to technological advancement.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* EVENTS */}
      <Section id="events">
        <SectionHeading
          eyebrow="Event Highlights"
          title="Six arenas, one destination"
          description="Rulebooks, schedules and prize details will be published ahead of the festival."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event, i) => (
            <Reveal key={event.title} delay={i * 0.06} className="h-full" variant="spring">
              <article className="group tech-card h-full overflow-hidden p-0 flex flex-col justify-between">
                <div>
                  <div className="relative aspect-16/10 overflow-hidden border-b border-border">
                    <img
                      src={event.image}
                      alt={`${event.title} event at GANTAVYA`}
                      loading="lazy"
                      width={1280}
                      height={960}
                      className="h-full w-full object-cover opacity-80 transition-all duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-background/90 via-background/10 to-transparent" />
                    <span className="absolute bottom-4 left-5 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background/90 text-accent backdrop-blur-sm">
                      <event.icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <span className="absolute top-3 right-3 tech-badge bg-background/80 backdrop-blur-xs">ARENA.0{i+1}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-lg font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent">
                      {event.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {event.text}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 h-px w-full bg-linear-to-r from-transparent via-border to-transparent opacity-40" />
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* WHY PARTICIPATE */}
      <Section className="border-y border-border">
        <SectionHeading eyebrow="Why Participate" title="Built for engineers who compete" />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((item, i) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title} delay={i * 0.06}>
              {item.text}
            </FeatureCard>
          ))}
        </div>
      </Section>

      {/* GALLERY */}
      <Section id="gallery">
        <SectionHeading
          eyebrow="GANTAVYA Experience"
          title="Three days, captured"
          description="Official festival photographs. Tap any frame to open the lightbox."
        />
        <div className="mt-14">
          <LightboxGallery items={gallery} />
        </div>
      </Section>

      {/* TIMELINE */}
      <Section className="border-y border-border">
        <SectionHeading eyebrow="Timeline" title="How the festival unfolds" />
        <ol className="relative mt-14 space-y-2 before:absolute before:top-2 before:bottom-2 before:left-[0.67rem] before:w-px before:border-l before:border-dashed before:border-accent/30 sm:space-y-4">
          {timeline.map((block, i) => (
            <Reveal key={block.day} as="li" delay={i * 0.08} className="relative pl-10 pb-8 last:pb-0" variant="swift">
              <span
                className="absolute top-1.5 left-[0.22rem] z-10 flex h-4 w-4 items-center justify-center rounded-full bg-background border-2 border-accent"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              </span>
              <span className="tech-badge w-fit">{block.day}</span>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {block.items.map((item) => (
                  <li
                    key={item}
                    className="tech-card px-5 py-4 font-display text-sm font-semibold text-foreground flex items-center justify-between"
                  >
                    <span>{item}</span>
                    <span className="font-mono text-[8px] text-muted-foreground/30">// STAT</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* STATS */}
      <Section>
        <SectionHeading
          eyebrow="By the Numbers"
          title="A decade of robotics at scale"
          align="center"
        />
        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-5">
          {stats.map((stat, i) => (
            <div key={stat.label} className="tech-card px-5 py-8 text-center relative overflow-hidden flex flex-col justify-between">
              <span className="absolute top-2 right-2 font-mono text-[8px] text-muted-foreground/25">#0{i+1}</span>
              <div>
                <p className="text-gradient font-display text-4xl font-extrabold tracking-tight sm:text-5xl leading-none">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-3 text-[0.625rem] font-mono tracking-[0.25em] text-muted-foreground uppercase leading-tight font-medium">
                  {stat.label}
                </p>
              </div>
              <div className="mt-4 h-0.5 w-6 bg-accent/35" />
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section className="border-t border-border">
        <div className="absolute inset-0 -z-30 bg-background/90" />
        <Reveal className="mx-auto max-w-3xl text-center tech-card px-6 py-16 sm:px-12 sm:py-20 overflow-hidden" variant="spring">
          {/* Cyber accents */}
          <span className="absolute top-3 left-4 font-mono text-[8px] text-muted-foreground/30">[GNT.SYS.FST]</span>
          <span className="absolute top-3 right-4 font-mono text-[8px] text-muted-foreground/30">[2026.REG]</span>

          <div className="flex items-center justify-center gap-2 mb-4 font-mono text-[0.625rem] tracking-[0.25em] text-accent uppercase justify-center">
            <span className="text-accent/60">//</span>
            <span>Registration Portal</span>
          </div>

          <h2 className={cn("mt-4 text-foreground", ctaHeading)}>
            Ready to Take the Challenge?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Experience the excitement of robotics, innovation and competition at GANTAVYA. Join us
            and become part of one of SRMCEM's most anticipated technical events.
          </p>
          <div className={actionRow}>
            <a
              href={`mailto:${club.email}?subject=GANTAVYA%20Registration`}
              className={btnPrimary}
            >
              Register Now <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${club.email}?subject=GANTAVYA%20Organiser%20Enquiry`}
              className={btnSecondary}
            >
              Contact Organizers
            </a>
          </div>
        </Reveal>
      </Section>
    </PageTransition>
  );
}
