"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FloatingElementProps {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  y?: number;
}

export function FloatingElement({
  children,
  className,
  duration = 6,
  delay = 0,
  y = 8,
}: FloatingElementProps) {
  return (
    <motion.div
      animate={{
        y: [-y / 2, y / 2, -y / 2],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
