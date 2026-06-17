import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "luxestay-booking",
    title: "LuxeStay — Hotel Booking Platform",
    description:
      "A premium hotel booking web app with real-time availability, smooth checkout, and admin dashboard.",
    longDescription:
      "Designed and developed a full-stack booking platform for a boutique hospitality brand. Features include dynamic pricing, Stripe payments, booking management, and a responsive UI inspired by luxury travel brands. Achieved 95+ Lighthouse performance score.",
    image: "/images/projects/luxestay.jpg",
    tags: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    liveUrl: "https://example.com/luxestay",
    githubUrl: "https://github.com/buildwithbhumika",
    featured: true,
  },
  {
    slug: "saas-analytics-dashboard",
    title: "SaaS Analytics Dashboard",
    description:
      "Real-time analytics dashboard with interactive charts, team roles, and exportable reports.",
    longDescription:
      "Built a B2B analytics dashboard for a SaaS startup. Includes role-based access, real-time data visualization with Chart.js, CSV/PDF exports, and dark mode. Reduced client reporting time by 60%.",
    image: "/images/projects/saas-dashboard.jpg",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Chart.js"],
    liveUrl: "https://example.com/dashboard",
    githubUrl: "https://github.com/buildwithbhumika",
    featured: true,
  },
  {
    slug: "ai-content-studio",
    title: "AI Content Studio",
    description:
      "AI-powered writing tool for marketers — blogs, ads, and social posts in seconds.",
    longDescription:
      "Developed an AI content platform using OpenAI APIs. Users can generate, edit, and export content with brand voice templates. Includes usage tracking, prompt library, and a clean editor interface.",
    image: "/images/projects/ai-content.jpg",
    tags: ["React", "OpenAI API", "Node.js", "MongoDB"],
    liveUrl: "https://example.com/ai-studio",
    githubUrl: "https://github.com/buildwithbhumika",
    featured: true,
  },
  {
    slug: "artisan-ecommerce",
    title: "Artisan E-Commerce Store",
    description:
      "Modern online store for handmade products with cart, wishlist, and Stripe checkout.",
    longDescription:
      "Created a conversion-focused e-commerce experience for an artisan brand. Product filtering, animated product cards, secure Stripe checkout, and order tracking. Mobile-first design increased sales by 32%.",
    image: "/images/projects/ecommerce.jpg",
    tags: ["Next.js", "Stripe", "Framer Motion", "ShadCN UI"],
    liveUrl: "https://example.com/artisan",
    featured: true,
  },
  {
    slug: "workflow-automation-hub",
    title: "Workflow Automation Hub",
    description:
      "Connects CRM, email, and Slack into automated pipelines for a marketing agency.",
    longDescription:
      "Built custom automation using webhooks and APIs to sync HubSpot, Gmail, and Slack. Eliminated 15+ hours of weekly manual work and reduced data entry errors to near zero.",
    image: "/images/projects/automation.jpg",
    tags: ["Python", "APIs", "Webhooks", "Zapier"],
    liveUrl: "https://example.com/automation",
    featured: true,
  },
  {
    slug: "devportfolio-template",
    title: "DevPortfolio — Developer Template",
    description:
      "Open-source portfolio template used by 200+ developers worldwide.",
    longDescription:
      "Designed and built a premium open-source portfolio template with Next.js, TypeScript, and Tailwind CSS. Includes dark mode, blog, project pages, and SEO optimization. Featured on GitHub trending.",
    image: "/images/projects/portfolio-template.jpg",
    tags: ["Next.js", "Open Source", "Tailwind CSS", "SEO"],
    githubUrl: "https://github.com/buildwithbhumika",
    featured: true,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}
