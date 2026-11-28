import {
  Smartphone,
  Code2,
  Rocket,
  Database,
  Sparkles,
  Cloud,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Instagram,
  MessageSquare,
  Users,
  Puzzle,
  Lightbulb,
  Timer,
  Target,
} from "lucide-react";
import type {
  NavItem,
  StatItem,
  ProjectItem,
  ServiceItem,
  TechSkill,
  TechTag,
  SoftSkill,
  ExperienceItem,
  FaqItem,
  SocialItem,
  ContactInfoItem,
} from "../../types";

import projectPortfolio from "../../assets/project-portfolio.jpg";
import projectWeather from "../../assets/project-weather.jpg";
import projectExpress from "../../assets/project-express.jpg";

export const VRUTIK_PHOTO = "/IMG_20260901_052746.jpg";
export const RESUME_URL = "/VRUTIK_PATEL_FlowCV_Resume_2026-07-11%20(3)%20(1).pdf";

export const NAV: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const STATS: StatItem[] = [
  { value: "1+", label: "Years coding" },
  { value: "5+", label: "Shipped projects" },
  { value: "2", label: "Engineering internships" },
  { value: "8.10", label: "B.E. CGPA" },
];

export const PROJECTS: ProjectItem[] = [
  {
    tag: "Mobile App · Android & iOS",
    title: "SyncPulse",
    description:
      "Daily check-in and task-update application for employees on Android and iOS. Teams log attendance, post progress updates and keep managers in sync with real-time data.",
    stack: ["Expo", "React Native", "TypeScript", "Firebase", "Zustand", "Tailwind CSS"],
    image: projectWeather,
    featured: true,
    demoUrl: "https://syncpulse.app",
    codeUrl: "https://github.com/Vrutik04/syncpulse",
  },
  {
    tag: "Web App · AI System",
    title: "Express — AI Website Builder",
    description:
      "Full-stack platform that generates responsive websites on demand — a modular pipeline wired to the Gemini API with authentication and persistence.",
    stack: ["React.js", "Express.js", "Gemini API", "Firebase", "Tailwind CSS"],
    image: projectExpress,
    featured: true,
    demoUrl: "https://express-ai.web.app",
    codeUrl: "https://github.com/Vrutik04/express-ai-builder",
  },
  {
    tag: "Web App · Engineering",
    title: "Personal Portfolio",
    description:
      "A responsive personal portfolio showcasing engineering work — built from scratch with a hand-tuned design system, 3D elements and motion language.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Motion", "Three.js"],
    image: projectPortfolio,
    featured: false,
    demoUrl: "https://vrutik.dev",
    codeUrl: "https://github.com/Vrutik04/portfolio",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    icon: Smartphone,
    title: "Cross-platform Apps",
    body: "Production-ready mobile products for iOS and Android with polished navigation, state management and offline-friendly UX.",
  },
  {
    icon: Code2,
    title: "Web Engineering",
    body: "Fast, accessible interfaces wired to REST or GraphQL, with a component system your team can safely extend.",
  },
  {
    icon: Database,
    title: "Backend & Data",
    body: "Auth, real-time data, storage and CRUD flows glued together with clean, well-typed APIs.",
  },
  {
    icon: Cloud,
    title: "DevOps & Cloud Exposure",
    body: "Hands-on exposure with Docker containerization, automated CI/CD pipelines, and cloud deployment foundations to own software delivery.",
  },
  {
    icon: Sparkles,
    title: "AI Integrations",
    body: "Ship AI features inside your product: chat, generation, summarisation and structured output that behaves.",
  },
  {
    icon: Rocket,
    title: "MVP Engineering",
    body: "From idea to first release in weeks — scoped tight, built end to end, ready to hand to real users.",
  },
];

export const TECH_SKILLS: TechSkill[] = [
  { name: "TypeScript / JavaScript", level: 92 },
  { name: "Android & iOS App Engineering", level: 94 },
  { name: "State Architecture (Zustand & Redux)", level: 90 },
  { name: "Frontend Architecture & UI Systems", level: 90 },
  { name: "Backend, APIs & Databases", level: 82 },
  { name: "Tailwind CSS & Design Systems", level: 92 },
  { name: "DevOps & Cloud Exposure (Docker, CI/CD)", level: 80 },
];

const icon = (slug: string) => `https://cdn.simpleicons.org/${slug}`;

