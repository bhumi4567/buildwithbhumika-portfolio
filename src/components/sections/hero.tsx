"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { AnimatedBackground } from "@/components/shared/animated-background";
import { SocialLinks } from "@/components/shared/social-links";
import { SITE, SOCIAL_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: "easeOut" as const },
  }),
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[90vh] items-center overflow-hidden px-4 py-24 sm:px-6"
    >
      <AnimatedBackground />

      <div className="relative mx-auto w-full max-w-4xl text-center">
        {/* Availability badge */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-8 flex justify-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Available for international freelance projects
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          custom={0.1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-foreground via-foreground to-primary bg-clip-text text-transparent">
            {SITE.owner}
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          custom={0.2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-6 text-lg text-muted-foreground sm:text-xl md:text-2xl"
        >
          {SITE.title}
        </motion.p>

        {/* Description */}
        <motion.p
          custom={0.3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          {SITE.description}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          custom={0.4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            href="#contact"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 px-6 text-base"
            )}
          >
          
          contact  me
            <ArrowRight className="ml-1 h-4 w-4" />
           </Link>
          <Link
            href="#portfolio"
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "h-11 px-6 text-base"
            )}
          >
            View My Work
          </Link>
        </motion.div>

        {/* Social links */}
        <motion.div
          custom={0.5}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-12 flex flex-col items-center gap-4"
        >
          <p className="text-sm text-muted-foreground">Connect with me</p>
          <SocialLinks links={SOCIAL_LINKS} className="justify-center" />
        </motion.div>
      </div>
    </section>
  );
}
