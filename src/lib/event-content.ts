// All event facts live here so they are easy to update in one place.
// Verified event details for HACK WITH AVANTHI (HWA) 2026.

export const EVENT = {
  name: "HACK WITH AVANTHI 2026",
  tagline: "Where Intelligence Meets Innovation.",
  organiser: "DLIDES CLUB",
  institute: "Avanthi Institute of Engineering and Technology",
  location: "Vizianagaram, Andhra Pradesh, India",
  startsAt: "2026-12-21T09:00:00+05:30",
  dateLabel: "21 – 22 Dec 2026",
  venue: "Avanthi Institute of Engineering and Technology, Vizianagaram",
  duration: "2 Days",
  teamSize: "1 – 4 Participants",
  fee: "₹250 per team",
  registerUrl: "/register",
} as const;

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#problem-statements", label: "Problem Statements" },
  { href: "#timeline", label: "Timeline" },
  { href: "#eligibility", label: "Eligibility" },
  { href: "#guidelines", label: "Guidelines" },
  { href: "#rules", label: "Rules" },
  { href: "#evaluation", label: "Evaluation" },
  { href: "#prizes", label: "Prizes" },
  { href: "#benefits", label: "Benefits" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact & Venue" },
] as const;

export type ThemeIcon =
  | "sparkles"
  | "brain"
  | "shield"
  | "blocks"
  | "bot"
  | "heart"
  | "wallet"
  | "leaf"
  | "education";

export interface ThemeProblem {
  id: string;
  title: string;
  description: string;
}

