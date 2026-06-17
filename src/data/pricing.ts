import type { PricingTier } from "@/types";

export const pricingTiers: PricingTier[] = [
  {
    id: "basic",
    name: "Starter",
    price: "$499",
    description: "Perfect for freelancers, coaches, and small businesses needing a strong online presence.",
    features: [
      "1–3 page responsive website",
      "Mobile-first design",
      "Contact form setup",
      "Basic SEO & meta tags",
      "1 round of revisions",
      "Delivery in 7 days",
    ],
    cta: "Get Started",
  },
  {
    id: "standard",
    name: "Professional",
    price: "$1,299",
    description: "For growing businesses that need a feature-rich site with animations and integrations.",
    features: [
      "Up to 8 custom pages",
      "Framer Motion animations",
      "CMS or blog integration",
      "Advanced SEO optimization",
      "3 rounds of revisions",
      "Delivery in 14 days",
      "30-day post-launch support",
    ],
    highlighted: true,
    cta: "Most Popular",
  },
  {
    id: "premium",
    name: "Enterprise",
    price: "$2,999+",
    description: "Full-scale solutions with AI features, automation, and ongoing partnership.",
    features: [
      "Unlimited pages & features",
      "AI chatbot integration",
      "Custom automation workflows",
      "Performance optimization",
      "Unlimited revisions",
      "Priority support",
      "3-month maintenance included",
    ],
    cta: "Book a Call",
  },
];
