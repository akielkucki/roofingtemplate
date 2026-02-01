"use client";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/ui/service-card";
import { siteConfig } from "@/lib/site-config";

export function Services() {
  return (
    <section id="services" className="bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading
          title="Our Services"
          subtitle={`Comprehensive ${siteConfig.company.tagline.toLowerCase()} solutions for residential and commercial properties. Quality materials, expert installation.`}
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
