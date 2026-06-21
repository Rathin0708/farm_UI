"use client";

import { useLenis } from "@/hooks/useLenis";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

/**
 * Global smooth scroll provider.
 * Disables Lenis when user prefers reduced motion.
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const reducedMotion = usePrefersReducedMotion();
  useLenis(!reducedMotion);

  return <>{children}</>;
}
