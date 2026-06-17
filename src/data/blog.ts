import type { BlogPost } from "@/types";

export const blogPosts: BlogPost[] = [
  {
    slug: "why-nextjs-for-portfolios",
    title: "Why Next.js is the Best Choice for Your Portfolio in 2026",
    excerpt:
      "From SEO to performance — here's why Next.js beats other frameworks for freelance portfolio websites.",
    content:
      "Next.js has become the gold standard for modern web development. Server-side rendering gives you unbeatable SEO, automatic code splitting keeps pages fast, and the ecosystem (Tailwind, ShadCN, Vercel) makes shipping premium sites easier than ever. In this article, I break down the key reasons every freelancer should consider Next.js for their portfolio — and how it helps you attract international clients who care about quality.",
    date: "2026-05-15",
    readTime: "5 min read",
    tags: ["Next.js", "Web Development", "SEO"],
  },
  {
    slug: "ai-integration-guide",
    title: "A Beginner's Guide to Adding AI to Your Web App",
    excerpt:
      "Step-by-step walkthrough for integrating OpenAI into a Next.js project — no PhD required.",
    content:
      "AI is no longer optional for competitive products. This guide walks you through setting up OpenAI's API in a Next.js app: environment variables, API routes, streaming responses, and building a simple chat interface. By the end, you'll have a working AI feature you can demo to clients.",
    date: "2026-04-22",
    readTime: "8 min read",
    tags: ["AI", "OpenAI", "Tutorial"],
  },
  {
    slug: "freelance-pricing-tips",
    title: "How I Price Freelance Web Projects for International Clients",
    excerpt:
      "The exact framework I use to quote projects confidently — and avoid undercharging.",
    content:
      "Pricing is the hardest part of freelancing. I share the framework I use: value-based pricing vs hourly, package tiers, how to handle scope creep, and what to charge clients in the US, UK, and Australia. Includes real examples from projects I've delivered.",
    date: "2026-03-10",
    readTime: "6 min read",
    tags: ["Freelancing", "Business", "Tips"],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
