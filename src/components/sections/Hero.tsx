"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Star, ShieldCheck, Plus } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import Image from "next/image";

// --- Animation Variants ---

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const floatCard = {
  initial: { y: 0 },
  animate: {
    y: [-8, 8, -8],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

const floatCardDelayed = {
  initial: { y: 0 },
  animate: {
    y: [8, -8, 8],
    transition: {
      duration: 6,
      delay: 1,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export function Hero() {
  const { hero, contact } = siteConfig;

  return (
      <section className="relative min-h-screen w-full overflow-hidden">
        {/* Fixed Background Image */}
        <div className="fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-[url(/hero.png)] bg-cover bg-center bg-no-repeat" />
          {/* Gradient overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-100/90 via-slate-100/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-100/40 via-transparent to-slate-900/90" />
        </div>

        {/* Ambient Glow */}
        <div className="absolute right-1/4 top-20 h-[500px] w-[500px] rounded-full bg-blue-200/30 blur-[100px] pointer-events-none" />

        <Container className="relative z-10 flex min-h-screen flex-col pt-28 pb-40 lg:pt-32">
          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT: Text Content */}
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="lg:col-span-5 flex flex-col items-start justify-start"
            >
              <motion.h1
                  variants={fadeUp}
                  className="font-[family-name:var(--font-space-grotesk)] text-5xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl"
              >
                Superior Roofing <br className="hidden sm:block" /> Solutions
              </motion.h1>

              <motion.p
                  variants={fadeUp}
                  className="mt-6 max-w-md text-base leading-relaxed text-slate-600 sm:text-lg"
              >
                Protect your most valuable investment with our premium roofing
                systems. Weather-resistant, energy-efficient, and backed by
                industry-leading warranties.
              </motion.p>

              <motion.div variants={fadeUp} className="mt-8">
                <Button
                    size="lg"
                    className="h-14 rounded-full bg-[#0066FF] px-8 text-base font-semibold text-white shadow-lg shadow-blue-500/25 hover:bg-[#0052cc] hover:shadow-blue-500/40 transition-all duration-300"
                >
                  Get a Free Estimate
                </Button>
              </motion.div>
            </motion.div>

            {/* RIGHT: Floating Cards */}
            <div className="hidden lg:flex lg:col-span-7 relative h-[300px]">
              {/* Card 1: Warranty (Gold Shield) */}
              <motion.div
                  variants={floatCard}
                  initial="initial"
                  animate="animate"
                  className="absolute left-[10%] top-0 z-20"
              >
                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl bg-white p-5 shadow-[0_8px_30px_-4px_rgba(0,0,0,0.1)]">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-100">
                    <ShieldCheck
                        size={32}
                        className="fill-amber-400 text-amber-500"
                    />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-bold text-slate-900">
                      Lifetime Warranty
                    </p>
                    <p className="text-xs text-slate-500">Protection</p>
                  </div>
                </div>
              </motion.div>

              {/* Card 2: Happy Clients (Avatars) */}
              <motion.div
                  variants={floatCardDelayed}
                  initial="initial"
                  animate="animate"
                  className="absolute right-[5%] top-8 z-10"
              >
                <div className="flex w-[220px] flex-col gap-3 rounded-2xl bg-white p-5 shadow-[0_8px_30px_-4px_rgba(0,0,0,0.1)]">
                  <div className="flex items-center">
                    {/* Avatar Group */}
                    <div className="flex -space-x-2">
                      <div className="h-9 w-9 rounded-full border-2 border-white overflow-hidden">
                        <Image
                            src="https://i.pravatar.cc/100?img=5"
                            alt="User"
                            width={36}
                            height={36}
                            className="rounded-full object-cover"
                        />
                      </div>
                      <div className="h-9 w-9 rounded-full border-2 border-white overflow-hidden">
                        <Image
                            src="https://i.pravatar.cc/100?img=9"
                            alt="User"
                            width={36}
                            height={36}
                            className="rounded-full object-cover"
                        />
                      </div>
                      <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-slate-100 text-slate-500">
                        <Plus size={14} />
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex gap-0.5 mb-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                          <Star
                              key={i}
                              size={12}
                              className="fill-amber-400 text-amber-400"
                          />
                      ))}
                    </div>
                    <p className="text-sm font-bold leading-tight text-slate-900">
                      Happy clients love our
                      <br />
                      Roofing Services!
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Spacer to push stats card down */}
          <div className="flex-1" />

          {/* Bottom Stats Card - Positioned at bottom right */}
          <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
              className="hidden lg:block self-end mr-8 xl:mr-16"
          >
            <div className="rounded-2xl bg-slate-900 px-8 py-6 shadow-2xl">
              <div className="flex items-center gap-8 text-white">
                <div>
                  <h3 className="text-3xl font-bold tracking-tight">2,800+</h3>
                  <p className="text-xs text-slate-400 mt-1">Roofs Installed</p>
                </div>
                <div className="h-12 w-px bg-slate-700" />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-3xl font-bold tracking-tight">4.9</h3>
                    <Star size={22} className="fill-amber-400 text-amber-400" />
                  </div>
                  <p className="text-xs text-slate-400 mt-1">Customer Rating</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Mobile Stats Card */}
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="lg:hidden mt-auto"
          >
            <div className="rounded-2xl bg-slate-900 px-6 py-5 shadow-xl">
              <div className="flex items-center justify-center gap-6 text-white">
                <div className="text-center">
                  <h3 className="text-2xl font-bold">2,800+</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Roofs Installed</p>
                </div>
                <div className="h-10 w-px bg-slate-700" />
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1">
                    <h3 className="text-2xl font-bold">4.9</h3>
                    <Star size={18} className="fill-amber-400 text-amber-400" />
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">Customer Rating</p>
                </div>
              </div>
            </div>
          </motion.div>
        </Container>

        {/* Dark Footer Transition */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-900 to-transparent lg:h-32" />
      </section>
  );
}