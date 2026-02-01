"use client";

import { Marquee } from "@/components/ui/marquee";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { siteConfig } from "@/lib/site-config";

export function Testimonials() {
  const testimonials = siteConfig.testimonials;
  const firstRow = testimonials.slice(0, Math.ceil(testimonials.length / 2));
  const secondRow = testimonials.slice(Math.ceil(testimonials.length / 2));

  return (
    <section
      id="testimonials"
      className="bg-gray-50 py-20 lg:py-28 overflow-hidden"
    >
      <Container>
        <SectionHeading
          title="What Our Clients Say"
          subtitle="Don't just take our word for it. Hear from the homeowners and businesses we've proudly served."
        />
      </Container>

      <div className="relative">
        {/* Gradient masks */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-gray-50 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-gray-50 to-transparent" />

        <Marquee pauseOnHover className="mb-4 [--duration:35s]">
          {firstRow.map((testimonial) => (
            <TestimonialCard
              key={testimonial.name}
              testimonial={testimonial}
            />
          ))}
        </Marquee>

        <Marquee pauseOnHover reverse className="[--duration:35s]">
          {secondRow.map((testimonial) => (
            <TestimonialCard
              key={testimonial.name}
              testimonial={testimonial}
            />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
