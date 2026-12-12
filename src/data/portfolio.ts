/**
 * Single source of truth for all portfolio content.
 * Edit this file to update text, links and projects — components read from here.
 */

export const profile = {
  name: "Swetha",
  title: "Software Engineer",
  roles: ["Software Engineer", "Backend Developer", "Full Stack Developer"],
  intro:
    "Hi, I'm Swetha — a Software Engineer passionate about building reliable backend systems, scalable applications, and meaningful digital experiences.",
  description:
    "I'm a Computer Science graduate with hands-on industry experience in backend engineering, REST API development, microservices, database design, authentication, and software development. I enjoy solving complex problems and turning ideas into working products.",
  availability: "Open to Software Engineering Opportunities",
  email: "swethasjcetcse@gmail.com",
  phone: "+91 8072604489",
  phoneHref: "tel:+918072604489",
  linkedin: "https://linkedin.com/in/swetha-tech-profile",
  github: "https://github.com/Swetha-hub123",
  /** Place your real resume at public/resume.pdf */
  resumePath: "/resume.pdf",
  resumeFileName: "Swetha-Resume.pdf",
} as const;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  heading: "A little about me",
  paragraphs: [
    "I'm a Computer Science graduate and Software Engineer who enjoys building software that solves real problems.",
    "My experience includes working on backend systems, designing REST APIs, implementing authentication and authorization, working with databases and caching systems, and contributing to production-oriented engineering projects.",
    "During my internship at Scopely, I gained hands-on experience working with real engineering teams, collaborating on technical designs, implementing backend features, reviewing code, testing, and debugging.",
    "I'm continuously learning and improving my skills in software engineering, backend development, and full-stack technologies.",
  ],
  highlights: [
    {
      icon: "server",
      title: "Backend Systems",
      text: "Service architecture, REST API structure and Java-based microservices.",
    },
    {
      icon: "shield",
      title: "Auth & Access",
      text: "Authentication, JWT authorization, session validation and ACLs.",
    },
    {
      icon: "database",
      title: "Data & Caching",
      text: "MySQL, MongoDB and Redis — including TTL-based caching with invalidation.",
    },
    {
      icon: "git",
      title: "Team Engineering",
      text: "Technical designs, code reviews, documentation, testing and debugging.",
    },
  ],
  facts: [
    { label: "Degree", value: "B.E. Computer Science" },
    { label: "CGPA", value: "8.18 / 10" },
    { label: "Internship", value: "Scopely" },
  ],
} as const;

export type ExperienceTrack = {
  team: string;
  summary: string;
  points: string[];
  stack: string[];
};

export const experience = {
  company: "Scopely",
  role: "Backend Engineering Intern",
  location: "Bengaluru, India",
  period: "March 2026 – December 2026",
  type: "Internship",
  tracks: [
    {
      team: "Bingo Bash",
      summary: "Multiplayer turn-based game backend",
      points: [
        "Worked on backend architecture and REST API structure for a multiplayer turn-based game.",
        "Contributed to authentication, guest login, and JWT authorization.",
        "Worked on lobby management, player synchronization, and match initialization.",
        "Contributed to game logic, turn management, and backend validation.",
      ],
      stack: ["PHP", "MySQL", "Redis", "TypeScript", "HTML", "CSS", "REST APIs", "Nginx"],
    },
    {
      team: "SEAM Platform",
      summary: "Java-based microservices platform",
      points: [
        "Contributed to Java-based microservices.",
        "Worked on Restricted Profile ACL functionality and validation.",
        "Implemented profile ACL caching optimization with a 60-second TTL and cache invalidation.",
        "Worked on authentication, authorization, and session validation.",
        "Contributed to API integrations, technical documentation, testing, and debugging.",
      ],
      stack: ["Java", "AWS", "Redis", "REST APIs", "Gradle"],
    },
  ] satisfies ExperienceTrack[],
};

export const skillGroups = [
  {
    icon: "server",
    title: "Backend Development",
    skills: ["Java", "PHP", "REST APIs", "Microservices", "Node.js"],
  },
  {
    icon: "layout",
    title: "Frontend Development",
    skills: ["JavaScript", "TypeScript", "React", "HTML", "CSS"],
  },
  {
    icon: "database",
    title: "Databases & Caching",
    skills: ["MySQL", "MongoDB", "Redis"],
  },
  {
    icon: "cloud",
    title: "Cloud & Tools",
    skills: ["AWS", "Git", "GitHub", "Postman", "Gradle", "Serverless Framework"],
  },
] as const;

export type Project = {
  id: string;
  name: string;
  category: string;
  description: string;
  details?: string;
  tags: string[];
  github: string;
  /** Only set when a real deployed URL exists. */
  live?: string;
  visual: "cycle" | "dashboard";
};

export const projects: Project[] = [
  {
    id: "femmetric",
    name: "FemMetric",
    category: "Health Tech",
    description:
      "A menstrual health tracking application designed to help users monitor their menstrual cycles and manage cycle-related information.",
    tags: [],
    github: "https://github.com/Swetha-hub123/femmetric",
    visual: "cycle",
  },
  {
    id: "employee-management",
    name: "Employee Management System",
    category: "Full Stack",
    description:
      "An employee management application designed to organize employee information and management operations.",
    details:
      "React + TypeScript frontend with a responsive Tailwind CSS dashboard, backed by a Node.js + Express REST API for create, read, update and delete operations.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Vite", "Node.js", "Express", "REST API"],
    github: "https://github.com/Swetha-hub123/Employee-management",
    visual: "dashboard",
  },
];

export const education = {
  degree: "Bachelor of Engineering",
  field: "Computer Science and Engineering",
  college: "St. Joseph's College of Engineering & Technology",
  university: "Anna University",
  duration: "2022 – 2026",
  cgpa: "8.18",
  cgpaScale: "10",
};

export const certifications = [
  {
    title: "Big Data Computing",
    issuer: "NPTEL",
    level: "Elite Certification",
    year: "2024",
  },
];
