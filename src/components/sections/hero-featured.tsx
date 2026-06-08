"use client";

import Link from "next/link";
import { ArrowRight, Check, Clock, Star, Users } from "lucide-react";
import { motion } from "framer-motion";
import { DiamondCrystal } from "@/components/motion/diamond-crystal";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { getFeaturedCourses } from "@/lib/data/courses";
import { getCategoryBySlug } from "@/lib/data/categories";
import { formatPrice } from "@/lib/utils";
import { levelLabels } from "@/lib/data/courses";

export function HeroFeatured() {
  const course = getFeaturedCourses()[0];
  if (!course) return null;

  const category = getCategoryBySlug(course.categorySlug);
  const discount = course.originalPrice
    ? Math.round((1 - course.price / course.originalPrice) * 100)
    : null;

  return (
    <section className="relative min-h-[92vh] overflow-visible bg-[#f3f0fa]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_65%_35%,#c4b5fd55_0%,transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_20%_80%,#ddd6fe44_0%,transparent_55%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="container relative flex min-h-[92vh] flex-col justify-center py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="order-2 lg:order-1">
            <Reveal>
              <motion.span
                animate={{ boxShadow: ["0 0 0 0 rgba(124,92,255,0)", "0 0 0 8px rgba(124,92,255,0.08)", "0 0 0 0 rgba(124,92,255,0)"] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="inline-flex items-center gap-2 rounded-full bg-[#111] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-white"
              >
                Khóa học nổi bật
              </motion.span>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-[3.5rem]">
                {course.title}
              </h1>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
                {course.shortDescription}
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                {category && (
                  <span className="rounded-full bg-white px-3 py-1 font-medium text-foreground ring-1 ring-black/[0.06]">
                    {category.name}
                  </span>
                )}
                <span>{levelLabels[course.level]}</span>
                <span className="flex items-center gap-1">
                  <Star className="size-4 fill-amber-400 text-amber-400" />
                  <span className="font-semibold text-foreground">{course.rating}</span>
                </span>
                <span className="flex items-center gap-1">
                  <Users className="size-4" />
                  {course.studentCount.toLocaleString("vi-VN")}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="size-4" />
                  {course.duration}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.26}>
              <ul className="mt-6 space-y-2">
                {course.outcomes.slice(0, 3).map((o) => (
                  <li key={o} className="flex items-center gap-2 text-sm">
                    <Check className="size-4 text-emerald-600" />
                    {o}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.32}>
              <div className="mt-8 flex flex-wrap items-end gap-6">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-semibold tracking-tighter">
                      {formatPrice(course.price)}
                    </span>
                    {course.originalPrice && (
                      <span className="text-lg text-muted-foreground line-through">
                        {formatPrice(course.originalPrice)}
                      </span>
                    )}
                  </div>
                  {discount && (
                    <p className="mt-1 text-sm font-semibold text-emerald-600">
                      Tiết kiệm {discount}% hôm nay
                    </p>
                  )}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.38}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  size="lg"
                  className="h-14 rounded-full bg-[#111] px-8 text-base font-semibold shadow-[0_16px_40px_#11111125]"
                  asChild
                >
                  <Link href={`/khoa-hoc/${course.slug}`}>
                    Đăng ký ngay
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 rounded-full border-black/10 bg-white px-8"
                  asChild
                >
                  <Link href="/khoa-hoc">Xem thêm khóa học</Link>
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="relative order-1 flex items-center justify-center overflow-visible lg:order-2">
            <DiamondCrystal />
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