export const THEMES: { code: string; title: string; blurb: string; icon: ThemeIcon; problems: ThemeProblem[] }[] = [
  {
    code: "T-01",
    title: "Generative AI",
    blurb: "LLMs, agents and creative AI that write, see and reason.",
    icon: "sparkles",
    problems: [
      {
        id: "PS-01",
        title: "AI-Powered Personalized Study Companion",
        description: "Build a generative AI tutor that adapts explanations, generates practice problems, and provides Socratic feedback based on a student's learning gaps and pace.",
      },
      {
        id: "PS-02",
        title: "Fake News & Deepfake Detection System",
        description: "Create a multimodal AI tool that detects AI-generated text, deepfake images/videos, and misinformation, providing a credibility score with explanation.",
      },
      {
        id: "PS-03",
        title: "Vernacular Language AI Assistant for Rural Citizens",
        description: "Develop a voice-first LLM-powered assistant that helps rural users access government schemes, healthcare info, and legal rights in their native Indian language.",
      },
      {
        id: "PS-04",
        title: "AI Code Review & Security Vulnerability Scanner",
        description: "Build an LLM-based tool that reviews code commits, flags security vulnerabilities (OWASP top 10), suggests fixes, and auto-generates documentation.",
      },
    ],
  },
  {
    code: "T-02",
    title: "Machine Learning & Data",
    blurb: "Models and pipelines that turn raw data into insight.",
    icon: "brain",
    problems: [
      {
        id: "PS-05",
        title: "Crop Yield Prediction for Small-Scale Farmers",
        description: "Design an ML pipeline using satellite imagery, soil data, and weather patterns to predict crop yields and recommend optimal planting decisions for smallholder farmers.",
      },
      {
        id: "PS-06",
        title: "Student Dropout Early Warning System",
        description: "Build a predictive model that identifies at-risk students based on attendance, grades, and engagement patterns, triggering timely intervention alerts for educators.",
      },
      {
        id: "PS-07",
        title: "Real-Time Road Accident Hotspot Predictor",
        description: "Develop a machine learning system that analyses historical accident data, weather, and traffic patterns to predict high-risk road zones and alert authorities in real-time.",
      },
      {
        id: "PS-08",
        title: "Energy Consumption Anomaly Detection for Buildings",
        description: "Create an ML model that monitors building energy usage, detects anomalies suggesting waste or equipment failure, and recommends corrective actions.",
      },
    ],
  },
  {
    code: "T-03",
    title: "Cybersecurity",
    blurb: "Defend systems, detect threats and protect privacy.",
    icon: "shield",
    problems: [
      {
        id: "PS-09",
        title: "Zero-Trust Network Access Monitor",
        description: "Build a lightweight zero-trust security tool that continuously verifies user identity and device health before granting access to college systems and resources.",
      },
      {
        id: "PS-10",
        title: "Phishing URL & Email Classification Engine",
        description: "Develop a real-time classifier that identifies phishing links and suspicious emails using NLP and URL feature analysis, deployable as a browser extension.",
      },
      {
        id: "PS-11",
        title: "Encrypted Data Sharing for Healthcare Records",
        description: "Create an end-to-end encrypted system where patients can selectively share medical records with doctors using attribute-based access control.",
      },
      {
        id: "PS-12",
        title: "Cyber Threat Intelligence Dashboard for SMEs",
        description: "Build an affordable, real-time threat intelligence dashboard that aggregates global threat feeds and shows actionable alerts tailored for small businesses.",
      },
    ],
  },
  {
    code: "T-04",
    title: "Blockchain & Web3",
    blurb: "Trustless apps, digital identity and transparent ledgers.",
    icon: "blocks",
    problems: [
      {
        id: "PS-13",
        title: "Blockchain-Based Academic Credential Verification",
        description: "Design a decentralised system where universities issue tamper-proof digital credentials on-chain, allowing instant verification by employers without manual checks.",
      },
      {
        id: "PS-14",
        title: "Transparent Supply Chain Tracker for Local Agriculture",
        description: "Build a blockchain solution that tracks produce from farm to consumer, ensuring authenticity, fair pricing, and reducing middlemen exploitation.",
      },
      {
        id: "PS-15",
        title: "Decentralised Voting System for Student Elections",
        description: "Create a secure, anonymous, and auditable on-chain voting platform for college elections that prevents double-voting and ensures full transparency.",
      },
      {
        id: "PS-16",
        title: "NFT-Based Digital Rights Management for Artists",
        description: "Develop a Web3 platform where artists mint their work as NFTs with smart contract royalty splits, ensuring automatic payments for every resale.",
      },
    ],
  },
  {
    code: "T-05",
    title: "IoT & Robotics",
    blurb: "Smart devices and machines that sense and act.",
    icon: "bot",
    problems: [
      {
        id: "PS-17",
        title: "Smart Campus Energy Management System",
        description: "Build an IoT network of sensors that monitors classroom occupancy, lighting, and AC usage, automatically optimising energy consumption and reducing electricity bills.",
      },
      {
        id: "PS-18",
        title: "Autonomous Waste Segregation Robot",
        description: "Design a robot prototype (or simulation) that uses computer vision to identify and sort dry, wet, and hazardous waste at the point of disposal in public spaces.",
      },
      {
        id: "PS-19",
        title: "IoT-Based Flood Early Warning System for Villages",
        description: "Create a low-cost sensor network that monitors river water levels, rainfall, and soil saturation, sending SMS/app alerts to villages when flood thresholds are exceeded.",
      },
      {
        id: "PS-20",
        title: "Smart Helmet with Accident Detection & Emergency Alert",
        description: "Develop an IoT-enabled helmet with accelerometers that detects crashes, automatically sends GPS location to emergency contacts, and calls for help.",
      },
    ],
  },
  {
    code: "T-06",
    title: "HealthTech",
    blurb: "Tools for diagnosis, care and everyday wellbeing.",
    icon: "heart",
    problems: [
      {
        id: "PS-21",
        title: "AI-Assisted Diabetic Retinopathy Screening Tool",
        description: "Build a deep learning model that analyses retinal fundus images to detect early-stage diabetic retinopathy, deployable on low-cost devices in rural clinics.",
      },
      {
        id: "PS-22",
        title: "Mental Health Companion App for College Students",
        description: "Design an app combining mood tracking, CBT-based exercises, and an empathetic AI chatbot to support students dealing with stress, anxiety, and burnout.",
      },
      {
        id: "PS-23",
        title: "Medicine Adherence Tracker for Elderly Patients",
        description: "Create an IoT smart pill dispenser paired with a family-facing app that reminds, tracks, and alerts caregivers when elderly patients miss critical medication doses.",
      },
      {
        id: "PS-24",
        title: "Telemedicine Triage Platform for Rural Health Centres",
        description: "Develop a voice+video consultation platform with AI pre-triage (symptom checker) that connects remote patients with doctors and suggests prescriptions.",
      },
    ],
  },
  {
    code: "T-07",
    title: "FinTech",
    blurb: "Payments, lending and money tools for everyone.",
    icon: "wallet",
    problems: [
      {
        id: "PS-25",
        title: "AI-Powered Personal Finance Coach for First-Time Earners",
        description: "Build an app that analyses spending patterns of young professionals, creates automated savings goals, and provides personalised investment nudges.",
      },
      {
        id: "PS-26",
        title: "Micro-Lending Platform for Rural Self-Help Groups",
        description: "Design a peer-to-peer lending platform where SHG members can apply for micro-loans with reputation-based credit scoring using transaction history.",
      },
      {
        id: "PS-27",
        title: "Real-Time UPI Fraud Detection Engine",
        description: "Create a machine learning model that detects fraudulent UPI transactions in real-time using behavioural biometrics, device fingerprinting, and transaction pattern analysis.",
      },
      {
        id: "PS-28",
        title: "Financial Literacy Gamification Platform for Teens",
        description: "Develop a gamified app that teaches budgeting, investing, and compound interest through interactive simulations and challenges for school/college students.",
      },
    ],
  },
  {
    code: "T-08",
    title: "Sustainability",
    blurb: "Climate, energy and smart-city solutions for a greener planet.",
    icon: "leaf",
    problems: [
      {
        id: "PS-29",
        title: "Carbon Footprint Calculator & Offset Marketplace",
        description: "Build a tool that calculates individual/organisational carbon footprints from lifestyle data and connects users to verified local tree-planting and renewable energy offset projects.",
      },
      {
        id: "PS-30",
        title: "AI-Based Plastic Waste Identification & Recycling Guide",
        description: "Develop a mobile app where users photograph plastic items to get material type, nearest recycling centre, and upcycling ideas using computer vision.",
      },
      {
        id: "PS-31",
        title: "Smart Water Quality Monitoring System for Villages",
        description: "Create an IoT device + dashboard that continuously monitors drinking water sources for contamination, pH, and chemical levels, alerting authorities when unsafe levels are detected.",
      },
      {
        id: "PS-32",
        title: "Renewable Energy Peer-to-Peer Trading Platform",
        description: "Design a platform where households with solar panels can sell surplus energy to neighbours using smart contracts and smart metering, bypassing grid inefficiencies.",
      },
    ],
  },
  {
    code: "T-09",
    title: "Smart Education",
    blurb: "Reimagine how students learn, practise and grow.",
    icon: "education",
    problems: [
      {
        id: "PS-33",
        title: "Adaptive Quiz Engine with Spaced Repetition",
        description: "Build an AI-powered quiz platform that uses spaced repetition algorithms and knowledge graphs to deliver personalised revision schedules maximising long-term retention.",
      },
      {
        id: "PS-34",
        title: "AR-Based Interactive Lab Simulation for Engineering Students",
        description: "Create an augmented reality application that lets students perform chemistry, electronics, or physics experiments virtually using their smartphone camera.",
      },
      {
        id: "PS-35",
        title: "Peer-to-Peer Skill Exchange Platform for College Students",
        description: "Develop a platform where students can offer to teach skills (coding, design, music) in exchange for learning other skills, with reputation ratings and scheduling.",
      },
      {
        id: "PS-36",
        title: "AI Plagiarism & Academic Integrity Monitor",
        description: "Build a tool that detects copy-paste plagiarism, AI-generated content, and idea plagiarism in student submissions, providing detailed originality reports to faculty.",
      },
    ],
  },
];

