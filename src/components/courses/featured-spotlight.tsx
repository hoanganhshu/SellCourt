"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Clock, Star, Users } from "lucide-react";
import { BlurFade } from "@/components/motion/blur-fade";
import { formatPrice } from "@/lib/utils";
import { levelLabels, type Course } from "@/lib/data/courses";
import { getCategoryBySlug } from "@/lib/data/categories";

export function FeaturedSpotlight({ course }: { course: Course }) {
  const category = getCategoryBySlug(course.categorySlug);
  const discount = course.originalPrice
    ? Math.round((1 - course.price / course.originalPrice) * 100)
    : null;

  return (
    <BlurFade delay={0.1} y={24}>
      <motion.div
        whileHover={{ y: -5 }}
        transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="group"
      >
        <Link
          href={`/khoa-hoc/${course.slug}`}
          className="grid overflow-hidden rounded-[1.75rem] border border-black/[0.06] bg-white shadow-[0_24px_80px_#11111114] transition-all duration-500 group-hover:shadow-[0_36px_110px_#1111111f] lg:grid-cols-[1.05fr_0.95fr]"
        >
          <div className="relative min-h-[360px] overflow-hidden bg-[#f4f1ea]">
            <Image
              src={course.thumbnail}
              alt={course.title}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-transparent" />
            <div className="absolute left-6 top-6 flex items-center gap-2">
              <span className="rounded-full bg-white px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-black shadow-sm">
                Khóa nổi bật nhất
              </span>
              {discount && (
                <span className="rounded-full bg-emerald-600 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                  -{discount}%
                </span>
              )}
            </div>
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">
                Editor&apos;s choice
              </p>
              <h3 className="mt-2 max-w-lg text-3xl font-semibold leading-tight tracking-[-0.035em] text-white">
                {course.title}
              </h3>
            </div>
          </div>

          <div className="flex flex-col justify-between p-8 lg:p-10">
            <div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                {category && <span className="font-medium text-foreground">{category.name}</span>}
                <span className="opacity-40">·</span>
                <span>{levelLabels[course.level]}</span>
              </div>

              <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                {course.shortDescription}
              </p>

              <ul className="mt-6 space-y-3">
                {course.outcomes.slice(0, 3).map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3 text-sm text-foreground/80">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-700/10">
                      <Check className="size-3.5" strokeWidth={2.5} />
                    </span>
                    {outcome}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex items-center gap-3">
                <Image
                  src={course.instructor.avatar}
                  alt={course.instructor.name}
                  width={40}
                  height={40}
                  className="rounded-full ring-1 ring-black/[0.06]"
                />
                <div>
                  <p className="text-sm font-semibold">{course.instructor.name}</p>
                  <p className="text-xs text-muted-foreground">{course.instructor.title}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-black/[0.06] pt-6">
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Star className="size-4 fill-amber-400 text-amber-400" />
                  <span className="font-semibold text-foreground">{course.rating}</span>
                  <span>({course.reviewCount})</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="size-4" />
                  {course.studentCount.toLocaleString("vi-VN")}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="size-4" />
                  {course.duration}
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-[2rem] font-semibold tracking-[-0.04em]">
                      {formatPrice(course.price)}
                    </span>
                    {course.originalPrice && (
                      <span className="text-base text-muted-foreground line-through">
                        {formatPrice(course.originalPrice)}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Trọn đời · {course.lessonCount} bài học
                  </p>
                </div>

                <span className="inline-flex h-[52px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#111] px-8 text-base font-semibold text-white shadow-[0_12px_30px_#11111122] transition-colors group-hover:bg-black">
                  Xem chi tiết
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    </BlurFade>
  );
}
