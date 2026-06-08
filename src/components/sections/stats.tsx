"use client";

import { CountUp } from "@/components/motion/count-up";
import { BlurFade } from "@/components/motion/blur-fade";

const stats = [
  { value: 40000, suffix: "+", label: "Học viên" },
  { value: 120, suffix: "+", label: "Khóa học" },
  { value: 4.8, suffix: "/5", label: "Đánh giá TB", decimals: 1 },
  { value: 98, suffix: "%", label: "Hài lòng" },
];

export function Stats() {
  return (
    <section className="bg-[#fbfaf7] py-8">
      <BlurFade>
        <div className="container">
          <div className="rounded-[1.5rem] border border-black/[0.06] bg-white px-6 py-8 shadow-[0_16px_50px_#1111110d] md:px-10 md:py-10">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-0 md:divide-x md:divide-border/60">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center md:px-6">
                  <div className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                    <CountUp
                      end={stat.value}
                      suffix={stat.suffix}
                      decimals={stat.decimals ?? 0}
                    />
                  </div>
                  <p className="mt-2 text-sm font-medium text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </BlurFade>
    </section>
  );
}
