"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

gsap.registerPlugin(ScrollTrigger);

interface TextRevealProps {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  stagger?: number;
  splitBy?: "lines" | "words";
}

/**
 * Scroll-triggered text reveal — lines or words animate upward into view.
 * GPU-accelerated via translate3d + opacity only.
 */
export function TextReveal({
  children,
  className,
  as: Tag = "p",
  delay = 0,
  stagger = 0.08,
  splitBy = "lines",
}: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (!containerRef.current || reducedMotion) return;

      const items = containerRef.current.querySelectorAll(".reveal-item");

      gsap.set(items, { y: "110%", opacity: 0 });

      gsap.to(items, {
        y: "0%",
        opacity: 1,
        duration: 1,
        stagger,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: containerRef, dependencies: [reducedMotion] }
  );

  const parts =
    splitBy === "lines"
      ? children.split("\n")
      : children.split(" ");

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {parts.map((part, i) => (
          <span key={i} className="block overflow-hidden">
            <span className="reveal-item inline-block will-change-transform">
              {part}
              {splitBy === "words" && i < parts.length - 1 ? "\u00A0" : ""}
            </span>
          </span>
        ))}
      </Tag>
    </div>
  );
}

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  delay?: number;
}

/** Fade + scale section entrance on scroll */
export function SectionReveal({
  children,
  className,
  id,
  delay = 0,
}: SectionRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!ref.current || reducedMotion) return;

    const el = ref.current;

    gsap.fromTo(
      el,
      { opacity: 0, scale: 0.96, y: 40 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.2,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, [delay, reducedMotion]);

  return (
    <section
      ref={ref}
      id={id}
      className={cn("will-change-transform", className)}
    >
      {children}
    </section>
  );
}

interface StaggerChildrenProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  childSelector?: string;
}

/** Staggered entrance for child elements (cards, list items) */
export function StaggerChildren({
  children,
  className,
  stagger = 0.12,
  childSelector = ".stagger-item",
}: StaggerChildrenProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (!ref.current || reducedMotion) return;

      const items = ref.current.querySelectorAll(childSelector);

      gsap.fromTo(
        items,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    },
    { scope: ref, dependencies: [reducedMotion, stagger] }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface ParallaxLayerProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}

/** Scroll-driven parallax background movement */
export function ParallaxLayer({
  children,
  className,
  speed = 0.3,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!ref.current || reducedMotion) return;

    gsap.to(ref.current, {
      y: () => speed * 100,
      ease: "none",
      scrollTrigger: {
        trigger: ref.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  }, [speed, reducedMotion]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}

interface ScrollScaleProps {
  children: React.ReactNode;
  className?: string;
  from?: number;
  to?: number;
}

/** Scale transform tied to scroll position */
export function ScrollScale({
  children,
  className,
  from = 0.85,
  to = 1,
}: ScrollScaleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!ref.current || reducedMotion) return;

    gsap.fromTo(
      ref.current,
      { scale: from },
      {
        scale: to,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "center center",
          scrub: 1,
        },
      }
    );
  }, [from, to, reducedMotion]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}

interface ScrollPinProps {
  children: React.ReactNode;
  className?: string;
  pinDuration?: string;
}

/** Pin section during scroll for storytelling sequences */
export function ScrollPin({
  children,
  className,
  pinDuration = "200%",
}: ScrollPinProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!ref.current || reducedMotion) return;

    ScrollTrigger.create({
      trigger: ref.current,
      start: "top top",
      end: `+=${pinDuration}`,
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
    });
  }, [pinDuration, reducedMotion]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
