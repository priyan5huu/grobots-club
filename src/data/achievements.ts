/**
 * All Achievements-page content lives here.
 * Competition records are sourced from the official club achievements record.
 * Drop matching image files into /public/achievements/ using the `image`
 * filenames below and they appear automatically.
 */

export type Milestone = {
  title: string;
  year: string;
  description: string;
  image: string;
  imageLabel: string;
};

export type Achievement = {
  event: string;
  venue: string;
  year: string;
  position: string;
  description: string;
  image: string;
  logo: string;
};

export type TimelineEntry = {
  year: string;
  competition: string;
  achievement: string;
  image: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
  orientation: "portrait" | "landscape";
};

export type ClubStat = { value: number; suffix: string; label: string };

export type HallOfFameEntry = {
  title: string;
  year: string;
  description: string;
  image: string;
};

export const milestones: Milestone[] = [
  {
    title: "AKTU State Gold Medalist",
    year: "2022",
    description:
      "Recognized with the AKTU State Gold Medal for outstanding performance and technical excellence.",
    image: "/achievements/gold-medal-2022.jpg",
    imageLabel: "Medal ceremony 2022",
  },
  {
    title: "AKTU State Gold Medalist",
    year: "2024",
    description:
      "Awarded the AKTU State Gold Medal, continuing the club's tradition of excellence and innovation.",
    image: "/achievements/gold-medal-2024.jpg",
    imageLabel: "Medal ceremony 2024",
  },
];

/** Official competition record — newest first. */
export const nationalAchievements: Achievement[] = [
  {
    event: "Xenium '26",
    venue: "LPCPS — Lucknow",
    year: "April 2026",
    position: "1st & 3rd — Roborace",
    description:
      "Swept the roborace podium with two entries, taking both first and third place.",
    image: "/achievements/utkarsh.jpg",
    logo: "/achievements/logo-01.png",
  },
  {
    event: "Techkriti '26",
    venue: "IIT Kanpur",
    year: "March 2026",
    position: "1st — Robowar (30 kg)",
    description:
      "National champions in the 30 kg robowar category at one of India's largest tech festivals.",
    image: "/achievements/IIT kanpur 2026.jpeg",
    logo: "/achievements/logo-02.png",
  },
  {
    event: "Technex '26",
    venue: "IIT BHU — Varanasi",
    year: "March 2026",
    position: "1st Robowar (8 kg) · 1st Drone · 2nd LFR",
    description:
      "Triple podium finish across robowar, drone and line-following robot events.",
    image: "/achievements/IIT bHU 2.jpeg",
    logo: "/achievements/logo-03.png",
  },
  {
    event: "Fiesta '26",
    venue: "Integral University — Lucknow",
    year: "February 2026",
    position: "1st Robosoccer · 1st Runner-up Robosumo",
    description: "Wins in robosoccer and a runner-up finish in robosumo.",
    image: "/achievements/srmu.jpg",
    logo: "/achievements/logo-04.png",
  },
  {
    event: "GANTAVYA '26",
    venue: "SRMCEM — Lucknow",
    year: "February 2026",
    position: "1st — Robowar (15 kg)",
    description: "Champions in the 15 kg robowar at our own flagship technical festival.",
    image: "/achievements/AKTU States 2024.jpg",
    logo: "/achievements/logo-05.png",
  },
  {
    event: "Nimbus '26",
    venue: "NIT Hamirpur",
    year: "February 2026",
    position: "1st — Robowar (15 kg)",
    description: "First place in the 15 kg robowar arena.",
    image: "/achievements/NIMBUS 2026.jpeg",
    logo: "/achievements/logo-06.png",
  },
  {
    event: "Prometeo '26",
    venue: "IIT Jodhpur",
    year: "2026",
    position: "1st — Robowar (30 kg)",
    description: "Heavyweight 30 kg robowar champions.",
    image: "/achievements/IIT Jodhpur 2025.jpg",
    logo: "/achievements/logo-07.png",
  },
  {
    event: "Botfiesta '25",
    venue: "MUIT — Lucknow",
    year: "November 2025",
    position: "1st Drone · 1st LFR · 1st Runner-up Roborace",
    description: "Three podium finishes across drone, LFR and roborace categories.",
    image: "/achievements/SRMS Bariely.jpeg",
    logo: "/achievements/logo-08.png",
  },
  {
    event: "Sphinx '25",
    venue: "MNIT Jaipur",
    year: "November 2025",
    position: "2nd Runner-up — Robowar (8 kg)",
    description: "Podium finish in the 8 kg robowar category.",
    image: "/achievements/cognizance.jpg",
    logo: "/achievements/logo-09.png",
  },
  {
    event: "Concetto '25",
    venue: "IIT (ISM) Dhanbad",
    year: "October 2025",
    position: "1st Runner-up — Robowar (15 kg & 8 kg)",
    description: "Runner-up in both the 15 kg and 8 kg robowar categories.",
    image: "/achievements/cognizance02.jpg",
    logo: "/achievements/logo-10.png",
  },
  {
    event: "Infotsav '25",
    venue: "IIITM Gwalior",
    year: "October 2025",
    position: "1st Robowar (8 kg) · 2nd Runner-up Drone",
    description: "Champions in the 8 kg robowar with a podium finish in the drone event.",
    image: "/achievements/IIITM Gwalior.jpg",
    logo: "/achievements/logo-11.png",
  },
  {
    event: "Technoxian World Cup '25",
    venue: "Noida",
    year: "August 2025",
    position: "1st Runner-up — Robowar (30 kg) & Robosumo (8 kg)",
    description:
      "Double runner-up finish at the Technoxian World Cup, one of the world's largest robotics championships.",
    image: "/achievements/IIT Patna 2025.jpg",
    logo: "/achievements/logo-12.png",
  },
];

