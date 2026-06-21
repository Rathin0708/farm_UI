"use client";

import { SectionReveal, TextReveal, ParallaxLayer } from "@/components/animations/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { LogoMarquee } from "@/components/ui/LogoMarquee";

/**
 * Final CTA section with gradient glow and partner marquee.
 */
export function CTASection() {
  return (
    <SectionReveal className="relative overflow-hidden py-32 lg:py-48">
      <ParallaxLayer
        speed={0.15}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-[120px]" />
      </ParallaxLayer>

      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
        <TextReveal
          as="h2"
          className="text-heading font-bold tracking-tight text-sand-50"
          splitBy="lines"
        >
          {`See the difference\nfor yourself.`}
        </TextReveal>

        <TextReveal
          as="p"
          className="mx-auto mt-8 max-w-xl text-lg text-sand-400"
          delay={0.2}
          splitBy="lines"
        >
          See what CropTab™ can do — starting with your own acres. We review
          each request to reserve early access for farms that can benefit most.
        </TextReveal>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <MagneticButton data-cursor="link">Request Early Access</MagneticButton>
          <MagneticButton variant="secondary" data-cursor="link">
            Contact Sales
          </MagneticButton>
        </div>
      </div>

      <div className="mt-24">
        <LogoMarquee />
      </div>
    </SectionReveal>
  );
}
