"use client";

import { motion } from "motion/react";
import { DotPattern } from "@/components/ui/dot-pattern";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";
import { Phone, ArrowRight } from "lucide-react";

export function CTABanner() {
  const { cta, contact } = siteConfig;
  const phoneDigits = contact.phone.replace(/[^0-9+]/g, "");

  return (
    <section className="relative overflow-hidden bg-primary-800 py-20 lg:py-24">
      <DotPattern className="text-white/10" cr={1} width={24} height={24} />
      <h1 className={"font-bold text-9xl text-transparent cta-outline bg-clip-text absolute left-0 right-0 mx-auto text-center top-1/2 z-0 opacity-65"}>
        Let's Talk!
      </h1>
      <Container className="relative">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center z-10"
        >
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {cta.headline}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-primary-200">
            {cta.subheadline}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href={cta.buttonLink}>
              <ShimmerButton
                shimmerColor="#38bdf8"
                shimmerSize="0.05em"
                background="rgba(37, 99, 235, 1)"
                borderRadius="0px"
                className="h-14 px-8 text-lg font-semibold"
              >
                <span className="flex items-center gap-2">
                  {cta.buttonText}
                  <ArrowRight size={20} />
                </span>
              </ShimmerButton>
            </a>
            <a href={`tel:${phoneDigits}`}>
              <Button variant="outline" size="lg" className="h-14">
                <Phone size={20} />
                Call {contact.phone}
              </Button>
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