export const timeline: TimelineEntry[] = [
  {
    year: "August 2025",
    competition: "Technoxian World Cup '25 — Noida",
    achievement: "1st Runner-up in Robowar (30 kg) and Robosumo (8 kg)",
    image: "/achievements/timeline-01.jpg",
  },
  {
    year: "October 2025",
    competition: "Infotsav '25 — IIITM Gwalior",
    achievement: "1st in Robowar (8 kg), 2nd Runner-up in Drone",
    image: "/achievements/timeline-02.jpg",
  },
  {
    year: "October 2025",
    competition: "Concetto '25 — IIT (ISM) Dhanbad",
    achievement: "1st Runner-up in Robowar (15 kg) and Robowar (8 kg)",
    image: "/achievements/timeline-03.jpg",
  },
  {
    year: "November 2025",
    competition: "Botfiesta '25 — MUIT Lucknow",
    achievement: "1st in Drone, 1st in LFR, 1st Runner-up in Roborace",
    image: "/achievements/timeline-04.jpg",
  },
  {
    year: "November 2025",
    competition: "Sphinx '25 — MNIT Jaipur",
    achievement: "2nd Runner-up in Robowar (8 kg)",
    image: "/achievements/timeline-05.jpg",
  },
  {
    year: "February 2026",
    competition: "Nimbus '26 — NIT Hamirpur",
    achievement: "1st in Robowar (15 kg)",
    image: "/achievements/timeline-06.jpg",
  },
  {
    year: "February 2026",
    competition: "Fiesta '26 — Integral University, Lucknow",
    achievement: "1st in Robosoccer, 1st Runner-up in Robosumo",
    image: "/achievements/timeline-07.jpg",
  },
  {
    year: "February 2026",
    competition: "GANTAVYA '26 — SRMCEM, Lucknow",
    achievement: "1st in Robowar (15 kg)",
    image: "/achievements/timeline-08.jpg",
  },
  {
    year: "March 2026",
    competition: "Technex '26 — IIT BHU, Varanasi",
    achievement: "1st in Robowar (8 kg), 1st in Drone, 2nd in LFR",
    image: "/achievements/timeline-09.jpg",
  },
  {
    year: "March 2026",
    competition: "Techkriti '26 — IIT Kanpur",
    achievement: "1st in Robowar (30 kg)",
    image: "/achievements/timeline-10.jpg",
  },
  {
    year: "2026",
    competition: "Prometeo '26 — IIT Jodhpur",
    achievement: "1st in Robowar (30 kg)",
    image: "/achievements/timeline-11.jpg",
  },
  {
    year: "April 2026",
    competition: "Xenium '26 — LPCPS, Lucknow",
    achievement: "1st and 3rd in Roborace",
    image: "/achievements/timeline-12.jpg",
  },
];

