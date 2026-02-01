"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const phoneDigits = siteConfig.contact.phone.replace(/[^0-9+]/g, "");

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-primary-900/95 backdrop-blur-sm shadow-lg"
          : "bg-transparent",
      )}
    >
      <Container>
        <nav className="flex h-20 items-center justify-between">
          {/* Logo */}
          <a href="#home" className="text-xl font-bold text-white tracking-tight">
            {siteConfig.company.fullName}
          </a>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {siteConfig.navigation.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/80 hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a href={`tel:${phoneDigits}`}>
              <Button variant="outline" size="sm">
                <Phone size={16} />
                {siteConfig.contact.phone}
              </Button>
            </a>
            <a href="#contact">
              <Button variant="primary" size="sm">
                Free Estimate
              </Button>
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="lg:hidden text-white p-2"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </nav>
      </Container>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60"
              onClick={() => setMobileOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 right-0 z-50 h-full w-80 max-w-[85vw] bg-primary-900 shadow-2xl"
            >
              <div className="flex h-20 items-center justify-between px-6">
                <span className="text-xl font-bold text-white">
                  {siteConfig.company.fullName}
                </span>
                <button
                  type="button"
                  className="text-white p-2"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex flex-col px-6 py-4 gap-1">
                {siteConfig.navigation.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-3 text-lg font-medium text-white/80 hover:text-accent transition-colors border-b border-white/10"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="px-6 pt-4 flex flex-col gap-3">
                <a href={`tel:${phoneDigits}`}>
                  <Button variant="outline" size="md" className="w-full">
                    <Phone size={16} />
                    {siteConfig.contact.phone}
                  </Button>
                </a>
                <a href="#contact" onClick={() => setMobileOpen(false)}>
                  <Button variant="primary" size="md" className="w-full">
                    Free Estimate
                  </Button>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
