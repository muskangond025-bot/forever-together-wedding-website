"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  /** Optional delay in seconds for staggered entrance animations */
  delay?: number;
  /** Vertical slide distance in pixels */
  yOffset?: number;
}

/**
 * Reusable scroll-reveal wrapper using Framer Motion.
 * Gently fades and lifts content as it enters the viewport once.
 */
export function Reveal({
  children,
  delay = 0,
  yOffset = 20,
  className,
  ...props
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
