/**
 * Subtle film grain + vignette overlay for cinematic luxury feel.
 * Pure CSS — zero JS overhead, GPU-friendly.
 */
export function FilmGrain() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[9990] opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[9989]"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(10, 13, 10, 0.45) 100%)",
        }}
      />
    </>
  );
}
