import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "web-development",
    title: "Website Development",
    description:
      "Fast, responsive, and SEO-optimized websites built with modern frameworks like Next.js and React.",
    icon: "Globe",
    features: [
      "Custom design & development",
      "Mobile-first responsive layout",
      "Performance optimization",
      "SEO best practices",
    ],
  },
  {
    id: "ai-integrations",
    title: "AI Integrations",
    description:
      "Integrate AI capabilities into your products — chatbots, content generation, and intelligent workflows.",
    icon: "Brain",
    features: [
      "OpenAI & LLM integrations",
      "Custom AI chatbots",
      "Document processing",
      "Smart search & recommendations",
    ],
  },
  {
    id: "automation",
    title: "Automation Solutions",
    description:
      "Automate repetitive tasks and connect your tools to save time and reduce manual errors.",
    icon: "Zap",
    features: [
      "Workflow automation",
      "API integrations",
      "Data pipelines",
      "Scheduled tasks & alerts",
    ],
  },
  {
    id: "portfolio",
    title: "Portfolio Development",
    description:
      "Stand out with a premium portfolio that showcases your work and converts visitors into clients.",
    icon: "Layout",
    features: [
      "Personal branding",
      "Project showcase",
      "Contact & booking flows",
      "Analytics setup",
    ],
  },
  {
    id: "consulting",
    title: "Technical Consulting",
    description:
      "Get expert guidance on architecture, tech stack decisions, and scaling your digital products.",
    icon: "MessageSquare",
    features: [
      "Architecture review",
      "Tech stack planning",
      "Code audits",
      "MVP strategy",
    ],
  },
];
