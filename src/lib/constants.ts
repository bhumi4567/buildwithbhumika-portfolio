import type { NavLink, SocialLink } from "@/types";

export const SITE = {
  name: "BuildWithBhumika",
  owner: "Bhumika Sharma",
  title: "Freelance AIWeb Developer & AI Solutions Engineer",
  description:
    "I build modern, responsive and high-performance websites for startups, businesses and professionals using AI-assisted development. I also have foundational skills in AutoCAD and SolidWorks.",
  email: "Buildwithbhumika5@gmail.com",
  whatsapp: "+91  7828645718",
  url: "https://buildwithbhumika.vercel.app",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    href: "https://github.com/bhumi4567/buildwithbhumika-portfolio",
    icon: "github",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/bhumikasharma",
    icon: "linkedin",
  },
  {
    name: "Twitter",
    href: "https://x.com/buildwithbhumika",
    icon: "twitter",
  },
  {
    name: "Email",
    href: "mailto:hello@buildwithbhumika.com",
    icon: "email",
  },
];

export const STATS = [
  { value: "5+", label: "Demo Projects" },
  { value: "2", label: "Technologies (AutoCAD & SolidWorks)" },
  { value: "1", label: "Portfolio Website" },
  { value: "2026", label: "Started Freelancing" },
];