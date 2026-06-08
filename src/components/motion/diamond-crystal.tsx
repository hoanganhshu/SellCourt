"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const DiamondCrystalScene = dynamic(
  () =>
    import("./diamond-crystal-scene").then((m) => m.DiamondCrystalScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="size-16 animate-pulse rounded-full bg-violet-300/30 blur-xl" />
      </div>
    ),
  }
);

export function DiamondCrystal() {
  return (
    <div
      className="relative mx-auto w-full max-w-[520px] overflow-visible sm:max-w-[580px]"
      style={{ height: "680px" }}
      aria-hidden
    >
      {/* Soft purple aura */}
      <motion.div
        animate={{ opacity: [0.4, 0.65, 0.4], scale: [0.92, 1.06, 0.92] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-[18%] rounded-full bg-[#a855f7]/30 blur-[70px]"
      />
      <motion.div
        animate={{ opacity: [0.15, 0.35, 0.15] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[12%] left-1/2 size-52 -translate-x-1/2 rounded-full bg-[#c4b5fd]/30 blur-3xl"
      />

      <div className="relative z-10 h-full w-full">
        <DiamondCrystalScene />
      </div>
    </div>
  );
}
