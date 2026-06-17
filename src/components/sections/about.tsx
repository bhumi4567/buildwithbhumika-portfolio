"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SectionHeading } from "@/components/shared/section-heading";
import { aboutIntro, experiences, skills } from "@/data/about";
import { STATS } from "@/lib/constants";
import type { Skill } from "@/types";

const skillCategories: { key: Skill["category"]; label: string }[] = [
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend" },
  { key: "ai", label: "AI & ML" },
  { key: "tools", label: "Tools" },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export function About() {
  return (
    <section id="about" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="About Me"
          title="Crafting Digital Experiences"
          description="Passionate about building products that combine beautiful design with powerful technology."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={container}
          className="mt-16 space-y-16"
        >
          {/* Personal introduction */}
          <motion.div variants={item} className="mx-auto max-w-3xl text-center">
            <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {aboutIntro.headline}
            </h3>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {aboutIntro.bio}
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={item}
            className="grid grid-cols-2 gap-4 sm:grid-cols-4"
          >
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-border/60 bg-card/50 px-4 py-6 text-center"
              >
                <p className="text-2xl font-bold text-primary sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Skills */}
          <motion.div variants={item}>
            <h3 className="mb-6 text-center text-lg font-semibold">Skills</h3>
            <div className="grid gap-6 sm:grid-cols-2">
              {skillCategories.map((category) => {
                const categorySkills = skills.filter(
                  (skill) => skill.category === category.key
                );

                if (categorySkills.length === 0) return null;

                return (
                  <Card key={category.key} className="bg-card/50">
                    <CardHeader>
                      <CardTitle className="text-base">
                        {category.label}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {categorySkills.map((skill) => (
                          <Badge key={skill.name} variant="secondary">
                            {skill.name}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </motion.div>

          {/* Experience */}
          <motion.div variants={item}>
            <div className="mb-6 flex items-center justify-center gap-2">
              <Briefcase className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">Experience</h3>
            </div>
            <div className="space-y-4">
              {experiences.map((exp) => (
                <Card key={`${exp.company}-${exp.title}`} className="bg-card/50">
                  <CardHeader>
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <CardTitle>{exp.title}</CardTitle>
                        <CardDescription className="mt-1 text-foreground/80">
                          {exp.company}
                        </CardDescription>
                      </div>
                      <Badge variant="outline" className="w-fit shrink-0">
                        {exp.period}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{exp.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
