import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Mail, MapPin } from "lucide-react";

const LOGO_SRC = "/logo/grobots-logo.png";
import { club } from "@/data/club";

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative border-t border-border/80 bg-background/95 overflow-hidden"
    >
      {/* Decorative cyber grid accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute -top-24 -left-24 h-48 w-48 rounded-full bg-accent/3 filter blur-3xl pointer-events-none" />

      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr] relative">
        <div className="flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={LOGO_SRC}
                alt={`${club.short} club logo`}
                width={48}
                height={48}
                loading="lazy"
                decoding="async"
                className="h-11 w-11 rounded-full bg-foreground/90 object-contain ring-1 ring-border"
              />
              <div>
                <p className="font-display text-base font-extrabold uppercase tracking-wide text-foreground">
                  Grobots
                </p>
                <p className="text-[0.625rem] font-mono tracking-[0.2em] text-accent uppercase">
                  {club.tagline}
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              The official Robotics Club of Shri Ramswaroop Memorial College of Engineering and
              Management, Lucknow. Fostering a professional lab culture.
            </p>
          </div>
          <div className="mt-8 flex gap-3">
            <a
              href={club.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Grobots on Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary/20 text-muted-foreground transition-all duration-300 hover:border-accent hover:bg-accent/10 hover:text-accent transform hover:-translate-y-0.5"
            >
              <Instagram className="h-4.5 w-4.5" />
            </a>
            <a
              href={club.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="Grobots on LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary/20 text-muted-foreground transition-all duration-300 hover:border-accent hover:bg-accent/10 hover:text-accent transform hover:-translate-y-0.5"
            >
              <Linkedin className="h-4.5 w-4.5" />
            </a>
            <a
              href={`mailto:${club.email}`}
              aria-label="Email Grobots"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary/20 text-muted-foreground transition-all duration-300 hover:border-accent hover:bg-accent/10 hover:text-accent transform hover:-translate-y-0.5"
            >
              <Mail className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>

        <nav aria-label="Footer" className="flex flex-col">
          <h2 className="font-display text-[0.6875rem] font-mono tracking-[0.25em] text-foreground uppercase">
            // Explore
          </h2>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            <li>
              <Link to="/" className="transition-all duration-200 hover:text-accent hover:pl-1">
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="transition-all duration-200 hover:text-accent hover:pl-1"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/projects"
                className="transition-all duration-200 hover:text-accent hover:pl-1"
              >
                Projects
              </Link>
            </li>
            <li>
              <Link
                to="/members"
                className="transition-all duration-200 hover:text-accent hover:pl-1"
              >
                Members
              </Link>
            </li>
            <li>
              <Link
                to="/achievements"
                className="transition-all duration-200 hover:text-accent hover:pl-1"
              >
                Achievements
              </Link>
            </li>
            <li>
              <Link
                to="/gantavya"
                className="transition-all duration-200 hover:text-accent hover:pl-1"
              >
                GANTAVYA
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex flex-col">
          <h2 className="font-display text-[0.6875rem] font-mono tracking-[0.25em] text-foreground uppercase">
            // Location & Contact
          </h2>
          <ul className="mt-5 space-y-4 text-sm text-muted-foreground">
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <a
                href={`mailto:${club.email}`}
                className="break-all hover:text-accent transition-colors"
              >
                {club.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span className="leading-relaxed">
                Shri Ramswaroop Memorial College of Engineering and Management (SRMCEM), Tiwariganj,
                Faizabad Road, Lucknow, UP, India
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/60 bg-background/50">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 py-6 text-[0.6875rem] font-mono text-muted-foreground/60 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} Grobots. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>SYS.STATUS: ONLINE</span>
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
          </div>
        </div>
      </div>
    </footer>
  );
}
