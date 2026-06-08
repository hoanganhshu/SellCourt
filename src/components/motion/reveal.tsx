"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface RevealProps extends HTMLMotionProps<"div"> {
  delay?: number;
  duration?: number;
  y?: number;
  blur?: string;
}

export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.7,
  y = 20,
  blur = "10px",
  ...props
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: `blur(${blur})` }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{
        duration,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
