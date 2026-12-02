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
    title: "EduTech",
    blurb: "Reimagine how students learn, practise and grow with technology.",
    icon: "education",
    problems: [
      {
        id: "PS-01",
        title: "Adaptive Learning Platform for Diverse Learners",
        description: "Build an AI-powered platform that adapts course content, pacing, and assessments to individual student learning styles, disabilities, and comprehension levels.",
      },
      {
        id: "PS-02",
        title: "Virtual Classroom Engagement Analyser",
        description: "Develop a tool that monitors student engagement in real-time during online classes using interaction metrics, alerting teachers to disengaged students automatically.",
      },
      {
        id: "PS-03",
        title: "AI-Powered Career Guidance System for Students",
        description: "Create an intelligent counselling tool that maps a student's skills, interests, and academic history to recommend tailored career paths and learning resources.",
      },
      {
        id: "PS-04",
        title: "AR-Based Interactive Lab Simulation",
        description: "Build an augmented reality application that lets students perform chemistry, electronics, or physics experiments virtually using their smartphone camera.",
      },
    ],
  },
  {
    code: "T-02",
    title: "HealthCare",
    blurb: "Technology-driven tools for diagnosis, care and everyday wellbeing.",
    icon: "heart",
    problems: [
      {
        id: "PS-05",
        title: "AI-Assisted Disease Screening Tool",
        description: "Build a deep learning model that analyses medical images (retinal scans, X-rays) to detect early-stage diseases, deployable on low-cost devices in rural clinics.",
      },
      {
        id: "PS-06",
        title: "Mental Health Companion App for College Students",
        description: "Design an app combining mood tracking, CBT-based exercises, and an empathetic AI chatbot to support students dealing with stress, anxiety, and burnout.",
      },
      {
        id: "PS-07",
        title: "Medicine Adherence Tracker for Elderly Patients",
        description: "Create an IoT smart pill dispenser paired with a family-facing app that reminds, tracks, and alerts caregivers when elderly patients miss critical medication doses.",
      },
      {
        id: "PS-08",
        title: "Telemedicine Triage Platform for Rural Health Centres",
        description: "Develop a voice+video consultation platform with AI pre-triage (symptom checker) that connects remote patients with doctors and suggests prescriptions.",
      },
    ],
  },
  {
    code: "T-03",
    title: "Cyber Security",
    blurb: "Defend systems, detect threats and protect digital privacy.",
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
        title: "Encrypted Data Sharing for Sensitive Records",
        description: "Create an end-to-end encrypted system where users can selectively share sensitive documents using attribute-based access control and audit trails.",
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
    title: "FinTech",
    blurb: "Innovative payments, lending and financial tools for everyone.",
    icon: "wallet",
    problems: [
      {
        id: "PS-13",
        title: "AI-Powered Personal Finance Coach",
        description: "Build an app that analyses spending patterns of young professionals, creates automated savings goals, and provides personalised investment nudges.",
      },
      {
        id: "PS-14",
        title: "Micro-Lending Platform for Rural Self-Help Groups",
        description: "Design a peer-to-peer lending platform where SHG members can apply for micro-loans with reputation-based credit scoring using transaction history.",
      },
      {
        id: "PS-15",
        title: "Real-Time UPI Fraud Detection Engine",
        description: "Create a machine learning model that detects fraudulent UPI transactions in real-time using behavioural biometrics, device fingerprinting, and transaction pattern analysis.",
      },
      {
        id: "PS-16",
        title: "Financial Literacy Gamification Platform for Teens",
        description: "Develop a gamified app that teaches budgeting, investing, and compound interest through interactive simulations and challenges for school/college students.",
      },
    ],
  },
  {
    code: "T-05",
    title: "Retail & E-commerce",
    blurb: "Smarter shopping, personalisation and supply chain innovation.",
    icon: "sparkles",
    problems: [
      {
        id: "PS-17",
        title: "AI-Powered Personalised Shopping Assistant",
        description: "Build a recommendation engine that uses browsing history, purchase patterns, and contextual signals to deliver hyper-personalised product suggestions and deals.",
      },
      {
        id: "PS-18",
        title: "Visual Search & Virtual Try-On Tool",
        description: "Develop a mobile app that lets shoppers upload photos to find similar products and virtually try on clothing or accessories using augmented reality.",
      },
      {
        id: "PS-19",
        title: "Smart Inventory & Demand Forecasting System",
        description: "Create an ML-powered dashboard for small retailers that predicts demand, optimises stock levels, and automates reordering to prevent stockouts or overstock.",
      },
      {
        id: "PS-20",
        title: "Customer Churn Prediction & Retention Engine",
        description: "Design a system that identifies at-risk customers from behavioural data and automatically triggers personalised retention campaigns and targeted offers.",
      },
    ],
  },
  {
    code: "T-06",
    title: "Agriculture",
    blurb: "Tech-driven farming for smarter yields and sustainable food systems.",
    icon: "leaf",
    problems: [
      {
        id: "PS-21",
        title: "Crop Disease Detection via Smartphone Camera",
        description: "Build a mobile app using computer vision that lets farmers photograph crop leaves to instantly diagnose diseases, pests, and nutrient deficiencies with treatment recommendations.",
      },
      {
        id: "PS-22",
        title: "IoT-Based Precision Irrigation System",
        description: "Design a low-cost sensor network that monitors soil moisture, temperature, and weather to automate irrigation schedules, reducing water waste by up to 40%.",
      },
      {
        id: "PS-23",
        title: "AI Crop Yield Prediction for Smallholder Farmers",
        description: "Develop an ML pipeline using satellite imagery, soil data, and weather patterns to predict crop yields and recommend optimal planting decisions.",
      },
      {
        id: "PS-24",
        title: "Farm-to-Market Digital Marketplace",
        description: "Create a platform that directly connects farmers with urban buyers, eliminating middlemen, ensuring fair pricing, and providing real-time market rate information.",
      },
    ],
  },
  {
    code: "T-07",
    title: "Quantum & Cloud Computing",
    blurb: "Next-gen computing paradigms for speed, scale and security.",
    icon: "brain",
    problems: [
      {
        id: "PS-25",
        title: "Quantum-Inspired Optimisation for Logistics",
        description: "Build a simulation tool using quantum-inspired algorithms to solve complex route optimisation, warehouse allocation, and supply chain scheduling problems at scale.",
      },
      {
        id: "PS-26",
        title: "Serverless Edge Computing Framework for IoT Data",
        description: "Design a lightweight cloud-native framework that processes IoT sensor data at the edge, reducing latency and bandwidth costs while maintaining reliability.",
      },
      {
        id: "PS-27",
        title: "Multi-Cloud Cost Optimiser & Resource Advisor",
        description: "Develop an intelligent dashboard that analyses multi-cloud usage patterns and recommends resource reallocation, rightsizing, and cost-saving strategies in real-time.",
      },
      {
        id: "PS-28",
        title: "Quantum-Safe Cryptography Migration Tool",
        description: "Create a tool that scans existing software systems for quantum-vulnerable encryption and automates migration to post-quantum cryptographic standards.",
      },
    ],
  },
  {
    code: "T-08",
    title: "IoT & Robotics",
    blurb: "Smart connected devices and autonomous machines that sense and act.",
    icon: "bot",
    problems: [
      {
        id: "PS-29",
        title: "Smart Campus Energy Management System",
        description: "Build an IoT network of sensors that monitors classroom occupancy, lighting, and AC usage, automatically optimising energy consumption and reducing electricity bills.",
      },
      {
        id: "PS-30",
        title: "Autonomous Waste Segregation Robot",
        description: "Design a robot prototype (or simulation) that uses computer vision to identify and sort dry, wet, and hazardous waste at the point of disposal in public spaces.",
      },
      {
        id: "PS-31",
        title: "IoT-Based Flood Early Warning System for Villages",
        description: "Create a low-cost sensor network that monitors river water levels, rainfall, and soil saturation, sending SMS/app alerts to villages when flood thresholds are exceeded.",
      },
      {
        id: "PS-32",
        title: "Smart Helmet with Accident Detection & Emergency Alert",
        description: "Develop an IoT-enabled helmet with accelerometers that detects crashes, automatically sends GPS location to emergency contacts, and calls for help.",
      },
    ],
  },
  {
    code: "T-09",
    title: "Sustainability & Social Impact",
    blurb: "Climate, community and smart-city solutions for a better planet.",
    icon: "blocks",
    problems: [
      {
        id: "PS-33",
        title: "Carbon Footprint Calculator & Offset Marketplace",
        description: "Build a tool that calculates individual/organisational carbon footprints from lifestyle data and connects users to verified local tree-planting and renewable energy offset projects.",
      },
      {
        id: "PS-34",
        title: "AI-Based Plastic Waste Identification & Recycling Guide",
        description: "Develop a mobile app where users photograph plastic items to get material type, nearest recycling centre, and upcycling ideas using computer vision.",
      },
      {
        id: "PS-35",
        title: "Smart Water Quality Monitoring System for Villages",
        description: "Create an IoT device + dashboard that continuously monitors drinking water sources for contamination, pH, and chemical levels, alerting authorities when unsafe levels are detected.",
      },
      {
        id: "PS-36",
        title: "Community Welfare & Volunteer Coordination Platform",
        description: "Design a platform that connects NGOs, volunteers, and beneficiaries, streamlining resource allocation, task assignment, and impact tracking for social welfare programmes.",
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
    date: "29 November 2026",
    title: "Registration Opens",
    detail: "Official portal opens for team registrations across CSM and CSD departments.",
    badge: "Registration",
    isKeyDeadline: false,
  },
  {
    stage: "Stage 02",
    date: "13 December 2026",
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
  years: ["1st Year", "2nd Year", "3rd Year"],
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
  "Only eligible CSM and CSD students from the 1st, 2nd, and 3rd years can participate.",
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
    a: "Only 1st-year, 2nd-year, and 3rd-year students from the CSM and CSD departments of Avanthi Institute of Engineering and Technology, Vizianagaram.",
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
