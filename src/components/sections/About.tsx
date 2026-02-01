"use client";

import { motion } from "motion/react";
import { BlurFade } from "@/components/ui/blur-fade";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { resolveIcon } from "@/lib/icons";
import { ArrowRight } from "lucide-react";

export function About() {
  const { about } = siteConfig;

  return (
    <section id="about" className="bg-gray-50 py-20 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left column - content */}
          <div>
            <SectionHeading
              align="left"
              title={about.title}
              subtitle={about.subtitle}
            />
            <BlurFade delay={0.2} inView>
              {about.paragraphs.map((paragraph, i) => (
                <p
                  key={`about-p-${i}`}
                  className="text-gray-600 leading-relaxed mb-6"
                >
                  {paragraph}
                </p>
              ))}
              <a href="#contact" className="inline-block mt-2">
                <Button variant="primary" size="lg">
                  Get Started
                  <ArrowRight size={18} />
                </Button>
              </a>
            </BlurFade>
          </div>

          {/* Right column - feature grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {about.features.map((feature, i) => {
              const Icon = resolveIcon(feature.icon);
              return (
                <BlurFade key={feature.title} delay={0.1 + i * 0.15} inView>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="border border-gray-200 bg-white p-6 transition-shadow duration-300 hover:shadow-lg"
                  >
                    <div className="mb-3 inline-flex h-12 w-12 items-center justify-center bg-primary-50 text-primary-500">
                      <Icon size={24} strokeWidth={1.5} />
                    </div>
                    <h3 className="mb-2 font-bold text-primary-900">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.div>
                </BlurFade>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
