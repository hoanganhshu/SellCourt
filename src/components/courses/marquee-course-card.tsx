"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { type Course } from "@/lib/data/courses";
import { getCategoryBySlug } from "@/lib/data/categories";

interface MarqueeCourseCardProps {
  course: Course;
}

export function MarqueeCourseCard({ course }: MarqueeCourseCardProps) {
  const category = getCategoryBySlug(course.categorySlug);
  const discount = course.originalPrice
    ? Math.round((1 - course.price / course.originalPrice) * 100)
    : null;

  return (
    <div className="w-[300px] shrink-0 transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.03] sm:w-[320px]">
      <Link
        href={`/khoa-hoc/${course.slug}`}
        className="group flex h-full gap-4 overflow-hidden rounded-2xl border border-black/[0.06] bg-white p-3 shadow-[0_8px_30px_#1111110a] transition-shadow hover:shadow-[0_16px_50px_#7c5cff18]"
      >
        <div className="relative size-[88px] shrink-0 overflow-hidden rounded-xl bg-muted">
          <Image
            src={course.thumbnail}
            alt={course.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="88px"
          />
          {discount && discount > 0 && (
            <span className="absolute left-1 top-1 rounded-md bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
              -{discount}%
            </span>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-center py-0.5">
          {category && (
            <span className="text-[10px] font-semibold uppercase tracking-wider text-violet-600">
              {category.name}
            </span>
          )}
          <h3 className="mt-0.5 line-clamp-2 text-sm font-semibold leading-snug tracking-tight">
            {course.title}
          </h3>
          <div className="mt-2 flex items-center gap-3">
            <span className="flex items-center gap-0.5 text-xs">
              <Star className="size-3 fill-amber-400 text-amber-400" />
              {course.rating}
            </span>
            <span className="text-sm font-semibold">{formatPrice(course.price)}</span>
          </div>
        </div>
      </Link>
    </div>
  );
}
