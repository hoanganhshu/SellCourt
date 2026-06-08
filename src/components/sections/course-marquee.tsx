"use client";

import { MarqueeCourseCard } from "@/components/courses/marquee-course-card";
import { courses } from "@/lib/data/courses";
import { cn } from "@/lib/utils";

function MarqueeRow({
  items,
  reverse = false,
  duration = 55,
}: {
  items: typeof courses;
  reverse?: boolean;
  duration?: number;
}) {
  const doubled = [...items, ...items];

  return (
    <div className="group/marquee relative overflow-hidden py-2">
      <div
        className={cn(
          "flex w-max gap-5",
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        )}
        style={{ animationDuration: `${duration}s` }}
      >
        {doubled.map((course, i) => (
          <MarqueeCourseCard key={`${course.id}-${i}`} course={course} />
        ))}
      </div>
    </div>
  );
}

export function CourseMarquee() {
  const row1 = courses.filter((_, i) => i % 2 === 0);
  const row2 = courses.filter((_, i) => i % 2 === 1);

  // Ensure both rows have content even with odd count
  const safeRow1 = row1.length > 0 ? row1 : courses;
  const safeRow2 = row2.length > 0 ? row2 : courses;

  return (
    <section className="relative overflow-hidden border-y border-black/[0.04] bg-gradient-to-b from-white via-[#faf8ff] to-white py-10 md:py-14">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />

      <div className="mb-6 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-violet-600">
          Khám phá nhanh
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          Các khóa học nổi bật
        </h2>
      </div>

      <div className="space-y-4">
        <MarqueeRow items={safeRow1} duration={60} />
        <MarqueeRow items={safeRow2} reverse duration={70} />
      </div>
    </section>
  );
}
