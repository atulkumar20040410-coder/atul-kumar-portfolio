export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ProjectCaseStudy {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  schematicType: "watt-link" | "condenser" | "cfd-tank" | "portal";
  summary: string;
  overview: string;
  problemStatement: string;
  engineeringApproach: string;
  contribution: string;
  resultsAndLearnings: string[];
  tools: string[];
  metrics: { label: string; value: string }[];
  externalLink?: ProjectLink;
  mediaPlaceholders: {
    label: string;
    caption: string;
    aspect: string;
  }[];
}

export interface ExperienceItem {
  index: string;
  organization: string;
  role: string;
  context: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  index: string;
  institution: string;
  degree: string;
  period: string;
  focus: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  skills: string[];
}

export interface AchievementItem {
  index: string;
  title: string;
  organization: string;
  detail: string;
}

export const PROFILE = {
  name: "Atul Kumar",
  brandWordmark: "atul kumar",
  headline: "Engineering Ideas Into Reality.",
  positioning:
    "Mechanical Engineering | Design | Manufacturing | Innovation",
  subRole:
    "Mechanical Engineering Student · Design & Manufacturing Enthusiast · Formula Student Team Member",
  heroIntro:
    "Third-year B.Tech Mechanical Engineering (Electric Vehicles) student at VIT Vellore and B.S. Data Science student at IIT Madras — building chassis hardware for Formula Student, CAD mechanisms, thermal digital twins, and CFD models.",
  aboutParagraphs: [
    "I am a third-year Mechanical Engineering (Electric Vehicles) undergraduate at Vellore Institute of Technology (VIT Vellore), simultaneously pursuing a B.S. in Data Science at IIT Madras. My focus sits at the intersection of hands-on mechanical hardware, CAD-driven design, and simulation.",
    "With Team Uttejit — VIT's Formula Student Hybrid Racing Team — I have worked directly on welding and fabricating the chassis of the hybrid race car that competed at Formula Student UK 2026 at Silverstone with the first Indian team there, alongside external stakeholder pitching and sponsor outreach.",
    "Across academic and technical projects, I combine SolidWorks assembly modelling, ANSYS Fluent CFD analysis, kinematic synthesis, and Python engineering workflows to move ideas from early equations and CAD wireframes to testable physical and digital prototypes.",
  ],
  location: "Prayagraj, Uttar Pradesh, India",
  email: "atulkumar20040410@gmail.com",
  phone: "+91 79767 26706",
  resumePath: "/Atul_Kumar_ResumeGENERAL.pdf",
  verifiedLinks: {
    email: "mailto:atulkumar20040410@gmail.com",
    github: "https://github.com/atulkumar20040410-coder",
    cinematographyPortfolio: "https://energized-illuminate-487465.framer.app/",
    wattLinkDemo: "https://watt-link-stretcher.vercel.app/",
    condenserProject: "https://share.google/Po0IjD687Dd3Xyq1t",
  },
};

