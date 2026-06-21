"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextReveal } from "@/components/animations/Reveal";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const STORY_FRAMES = [
  {
    label: "The Soil",
    text: "Every harvest begins beneath the surface — in soil chemistry, microbial health, and nutrient availability.",
  },
  {
    label: "The Science",
    text: "Carbon-capsule technology bridges physics, biology, and agriculture into one measurable system.",
  },
  {
    label: "The Field",
    text: "From lab to acre, performance is verified by agronomists who demand data — not marketing.",
  },
  {
    label: "The Future",
    text: "Emissions-free fertilizer isn't speculative. It's practical, scalable, and ready for the real world.",
  },
] as const;

/**
 * Pinned scroll storytelling with animated progress indicators.
 */
export function Storytelling() {
  const containerRef = useRef<HTMLDivElement>(null);
  const framesRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!containerRef.current || !framesRef.current || reducedMotion) return;

    const frames = framesRef.current.querySelectorAll(".story-frame");
    const dots = progressRef.current?.querySelectorAll(".story-dot");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=400%",
        pin: true,
        scrub: 1,
        anticipatePin: 1,
      },
    });

    frames.forEach((frame, i) => {
      if (i === 0) return;

      tl.fromTo(
        frame,
        { opacity: 0, y: 80, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 1 },
        i
      );

      if (i > 0) {
        tl.to(
          frames[i - 1],
          { opacity: 0, y: -50, scale: 0.98, duration: 0.6 },
          i
        );
      }

      if (dots?.[i]) {
        tl.to(
          dots[i],
          { scaleX: 1, backgroundColor: "rgba(212, 168, 83, 0.8)", duration: 0.3 },
          i
        );
        if (i > 0 && dots[i - 1]) {
          tl.to(
            dots[i - 1],
            { scaleX: 1, backgroundColor: "rgba(212, 168, 83, 0.3)", duration: 0.3 },
            i
          );
        }
      }
    });
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <section id="stories" className="py-32 lg:py-48">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {STORY_FRAMES.map((frame) => (
            <div key={frame.label} className="mb-16">
              <span className="text-xs tracking-widest text-accent uppercase">
                {frame.label}
              </span>
              <p className="mt-4 text-2xl text-sand-200">{frame.text}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="stories"
      ref={containerRef}
      className="relative min-h-screen"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-sage-800/5 to-transparent" />

      <div className="flex h-screen items-center">
        <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-8">
          <TextReveal
            as="h2"
            className="mb-20 text-sm font-medium tracking-[0.3em] text-accent uppercase"
            splitBy="words"
          >
            Our Story
          </TextReveal>

          <div ref={framesRef} className="relative h-[320px] lg:h-[360px]">
            {STORY_FRAMES.map((frame, i) => (
              <div
                key={frame.label}
                className="story-frame absolute inset-0 flex flex-col justify-center"
                style={{ opacity: i === 0 ? 1 : 0 }}
              >
                <span className="font-serif text-sm italic tracking-wide text-sand-500">
                  {frame.label}
                </span>
                <p className="mt-8 max-w-4xl font-display text-3xl leading-snug font-medium text-sand-100 lg:text-5xl lg:leading-tight">
                  {frame.text}
                </p>
              </div>
            ))}
          </div>

          <div
            ref={progressRef}
            className="absolute bottom-12 left-6 flex gap-3 lg:left-8"
          >
            {STORY_FRAMES.map((frame, i) => (
              <div key={frame.label} className="flex flex-col items-center gap-2">
                <div
                  className={cn(
                    "story-dot h-0.5 w-12 origin-left scale-x-0 rounded-full bg-sand-400/20 will-change-transform",
                    i === 0 && "scale-x-100 bg-accent/80"
                  )}
                />
                <span className="text-[9px] tracking-widest text-sand-600 uppercase">
                  {frame.label.split(" ")[1]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