export const galleryImages: GalleryImage[] = [
  {
    src: "/achievements/competition-gallery-01.jpg",
    alt: "Grobots Team at Competition Field",
    orientation: "landscape",
  },
  {
    src: "/achievements/competition-gallery-02.jpg",
    alt: "Robot Testing and Inspection",
    orientation: "portrait",
  },
  {
    src: "/achievements/competition-gallery-03.jpg",
    alt: "Arena Match Highlights",
    orientation: "landscape",
  },
  {
    src: "/achievements/competition-gallery-04.jpg",
    alt: "Robowar Arena Action",
    orientation: "landscape",
  },
  {
    src: "/achievements/competition-gallery-05.jpg",
    alt: "Podium Ceremony Celebration",
    orientation: "landscape",
  },
  {
    src: "/achievements/competition-gallery-06.jpg",
    alt: "Team Preparation in Pits",
    orientation: "landscape",
  },
  {
    src: "/achievements/competition-gallery-07.jpg",
    alt: "Hardware Tuning Session",
    orientation: "landscape",
  },
  {
    src: "/achievements/AKTU States 2024.jpg",
    alt: "AKTU State Level Championship 2024",
    orientation: "landscape",
  },
  {
    src: "/achievements/IIITM Gwalior.jpg",
    alt: "Infotsav at IIITM Gwalior",
    orientation: "landscape",
  },
  {
    src: "/achievements/IIT Jodhpur 2025.jpg",
    alt: "Prometeo at IIT Jodhpur",
    orientation: "landscape",
  },
  {
    src: "/achievements/IIT Patna 2025.jpg",
    alt: "Robotics Championship at IIT Patna",
    orientation: "landscape",
  },
  {
    src: "/achievements/IIT bHU 2.jpeg",
    alt: "Technex at IIT BHU Varanasi",
    orientation: "landscape",
  },
  {
    src: "/achievements/IIT kanpur 2026.jpeg",
    alt: "Techkriti 2026 Champion Trophy",
    orientation: "landscape",
  },
  {
    src: "/achievements/NIMBUS 2026.jpeg",
    alt: "Nimbus 2026 at NIT Hamirpur",
    orientation: "landscape",
  },
  {
    src: "/achievements/SRMS Bariely.jpeg",
    alt: "Competition Victory at SRMS Bareilly",
    orientation: "landscape",
  },
  {
    src: "/achievements/Techkriti2025.jpg",
    alt: "Techkriti IIT Kanpur Highlights",
    orientation: "landscape",
  },
  {
    src: "/achievements/cognizance.jpg",
    alt: "Cognizance Event Presentation",
    orientation: "landscape",
  },
  {
    src: "/achievements/cognizance02.jpg",
    alt: "Cognizance Technical Demonstration",
    orientation: "landscape",
  },
  {
    src: "/achievements/nimbus2025.jpg",
    alt: "Nimbus 2025 Arena",
    orientation: "landscape",
  },
  {
    src: "/achievements/srmu.jpg",
    alt: "Robotics Event at SRMU",
    orientation: "landscape",
  },
  {
    src: "/achievements/utkarsh.jpg",
    alt: "Grobots Team Showcase",
    orientation: "landscape",
  },
];

export const clubStats: ClubStat[] = [
  { value: 10, suffix: "+", label: "Years of Excellence" },
  { value: 12, suffix: "", label: "National Competitions" },
  { value: 21, suffix: "", label: "Podium Finishes" },
  { value: 11, suffix: "", label: "First Place Titles" },
  { value: 40, suffix: "+", label: "Robots Built" },
  { value: 800, suffix: "+", label: "Students Trained" },
];

export const hallOfFame: HallOfFameEntry[] = [
  {
    title: "Robowar 30 kg Champions — Techkriti '26",
    year: "IIT Kanpur",
    description: "First place in the heavyweight robowar category.",
    image: "/achievements/achievement-02.jpg",
  },
  {
    title: "Triple Podium — Technex '26",
    year: "IIT BHU",
    description: "1st in Robowar (8 kg), 1st in Drone and 2nd in LFR.",
    image: "/achievements/achievement-03.jpg",
  },
  {
    title: "Technoxian World Cup '25",
    year: "Noida",
    description: "1st Runner-up in Robowar (30 kg) and Robosumo (8 kg).",
    image: "/achievements/achievement-12.jpg",
  },
];
