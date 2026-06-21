"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionReveal, TextReveal } from "@/components/animations/Reveal";
import { STATS } from "@/lib/constants";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

gsap.registerPlugin(ScrollTrigger);

/**
 * Animated statistics with counter on scroll.
 */
export function Statistics() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!sectionRef.current || reducedMotion) return;

    const counters = sectionRef.current.querySelectorAll(".stat-value");

    counters.forEach((counter) => {
      const target = parseInt(counter.getAttribute("data-value") || "0", 10);
      const suffix = counter.getAttribute("data-suffix") || "";
      const obj = { val: 0 };

      gsap.to(obj, {
        val: target,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: counter,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
        onUpdate: () => {
          counter.textContent = `${Math.round(obj.val)}${suffix}`;
        },
      });
    });
  }, [reducedMotion]);

  return (
    <SectionReveal id="impact" className="py-32 lg:py-48">
      <div ref={sectionRef} className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-20 text-center">
          <TextReveal
            as="h2"
            className="text-heading font-bold tracking-tight text-sand-100"
            splitBy="words"
          >
            Numbers that matter.
          </TextReveal>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="group rounded-2xl border border-sand-400/10 bg-forest-900/30 p-8 text-center transition-colors duration-500 hover:border-accent/20"
            >
              <div
                className="stat-value text-5xl font-bold text-gradient lg:text-6xl"
                data-value={stat.value}
                data-suffix={stat.suffix}
              >
                0{stat.suffix}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-sand-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}
