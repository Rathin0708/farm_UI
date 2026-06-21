"use client";

import {
  SectionReveal,
  TextReveal,
  StaggerChildren,
} from "@/components/animations/Reveal";
import { HoverLift } from "@/components/ui/ImageReveal";
import { TESTIMONIALS } from "@/lib/constants";

/**
 * Testimonials section with editorial card layout.
 */
export function Testimonials() {
  return (
    <SectionReveal className="py-32 lg:py-48">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-20 text-center">
          <span className="text-xs font-medium tracking-[0.3em] text-accent uppercase">
            Voices from the Field
          </span>
          <TextReveal
            as="h2"
            className="mt-4 text-heading font-bold tracking-tight text-sand-100"
            splitBy="words"
          >
            Trusted by those who measure results.
          </TextReveal>
        </div>

        <StaggerChildren className="grid gap-8 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <HoverLift key={t.author}>
              <div
                className="stagger-item flex h-full flex-col justify-between rounded-2xl border border-sand-400/10 bg-forest-900/30 p-8"
                data-cursor="view"
              >
                <div>
                  <span className="text-4xl leading-none text-accent/40">
                    &ldquo;
                  </span>
                  <p className="mt-4 text-base leading-relaxed text-sand-300">
                    {t.quote}
                  </p>
                </div>
                <div className="mt-8 border-t border-sand-400/10 pt-6">
                  <p className="font-medium text-sand-100">{t.author}</p>
                  <p className="mt-1 text-xs text-sand-500">{t.role}</p>
                </div>
              </div>
            </HoverLift>
          ))}
        </StaggerChildren>
      </div>
    </SectionReveal>
  );
}
