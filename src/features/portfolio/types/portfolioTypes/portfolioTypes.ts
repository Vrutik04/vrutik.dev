import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ProjectItem {
  tag: string;
  title: string;
  description: string;
  stack: string[];
  image: string;
  featured?: boolean;
  demoUrl?: string;
  codeUrl?: string;
}

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  body: string;
}

export interface TechSkill {
  name: string;
  level: number;
}

export interface TechTag {
  name: string;
  logo: string;
  note?: string;
}

export interface SoftSkill {
  icon: LucideIcon;
  title: string;
  body: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  tag: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface SocialItem {
  icon: LucideIcon;
  label: string;
  href: string;
}

export interface ContactInfoItem {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
}
