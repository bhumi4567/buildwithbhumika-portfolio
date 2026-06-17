import type { Experience, Skill } from "@/types";

export const skills: Skill[] = [
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "Framer Motion", category: "frontend" },
  { name: "Node.js", category: "backend" },
  { name: "Python", category: "backend" },
  { name: "PostgreSQL", category: "backend" },
  { name: "REST APIs", category: "backend" },
  { name: "OpenAI API", category: "ai" },
  { name: "LangChain", category: "ai" },
  { name: "Prompt Engineering", category: "ai" },
  { name: "Git & GitHub", category: "tools" },
  { name: "Docker", category: "tools" },
  { name: "Figma", category: "tools" },
  { name: "Vercel", category: "tools" },
];

export const experiences: Experience[] = [
  {
    title: "Freelance Developer & Founder",
    company: "BuildWithBhumika",
    period: "2023 — Present",
    description:
      "Delivering end-to-end web apps, AI integrations, and automation systems for startups and agencies across the US, UK, and Australia.",
  },
  {
    title: "Full-Stack Web Developer",
    company: "Independent Clients",
    period: "2021 — 2023",
    description:
      "Built responsive SaaS dashboards, e-commerce stores, and marketing sites using React, Next.js, and modern design systems.",
  },
];

export const aboutIntro = {
  headline: "I turn ideas into polished digital products.",
  bio: "I'm Bhumika Sharma — a freelance developer who builds fast, beautiful websites and smart automation for international clients. From landing pages to AI-powered tools, I focus on clean code, premium design, and results that help your business grow.",
};