export const TECH_TAGS: TechTag[] = [
  { name: "TypeScript", logo: icon("typescript") },
  { name: "JavaScript", logo: icon("javascript") },
  { name: "React", logo: icon("react") },
  { name: "React Native", logo: icon("react") },
  { name: "Android", logo: icon("android") },
  { name: "iOS", logo: icon("apple") },
  { name: "Zustand", logo: icon("react") },
  { name: "Redux Toolkit", logo: icon("redux") },
  { name: "Expo", logo: icon("expo/000000") },
  { name: "Tailwind CSS", logo: icon("tailwindcss") },
  { name: "Node.js", logo: icon("nodedotjs") },
  { name: "Express.js", logo: icon("express/000000") },
  { name: "Firebase", logo: icon("firebase") },
  { name: "MongoDB", logo: icon("mongodb") },
  { name: "MySQL", logo: icon("mysql") },
  { name: "Python", logo: icon("python") },
  { name: "Git", logo: icon("git") },
  { name: "GitHub", logo: icon("github/000000") },
  { name: "Figma", logo: icon("figma") },
  { name: "Docker", logo: icon("docker"), note: "exposure" },
  { name: "CI/CD", logo: icon("githubactions"), note: "exposure" },
  {
    name: "AWS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
    note: "exposure",
  },
];

export const SOFT_SKILLS: SoftSkill[] = [
  {
    icon: MessageSquare,
    title: "Clear communication",
    body: "Plain updates, honest timelines, no surprises mid-sprint.",
  },
  {
    icon: Users,
    title: "Team collaboration",
    body: "Comfortable across design, QA and product in fast-moving teams.",
  },
  {
    icon: Puzzle,
    title: "Problem solving",
    body: "Break ambiguous problems into shippable, testable slices.",
  },
  {
    icon: Lightbulb,
    title: "Continuous learning",
    body: "Deepening technical expertise across DevOps exposure, cloud infrastructure, and cross-platform architecture.",
  },
  {
    icon: Timer,
    title: "Ownership",
    body: "I follow work through release, not just to the pull request.",
  },
  {
    icon: Target,
    title: "Attention to detail",
    body: "Pixel, performance and edge cases treated as first-class.",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Software Engineer",
    company: "Protocolzone Pvt. Ltd.",
    period: "Jul 2026 — Present",
    location: "Ahmedabad",
    tag: "React Native Developer",
  },
  {
    role: "Software Engineer (Internship)",
    company: "Protocolzone Pvt. Ltd.",
    period: "Apr 2026 — Jun 2026",
    location: "Ahmedabad",
    tag: "React Native Developer",
  },
  {
    role: "Software Engineer (Internship)",
    company: "Binary Web Solutions",
    period: "Jan 2026 — Apr 2026",
    location: "Ahmedabad",
    tag: "React Native Developer",
  },
];

export const FAQ: FaqItem[] = [
  {
    q: "What kind of projects do you take on?",
    a: "Software engineering work across mobile apps, dashboards, marketing sites and AI-powered products. I enjoy zero-to-one builds and refactors that unlock speed.",
  },
  {
    q: "What is your DevOps and Cloud exposure?",
    a: "Hands-on exposure with DevOps & cloud engineering — Docker containers, CI/CD automation pipelines, and cloud foundations — allowing me to ship resilient products from code to production.",
  },
  {
    q: "Are you available for freelance or full-time?",
    a: "I'm a software engineer at Protocolzone and take on select freelance and collaboration work. Drop a note and I'll reply within a day.",
  },
  {
    q: "How do we start working together?",
    a: "Send a short brief to vasoyavrutik84@gmail.com. I'll come back with a call, a scoped plan and a realistic timeline before any commitment.",
  },
];

export const SOCIALS: SocialItem[] = [
  { icon: Github, label: "GitHub", href: "https://github.com/Vrutik04" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/vrutik07/" },
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/vrutik.04" },
];

export const CONTACT_INFO: ContactInfoItem[] = [
  {
    icon: Mail,
    label: "Email",
    value: "vasoyavrutik84@gmail.com",
    href: "mailto:vasoyavrutik84@gmail.com",
  },
  { icon: Phone, label: "Phone", value: "+91 81416 77966", href: "tel:+918141677966" },
  { icon: MapPin, label: "Location", value: "Nikol, Ahmedabad, Gujarat, India", href: undefined },
];
