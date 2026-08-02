/**
 * Shared action (button) styles.
 *
 * Every CTA on the site uses one of these class strings so height, radius,
 * padding, typography and hover behaviour stay identical across pages.
 */
export const btnPrimary =
  "btn-spectrum inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-[0.02em] shadow-glow hover:shadow-glow-violet transition-all duration-300 sm:w-auto transform hover:-translate-y-0.5 active:translate-y-0";

export const btnSecondary =
  "inline-flex w-full items-center justify-center gap-2 rounded-full border border-input bg-secondary/35 backdrop-blur-xs px-7 py-3.5 text-sm font-semibold tracking-[0.01em] transition-all duration-300 hover:border-accent/60 hover:bg-secondary/70 hover:text-accent sm:w-auto transform hover:-translate-y-0.5 active:translate-y-0";

/** Row wrapper: stacked full-width on mobile, inline and centered from sm up. */
export const actionRow =
  "mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row";

/** Shared CTA heading scale. */
export const ctaHeading =
  "font-display text-3xl font-bold tracking-[-0.03em] text-balance sm:text-4xl md:text-5xl leading-[1.1]";

