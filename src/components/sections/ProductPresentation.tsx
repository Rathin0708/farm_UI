"use client";

import { useState } from "react";
import {
  SectionReveal,
  TextReveal,
  StaggerChildren,
  ScrollScale,
} from "@/components/animations/Reveal";
import { HoverLift } from "@/components/ui/ImageReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PRODUCTS } from "@/lib/constants";
import { cn } from "@/lib/utils";

/**
 * Product presentation with interactive product selector.
 */
export function ProductPresentation() {
  const [activeProduct, setActiveProduct] = useState(0);
  const product = PRODUCTS[activeProduct];

  return (
    <SectionReveal id="products" className="py-32 lg:py-48">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-20 text-center">
          <span className="text-xs font-medium tracking-[0.3em] text-accent uppercase">
            Products
          </span>
          <TextReveal
            as="h2"
            className="mt-4 text-heading font-bold tracking-tight text-sand-100"
            splitBy="words"
          >
            One system. Every need.
          </TextReveal>
        </div>

        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {PRODUCTS.map((p, i) => (
            <button
              key={p.id}
              data-cursor="link"
              onClick={() => setActiveProduct(i)}
              className={cn(
                "rounded-full px-6 py-3 text-sm font-medium transition-all duration-500",
                activeProduct === i
                  ? "bg-accent text-forest-950"
                  : "border border-sand-400/20 text-sand-400 hover:border-accent/30 hover:text-sand-200"
              )}
            >
              {p.name}
            </button>
          ))}
        </div>

        <ScrollScale from={0.9} to={1}>
          <div className="relative overflow-hidden rounded-3xl border border-sand-400/10 bg-gradient-to-br from-forest-900/80 to-forest-950 p-8 lg:p-16">
            <div
              className="pointer-events-none absolute inset-0 opacity-20 transition-colors duration-700"
              style={{
                background: `radial-gradient(circle at 70% 50%, ${product.color}40, transparent 60%)`,
              }}
            />

            <div className="relative grid items-center gap-12 lg:grid-cols-2">
              <div>
                <span className="text-xs tracking-widest text-sand-500 uppercase">
                  {product.tagline}
                </span>
                <h3 className="mt-4 text-4xl font-bold text-sand-50 lg:text-5xl">
                  {product.name}
                </h3>
                <p className="mt-6 text-lg leading-relaxed text-sand-400">
                  {product.description}
                </p>
                <div className="mt-8">
                  <MagneticButton data-cursor="link">
                    Learn More
                  </MagneticButton>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <div
                  className="relative h-64 w-64 transition-all duration-700 lg:h-80 lg:w-80"
                  style={{ transform: "translate3d(0,0,0)" }}
                >
                  <div
                    className="absolute inset-0 rounded-full blur-3xl transition-colors duration-700"
                    style={{ backgroundColor: `${product.color}30` }}
                  />
                  <div
                    className="relative flex h-full w-full items-center justify-center rounded-3xl border border-sand-400/10 backdrop-blur-sm transition-colors duration-700"
                    style={{
                      background: `linear-gradient(135deg, ${product.color}15, transparent)`,
                    }}
                  >
                    <div
                      className="h-32 w-16 rounded-full shadow-2xl transition-colors duration-700"
                      style={{
                        background: `linear-gradient(to bottom, ${product.color}, ${product.color}88)`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollScale>

        <StaggerChildren className="mt-16 grid gap-6 md:grid-cols-3">
          {PRODUCTS.map((p) => (
            <HoverLift key={p.id}>
              <div className="stagger-item rounded-2xl border border-sand-400/10 bg-forest-900/40 p-6">
                <div
                  className="mb-4 h-1 w-12 rounded-full"
                  style={{ backgroundColor: p.color }}
                />
                <h4 className="font-semibold text-sand-100">{p.name}</h4>
                <p className="mt-2 text-sm text-sand-400">{p.tagline}</p>
              </div>
            </HoverLift>
          ))}
        </StaggerChildren>
      </div>
    </SectionReveal>
  );
}
