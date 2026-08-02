import { btnPrimary } from "@/components/site/actions";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, PlayCircle } from "lucide-react";

import { SiteImage } from "@/components/site/media";
import { PageTransition, Reveal, TextReveal } from "@/components/site/motion-primitives";
import {
  EmptyState,
  ProjectAchievementCard,
  SpecGrid,
  SwipeGallery,
} from "@/components/site/project-parts";
import { Section, SectionHeading } from "@/components/site/section";
import { club } from "@/data/club";
import { getProject, projects, type Project } from "@/data/projects";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }): { project: Project } => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Project unavailable | Grobots" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { project } = loaderData;
    const title = `${project.name} — ${project.category} | Grobots`;
    return {
      meta: [
        { title },
        { name: "description", content: project.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: project.summary },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:url", content: `/projects/${project.slug}` },
      ],
      links: [{ rel: "canonical", href: `/projects/${project.slug}` }],
    };
  },
  notFoundComponent: ProjectNotFound,
  component: ProjectDetail,
});

function ProjectNotFound() {
  return (
    <Section className="pt-40">
      <h1 className="font-display text-3xl font-semibold">Project not found</h1>
      <p className="mt-4 text-sm text-muted-foreground">
        This robot is not part of the portfolio yet.
      </p>
      <Link
        to="/projects"
        className="mt-8 inline-flex items-center gap-2 font-display text-sm font-semibold text-accent"
      >
        <ArrowLeft className="h-4 w-4" /> Back to portfolio
      </Link>
    </Section>
  );
}

