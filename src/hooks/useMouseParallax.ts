"use client";

import { useEffect, useRef } from "react";

interface ParallaxOptions {
  intensity?: number;
  enabled?: boolean;
}

/**
 * Subtle mouse-driven parallax using requestAnimationFrame.
 * Applies translate3d to the target element for GPU acceleration.
 */
export function useMouseParallax<T extends HTMLElement = HTMLDivElement>(
  options: ParallaxOptions = {}
) {
  const { intensity = 20, enabled = true } = options;
  const ref = useRef<T>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const rafId = useRef<number>(0);

  useEffect(() => {
    if (!enabled) return;

    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      target.current = { x: nx * intensity, y: ny * intensity };
    };

    const animate = () => {
      current.current.x += (target.current.x - current.current.x) * 0.08;
      current.current.y += (target.current.y - current.current.y) * 0.08;
      el.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0)`;
      rafId.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId.current);
    };
  }, [enabled, intensity]);

  return ref;
}