export const EDUCATION: EducationItem[] = [
  {
    index: "01 /",
    institution: "Vellore Institute of Technology, Vellore",
    degree: "B.Tech, Mechanical Engineering (Electric Vehicles)",
    period: "2024 – 2028",
    focus:
      "Core focus on vehicle engineering, kinematics and dynamics of machines, heat and mass transfer, material selection, CAD, and Formula Student hybrid chassis fabrication.",
  },
  {
    index: "02 /",
    institution: "Indian Institute of Technology Madras",
    degree: "B.S., Data Science",
    period: "2024 – 2028",
    focus:
      "Applying Python, SQLite, Flask, and sensor-data analytics to engineering digital twins, simulation evaluation, and software tooling.",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    index: "01 /",
    organization: "Team Uttejit",
    role: "Intern — Formula Student Hybrid Team, VIT Vellore",
    context: "FORMULA STUDENT · CHASSIS & OPERATIONS",
    period: "NOV 2025 – PRESENT",
    highlights: [
      "Welded and fabricated the chassis of the hybrid race car that competed at Formula Student UK 2026, Silverstone, with the first Indian team there.",
      "Pitched the team to external stakeholders and sponsors and managed its social media presence.",
      "Contributed to team podium results at Formula Imperial 2025: 1st in Business Plan, 1st in Innovation, and 2nd in Design Report.",
    ],
  },
  {
    index: "02 /",
    organization: "American Society of Material Sciences",
    role: "Events Head",
    context: "TECHNICAL LEADERSHIP · OPERATIONS",
    period: "JUNE 2026 – PRESENT",
    highlights: [
      "Lead end-to-end technical event planning, scheduling, and on-ground logistics.",
      "Coordinate cross-functional student team members to execute materials science workshops and chapter programs.",
    ],
  },
  {
    index: "03 /",
    organization: "Saarang — IIT Madras",
    role: "Student Ambassador",
    context: "CAMPUS OUTREACH · CAMPAIGNS",
    period: "IIT MADRAS",
    highlights: [
      "Selected as campus representative to promote and manage outreach for one of Asia's largest cultural festivals.",
      "Led a team to execute targeted marketing campaigns across social media and on-campus channels, increasing participant registrations from college.",
    ],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "watt-link-stretcher",
    index: "01 /",
    title: "WATT-LINK STRETCHER DESIGN",
    subtitle: "KINEMATICS & DYNAMICS OF MACHINES · SOLIDWORKS · PHYSICAL PROTOTYPE",
    category: "Mechanism Design & Simulation",
    schematicType: "watt-link",
    summary:
      "A spring-supported patient stretcher bed guided by a Watt's linkage to constrain lateral sway, modelled in SolidWorks, built physically as a bed-section prototype, and benchmarked across four designs in a 3D web simulation.",
    overview:
      "Designed as part of a 3-member Kinematics and Dynamics of Machines team to isolate patients from lateral and vertical road-induced jolts during ambulance transport.",
    problemStatement:
      "Rigid stretcher beds transmit sharp road impulses directly to a patient's torso while simple spring mounts introduce unwanted sideways sway during cornering and uneven road excitation.",
    engineeringApproach:
      "Synthesized a Watt's straight-line linkage paired with spring isolation to allow vertical compliance while constraining lateral sway. Modelled the complete assembly in SolidWorks, fabricated a physical prototype of the bed section, and compared four suspension configurations in an AI-assisted 3D web simulation for a 60 kg patient load.",
    contribution:
      "Collaborated in a 3-person team on kinematic synthesis, SolidWorks mechanism modelling, physical bed-section prototyping, and comparative simulation evaluation.",
    resultsAndLearnings: [
      "Achieved 56–70% lower peak chest jolt in simulation compared to a rigid bed for a 60 kg patient.",
      "Validated straight-line vertical motion guidance using a physical bed-section model alongside an interactive 3D web demo.",
      "Observed trade-offs between spring stiffness, linkage pivot clearances, and friction in physical joints.",
    ],
    tools: [
      "SolidWorks",
      "Kinematic Analysis",
      "Mechanism Design",
      "Physical Prototyping",
      "3D Web Simulation",
    ],
    metrics: [
      { label: "Peak Chest Jolt Reduction", value: "56–70%" },
      { label: "Reference Patient Load", value: "60 kg" },
      { label: "Configurations Compared", value: "4 Designs" },
    ],
    externalLink: {
      label: "Open 3D Live Demo",
      href: "https://watt-link-stretcher.vercel.app/",
      external: true,
    },
    mediaPlaceholders: [
      {
        label: "CAD Assembly & Linkage Schematic",
        caption: "SolidWorks Watt's linkage geometry and spring-mount assembly layout (upload real CAD render/screenshot).",
        aspect: "16:9",
      },
      {
        label: "Physical Bed-Section Prototype",
        caption: "Fabricated physical bed section demonstrating constrained lateral motion (attach prototype photo/video).",
        aspect: "16:9",
      },
    ],
  },
  {
    slug: "condenser-digital-twin",
    index: "02 /",
    title: "DIGITAL TWIN OF A CONDENSER",
    subtitle: "HEAT & MASS TRANSFER · SENSOR PIPELINE · STEADY-STATE DETECTION",
    category: "Thermal Systems & Diagnostics",
    schematicType: "condenser",
    summary:
      "A 5-member Heat and Mass Transfer digital twin model that ingests recorded lab sensor streams, filters steady-state operating windows, and flags condenser tube fouling before severe thermal degradation.",
    overview:
      "Developed a data-driven thermal health monitoring model that mirrors physical condenser performance using recorded laboratory sensor measurements.",
    problemStatement:
      "Transient lab fluctuations and inconsistent sensor units obscure early signs of condenser tube blockage, leading either to missed degradation or false fouling alarms during normal operation.",
    engineeringApproach:
      "Built a structured preprocessing pipeline for unit conversion and sensor data-quality checks, tuned a steady-state detector to isolate comparable operating points, and evaluated health indicators against baseline thermal behaviour.",
    contribution:
      "Worked within a 5-member engineering team on sensor data preprocessing, steady-state detector tuning, and fault-detection validation across clean and blocked test runs.",
    resultsAndLearnings: [
      "Triggered accurate fouling alarms at 30% and 45% blocked tubes on test days.",
      "Recorded zero false alerts across 14 clean baseline operating days.",
      "Reinforced the importance of steady-state filtering and unit consistency before applying diagnostic thresholds.",
    ],
    tools: [
      "Heat & Mass Transfer",
      "Python",
      "Sensor Data Processing",
      "Steady-State Detection",
      "Thermal Diagnostics",
    ],
    metrics: [
      { label: "Blockage Alarms Verified", value: "30% & 45%" },
      { label: "False Alerts (14 Clean Days)", value: "0" },
      { label: "Team Size", value: "5 Engineers" },
    ],
    externalLink: {
      label: "View Project Link",
      href: "https://share.google/Po0IjD687Dd3Xyq1t",
      external: true,
    },
    mediaPlaceholders: [
      {
        label: "Steady-State Detection & Thermal Residual Plot",
        caption: "Condenser health index across 14 clean days vs 30%/45% blocked tube test runs (attach chart export).",
        aspect: "16:9",
      },
    ],
  },
  {
    slug: "cfd-sedimentation-tank",
    index: "03 /",
    title: "CFD ANALYSIS OF A SEDIMENTATION TANK",
    subtitle: "ANSYS FLUENT · MULTIPHASE PARTICLE TRACKING · 2D MESHING",
    category: "Computational Fluid Dynamics",
    schematicType: "cfd-tank",
    summary:
      "Two-dimensional ANSYS Fluent simulation of water and suspended solid particle transport inside a rectangular water-treatment sedimentation tank across varying particle diameters.",
    overview:
      "Investigated flow circulation, boundary-layer behaviour, and discrete-phase settling efficiency inside a rectangular sedimentation basin.",
    problemStatement:
      "Suboptimal inlet flow patterns and short-circuiting currents can carry fine suspended solids out through the tank outlet before gravitational settling occurs.",
    engineeringApproach:
      "Defined the 2D rectangular tank geometry, generated a computational mesh, configured inlet/outlet and wall boundary conditions in ANSYS Fluent, and tracked particle trajectories across multiple particle size classes.",
    contribution:
      "Set up geometry, mesh generation, boundary conditions, discrete particle tracking, and post-processing analysis.",
    resultsAndLearnings: [
      "Confirmed that larger particles settle rapidly near the upstream zone while finer particles remain entrained and are more likely to exit with the water flow.",
      "Documented the physical limitations of a 2D planar assumption and the necessity of benchmarking against experimental settling data.",
    ],
    tools: [
      "ANSYS Fluent",
      "CFD Fundamentals",
      "Meshing",
      "Discrete Particle Tracking",
      "Report Writing",
    ],
    metrics: [
      { label: "Solver", value: "ANSYS Fluent" },
      { label: "Domain", value: "2D Rectangular Tank" },
      { label: "Focus", value: "Particle Size Separation" },
    ],
    mediaPlaceholders: [
      {
        label: "Velocity Contours & Particle Trajectory Plot",
        caption: "ANSYS Fluent streamline and discrete particle settling visualization (attach Fluent contour export).",
        aspect: "16:9",
      },
    ],
  },
  {
    slug: "examination-management-portal",
    index: "04 /",
    title: "EXAMINATION MANAGEMENT PORTAL",
    subtitle: "FLASK · SQLITE · SQLALCHEMY · IIT MADRAS CAPSTONE 2026",
    category: "Engineering Software & Backend",
    schematicType: "portal",
    summary:
      "Role-based web portal built for admins, examiners, and students to schedule and grade oral viva and practical examinations, backed by a 10-table SQLite schema, scrypt hashing, and 18 unit tests.",
    overview:
      "IIT Madras capstone application delivering deterministic server-side slot booking rules, rubric-driven evaluation, and JSON APIs.",
    problemStatement:
      "Coordinating oral viva and practical exam slots manually leads to overbooking, inconsistent grading rubrics, and weak access separation between students, examiners, and administrators.",
    engineeringApproach:
      "Architected a normalized 10-table SQLite database via SQLAlchemy, implemented scrypt password hashing and role-based access control, enforced server-side booking invariants (slot capacity, one active booking per student per exam, automatic seat restoration on cancellation), and verified logic with 18 unit tests.",
    contribution:
      "Designed the database schema, server-side booking engine, rubric scorecard publishing, JSON endpoints, and unit test suite.",
    resultsAndLearnings: [
      "Backed by a 10-table SQLite schema and 18 passing unit tests covering booking constraints and role permissions.",
      "Delivered publishable rubric-based scorecards with clean separation across admin, examiner, and student workflows.",
    ],
    tools: ["Python", "Flask", "SQLite", "SQLAlchemy", "JSON API", "Unit Testing"],
    metrics: [
      { label: "Database Schema", value: "10 Tables" },
      { label: "Automated Tests", value: "18 Unit Tests" },
      { label: "Auth Security", value: "scrypt + RBAC" },
    ],
    mediaPlaceholders: [
      {
        label: "Database Schema & Portal Architecture",
        caption: "10-table relational booking and rubric grading workflow diagram.",
        aspect: "16:9",
      },
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "cad",
    label: "CAD & DESIGN",
    skills: ["SolidWorks", "Assembly Modelling", "Mechanism Design"],
  },
  {
    id: "simulation",
    label: "SIMULATION",
    skills: ["ANSYS Fluent", "CFD Fundamentals", "Kinematic Analysis"],
  },
  {
    id: "manufacturing",
    label: "MANUFACTURING",
    skills: ["Chassis Fabrication", "Welding", "Material Selection"],
  },
  {
    id: "programming",
    label: "PROGRAMMING & DATA",
    skills: ["Python", "Flask", "Streamlit", "SQLite", "SQLAlchemy"],
  },
  {
    id: "professional",
    label: "PROFESSIONAL",
    skills: [
      "Research",
      "Literature Review",
      "Report Writing",
      "Team Coordination",
      "Microsoft Excel",
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    index: "01 /",
    title: "Formula Student UK 2026 — Silverstone",
    organization: "Team Uttejit (VIT Vellore)",
    detail:
      "Welded and fabricated the hybrid race car chassis that competed at Formula Student UK 2026 at Silverstone with the first Indian team there.",
  },
  {
    index: "02 /",
    title: "Formula Imperial 2025 Team Awards",
    organization: "Team Uttejit (VIT Vellore)",
    detail:
      "Team achieved 1st place in Business Plan, 1st place in Innovation, and 2nd place in Design Report.",
  },
  {
    index: "03 /",
    title: "Events Head — Technical Chapter Leadership",
    organization: "American Society of Material Sciences",
    detail:
      "Leading event planning, schedules, logistics, and team coordination (June 2026 – Present).",
  },
  {
    index: "04 /",
    title: "Student Ambassador & Outreach Lead",
    organization: "Saarang — IIT Madras",
    detail:
      "Selected campus representative driving targeted marketing campaigns and participant registrations.",
  },
  {
    index: "05 /",
    title: "Cinematography & Visual Storytelling",
    organization: "Independent Creative Portfolio",
    detail:
      "Create and edit cinematic Reels (1,600+ followers, 10 lakh+ monthly views) with color grading and short-form storytelling.",
  },
];
