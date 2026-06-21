"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface SectionDividerProps {
  className?: string;
}

/** Animated gradient line between sections */
export function SectionDivider({ className }: SectionDividerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    gsap.fromTo(
      ref.current,
      { scaleX: 0, opacity: 0 },
      {
        scaleX: 1,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <div className={cn("mx-auto max-w-7xl px-6 lg:px-8", className)}>
      <div
        ref={ref}
        className="h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-accent/30 to-transparent will-change-transform"
      />
    </div>
  );
}
