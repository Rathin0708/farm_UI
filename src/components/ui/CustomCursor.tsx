"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";
import { useIsMobile, usePrefersReducedMotion } from "@/hooks/useMediaQuery";

type CursorVariant = "default" | "view" | "link";

const LABELS: Record<CursorVariant, string | null> = {
  default: null,
  link: null,
  view: "View",
};

/**
 * Custom cursor with smooth follow, contextual scaling, and view label.
 */
export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [variant, setVariant] = useState<CursorVariant>("default");
  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (isMobile || reducedMotion) return;

    const cursor = cursorRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!cursor || !ring) return;

    const pos = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.12;
      pos.y += (target.y - pos.y) * 0.12;
      gsap.set(cursor, { x: pos.x, y: pos.y, xPercent: -50, yPercent: -50 });
      gsap.set(ring, { x: pos.x, y: pos.y, xPercent: -50, yPercent: -50 });
      if (label) {
        gsap.set(label, { x: pos.x, y: pos.y, xPercent: -50, yPercent: -50 });
      }
    };

    gsap.ticker.add(tick);

    const interactiveSelectors = "a, button, [data-cursor]";

    const onEnter = (e: Event) => {
      const el = e.target as HTMLElement;
      const cursorType = el.dataset.cursor as CursorVariant | undefined;
      setVariant(cursorType || "link");
    };
    const onLeave = () => setVariant("default");

    const bind = () => {
      document.querySelectorAll(interactiveSelectors).forEach((el) => {
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
      });
    };

    bind();
    const observer = new MutationObserver(bind);
    observer.observe(document.body, { childList: true, subtree: true });

    document.body.classList.add("custom-cursor-active");

    return () => {
      gsap.ticker.remove(tick);
      observer.disconnect();
      document.body.classList.remove("custom-cursor-active");
      document.querySelectorAll(interactiveSelectors).forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, [isMobile, reducedMotion]);

  if (isMobile || reducedMotion) return null;

  const sizes = {
    default: "h-1.5 w-1.5",
    link: "h-2.5 w-2.5",
    view: "h-3 w-3",
  };

  const ringSizes = {
    default: "h-10 w-10",
    link: "h-14 w-14",
    view: "h-24 w-24",
  };

  const label = LABELS[variant];

  return (
    <>
      <div
        ref={cursorRef}
        className={cn(
          "pointer-events-none fixed left-0 top-0 z-[9999] rounded-full bg-accent mix-blend-difference transition-[width,height] duration-500 ease-out",
          sizes[variant]
        )}
      />
      <div
        ref={ringRef}
        className={cn(
          "pointer-events-none fixed left-0 top-0 z-[9998] rounded-full border border-accent/30 transition-[width,height,border-color] duration-500 ease-out",
          ringSizes[variant],
          variant === "view" && "border-accent/50 bg-accent/5"
        )}
      />
      {label && (
        <span
          ref={labelRef}
          className="pointer-events-none fixed left-0 top-0 z-[9997] mt-14 text-[9px] font-medium tracking-[0.25em] text-accent uppercase"
        >
          {label}
        </span>
      )}
    </>
  );
}
