"use client";

import { Award, RefreshCw, Shield } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

const items = [
  { icon: Shield, label: "SSL bảo mật" },
  { icon: RefreshCw, label: "Hoàn tiền 7 ngày" },
  { icon: Award, label: "Chứng chỉ" },
];

const partners = ["Vingroup", "FPT", "Tiki", "Grab", "Shopee"];

export function TrustBar() {
  return (
    <Reveal delay={0.28}>
      <div className="mt-10 flex flex-col items-center gap-8">
        <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-border/60 bg-background/60 p-1.5 shadow-sm backdrop-blur-sm">
          {items.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm text-muted-foreground"
            >
              <Icon className="size-3.5 text-foreground/45" strokeWidth={1.75} />
              <span className="font-medium">{label}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
          {partners.map((name) => (
            <span
              key={name}
              className="text-[13px] font-medium tracking-tight text-muted-foreground/40"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
