"use client";

import type { ServiceItem } from "@/lib/site-config";
import { resolveIcon } from "@/lib/icons";
import { motion } from "motion/react";

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = resolveIcon(service.icon);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="group border border-gray-200 bg-white p-8 transition-shadow duration-300 hover:shadow-xl"
    >
      <div className="mb-4 inline-flex h-14 w-14 items-center justify-center bg-primary-50 text-primary-500 transition-colors duration-300 group-hover:bg-primary-500 group-hover:text-white">
        <Icon size={28} strokeWidth={1.5} />
      </div>
      <h3 className="mb-3 text-xl font-bold text-primary-900">
        {service.title}
      </h3>
      <p className="text-gray-600 leading-relaxed">{service.description}</p>
    </motion.div>
  );
}
