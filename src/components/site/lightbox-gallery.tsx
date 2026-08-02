"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";
import { SiteImage } from "./media";
import { Reveal } from "./motion-primitives";

export type GalleryItem = { src: string; alt: string; label: string; className?: string };

export function LightboxGallery({ items }: { items: GalleryItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const active = open === null ? null : items[open];

  useEffect(() => {
    if (active == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <>
      <div className="grid auto-rows-[13rem] grid-cols-2 gap-3 sm:auto-rows-[15rem] sm:gap-4 lg:grid-cols-4">
        {items.map((item, i) => (
          <Reveal key={item.src + i} delay={i * 0.05} className={cn("h-full", item.className)}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative h-full w-full overflow-hidden rounded-2xl border border-border text-left"
            >
              <SiteImage
                src={item.src}
                alt={item.alt}
                label={item.label}
                className="h-full rounded-none border-0"
                overlay={false}
              />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background via-background/60 to-transparent p-4 pt-10">
                <span className="font-display text-xs tracking-[0.18em] uppercase sm:text-sm">
                  {item.label}
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            className="fixed inset-0 z-100 grid place-items-center bg-background/92 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={active.label}
          >
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Close image"
              className="absolute top-5 right-5 grid h-11 w-11 place-items-center rounded-full border border-border bg-surface/80 text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.figure
              className="w-full max-w-4xl"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={active.src}
                alt={active.alt}
                className="max-h-[75dvh] w-full rounded-2xl border border-border object-contain"
              />
              <figcaption className="mt-4 text-center text-xs tracking-[0.2em] text-muted-foreground uppercase">
                {active.label}
              </figcaption>
            </motion.figure>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
