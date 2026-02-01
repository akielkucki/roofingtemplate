"use client";

import { motion } from "motion/react";
import { BlurFade } from "@/components/ui/blur-fade";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

const inputClasses =
  "w-full border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 transition-colors";

export function Contact() {
  const { contact, services } = siteConfig;
  const phoneDigits = contact.phone.replace(/[^0-9+]/g, "");

  return (
    <section id="contact" className="bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading
          title="Contact Us"
          subtitle="Get in touch for a free estimate or to learn more about our services."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Contact form */}
          <BlurFade delay={0.1} inView>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-sm font-medium text-gray-700"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-medium text-gray-700"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    className={inputClasses}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1.5 block text-sm font-medium text-gray-700"
                  >
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="(555) 000-0000"
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label
                    htmlFor="service"
                    className="mb-1.5 block text-sm font-medium text-gray-700"
                  >
                    Service Needed
                  </label>
                  <select id="service" className={inputClasses}>
                    <option value="">Select a service</option>
                    {services.map((s) => (
                      <option key={s.title} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-gray-700"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Tell us about your project..."
                  className={inputClasses}
                />
              </div>

              <Button
                variant="primary"
                size="lg"
                type="submit"
                className="w-full sm:w-auto"
              >
                <Send size={18} />
                Send Message
              </Button>
            </form>
          </BlurFade>

          {/* Contact info */}
          <BlurFade delay={0.3} inView>
            <div className="space-y-8">
              <div>
                <h3 className="mb-6 text-xl font-bold text-primary-900">
                  Get In Touch
                </h3>
                <p className="text-gray-600 leading-relaxed mb-8">
                  Ready to start your project? Reach out to us and a member of
                  our team will get back to you within 24 hours.
                </p>
              </div>

              <div className="space-y-6">
                <motion.div
                  whileHover={{ x: 4 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-primary-50 text-primary-500">
                    <Phone size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-primary-900">Phone</p>
                    <a
                      href={`tel:${phoneDigits}`}
                      className="text-gray-600 hover:text-primary-500 transition-colors"
                    >
                      {contact.phone}
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 4 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-primary-50 text-primary-500">
                    <Mail size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-primary-900">Email</p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-gray-600 hover:text-primary-500 transition-colors"
                    >
                      {contact.email}
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 4 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-primary-50 text-primary-500">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-primary-900">Address</p>
                    <p className="text-gray-600">{contact.address.full}</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 4 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-primary-50 text-primary-500">
                    <Clock size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-primary-900">
                      Business Hours
                    </p>
                    <p className="text-gray-600">{contact.hours}</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </BlurFade>
        </div>
      </Container>
    </section>
  );
}