export interface TimelineMilestone {
  stage: string;
  date: string;
  title: string;
  detail: string;
  badge: "Registration" | "Submission" | "Screening" | "Hackathon";
  isKeyDeadline?: boolean;
}

export const TIMELINE: TimelineMilestone[] = [
  {
    stage: "Stage 01",
    date: "23 November 2026",
    title: "Registration Opens",
    detail: "Official portal opens for team registrations across CSM and CSD departments.",
    badge: "Registration",
    isKeyDeadline: false,
  },
  {
    stage: "Stage 02",
    date: "15 December 2026",
    title: "Registration Closes",
    detail: "Final deadline to register teams and lock rosters on the official portal.",
    badge: "Registration",
    isKeyDeadline: true,
  },
  {
    stage: "Stage 03",
    date: "19 December 2026",
    title: "PPT Submission Deadline",
    detail: "Every team must submit their 7-section PowerPoint presentation for screening.",
    badge: "Submission",
    isKeyDeadline: true,
  },
  {
    stage: "Stage 04",
    date: "20 December 2026",
    title: "Screening & Shortlisting",
    detail: "Jury and mentors screen submitted PPTs and publish shortlisted teams for the offline sprint.",
    badge: "Screening",
    isKeyDeadline: false,
  },
  {
    stage: "Stage 05",
    date: "21 December 2026",
    title: "Day 1 – Hackathon Begins",
    detail: "Keynote, theme kick-off, hacking countdown starts, and Mentor Round 1 commences.",
    badge: "Hackathon",
    isKeyDeadline: true,
  },
  {
    stage: "Stage 06",
    date: "22 December 2026",
    title: "Day 2 – Final Day",
    detail: "Final code freeze, Round 2 project evaluation pitches, and grand award ceremony.",
    badge: "Hackathon",
    isKeyDeadline: true,
  },
];

