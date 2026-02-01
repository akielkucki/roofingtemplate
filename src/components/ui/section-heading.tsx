"use client";

import { cn } from "@/lib/utils";
import { BlurFade } from "@/components/ui/blur-fade";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  align = "center",
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <BlurFade delay={0.1} inView>
      <div
        className={cn(
          "mb-12 lg:mb-16",
          align === "center" && "text-center",
          className,
        )}
      >
        <h2
          className={cn(
            "text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl",
            light ? "text-white" : "text-primary-900",
          )}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={cn(
              "mt-4 max-w-2xl text-lg",
              align === "center" && "mx-auto",
              light ? "text-primary-200" : "text-gray-600",
            )}
          >
            {subtitle}
          </p>
        )}
        <div
          className={cn(
            "mt-4 h-1 w-16",
            align === "center" && "mx-auto",
            light ? "bg-accent" : "bg-primary-500",
          )}
        />
      </div>
    </BlurFade>
  );
}
