"use client";

import {
  SectionReveal,
  TextReveal,
  StaggerChildren,
} from "@/components/animations/Reveal";
import { HoverLift } from "@/components/ui/ImageReveal";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { BLOG_POSTS } from "@/lib/constants";

/**
 * Blog preview cards with image reveal masks.
 */
export function BlogPreview() {
  return (
    <SectionReveal id="insights" className="py-32 lg:py-48">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-20 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-medium tracking-[0.3em] text-accent uppercase">
              Insights
            </span>
            <TextReveal
              as="h2"
              className="mt-4 text-heading font-bold tracking-tight text-sand-100"
              splitBy="words"
            >
              From the lab and the field.
            </TextReveal>
          </div>
          <a
            href="#"
            data-cursor="link"
            className="text-sm text-accent transition-colors hover:text-accent-light"
          >
            View all articles →
          </a>
        </div>

        <StaggerChildren className="grid gap-8 md:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <HoverLift key={post.title}>
              <article className="stagger-item group cursor-pointer" data-cursor="view">
                <ImageReveal className="aspect-[4/3] overflow-hidden rounded-2xl">
                  <div className="h-full w-full bg-gradient-to-br from-sage-800/40 via-forest-900 to-earth-800/30 transition-transform duration-700 group-hover:scale-105" />
                </ImageReveal>
                <div className="mt-6">
                  <div className="flex items-center gap-3 text-xs text-sand-500">
                    <span className="text-accent">{post.category}</span>
                    <span>·</span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-sand-100 transition-colors group-hover:text-accent">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-sand-400">
                    {post.excerpt}
                  </p>
                </div>
              </article>
            </HoverLift>
          ))}
        </StaggerChildren>
      </div>
    </SectionReveal>
  );
}