export const ELIGIBILITY_DATA = {
  institution: "Only students from Avanthi Institute of Engineering and Technology, Vizianagaram, are eligible.",
  departments: [
    { code: "CSM", name: "Computer Science and Engineering (Artificial Intelligence and Machine Learning)" },
    { code: "CSD", name: "Computer Science and Engineering (Data Science)" },
  ],
  years: ["2nd Year", "3rd Year"],
  teamSize: "Minimum: 1 participant · Maximum: 4 participants. Individual participation is allowed.",
  fee: "₹250 per team (remains the same regardless of the number of team members).",
  pptSubmission: [
    "Problem Understanding",
    "Proposed Solution",
    "Innovation and Uniqueness",
    "Technical Approach",
    "Proposed Architecture or Workflow",
    "Implementation Plan",
    "Expected Impact",
  ],
};

export const GUIDELINES = [
  "Participants must register within the registration period.",
  "Only eligible CSM and CSD students from the 2nd and 3rd years can participate.",
  "Team size must be between 1 and 4 members.",
  "Individual participation is permitted.",
  "A registration fee of ₹250 is applicable per team.",
  "Every team must submit its PPT before the deadline.",
  "Participants must provide accurate registration information.",
  "Teams must present original ideas.",
  "Shortlisted teams must participate in the subsequent event rounds.",
  "Participants must follow instructions provided by the event coordinators.",
];

export const RULES = [
  "Plagiarism and copying other teams' ideas are strictly prohibited.",
  "Misconduct, inappropriate behaviour, and disruption during the event will not be tolerated.",
  "Participants must maintain discipline throughout the event.",
  "Teams must adhere to the prescribed submission deadlines.",
  "Teams must follow the instructions of event coordinators and faculty.",
  "Any form of cheating or unfair practice may result in disqualification.",
  "Participants must respect judges, organizers, volunteers, and fellow participants.",
  "All submitted information must be genuine and accurate.",
  "Organizers reserve the right to disqualify teams violating event rules.",
  "All event results will be published online through the official event platforms/website.",
];

export const JUDGING_CRITERIA = [
  {
    parameter: "Innovation & Creativity",
    weightage: 25,
    description: "Originality, uniqueness, and creative thinking behind the proposed solution.",
  },
  {
    parameter: "Problem Understanding",
    weightage: 20,
    description: "How clearly the team identifies and understands the problem.",
  },
  {
    parameter: "Technical Feasibility",
    weightage: 20,
    description: "Technical possibility and practicality of implementing the solution.",
  },
  {
    parameter: "Practical Implementation",
    weightage: 20,
    description: "Potential to develop the idea into a functional and useful solution.",
  },
  {
    parameter: "Presentation & Communication",
    weightage: 15,
    description: "Clarity, confidence, technical explanation, and teamwork during presentation.",
  },
];

