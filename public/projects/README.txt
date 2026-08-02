SRMCEM Robotics Club — project image placeholders
=================================================

Drop real images here using these exact filenames. Layout adapts
automatically (object-fit: cover, fixed aspect ratios). Nothing else
needs to change.

line-follower/
  hero.jpg
  gallery-01.jpg
  gallery-02.jpg
  competition-01.jpg
  competition-02.jpg
  diagram-01.jpg        (PID control loop)
  diagram-02.jpg        (wiring schematic)

airawat/
  hero.jpg
  gallery-01.jpg  gallery-02.jpg  gallery-03.jpg  gallery-04.jpg
  diagram-01.jpg  diagram-02.jpg
  achievement-01.jpg    (referenced once achievements are added)
  achievement-02.jpg

sharanga/
  hero.jpg
  gallery-01.jpg  gallery-02.jpg  gallery-03.jpg  gallery-04.jpg
  diagram-01.jpg  diagram-02.jpg
  achievement-01.jpg
  achievement-02.jpg

Recommended sizes
  hero.jpg      1920x1080 (landscape)
  gallery-*.jpg 1280x960  (portrait works too)
  diagram-*.jpg 1600x1000

Adding a new robot
  1. Add an entry to src/data/projects.ts (same shape as existing ones).
  2. Create public/projects/<slug>/ and drop images with the same filenames.
  The card, /projects/<slug> page, specs and achievements render automatically.

Achievements
  Per-robot only — fill the `achievements` array of that robot in
  src/data/projects.ts. Never mix robots.
