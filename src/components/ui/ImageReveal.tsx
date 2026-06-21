"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

gsap.registerPlugin(ScrollTrigger);

interface ImageRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: "left" | "right" | "up";
}

/**
 * Smooth image reveal with clip-path mask animation.
 */
export function ImageReveal({
  children,
  className,
  direction = "up",
}: ImageRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const clipPaths = {
    left: { from: "inset(0 100% 0 0)", to: "inset(0 0% 0 0)" },
    right: { from: "inset(0 0 0 100%)", to: "inset(0 0 0 0%)" },
    up: { from: "inset(100% 0 0 0)", to: "inset(0% 0 0 0)" },
  };

  useEffect(() => {
    if (!containerRef.current || reducedMotion) return;

    const el = containerRef.current;
    const { from, to } = clipPaths[direction];

    gsap.fromTo(
      el,
      { clipPath: from },
      {
        clipPath: to,
        duration: 1.4,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, [direction, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className={cn("overflow-hidden will-change-[clip-path]", className)}
    >
      {children}
    </div>
  );
}

interface HoverLiftProps {
  children: React.ReactNode;
  className?: string;
  lift?: number;
}

/** Card hover lift with subtle shadow expansion */
export function HoverLift({
  children,
  className,
  lift = -8,
}: HoverLiftProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onEnter = () => {
      gsap.to(el, {
        y: lift,
        scale: 1.02,
        duration: 0.4,
        ease: "power2.out",
      });
    };

    const onLeave = () => {
      gsap.to(el, {
        y: 0,
        scale: 1,
        duration: 0.5,
        ease: "power2.out",
      });
    };

    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [lift]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
