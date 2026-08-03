import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const LOGO_SRC = "/logo/grobots-logo.png";
import { club } from "@/data/club";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/members", label: "Members" },
  { to: "/achievements", label: "Achievements" },
  { to: "/gantavya", label: "GANTAVYA" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 15);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ease-out",
        scrolled
          ? "border-b border-border/80 bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      {/* Decorative top thin loading-like tech line */}
      <div className="h-[2px] w-full bg-linear-to-r from-transparent via-accent/40 to-transparent" />

      <nav
        aria-label="Primary"
        className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-4 px-6 sm:px-8"
      >
        <Link
          to="/"
          className="flex min-w-0 items-center gap-3 group"
          onClick={() => setOpen(false)}
        >
          <div className="relative">
            <img
              src={LOGO_SRC}
              alt={`${club.short} club logo`}
              width={42}
              height={42}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="h-10 w-10 shrink-0 rounded-full bg-foreground/95 object-contain ring-1 ring-border group-hover:scale-105 transition-transform duration-300"
            />
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-success border-2 border-background animate-pulse" />
          </div>
          <span className="min-w-0">
            <span className="block truncate font-display text-[0.875rem] font-extrabold tracking-wider uppercase sm:text-sm text-foreground group-hover:text-accent transition-colors duration-300">
              Grobots
            </span>
            <span className="hidden text-[0.55rem] font-mono tracking-[0.25em] text-muted-foreground/80 uppercase sm:block">
              INNOVATE · BUILD · COMPETE
            </span>
          </span>
        </Link>

        {/* Premium capsule style nav links */}
        <ul className="hidden items-center gap-1 rounded-full border border-border bg-surface/35 px-2 py-1.5 backdrop-blur-md lg:flex shadow-inner">
          {links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                activeOptions={{ exact: link.to === "/" }}
                className="relative rounded-full px-4 py-2 text-[0.8125rem] font-semibold tracking-wide text-muted-foreground transition-all duration-300 hover:text-foreground data-[status=active]:bg-secondary/75 data-[status=active]:text-foreground data-[status=active]:shadow-sm"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={club.whatsapp}
            target="_blank"
            rel="noreferrer noopener"
            className="hidden rounded-full border border-input bg-secondary/35 backdrop-blur-xs px-5 py-2.5 text-[0.8125rem] font-bold tracking-[0.01em] transition-all duration-300 hover:border-accent/50 hover:bg-secondary/80 hover:shadow-glow-violet sm:inline-flex transform hover:-translate-y-0.5"
          >
            Get In Touch
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-all duration-200 hover:border-accent/40 lg:hidden hover:bg-secondary/30"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Upgraded Mobile Drawer Menu with AnimatePresence */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-border bg-background/95 backdrop-blur-xl lg:hidden overflow-hidden shadow-lg"
          >
            <ul className="mx-auto flex max-w-7xl flex-col px-6 py-6 sm:px-8 gap-1">
              {links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    activeOptions={{ exact: link.to === "/" }}
                    onClick={() => setOpen(false)}
                    className="block border-b border-border/40 py-4 font-display text-lg font-semibold text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-4">
                <a
                  href={`mailto:${club.email}`}
                  className="inline-flex w-full items-center justify-center rounded-full bg-accent px-5 py-3.5 font-bold text-background transition-all hover:opacity-90"
                >
                  Contact
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