function ProjectDetail() {
  const { project } = Route.useLoaderData() as { project: Project };
  const others = projects.filter((p) => p.slug !== project.slug);

  return (
    <PageTransition>
      <section className="relative isolate flex min-h-[80dvh] items-end overflow-hidden px-5 pt-32 pb-14 sm:px-8">
        <SiteImage
          src={project.hero}
          alt={`${project.name} — ${project.category}`}
          label={`${project.name} hero image`}
          className="absolute inset-0 -z-20 h-full rounded-none border-0"
          imgClassName="opacity-35 group-hover:scale-100"
          overlay={false}
        />
        <div className="hero-glow absolute inset-0 -z-10" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-linear-to-t from-background via-background/70 to-transparent" />

        <div className="mx-auto w-full max-w-6xl relative">
          <Reveal variant="spring">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-[0.6875rem] font-mono tracking-[0.18em] text-muted-foreground uppercase transition-colors hover:text-accent"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Portfolio
            </Link>
          </Reveal>
          <Reveal delay={0.06} className="mt-6" variant="spring">
            <div className="flex items-center gap-2 font-mono text-[0.625rem] tracking-[0.25em] text-accent uppercase">
              <span className="text-accent/60">//</span>
              <span>{project.category}</span>
            </div>
          </Reveal>
          <h1 className="mt-4 font-display text-5xl leading-[1.05] font-black tracking-tight text-balance sm:text-7xl">
            <TextReveal text={project.name} wordClassName="text-gradient" delay={0.12} />
          </h1>
          <Reveal delay={0.3} variant="heavy">
            <p className="mt-6 max-w-[58ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
              {project.tagline}
            </p>
          </Reveal>
          <Reveal delay={0.4} variant="spring">
            <ul className="mt-8 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-border bg-secondary/40 px-3.5 py-1.5 font-mono text-[0.6875rem] tracking-[0.12em] text-muted-foreground uppercase transition-colors hover:border-accent/40"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>
          
          <span className="absolute bottom-0 right-0 font-mono text-[8px] text-muted-foreground/30 hidden md:block">SYS.SPEC.DUMP // {project.slug.toUpperCase()}</span>
        </div>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <SectionHeading eyebrow="Overview" title={`Inside ${project.name}`} />
            <div className="mt-8 space-y-5">
              {project.overview.map((para, i) => (
                <Reveal key={i} delay={i * 0.06} variant="heavy">
                  <p className="max-w-[64ch] text-[0.95rem] leading-relaxed text-muted-foreground">
                    {para}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal delay={0.1} variant="spring">
            <div className="tech-card p-6 sm:p-7 relative overflow-hidden">
              <span className="absolute top-2 right-3 font-mono text-[8px] text-muted-foreground/30">// FEAT</span>
              <p className="font-mono text-[0.6875rem] font-bold tracking-[0.25em] text-accent uppercase mb-4">Engineering Highlights</p>
              <ul className="mt-6 space-y-4">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span className="text-sm leading-relaxed text-muted-foreground">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="border-y border-border">
        <SectionHeading
          eyebrow="Technical Specifications"
          title="Build sheet"
          description="Core hardware and control stack behind the machine."
        />
        <div className="mt-12">
          <SpecGrid specs={project.specs} />
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Engineering Diagrams"
          title="Design references"
          description="CAD views and schematics — placeholders until final drawings are published."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {project.diagrams.map((diagram, i) => (
            <Reveal key={diagram.src} delay={i * 0.06} variant="spring">
              <figure className="group relative rounded-2xl border border-border bg-surface/30 p-2 transition-all duration-300 hover:border-accent/40">
                <SiteImage
                  src={diagram.src}
                  alt={diagram.alt}
                  label={diagram.label}
                  className="aspect-16/10 rounded-xl border-0"
                />
                <figcaption className="mt-3 px-1 text-[0.6875rem] font-mono tracking-[0.18em] text-muted-foreground uppercase">
                  {diagram.label}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="border-y border-border">
        <SectionHeading
          eyebrow="Gallery"
          title="Build and arena"
          description="Swipe on mobile. Drop real images into the project folder to replace placeholders."
        />
        <div className="mt-12">
          <SwipeGallery images={project.gallery} />
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Competition History"
          title={`Where ${project.name} has competed`}
        />
        <div className="mt-12">
          {project.competitionHistory.length ? (
            <div className="overflow-hidden rounded-xl border border-border bg-surface/20 backdrop-blur-xs">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface/50 font-mono text-[0.625rem] tracking-[0.18em] text-muted-foreground uppercase">
                  <tr>
                    <th className="px-5 py-4">Event</th>
                    <th className="px-5 py-4">Venue</th>
                    <th className="px-5 py-4">Year</th>
                    <th className="px-5 py-4">Result</th>
                  </tr>
                </thead>
                <tbody>
                  {project.competitionHistory.map((row) => (
                    <tr key={`${row.event}-${row.year}`} className="border-t border-border/80 transition-colors duration-150 hover:bg-surface/30">
                      <td className="px-5 py-4 font-display font-bold text-foreground">{row.event}</td>
                      <td className="px-5 py-4 text-muted-foreground">{row.venue}</td>
                      <td className="px-5 py-4 text-muted-foreground">{row.year}</td>
                      <td className="px-5 py-4 text-accent font-semibold">{row.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState>
              Competition history for this robot will be published here.
            </EmptyState>
          )}
        </div>
      </Section>

      <Section className="border-y border-border">
        <SectionHeading
          eyebrow={`${project.name} Achievements`}
          title="Results earned by this machine"
          description="Only competitions won by this robot appear here."
        />
        <div className="mt-12">
          {project.achievements.length ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {project.achievements.map((achievement, i) => (
                <ProjectAchievementCard
                  key={`${achievement.competition}-${achievement.year}`}
                  achievement={achievement}
                  index={i}
                />
              ))}
            </div>
          ) : (
            <EmptyState>
              Achievements for this robot will be added here as records are confirmed.
            </EmptyState>
          )}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Videos" title="Runs and matches" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {project.videos.map((video, i) => (
            <Reveal key={video.title} delay={i * 0.06} variant="spring">
              <div className="tech-card grid aspect-16/9 place-items-center relative overflow-hidden">
                <span className="absolute top-2 right-3 font-mono text-[8px] text-muted-foreground/30">// SYS.PLAY</span>
                <div className="flex flex-col items-center gap-3 px-6 text-center">
                  <PlayCircle className="h-7 w-7 text-accent" aria-hidden="true" />
                  <p className="font-display text-sm font-bold text-foreground">{video.title}</p>
                  <p className="font-mono text-[0.625rem] tracking-[0.18em] text-muted-foreground uppercase">
                    {video.note}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="border-t border-border">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <SectionHeading eyebrow="More Builds" title="Continue the portfolio" />
          <div className="grid gap-4 sm:grid-cols-2">
            {others.map((other, i) => (
              <Reveal key={other.slug} delay={i * 0.06} variant="spring">
                <Link
                  to="/projects/$slug"
                  params={{ slug: other.slug }}
                  className="tech-card group flex items-center justify-between gap-4 p-6"
                >
                  <span className="min-w-0">
                    <span className="font-mono text-[0.625rem] tracking-[0.2em] text-accent uppercase block">{other.category}</span>
                    <span className="mt-2 block truncate font-display text-lg font-bold text-foreground group-hover:text-accent transition-colors">
                      {other.name}
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={0.1} className="mt-12 text-center" variant="spring">
          <a href={club.whatsapp} target="_blank" rel="noreferrer noopener" className={btnPrimary}>
            Join Our Lab <ArrowRight className="h-4 w-4" />
          </a>
        </Reveal>
      </Section>
    </PageTransition>
  );
}
