export const club = {
  name: "Grobots",
  short: "Grobots",
  tagline: "Innovate. Build. Compete.",
  college: "Shri Ramswaroop Memorial College of Engineering and Management (SRMCEM), Lucknow",
  description:
    "Grobots is the official Robotics Club of Shri Ramswaroop Memorial College of Engineering and Management (SRMCEM), Lucknow. It is a student-driven technical community dedicated to fostering innovation, robotics, and hands-on engineering. The club organizes workshops, technical sessions, and robotics competitions while representing SRMCEM at prestigious national-level competitions across India. Grobots also organizes the National-Level Robotics Events during Gantavya.",
  vision:
    "To cultivate a culture of innovation, creativity, and technical excellence by empowering students to design intelligent robotic systems that solve real-world challenges and contribute to technological advancement.",
  mission: [
    "Provide hands-on learning opportunities in robotics, embedded systems, automation, and AI.",
    "Encourage innovation through research, projects, workshops, and technical competitions.",
    "Organize national-level robotics events during Gantavya.",
    "Represent SRMCEM in prestigious robotics competitions across India.",
    "Build a collaborative community that develops future-ready engineers.",
  ],
  email: "robotics.cell@srmcem.ac.in",
  instagram: "https://www.instagram.com/grobotsclub",
  linkedin: "https://www.linkedin.com/company/grobots-club",
  whatsapp: "https://chat.whatsapp.com/CDFWc6pvIHb1XTPVYUsFw8?mode=gi_t",
};

export type Member = {
  name: string;
  role: string;
  bio?: string;
  branch?: string;
  batch?: string;
  /** Optional headshot, e.g. "/team/priyanshu-choudhary.jpeg". Falls back to initials. */
  photo?: string;
  linkedin?: string;
};

export const faculty: Member[] = [
  {
    name: "Er. Uddaish Porov",
    role: "Assistant Professor — Electronics & Communication Engineering",
    bio: "Faculty Coordinator guiding the club's embedded systems, electronics and competition strategy.",
    photo: "/team/Er Uddaish Porov.jpeg",
  },
  {
    name: "Dr. Sunil Kumar Yadav",
    role: "Head of Department — Mechanical Engineering",
    bio: "Faculty Coordinator mentoring mechanical design, fabrication and structural engineering work.",
    photo: "/team/Sunil Sir.jpeg",
  },
];

export const mentors: Member[] = [
  {
    name: "Ankit Mishra",
    role: "Mentor",
    branch: "Mechanical Engineering",
    batch: "2024",
    photo: "/team/ankit-mentor.jpg",
  },
  {
    name: "Saarthak Pandey",
    role: "Mentor",
    branch: "Computer Science & Engineering",
    batch: "2026",
    photo: "/team/saarthak-pandey.jpg",
  },
   {
    name: "Shashwat Singh Rathour",
    role: "Mentor",
    branch: "Computer Science & Engineering",
    batch: "2026",
    photo: "/team/shashwat-rathour.jpg",
  },
  {
    name: "Satyarth Singh",
    role: "Mentor",
    branch: "Computer Science & Engineering",
    batch: "2026",
    photo: "/team/satyarth-singh.jpg",
  },
  {
    name: "Shashwat Maurya",
    role: "Mentor",
    branch: "Computer Science & Engineering",
    batch: "2026",
    photo: "/team/shashwat-maurya.jpg",
  },
  
  {
    name: "Gyanendra Verma",
    role: "Mentor",
    branch: "Computer Science & Engineering",
    batch: "2026",
    photo: "/team/gyanendra-verma.jpg",
  },
 
  {
    name: "Harsh Saxena",
    role: "Mentor",
    branch: "Data Science",
    batch: "2026",
    photo: "/team/harsh-saxena.jpg",
  },
  {
    name: "Prakriti Rai",
    role: "Mentor",
    branch: "Computer Science & Engineering",
    batch: "2026",
    photo: "/team/prakriti-rai.jpg",
  },
];

