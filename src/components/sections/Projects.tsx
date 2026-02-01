"use client";

import { motion } from "motion/react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site-config";

const gradients = [
  "from-primary-800 to-primary-600",
  "from-primary-900 to-primary-700",
  "from-primary-700 to-primary-500",
  "from-primary-800 to-primary-900",
  "from-primary-600 to-primary-800",
  "from-primary-900 to-primary-600",
];

export function Projects() {
  return (
    <section id="projects" className="bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading
          title="Our Projects"
          subtitle="A showcase of our recent work across residential and commercial projects."
        />
        <div className="grid grid-cols-1 gap-1 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.portfolio.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative aspect-[4/3] overflow-hidden cursor-pointer"
            >
              {/* Placeholder gradient background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${gradients[i % gradients.length]} transition-transform duration-500 group-hover:scale-110`}
              />

              {/* Category badge */}
              <div className="absolute top-4 left-4 z-10 bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                {project.category}
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 flex flex-col justify-end bg-black/0 p-6 transition-all duration-300 group-hover:bg-black/60">
                <div className="translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <h3 className="text-xl font-bold text-white mb-1">
                    {project.title}
                  </h3>
                  <p className="text-sm text-primary-200">
                    {project.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
