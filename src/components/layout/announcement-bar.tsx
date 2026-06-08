"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function AnnouncementBar() {
  return (
    <div className="relative overflow-hidden border-b border-amber-400/20 bg-gradient-to-r from-amber-50 via-[#fff8ed] to-violet-50 text-foreground">
      <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(251,191,36,0.08),transparent)] animate-[shimmer_3s_ease-in-out_infinite]" />
      <div className="container relative flex h-11 items-center justify-center gap-2 text-center text-xs sm:text-[13px]">
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black sm:text-[11px]">
          <Sparkles className="size-3" />
          Hot deal
        </span>
        <span>
          Ưu đãi combo — tiết kiệm đến{" "}
          <span className="font-bold text-amber-700">35%</span> · Kết thúc 30/06
        </span>
        <Link
          href="/combo"
          className="inline-flex items-center gap-1 rounded-full bg-[#111] px-3 py-1 text-[11px] font-semibold text-white transition-opacity hover:opacity-85 sm:text-xs"
        >
          Nhận ưu đãi
          <ArrowRight className="size-3" />
        </Link>
      </div>
    </div>
  );
}