"use client";

import { cn } from "@/lib/utils";

export function BorderGlow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("group/glow relative", className)}>
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-[1px] rounded-[inherit] opacity-60 transition-opacity duration-700 group-hover/glow:opacity-100"
        style={{
          background:
            "linear-gradient(135deg, oklch(1 0 0 / 20%), oklch(0.55 0.15 265 / 35%), oklch(0.45 0.12 265 / 20%), oklch(1 0 0 / 10%))",
          backgroundSize: "300% 300%",
          animation: "border-shimmer 8s ease infinite",
        }}
      />
      <div className="relative rounded-[inherit]">{children}</div>
    </div>
  );
}
