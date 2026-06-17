"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { SectionHeading } from "@/components/shared/section-heading";
import { StarRating } from "@/components/shared/star-rating";
import { testimonials } from "@/data/testimonials";

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export function Testimonials() {
  return (
    <section id="testimonials" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Testimonials"
          title="What Clients Say"
          description="Real feedback from founders and teams I've worked with across the globe."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={container}
          className="mt-16 grid gap-6 sm:grid-cols-2"
        >
          {testimonials.map((testimonial) => (
            <motion.div key={testimonial.id} variants={item}>
              <Card className="h-full bg-card/50">
                <CardHeader>
                  <Quote className="h-8 w-8 text-primary/30" />
                  <StarRating rating={testimonial.rating} className="mt-2" />
                </CardHeader>
                <CardContent>
                  <p className="leading-relaxed text-muted-foreground">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                  <div className="mt-6 border-t border-border/60 pt-4">
                    <p className="font-semibold">{testimonial.name}</p>
                    <CardDescription className="mt-0.5">
                      {testimonial.role} · {testimonial.company}
                    </CardDescription>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
