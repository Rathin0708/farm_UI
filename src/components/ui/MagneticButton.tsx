"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useMagnetic } from "@/hooks/useMagnetic";
import { useIsMobile } from "@/hooks/useMediaQuery";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface MagneticButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  magnetic?: boolean;
  children: React.ReactNode;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-forest-950 hover:bg-accent-light shadow-glow-accent",
  secondary:
    "border border-sand-400/30 text-sand-100 hover:border-accent/50 hover:text-accent backdrop-blur-sm",
  ghost: "text-sand-300 hover:text-accent",
};

/**
 * Premium CTA button with magnetic hover interaction.
 * Uses translate3d for GPU-accelerated movement.
 */
export function MagneticButton({
  variant = "primary",
  magnetic = true,
  children,
  className,
  ...props
}: MagneticButtonProps) {
  const isMobile = useIsMobile();
  const { ref, handleMouseMove, handleMouseLeave } =
    useMagnetic<HTMLButtonElement>({ strength: 0.4 });

  return (
    <motion.button
      ref={ref}
      onMouseMove={magnetic && !isMobile ? handleMouseMove : undefined}
      onMouseLeave={magnetic && !isMobile ? handleMouseLeave : undefined}
      whileHover={{ scale: isMobile ? 1 : 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-medium tracking-wide transition-colors duration-300 will-change-transform",
        variants[variant],
        className
      )}
      {...(props as object)}
    >
      <span className="relative z-10">{children}</span>
      <span className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-r from-accent/20 to-sage-500/20" />
    </motion.button>
  );
}
