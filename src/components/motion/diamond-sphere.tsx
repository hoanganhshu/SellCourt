"use client";

import { motion } from "framer-motion";

export function DiamondSphere() {
  return (
    <div className="relative flex items-center justify-center" aria-hidden>
      {/* Ground shadow */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.5, 0.35] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 h-8 w-40 rounded-[100%] bg-[#7c5cff]/25 blur-xl"
      />

      {/* Ambient glow */}
      <div className="absolute size-72 rounded-full bg-gradient-to-br from-violet-300/40 via-cyan-200/20 to-fuchsia-300/30 blur-3xl" />

      {/* Rotating crystal */}
      <motion.div
        animate={{ rotateY: 360, rotateX: [12, 18, 12] }}
        transition={{
          rotateY: { duration: 18, repeat: Infinity, ease: "linear" },
          rotateX: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        }}
        className="relative size-52 [transform-style:preserve-3d] sm:size-64"
        style={{ perspective: "800px" }}
      >
        {/* Core gem */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white via-violet-100 to-cyan-100 shadow-[inset_0_0_40px_#ffffff80,0_0_60px_#a78bfa55,0_20px_50px_#6366f144]" />

        {/* Facet rings */}
        {[0, 45, 90, 135].map((deg) => (
          <div
            key={deg}
            className="absolute inset-2 rounded-full border border-white/60"
            style={{
              transform: `rotateZ(${deg}deg) rotateX(72deg)`,
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(167,139,250,0.15) 50%, rgba(34,211,238,0.2) 100%)",
              boxShadow: "inset 0 0 20px rgba(255,255,255,0.5)",
            }}
          />
        ))}

        {/* Highlight shards */}
        <motion.div
          animate={{ opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute left-6 top-8 size-16 rotate-12 bg-gradient-to-br from-white/90 to-transparent blur-[1px]"
          style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
        />
        <motion.div
          animate={{ opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
          className="absolute bottom-10 right-8 size-10 -rotate-12 bg-gradient-to-tl from-cyan-200/80 to-transparent"
          style={{ clipPath: "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)" }}
        />

        {/* Outer prism ring */}
        <motion.div
          animate={{ rotateZ: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-4 rounded-full border border-violet-300/30"
          style={{
            background:
              "conic-gradient(from 0deg, transparent, rgba(167,139,250,0.25), transparent, rgba(34,211,238,0.2), transparent)",
          }}
        />
      </motion.div>

      {/* Sparkles */}
      {[
        { top: "12%", left: "18%", delay: 0 },
        { top: "22%", right: "12%", delay: 0.8 },
        { bottom: "28%", left: "8%", delay: 1.4 },
      ].map((pos, i) => (
        <motion.span
          key={i}
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: pos.delay }}
          className="absolute size-1.5 rounded-full bg-white shadow-[0_0_8px_#fff]"
          style={pos}
        />
      ))}
    </div>
  );
}