export const PRIZE_POOL = {
  total: 20000,
  prizes: [
    {
      rank: "Winner",
      title: "Grand Winner",
      amount: 7000,
      tone: "cyan" as const,
      perks: ["₹7,000 Cash Prize", "Winner Trophy", "Certificate of Excellence", "Grand Felicitation"],
    },
    {
      rank: "Runner-up",
      title: "Runner-up",
      amount: 3000,
      tone: "violet" as const,
      perks: ["₹3,000 Cash Prize", "Runner-up Trophy", "Certificate of Excellence", "Grand Felicitation"],
    },
  ],
};

export const PARTICIPATION_BENEFITS = {
  allParticipants: [
    {
      title: "Unstop E-Certificate of Participation",
      detail: "Official e-certificate backed by the Unstop platform validating hackathon participation.",
    },
    {
      title: "Avanthi × Unstop E-Certificate of Participation",
      detail: "Co-branded institution e-certificate highlighting participation and technical engagement.",
    },
  ],
  round2Qualified: [
    {
      title: "Unstop Certificate of Excellence",
      detail: "Prestigious recognition awarded to finalists advancing to Round 2.",
    },
    {
      title: "Physical Certificate from Avanthi × Unstop",
      detail: "Printed physical certificate presented at the grand felicitation ceremony.",
    },
  ],
  generationNote: "E-certificates are generated immediately after the respective round ends. The system generates verifiable certificates as soon as the authorized round-completion process is triggered.",
};

export const FAQS = [
  {
    q: "Who can participate?",
    a: "Only 2nd-year and 3rd-year students from the CSM and CSD departments of Avanthi Institute of Engineering and Technology, Vizianagaram.",
  },
  {
    q: "Can students from other colleges participate?",
    a: "No. This event is exclusively for eligible students of Avanthi Institute of Engineering and Technology.",
  },
  {
    q: "What is the team size?",
    a: "Teams can have 1–4 members. Individual participation is also allowed.",
  },
  {
    q: "Can individual students participate?",
    a: "Yes. Individual participation is permitted.",
  },
  {
    q: "Is there any registration fee?",
    a: "Yes. The registration fee is ₹250 per team, irrespective of team size.",
  },
  {
    q: "Is PPT submission compulsory?",
    a: "Yes. Every team must submit its PPT before the specified deadline.",
  },
  {
    q: "Can CSM and CSD students form a team?",
    a: "Yes. Students from both eligible departments can form a team.",
  },
  {
    q: "Will all participants receive certificates?",
    a: "Yes. Every participant will receive an Unstop E-Certificate of Participation and an Avanthi × Unstop E-Certificate.",
  },
  {
    q: "Will shortlisted candidates receive additional certificates?",
    a: "Yes. Round 2 qualified candidates will receive an Unstop Certificate of Excellence and a physical Avanthi × Unstop Certificate.",
  },
  {
    q: "Is accommodation provided?",
    a: "No. Accommodation is not provided.",
  },
  {
    q: "Where will the event take place?",
    a: "Avanthi Institute of Engineering and Technology, Vizianagaram.",
  },
  {
    q: "When will the event take place?",
    a: "21–22 December 2026.",
  },
  {
    q: "When will certificates be generated?",
    a: "E-certificates will be generated immediately after the respective round ends.",
  },
];

export const COORDINATORS = {
  student: [
    {
      role: "President",
      name: "Nagendra Senapathi",
      phone: "9063262364",
      whatsapp: "https://wa.me/919063262364",
    },
    {
      role: "Vice President",
      name: "K. Sanmuka Sai",
      phone: "7702265546",
      whatsapp: "https://wa.me/917702265546",
    },
  ],
  faculty: [
    {
      role: "Head of Department",
      name: "P. Sri Lakshmi",
      phone: "9652698303",
      whatsapp: "https://wa.me/919652698303",
    },
    {
      role: "Faculty Coordinator",
      name: "D. Kiran Kumar",
      phone: "8121219000",
      whatsapp: "https://wa.me/918121219000",
    },
  ],
};

export const VENUE = {
  name: "Avanthi Institute of Engineering and Technology",
  location: "Vizianagaram, Andhra Pradesh, India",
};
