export type SpecItem = { label: string; value: string };

export type ProjectAchievement = {
  /** Competition name, e.g. "Techkriti, IIT Kanpur" */
  competition: string;
  year: string;
  position: string;
  description?: string;
  /** /projects/<slug>/achievement-01.jpg */
  image: string;
};

export type ProjectImage = { src: string; alt: string; label: string };

export type Project = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  /** Short line used on preview cards */
  summary: string;
  overview: string[];
  technologies: string[];
  specs: SpecItem[];
  highlights: string[];
  hero: string;
  gallery: ProjectImage[];
  /** Engineering diagram placeholders */
  diagrams: ProjectImage[];
  /** Competition history rows — extend freely */
  competitionHistory: { event: string; venue: string; year: string; result: string }[];
  /** Achievements are per-robot only. Never mix between robots. */
  achievements: ProjectAchievement[];
  videos: { title: string; note: string }[];
};

const g = (slug: string, file: string) => `/projects/${slug}/${file}`;

export const projects: Project[] = [
  {
    slug: "airawat",
    name: "Airawat",
    category: "30kg Combat Robot",
    tagline: "Heavyweight arena platform built for maximum destructive power.",
    summary:
      "30kg Robowars machine with AR500 armour and a high-energy semi-vertical drum weapon.",
    overview: [
      "Airawat is a heavyweight 30kg combat robot engineered for Robowars competitions. Designed for maximum durability and destructive power, it combines a lightweight Aluminium T6 alloy chassis with AR500 protective paneling and a high-energy semi-vertical drum weapon.",
      "The drivetrain is optimized to deliver a balance of speed, torque, and reliability for competitive combat.",
    ],
    technologies: [
      "Aluminium T6 Alloy",
      "AR500 Steel",
      "Semi-Vertical Drum",
      "Turbo BLDC",
      "120A ESC",
      "Robowars",
    ],
    specs: [
      { label: "Weight", value: "30kg" },
      { label: "Chassis", value: "Aluminium T6 Alloy" },
      { label: "Armor", value: "AR500 Steel Panels" },
      { label: "Wheels", value: "Colson Rubber Wheels" },
      { label: "Weapon", value: "Semi-Vertical Drum" },
      { label: "Drive Gearbox", value: "Inginium P2 10 Gearbox" },
      { label: "Drive Motors", value: "Turbo BLDC Motors" },
      { label: "ESC", value: "Secure 120A ESC" },
    ],
    highlights: [
      "Aluminium T6 chassis for high strength-to-weight ratio",
      "AR500 armor for excellent impact resistance",
      "High-energy semi-vertical drum weapon",
      "Optimized drivetrain for endurance and reliability",
    ],
    hero: "/bots/airawat/IMG_3025.jpg",
    gallery: [
      { src: "/bots/airawat/IMG_3022.png", alt: "Airawat chassis build", label: "Chassis" },
      { src: "/bots/airawat/IMG_3023.png", alt: "Airawat drum weapon", label: "Drum weapon" },
      { src: "/bots/airawat/IMG_3024.jpg", alt: "Airawat in the arena", label: "Arena" },
      { src: "/bots/airawat/IMG_3025.jpg", alt: "Airawat pit setup", label: "Pit" },
    ],
    diagrams: [
      { src: "/bots/airawat/IMG_3022.png", alt: "Chassis CAD", label: "Chassis CAD" },
      { src: "/bots/airawat/IMG_3023.png", alt: "Drivetrain layout", label: "Drivetrain layout" },
    ],
    competitionHistory: [
      { event: "Techkriti '26", venue: "IIT Kanpur", year: "2026", result: "1st Place (30kg)" },
      { event: "Prometeo '26", venue: "IIT Jodhpur", year: "2026", result: "1st Place (30kg)" },
      { event: "Technoxian World Cup '25", venue: "Noida", year: "2025", result: "1st Runner-up" }
    ],
    achievements: [],
    videos: [{ title: "Arena match highlights", note: "30kg Robowars" }],
  },
  {
    slug: "sharanga",
    name: "Sharanga",
    category: "15kg Combat Robot",
    tagline: "Agile 15kg striker tuned for speed and precision.",
    summary:
      "15kg combat robot with a high-speed double-disk spinner and rapid acceleration.",
    overview: [
      "Sharanga is a 15kg combat robot built for speed, precision, and aggressive offensive performance.",
      "It features a durable Aluminium T6 alloy chassis with AR500 protective panels and a high-speed double-disk weapon system designed to deliver powerful and accurate strikes.",
    ],
    technologies: [
      "Aluminium T6 Alloy",
      "AR500 Steel",
      "Double Disk Spinner",
      "Turbo D4245 BLDC",
      "Rhino 80A ESC",
      "Robowars",
    ],
    specs: [
      { label: "Weight", value: "15kg" },
      { label: "Chassis", value: "Aluminium T6 Alloy" },
      { label: "Armor", value: "AR500 Steel Panels" },
      { label: "Wheels", value: "Colson Rubber Wheels" },
      { label: "Weapon", value: "Double Disk Spinner" },
      { label: "Drive Gearbox", value: "Inginium P219 Gearbox" },
      { label: "Drive Motors", value: "Turbo D4245 BLDC Motors" },
      { label: "ESC", value: "Rhino 80A ESC" },
    ],
    highlights: [
      "Lightweight yet durable construction",
      "AR500 armor for impact resistance",
      "High-speed double-disk weapon",
      "Fast acceleration and agile maneuverability",
    ],
    hero: "/bots/sharanga/IMG_3029.jpg",
    gallery: [
      { src: "/bots/sharanga/IMG_3029.jpg", alt: "Sharanga chassis build", label: "Chassis" },
      { src: "/bots/sharanga/IMG_3030.png", alt: "Sharanga disk weapon", label: "Disk weapon" },
      { src: "/bots/sharanga/IMG_3031.jpg", alt: "Sharanga in the arena", label: "Arena" },
    ],
    diagrams: [
      { src: "/bots/sharanga/IMG_3030.png", alt: "Weapon assembly", label: "Weapon assembly" },
    ],
    competitionHistory: [
      { event: "GANTAVYA '26", venue: "SRMCEM", year: "2026", result: "1st Place (15kg)" },
      { event: "Nimbus '26", venue: "NIT Hamirpur", year: "2026", result: "1st Place (15kg)" },
      { event: "Concetto '25", venue: "IIT Dhanbad", year: "2025", result: "1st Runner-up" }
    ],
    achievements: [],
    videos: [{ title: "Arena match highlights", note: "15kg Robowars" }],
  },
  {
    slug: "drone",
    name: "Autonomous Quadcopter",
    category: "Aerial Robotics & Drones",
    tagline: "Custom-built quadcopter platform designed for high-speed obstacle navigation and payload delivery.",
    summary:
      "High-performance aerial drone configured for precision stability, FPV tracking, and competitive obstacle courses.",
    overview: [
      "The Grobots Quadcopter platform is a custom-engineered aerial robot designed to compete in national-level drone racing, obstacle navigation, and precision maneuvering challenges.",
      "Equipped with brushless motors, high-efficiency ESCs, and a responsive flight controller, it provides exceptionally low latency, acrobatic maneuverability, and rock-solid flight stability even in adverse conditions.",
      "The drone features lightweight carbon fiber framing to withstand high-velocity impacts while maintaining optimal power-to-weight ratios during competitive trials."
    ],
    technologies: [
      "Carbon Fiber Frame",
      "Brushless BLDC Motors",
      "Flight Controller",
      "High-C LiPo Power",
      "Telemetry & FPV",
      "Aerial Robotics"
    ],
    specs: [
      { label: "Category", value: "Aerial Robotics" },
      { label: "Frame Material", value: "3K Carbon Fiber" },
      { label: "Propulsion", value: "High-RPM BLDC Motors" },
      { label: "Control Stack", value: "32-bit Flight Controller" },
      { label: "Battery", value: "High-Discharge LiPo" },
      { label: "Applications", value: "Obstacle Racing & Payload" },
      { label: "Competition", value: "Technex '26, Botfiesta '25" }
    ],
    highlights: [
      "High-power carbon fiber airframe designed for maximum agility",
      "Calibrated flight controller PID loops for pinpoint positioning",
      "Tested and proven across multiple national-level drone competitions",
      "Fast response telemetry for real-time pilot feedback"
    ],
    hero: "/bots/Drone/IMG_3038.jpg",
    gallery: [
      { src: "/bots/Drone/IMG_3035.jpg", alt: "Quadcopter inspection", label: "Airframe" },
      { src: "/bots/Drone/IMG_3036.jpg", alt: "Drone payload testing", label: "Payload Test" },
      { src: "/bots/Drone/IMG_3038.jpg", alt: "Drone in flight trial", label: "Flight Trial" }
    ],
    diagrams: [
      { src: "/bots/Drone/IMG_3035.jpg", alt: "Frame Layout", label: "Frame Assembly" }
    ],
    competitionHistory: [
      { event: "Technex '26", venue: "IIT BHU", year: "2026", result: "1st Place Drone" },
      { event: "Botfiesta '25", venue: "MUIT", year: "2025", result: "1st Place Drone" },
      { event: "Infotsav '25", venue: "IIITM Gwalior", year: "2025", result: "2nd Runner-up" }
    ],
    achievements: [],
    videos: [{ title: "Flight obstacle run", note: "Drone Challenge" }]
  }
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

