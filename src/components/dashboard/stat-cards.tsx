"use client";

import { CountUp } from "@/components/motion/count-up";

const stats = [
  { label: "Khóa đang học", value: 3, suffix: "" },
  { label: "Hoàn thành", value: 1, suffix: "" },
  { label: "Giờ học", value: 24, suffix: "h" },
  { label: "Chứng chỉ", value: 1, suffix: "" },
];

export function StatCards() {
  return (
    <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-xl border bg-card p-5 card-elevated">
          <div className="text-2xl font-semibold tracking-tighter">
            <CountUp end={stat.value} suffix={stat.suffix} />
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
