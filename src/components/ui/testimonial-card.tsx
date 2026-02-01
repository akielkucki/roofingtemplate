import { cn } from "@/lib/utils";
import { Star } from "lucide-react";
import type { TestimonialItem } from "@/lib/site-config";

interface TestimonialCardProps {
  testimonial: TestimonialItem;
  className?: string;
}

export function TestimonialCard({
  testimonial,
  className,
}: TestimonialCardProps) {
  return (
    <figure
      className={cn(
        "w-80 shrink-0 border border-gray-200 bg-white p-6 shadow-sm",
        className,
      )}
    >
      <div className="mb-3 flex gap-1">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star
            key={`star-${testimonial.name}-${i}`}
            size={16}
            className="fill-yellow-400 text-yellow-400"
          />
        ))}
      </div>
      <blockquote className="mb-4 text-gray-700 leading-relaxed">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>
      <figcaption>
        <p className="font-semibold text-primary-900">{testimonial.name}</p>
        <p className="text-sm text-gray-500">{testimonial.role}</p>
      </figcaption>
    </figure>
  );
}
