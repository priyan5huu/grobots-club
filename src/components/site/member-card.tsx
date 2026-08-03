import { Linkedin } from "lucide-react";

import type { Member } from "@/data/club";
import { SiteImage } from "./media";
import { Reveal } from "./motion-primitives";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function MemberCard({ member, delay = 0 }: { member: Member; delay?: number }) {
  return (
    <Reveal delay={delay} className="h-full" variant="spring">
      <article className="tech-card group flex h-full flex-col overflow-hidden p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
        <div className="relative w-full aspect-4/5 overflow-hidden bg-secondary/30">
          {member.photo ? (
            <SiteImage
              src={member.photo}
              alt={`Portrait of ${member.name}`}
              label={initials(member.name)}
              className="h-full w-full rounded-none border-0"
              imgClassName="object-cover object-center transition-transform duration-500 group-hover:scale-105"
              overlay={false}
            />
          ) : (
            <div className="grid-pattern absolute inset-0 grid place-items-center">
              <div className="flex flex-col items-center gap-2 px-4 text-center">
                <span
                  aria-hidden="true"
                  className="grid h-16 w-16 place-items-center rounded-2xl border border-border bg-secondary/60 font-display text-xl font-bold tracking-wider text-accent shadow-sm"
                >
                  {initials(member.name)}
                </span>
                <span className="text-[0.625rem] tracking-[0.18em] text-muted-foreground uppercase font-mono mt-1">
                  {initials(member.name)}
                </span>
              </div>
            </div>
          )}
          <span
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent opacity-90"
            aria-hidden="true"
          />
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6 relative">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h3 className="truncate font-display text-lg font-bold text-foreground group-hover:text-accent transition-colors duration-200">
                {member.name}
              </h3>
              <p className="mt-1 truncate font-mono text-[0.625rem] font-semibold tracking-wider text-accent uppercase">
                {member.role}
              </p>
            </div>
            {member.linkedin ? (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`LinkedIn profile of ${member.name}`}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border text-muted-foreground transition-all duration-300 hover:border-accent/50 hover:bg-accent/10 hover:text-accent transform hover:-translate-y-0.5"
              >
                <Linkedin className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </div>

          {member.branch || member.batch ? (
            <p className="mt-3 font-mono text-[0.6875rem] leading-relaxed text-muted-foreground/80">
              {member.branch}
              {member.branch && member.batch ? " · " : ""}
              {member.batch ? `Class of ${member.batch}` : ""}
            </p>
          ) : null}
          {member.bio ? (
            <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground line-clamp-3">
              {member.bio}
            </p>
          ) : null}

          <div className="mt-auto pt-4 h-px w-full bg-linear-to-r from-transparent via-border to-transparent opacity-40" />
        </div>
      </article>
    </Reveal>
  );
}
