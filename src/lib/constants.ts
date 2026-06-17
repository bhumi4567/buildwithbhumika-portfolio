import type { NavLink, SocialLink } from "@/types";

export const SITE = {
  name: "BuildWithBhumika",
  owner: "Bhumika Sharma",
  title: "Freelance Web Developer & AI Solutions Engineer",
  description:
    "I help international clients build modern websites, AI integrations, and automation solutions that drive real business results.",
  email: "writergirl640@gmail.com",
  whatsapp: "+91  7828645718",
  url: "https://buildwithbhumika.com",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    href: "https://github.com/buildwithbhumika",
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
  { value: "25+", label: "Projects Delivered" },
  { value: "15+", label: "Happy Clients" },
  { value: "3+", label: "Years Experience" },
  { value: "100%", label: "Client Satisfaction" },
] as const;
