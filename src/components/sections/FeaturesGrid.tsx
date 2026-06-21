"use client";

import {
  SectionReveal,
  TextReveal,
  StaggerChildren,
} from "@/components/animations/Reveal";
import { HoverLift } from "@/components/ui/ImageReveal";
import { FEATURES } from "@/lib/constants";

/**
 * Features grid with staggered card entrances and hover lift.
 */
export function FeaturesGrid() {
  return (
    <SectionReveal className="py-32 lg:py-48">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-20">
          <span className="text-xs font-medium tracking-[0.3em] text-accent uppercase">
            Capabilities
          </span>
          <TextReveal
            as="h2"
            className="mt-4 text-heading font-bold tracking-tight text-sand-100"
            splitBy="words"
          >
            Built for the field. Designed for scale.
          </TextReveal>
        </div>

        <StaggerChildren className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <HoverLift key={feature.title}>
              <div className="stagger-item group h-full rounded-2xl border border-sand-400/10 bg-forest-900/30 p-8 transition-colors duration-500 hover:border-accent/20 hover:bg-forest-900/50">
                <span className="text-2xl text-accent">{feature.icon}</span>
                <h3 className="mt-6 text-lg font-semibold text-sand-100">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-sand-400">
                  {feature.description}
                </p>
              </div>
            </HoverLift>
          ))}
        </StaggerChildren>
      </div>
    </SectionReveal>
  );
}
