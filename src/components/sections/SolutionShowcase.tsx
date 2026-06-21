"use client";

import { useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useRef } from "react";
import {
  SectionReveal,
  TextReveal,
  StaggerChildren,
} from "@/components/animations/Reveal";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

const STEPS = [
  {
    step: "01",
    title: "Carbon Capsule Engineering",
    description:
      "Precision-engineered carbon capsules are formulated at the molecular level for maximum nutrient retention.",
    visual: "molecule",
  },
  {
    step: "02",
    title: "Direct Cellular Delivery",
    description:
      "Nutrients penetrate plant cell walls directly — eliminating runoff and maximizing absorption efficiency.",
    visual: "cell",
  },
  {
    step: "03",
    title: "Zero-Emission Production",
    description:
      "Manufactured clean from the start. No offsets, no compliance fees — just measurable environmental impact.",
    visual: "clean",
  },
  {
    step: "04",
    title: "Field-Verified Performance",
    description:
      "Real acreage data from agronomists and researchers validates every claim we make.",
    visual: "field",
  },
] as const;

function StepVisual({ type }: { type: string }) {
  const visuals: Record<string, React.ReactNode> = {
    molecule: (
      <div className="relative flex h-full items-center justify-center">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute rounded-full border border-accent/30"
            style={{
              width: `${120 + i * 60}px`,
              height: `${120 + i * 60}px`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
        <div className="h-16 w-16 rounded-full bg-gradient-to-br from-accent to-sage-600 shadow-glow-accent" />
      </div>
    ),
    cell: (
      <div className="relative flex h-full items-center justify-center">
        <div className="h-40 w-40 rounded-full border-2 border-dashed border-sage-500/40 animate-pulse-slow" />
        <div className="absolute h-6 w-6 rounded-full bg-accent shadow-glow-accent" />
        <div className="absolute h-2 w-2 rounded-full bg-accent-light" style={{ top: "35%", left: "60%" }} />
      </div>
    ),
    clean: (
      <div className="relative flex h-full items-center justify-center">
        <div className="text-center">
          <div className="font-display text-7xl font-bold text-gradient">0</div>
          <p className="mt-2 text-xs tracking-widest text-sand-500 uppercase">Emissions</p>
        </div>
      </div>
    ),
    field: (
      <div className="relative flex h-full items-center justify-center">
        <div className="grid grid-cols-3 gap-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className="h-8 w-8 rounded-sm bg-sage-600/30"
              style={{ opacity: 0.3 + (i % 3) * 0.25 }}
            />
          ))}
        </div>
      </div>
    ),
  };

  return visuals[type] ?? visuals.molecule;
}

/**
 * Interactive solution showcase with crossfading step visuals.
 */
export function SolutionShowcase() {
  const [active, setActive] = useState(0);
  const visualRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (!visualRef.current || reducedMotion) return;

      gsap.fromTo(
        visualRef.current,
        { opacity: 0, scale: 0.92, rotateY: -8 },
        {
          opacity: 1,
          scale: 1,
          rotateY: 0,
          duration: 0.7,
          ease: "power3.out",
        }
      );
    },
    { dependencies: [active, reducedMotion] }
  );

  return (
    <SectionReveal id="technology" className="py-32 lg:py-48">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-20">
          <span className="text-xs font-medium tracking-[0.3em] text-accent uppercase">
            The Solution
          </span>
          <TextReveal
            as="h2"
            className="mt-4 text-heading font-bold tracking-tight text-sand-100"
            splitBy="words"
          >
            Carbon-capsule technology, explained.
          </TextReveal>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <StaggerChildren className="space-y-2">
            {STEPS.map((step, i) => (
              <button
                key={step.step}
                data-cursor="link"
                onClick={() => setActive(i)}
                className={cn(
                  "stagger-item group w-full rounded-2xl border p-6 text-left transition-all duration-500 will-change-transform",
                  active === i
                    ? "border-accent/40 bg-sage-800/25 shadow-glow-sage"
                    : "border-sand-400/10 bg-forest-900/30 hover:border-sand-400/20"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium tracking-widest text-accent">
                    {step.step}
                  </span>
                  <div
                    className={cn(
                      "h-1.5 w-1.5 rounded-full transition-all duration-500",
                      active === i ? "scale-100 bg-accent" : "scale-0 bg-transparent"
                    )}
                  />
                </div>
                <h3 className="mt-2 text-lg font-semibold text-sand-100">
                  {step.title}
                </h3>
                <p
                  className={cn(
                    "mt-2 text-sm leading-relaxed text-sand-400 transition-all duration-500",
                    active === i
                      ? "max-h-24 opacity-100"
                      : "max-h-0 overflow-hidden opacity-0"
                  )}
                >
                  {step.description}
                </p>
              </button>
            ))}
          </StaggerChildren>

          <ImageReveal className="relative aspect-square overflow-hidden rounded-3xl border border-sand-400/10">
            <div
              ref={visualRef}
              key={active}
              className="relative h-full w-full bg-gradient-to-br from-sage-800/30 via-forest-900 to-earth-800/20 will-change-transform"
            >
              <StepVisual type={STEPS[active].visual} />

              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-sand-400/10 bg-forest-950/70 p-5 backdrop-blur-xl">
                <p className="text-sm leading-relaxed text-sand-300">
                  {STEPS[active].description}
                </p>
              </div>
            </div>
          </ImageReveal>
        </div>
      </div>
    </SectionReveal>
  );
}
