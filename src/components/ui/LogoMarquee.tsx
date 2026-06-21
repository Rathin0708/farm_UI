"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";
import { PARTNER_LOGOS } from "@/lib/constants";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

interface LogoMarqueeProps {
  className?: string;
  speed?: number;
}

/**
 * Infinite horizontal logo marquee.
 * GPU-accelerated via translate3d animation.
 */
export function LogoMarquee({ className, speed = 30 }: LogoMarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!trackRef.current || reducedMotion) return;

    const track = trackRef.current;
    const width = track.scrollWidth / 2;

    const tween = gsap.to(track, {
      x: -width,
      duration: speed,
      ease: "none",
      repeat: -1,
    });

    return () => {
      tween.kill();
    };
  }, [speed, reducedMotion]);

  const logos = [...PARTNER_LOGOS, ...PARTNER_LOGOS];

  return (
    <div className={cn("overflow-hidden", className)}>
      <div
        ref={trackRef}
        className="flex w-max items-center gap-16 will-change-transform"
      >
        {logos.map((logo, i) => (
          <span
            key={`${logo}-${i}`}
            className="whitespace-nowrap text-sm font-medium tracking-widest text-sand-500/40 uppercase"
          >
            {logo}
          </span>
        ))}
      </div>
    </div>
  );
}
