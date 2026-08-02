import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap } from "lucide-react";

import { MemberCard } from "@/components/site/member-card";
import { PageTransition, Reveal } from "@/components/site/motion-primitives";
import { Section, SectionHeading } from "@/components/site/section";
import { chairpersons, coordinators, faculty, mentors } from "@/data/club";

export const Route = createFileRoute("/members")({
  head: () => ({
    meta: [
      { title: "Members — Grobots Robotics Club Team & Faculty" },
      {
        name: "description",
        content:
          "Meet the Grobots team: faculty coordinators, mentors, chairpersons and coordinators of the Grobots, SRMCEM Lucknow.",
      },
      { property: "og:title", content: "Members — Grobots" },
      {
        property: "og:description",
        content: "The students and faculty behind the Grobots.",
      },
      { property: "og:url", content: "/members" },
    ],
    links: [{ rel: "canonical", href: "/members" }],
  }),
  component: Members,
});

function Members() {
  return (
    <PageTransition>
      <Section className="pt-40 pb-20">
        <Reveal variant="spring">
          <div className="flex items-center gap-2 mb-4 font-mono text-[0.625rem] tracking-[0.25em] text-accent uppercase">
            <span className="text-accent/60">//</span>
            <span>The Team</span>
          </div>
          <h1 className="max-w-3xl font-display text-5xl leading-tight font-black tracking-tight text-balance sm:text-6xl text-foreground">
            The people who <span className="text-gradient">make it move</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Faculty coordinators, senior mentors, student chairpersons, and coordinators directing engineering, operations, design and logistics.
          </p>
        </Reveal>
      </Section>

      <Section id="faculty" className="border-y border-border">
        <SectionHeading
          eyebrow="01"
          title="Faculty Coordinators"
          description="Academic mentorship guiding the club's technical direction."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {faculty.map((person, i) => (
            <Reveal key={person.name} delay={i * 0.08} variant="spring">
              <article className="tech-card h-full p-8 relative overflow-hidden flex flex-col justify-between">
                <span className="absolute top-3 right-4 font-mono text-[8px] text-muted-foreground/30">FAC.CO.0{i+1}</span>
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary text-accent">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-bold text-foreground">{person.name}</h3>
                  <p className="mt-2 text-xs font-mono tracking-wider text-accent uppercase">
                    {person.role}
                  </p>
                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                    {person.bio}
                  </p>
                </div>
                <div className="mt-6 h-px w-full bg-linear-to-r from-transparent via-border to-transparent opacity-40" />
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="mentors">
        <SectionHeading
          eyebrow="02"
          title="Mentors"
          description="Senior mentors and former Club Leads who continue to guide Grobots."
        />
        <div className="mt-14 grid gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {mentors.map((member, i) => (
            <MemberCard key={member.name} member={member} delay={i * 0.05} />
          ))}
        </div>
      </Section>

      <Section id="chairpersons" className="border-y border-border">
        <SectionHeading
          eyebrow="03"
          title="Chairpersons"
          description="Student chairpersons driving projects, events and day-to-day operations."
        />
        <div className="mt-14 grid gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {chairpersons.map((member, i) => (
            <MemberCard key={member.name} member={member} delay={i * 0.05} />
          ))}
        </div>
      </Section>

      <Section id="coordinators">
        <SectionHeading
          eyebrow="04"
          title="Coordinators"
          description="Student coordinators managing technical domains, logistics, and workshops."
        />
        <div className="mt-14 grid gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {coordinators.map((member, i) => (
            <MemberCard key={member.name} member={member} delay={i * 0.05} />
          ))}
        </div>
      </Section>

    </PageTransition>
  );
}
