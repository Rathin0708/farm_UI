"use client";

import { SectionReveal, TextReveal, ParallaxLayer } from "@/components/animations/Reveal";

/**
 * Problem statement — editorial layout with oversized background numeral.
 */
export function ProblemStatement() {
  return (
    <SectionReveal className="relative overflow-hidden py-32 lg:py-48">
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 font-display text-[20rem] font-bold leading-none text-sand-400/[0.03] select-none lg:text-[28rem]"
      >
        35
      </span>

      <ParallaxLayer
        speed={-0.2}
        className="pointer-events-none absolute top-0 right-0 h-[400px] w-[400px] rounded-full bg-earth-700/5 blur-[100px]"
      >
        <div />
      </ParallaxLayer>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="text-xs font-medium tracking-[0.3em] text-accent uppercase">
              The Challenge
            </span>
            <p className="mt-6 font-serif text-sm italic text-sand-500">
              Years without meaningful innovation
            </p>
          </div>

          <div className="lg:col-span-8">
            <TextReveal
              as="h2"
              className="text-heading font-bold tracking-tight text-sand-100"
              splitBy="lines"
            >
              {`Conventional fertilizers waste nutrients,\nemit carbon, and erode trust.`}
            </TextReveal>

            <TextReveal
              as="p"
              className="mt-8 max-w-2xl text-lg leading-relaxed text-sand-400"
              delay={0.3}
              splitBy="lines"
            >
              {`For decades, agriculture has accepted runoff, emissions, and inefficiency as the cost of feeding the world. Farmers deserve better — science they can measure, not promises they can't verify.`}
            </TextReveal>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}
