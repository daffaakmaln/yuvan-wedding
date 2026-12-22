"use client";

import { motion } from "motion/react";
import React from "react";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "zoom" | "none";
  className?: string;
}

export default function RevealOnScroll({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: RevealProps) {
  const getInitial = () => {
    const base = { opacity: 0, scale: 0.88, filter: "blur(4px)" };
    switch (direction) {
      case "down":
        return { ...base, y: -16 };
      case "left":
        return { ...base, x: -18 };
      case "right":
        return { ...base, x: 18 };
      case "zoom":
        return { ...base, scale: 0.84 };
      case "none":
        return { opacity: 0, scale: 0.88, filter: "blur(4px)" };
      case "up":
      default:
        return { ...base, y: 18 };
    }
  };

  return (
    <motion.div
      initial={getInitial()}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
      }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 1.5,
        delay: Math.min(delay, 0.8),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
