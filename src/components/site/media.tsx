"use client";

import { ImageIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * Single reusable image primitive for the whole site.
 *
 * - always `object-fit: cover` + centered, so portrait or landscape files crop
 *   correctly without stretching
 * - the aspect ratio comes from the wrapper (`className`), never from hardcoded
 *   width/height on the <img>, so a file can be swapped with any dimensions
 * - lazy + async decoding by default; pass `priority` for above-the-fold hero art
 * - if the file is missing it renders an elegant placeholder instead of a broken
 *   image, so the layout is identical before and after content integration
 *
 * Drop real files into the matching folder under /public (logo, team, about,
 * projects, gantavya, achievements, gallery) using the same filenames and they
 * appear automatically — no layout changes required.
 */
export function SiteImage({
  src,
  alt,
  label,
  className,
  imgClassName,
  overlay = true,
  priority = false,
}: {
  src: string;
  alt: string;
  label?: string;
  className?: string;
  imgClassName?: string;
  overlay?: boolean;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // The error event can fire before hydration (SSR markup), so re-check on mount.
  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, [src]);

  return (
    <div
      className={cn(
        "image-container relative isolate w-full overflow-hidden rounded-2xl border border-border bg-secondary/40",
        className,
      )}
    >
      {failed ? (
        <div className="grid-pattern absolute inset-0 grid place-items-center">
          <div className="flex flex-col items-center gap-2 px-4 text-center">
            <ImageIcon className="h-5 w-5 text-accent/70" aria-hidden="true" />
            <span className="text-[0.625rem] tracking-[0.18em] text-muted-foreground uppercase">
              {label ?? "Image placeholder"}
            </span>
          </div>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          {...(priority ? { fetchPriority: "high" as const } : {})}
          onError={() => setFailed(true)}
          className={cn(
            "absolute inset-0 h-full w-full object-cover object-center opacity-90 transition-[transform,opacity] duration-700 ease-out will-change-transform group-hover:scale-[1.04] group-hover:opacity-100",
            imgClassName,
          )}
        />
      )}
      {overlay ? (
        <span
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/80 via-background/10 to-transparent"
          aria-hidden="true"
        />
      ) : null}
    </div>
  );
}
