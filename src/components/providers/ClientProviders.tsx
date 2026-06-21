"use client";

import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Preloader } from "@/components/ui/Preloader";
import { FilmGrain } from "@/components/ui/FilmGrain";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

/**
 * Client-side providers: preloader, smooth scroll, cursor, film grain.
 */
export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScrollProvider>
      <Preloader />
      <FilmGrain />
      <ScrollProgress />
      <CustomCursor />
      {children}
    </SmoothScrollProvider>
  );
}
