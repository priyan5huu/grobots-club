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
  logo?: string;
};

export type TimelineEntry = {
  year: string;
  competition: string;
  achievement: string;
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
    image: "/achievements/aktu state 2022.png",
    imageLabel: "Medal ceremony 2022",
    
    
  },
  {
    title: "AKTU State Gold Medalist",
    year: "2024",
    description:
      "Awarded the AKTU State Gold Medal, continuing the club's tradition of excellence and innovation.",
    image: "/achievements/gold-medal-2022.jpg",
    imageLabel: "Medal ceremony 2024",
  },
];

/** Official competition record — newest first. */
export const nationalAchievements: Achievement[] = [
  {
    event: "Techkriti '26",
    venue: "IIT Kanpur",
    year: "March 2026",
    position: "1st — Robowar (30 kg)",
    description:
      "National champions in the 30 kg robowar category at one of India's largest tech festivals.",
    image: "/achievements/IIT kanpur 2026.jpeg",
  },
  {
    event: "Technex '26",
    venue: "IIT BHU — Varanasi",
    year: "March 2026",
    position: "1st Robowar (8 kg) · 1st Drone · 2nd LFR",
    description: "Triple podium finish across robowar, drone and line-following robot events.",
    image: "/achievements/IIT bHU 2.jpeg",
  },
  
  {
    event: "GANTAVYA '26",
    venue: "SRMCEM — Lucknow",
    year: "February 2026",
    position: "1st — Robowar (15 kg)",
    description: "Champions in the 15 kg robowar at our own flagship technical festival.",
    image: "/achievements/gantavya26.jpeg",
  },
  {
    event: "Nimbus '26",
    venue: "NIT Hamirpur",
    year: "February 2026",
    position: "1st — Robowar (15 kg)",
    description: "First place in the 15 kg robowar arena.",
    image: "/achievements/NIMBUS 2026.jpeg",
  },
  {
    event: "Prometeo '26",
    venue: "IIT Jodhpur",
    year: "2026",
    position: "1st — Robowar (30 kg)",
    description: "Heavyweight 30 kg robowar champions.",
    image: "/achievements/iit jodhpur 2026.png",
  },
  {
    event: "Botfiesta 25",
    venue: "MUIT Lucknow",
    year: "November 2025",
    position: "1st position in drone · 1st position in LFR · 1st runner up roborace",
    description: "Wins in drone, LFR and a runner-up finish in roborace.",
    image: "/achievements/achievement-12.jpg",
  },
  {
    event: "Concetto '25",
    venue: "IIT (ISM) Dhanbad",
    year: "October 2025",
    position: "1st Runner-up — Robowar (15 kg & 8 kg)",
    description: "Runner-up in both the 15 kg and 8 kg robowar categories.",
    image: "/achievements/Concetto '25 IIT (ISM) Dhanbad.jpeg",
  },
  {
    event: "Infotsav '25",
    venue: "IIITM Gwalior",
    year: "October 2025",
    position: "1st Robowar (8 kg) · 2nd Runner-up Drone",
    description: "Champions in the 8 kg robowar with a podium finish in the drone event.",
    image: "/achievements/IIITM Gwalior.jpg",
  },
  {
    event: "Technoxian World Cup '25",
    venue: "Noida",
    year: "August 2025",
    position: "1st Runner-up — Robowar (30 kg) & Robosumo (8 kg)",
    description:
      "Double runner-up finish at the Technoxian World Cup, one of the world's largest robotics championships.",
    image: "/achievements/technoxian world cup.png",
  },
];

export const timeline: TimelineEntry[] = [
  {
    year: "2025",
    competition: "Technoxian World Cup, Noida",
    achievement: "1st Runner-up - Robowar (30kg) and Robosumo (8kg)",
  },
  {
    year: "2025",
    competition: "Infotsav, IIITM Gwalior",
    achievement: "1st Place - Robowar (8kg), 2nd Runner-up - Drone",
  },
  {
    year: "2025",
    competition: "Concetto, ISM Dhanbad",
    achievement: "1st Runner-up - Robowar (15kg) and Robowar (8kg)",
  },
  {
    year: "2025",
    competition: "Botfiesta, MUIT Lucknow",
    achievement:
      "1st Place - Drone, 1st Place - Line Follower Robot (LFR), 1st Runner-up - Roborace",
  },
  {
    year: "2025",
    competition: "Sphinx, MNIT Jaipur",
    achievement: "2nd Runner-up - Robowar (8kg)",
  },
  {
    year: "2026",
    competition: "Prometeo, IIT Jodhpur",
    achievement: "1st Place - Robowar (30kg)",
  },
  {
    year: "2026",
    competition: "Fiesta, Integral University Lucknow",
    achievement: "1st Place - Robosoccer, 1st Runner-up - Robosumo",
  },
  {
    year: "2026",
    competition: "Gantavya, SRMCEM Lucknow",
    achievement: "1st Place - Robowar (15kg)",
  },
  {
    year: "2026",
    competition: "Technex, IIT BHU Varanasi",
    achievement:
      "1st Place - Robowar (8kg), 1st Place - Drone, 2nd Place - Line Follower Robot (LFR)",
  },
  {
    year: "2026",
    competition: "Techkriti, IIT Kanpur",
    achievement: "1st Place - Robowar (15kg)",
  },
  {
    year: "2026",
    competition: "Xenium, LPCPS Lucknow",
    achievement: "1st Place - Roborace, 3rd Place - Roborace",
  },
  {
    year: "2026",
    competition: "Nimbus, NIT Hamirpur",
    achievement: "1st Place - Robowar (15kg)",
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
    src: "/achievements/competition-gallery-09.jpg",
    alt: "Competition presentation moment",
    orientation: "landscape",
  },
  {
    src: "/achievements/competition-gallery-08.jpg",
    alt: "Technical demonstration moment",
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
    image: "public/achievements/IIT kanpur 2026.jpeg",
  },
  {
    title: "Triple Podium — Technex '26",
    year: "IIT BHU",
    description: "1st in Robowar (8 kg), 1st in Drone and 2nd in LFR.",
    image: "public/achievements/BHU 2.jpeg",
  },
  {
    title: "Technoxian World Cup '25",
    year: "Noida",
    description: "1st Runner-up in Robowar (30 kg) and Robosumo (8 kg).",
    image: "public/achievements/technoxian world cup.jpg",
  },
];
