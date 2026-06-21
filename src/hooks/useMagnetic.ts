"use client";

import { useCallback, useRef } from "react";

interface MagneticOptions {
  strength?: number;
  maxDistance?: number;
}

/**
 * Magnetic hover effect — element subtly follows cursor within bounds.
 * Uses GPU-accelerated translate3d transforms only.
 */
export function useMagnetic<T extends HTMLElement = HTMLButtonElement>(
  options: MagneticOptions = {}
) {
  const { strength = 0.35, maxDistance = 80 } = options;
  const ref = useRef<T>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;
      const distance = Math.sqrt(deltaX ** 2 + deltaY ** 2);

      if (distance < maxDistance) {
        const factor = (1 - distance / maxDistance) * strength;
        el.style.transform = `translate3d(${deltaX * factor}px, ${deltaY * factor}px, 0)`;
      }
    },
    [strength, maxDistance]
  );

  const handleMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate3d(0, 0, 0)";
  }, []);

  return { ref, handleMouseMove, handleMouseLeave };
}
