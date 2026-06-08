"use client";

import Image from "next/image";
import { BookOpen, Clock, PlayCircle, TrendingUp } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { getFeaturedCourses } from "@/lib/data/courses";
import { formatPrice } from "@/lib/utils";

export function HeroShowcase() {
  const course = getFeaturedCourses()[0];
  if (!course) return null;

  return (
    <Reveal delay={0.28}>
      <div className="relative">
        <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-violet-200/50 via-white to-amber-100/60 blur-2xl" />

        <div className="relative overflow-hidden rounded-[1.75rem] border border-black/[0.06] bg-white p-3 shadow-[0_30px_90px_#11111118]">
          <div className="overflow-hidden rounded-[1.25rem] border border-black/[0.06] bg-[#f8f7f4]">
            <div className="flex items-center justify-between border-b border-black/[0.06] bg-white/70 px-4 py-3">
              <div className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-[#ff6b5f]" />
                <span className="size-2.5 rounded-full bg-[#f5bf4f]" />
                <span className="size-2.5 rounded-full bg-[#5fcf86]" />
              </div>
              <div className="rounded-full bg-[#f2f1ee] px-3 py-1 text-[11px] text-muted-foreground">
                Learner dashboard
              </div>
            </div>

            <div className="grid lg:grid-cols-[1fr_310px]">
              <div className="relative aspect-[16/11] bg-muted lg:aspect-auto lg:min-h-[430px]">
              <Image
                src={course.thumbnail}
                alt={course.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 60vw"
                priority
              />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex size-16 items-center justify-center rounded-full bg-white/90 text-black shadow-2xl backdrop-blur">
                    <PlayCircle className="size-8" />
                  </div>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70">
                    Đang học · Bài 12
                  </p>
                  <h3 className="mt-2 max-w-lg text-2xl font-semibold tracking-tight text-white">
                    {course.title}
                  </h3>
                  <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/20">
                    <div className="h-full w-[42%] rounded-full bg-white" />
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between bg-white p-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Khóa học nổi bật
                  </p>
                  <h3 className="mt-3 text-xl font-semibold leading-tight tracking-tight">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {course.shortDescription}
                  </p>
                </div>

                <div className="mt-7 grid gap-3">
                  {[
                    { icon: TrendingUp, label: "Tỷ lệ hoàn thành", value: "82%" },
                    { icon: BookOpen, label: "Số bài học", value: `${course.lessonCount}` },
                    { icon: Clock, label: "Thời lượng", value: course.duration },
                  ].map(({ icon: Icon, label, value }) => (
                    <div
                      key={label}
                      className="flex items-center justify-between rounded-2xl border border-black/[0.06] bg-[#fbfaf7] p-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 items-center justify-center rounded-xl bg-white ring-1 ring-black/[0.04]">
                          <Icon className="size-4 text-muted-foreground" />
                        </div>
                        <span className="text-sm text-muted-foreground">{label}</span>
                      </div>
                      <span className="font-semibold">{value}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 rounded-2xl bg-[#111] p-4 text-white">
                  <p className="text-2xl font-semibold tracking-tight">
                    {formatPrice(course.price)}
                  </p>
                  <p className="mt-1 text-xs text-white/55">
                    ★ {course.rating} · {course.studentCount.toLocaleString("vi-VN")} học viên
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