export const chairpersons: Member[] = [
  {
    name: "Priyanshu Pandey",
    role: "Chairperson",
    branch: "Data Science",
    batch: "2027",
    photo: "/team/priyanshu-pandey.jpeg",
  },
  {
    name: "Mayank Yadav",
    role: "Chairperson",
    branch: "Data Science",
    batch: "2027",
    photo: "/team/mayank-yadav.jpg",
  },
  {
    name: "Priyanshu Choudhary",
    role: "Chairperson",
    branch: "Electronics & Communication Engineering",
    batch: "2027",
    photo: "/team/priyanshu-choudhary.jpeg",
  },
  {
    name: "Aman Sindhi",
    role: "Chairperson",
    branch: "Electronics & Communication Engineering",
    batch: "2027",
    photo: "/team/aman-sindhi.jpg",
  },
  {
    name: "Vansh Goel",
    role: "Chairperson",
    branch: "Artificial Intelligence",
    photo: "/team/vansh-goel.jpg",
  },
  {
    name: "Shatakchi Gupta",
    role: "Chairperson",
    branch: "Computer Science & Engineering",
    batch: "2027",
    photo: "/team/shatakchi-gupta.jpg",
  },
  {
    name: "Pratyush Tiwari",
    role: "Chairperson",
    branch: "Data Science",
    batch: "2027",
    photo: "/team/pratyush-tiwari.jpg",
  },
  {
    name: "Rishi Mandal",
    role: "Chairperson",
    branch: "Information Technology",
    batch: "2027",
    photo: "/team/rishi-mandal.jpg",
  },
  {
    name: "Vaneesha Sinha",
    role: "Chairperson",
    branch: "Electronics & Communication Engineering",
    batch: "2027",
    photo: "/team/vaneesha-sinha.jpg",
  },
  {
    name: "Aarushi Khare",
    role: "Chairperson",
    branch: "Data Science",
    batch: "2027",
    photo: "/team/aarushi.jpg",
  },
];

export const coordinators: Member[] = [
  {
    name: "Shivansh Pandey",
    role: "Coordinator",
    branch: "Electronics & Communication Engineering",
    batch: "2027",
    photo: "/team/shivansh.jpg",
  },
  {
    name: "Krish Gupta",
    role: "Coordinator",
    branch: "Information Technology",
    batch: "2028",
    photo: "/team/krish.jpeg",
  },
  {
    name: "Madiha Khan",
    role: "Coordinator",
    branch: "Artificial Intelligence & Machine Learning",
    batch: "2028",
    photo: "/team/madiha khan.jpeg",
  },
  {
    name: "Sanskar Yadav",
    role: "Coordinator",
    branch: "Artificial Intelligence & Machine Learning",
    batch: "2028",
    photo: "/team/sanskar yadav.jpeg",
  },
  {
    name: "Vibhor Singh",
    role: "Coordinator",
    branch: "Data Science",
    batch: "2028",
    photo: "/team/vibhor singh.png",
  },
  {
    name: "Eshika Verma",
    role: "Coordinator",
    branch: "Computer Science",
    batch: "2028",
    photo: "/team/Eshika Verma.jpeg",
  },
  {
    name: "Adrija Singh",
    role: "Coordinator",
    branch: "Computer Science",
    batch: "2028",
    photo: "/team/adrija .jpeg",
  },
  {
    name: "Priya Patel",
    role: "Coordinator",
    branch: "Computer Science",
    batch: "2028",
    photo: "/team/priya patel.jpeg",
  },
  {
    name: "Utkarsh Pathak",
    role: "Coordinator",
    branch: "Electronics & Communication Engineering",
    batch: "2028",
    photo: "/team/utkarsh pathak.jpeg",
  },
  {
    name: "Aarnav Garg",
    role: "Coordinator",
    branch: "Artificial Intelligence & Machine Learning",
    batch: "2028",
    photo: "/team/aarnav garg.jpeg",
  },
  {
    name: "Asmi Tiwari",
    role: "Coordinator",
    branch: "Computer Science",
    batch: "2028",
    photo: "/team/asmi.jpeg",
  },
  {
    name: "Suryansh Singh",
    role: "Coordinator",
    branch: "Internet of Things",
    batch: "2028",
    photo: "/team/suryansh.jpeg",
  },
  {
    name: "Atharv Singh",
    role: "Coordinator",
    branch: "Computer Science",
    batch: "2028",
    photo: "/team/atharav-singh.jpg",
  },
];
