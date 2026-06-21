"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useMouseParallax } from "@/hooks/useMouseParallax";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { SITE } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

const FloatingProduct = dynamic(
  () =>
    import("@/components/three/FloatingProduct").then((m) => m.FloatingProduct),
  { ssr: false, loading: () => <div className="h-full w-full animate-pulse rounded-3xl bg-forest-900/50" /> }
);

const ParticleField = dynamic(
  () =>
    import("@/components/three/ParticleField").then((m) => m.ParticleField),
  { ssr: false, loading: () => null }
);

/**
 * Full-screen cinematic hero with scroll-linked parallax exit.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const gradientRef = useMouseParallax<HTMLDivElement>({ intensity: 40 });
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!contentRef.current || reducedMotion) return;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      ".hero-line",
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.4, stagger: 0.18 }
    )
      .fromTo(
        ".hero-sub",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1 },
        "-=0.7"
      )
      .fromTo(
        ".hero-cta",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.12 },
        "-=0.6"
      )
      .fromTo(
        ".hero-product",
        { opacity: 0, scale: 0.75, y: 60 },
        { opacity: 1, scale: 1, y: 0, duration: 1.8 },
        "-=1.2"
      );
  }, [reducedMotion]);

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current || reducedMotion) return;

    gsap.to(contentRef.current, {
      y: -80,
      opacity: 0.3,
      scale: 0.92,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });

    gsap.to(".hero-product", {
      y: -120,
      scale: 1.08,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <div
        ref={gradientRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <div className="absolute top-1/4 left-1/4 h-[700px] w-[700px] rounded-full bg-sage-600/12 blur-[140px]" />
        <div className="absolute right-1/4 bottom-1/4 h-[550px] w-[550px] rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-earth-600/12 blur-[90px]" />
      </div>

      <ParticleField className="pointer-events-none absolute inset-0 z-0 opacity-70" />

      <div
        ref={contentRef}
        className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 px-6 pt-32 pb-20 will-change-transform lg:grid-cols-2 lg:gap-16 lg:px-8 lg:pt-0"
      >
        <div>
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.6em" }}
            animate={{ opacity: 1, letterSpacing: "0.3em" }}
            transition={{ delay: 0.3, duration: 1.2 }}
            className="hero-line mb-6 inline-block text-xs font-medium tracking-[0.3em] text-accent uppercase"
          >
            AgriTech · Reinvented
          </motion.span>

          <h1 className="text-display font-bold tracking-tight text-sand-50">
            <span className="hero-line block overflow-hidden">
              <span className="inline-block">Fertilizer,</span>
            </span>
            <span className="hero-line block overflow-hidden">
              <span className="inline-block text-gradient">Reinvented.</span>
            </span>
          </h1>

          <p className="hero-sub mt-8 max-w-lg text-lg leading-relaxed text-sand-400">
            {SITE.description} The first major innovation in fertilizers in over
            35 years.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <div className="hero-cta">
              <MagneticButton data-cursor="link">
                Explore CropTab™
              </MagneticButton>
            </div>
            <div className="hero-cta">
              <MagneticButton variant="secondary" data-cursor="link">
                Watch the Science
              </MagneticButton>
            </div>
          </div>
        </div>

        <div className="hero-product relative h-[420px] will-change-transform lg:h-[640px]">
          <div className="absolute inset-0 rounded-full bg-accent/5 blur-[80px]" />
          <FloatingProduct className="relative h-full w-full" />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-3">
          <span className="text-[10px] tracking-[0.25em] text-sand-500 uppercase">
            Scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 10, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="h-10 w-px bg-gradient-to-b from-accent/80 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
}
