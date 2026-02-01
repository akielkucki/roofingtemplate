"use client";

import { NumberTicker } from "@/components/ui/number-ticker";
import { Container } from "@/components/ui/container";
import { BlurFade } from "@/components/ui/blur-fade";
import { siteConfig } from "@/lib/site-config";

export function StatsBar() {
  const { company } = siteConfig;

  const stats = [
    { value: company.yearsExperience, suffix: "+", label: "Years Experience" },
    { value: company.projectsCompleted, suffix: "+", label: "Projects Completed" },
    { value: company.fiveStarReviews, suffix: "+", label: "5-Star Reviews" },
    { value: company.warrantyYears, label: "Year Warranty" },
  ];

  return (
    <section className="bg-primary-500 py-12 lg:py-16">
      <Container>
        <BlurFade inView delay={0.1}>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:divide-x md:divide-white/20">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold text-white lg:text-5xl">
                  <NumberTicker value={stat.value} className="text-white" />
                  {stat.suffix && (
                    <span className="text-white">{stat.suffix}</span>
                  )}
                </div>
                <p className="mt-2 text-sm font-medium uppercase tracking-wider text-primary-100">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </BlurFade>
      </Container>
    </section>
  );
}
