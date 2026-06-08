"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { type Course } from "@/lib/data/courses";
import { getCategoryBySlug } from "@/lib/data/categories";

export function FeaturedCard({ course }: { course: Course }) {
  const category = getCategoryBySlug(course.categorySlug);

  return (
    <motion.article
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="group h-full"
    >
      <Link
        href={`/khoa-hoc/${course.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_10px_30px_#1111110a] transition-all duration-500 group-hover:shadow-[0_24px_60px_#11111116]"
      >
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image
            src={course.thumbnail}
            alt={course.title}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70" />
          {course.bestseller && (
            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-black shadow-sm backdrop-blur-md">
              Bán chạy
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-muted-foreground">
              {category?.name}
            </span>
            <ArrowUpRight className="size-4 text-muted-foreground/40 transition-all duration-300 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>

          <h3 className="mt-2 line-clamp-2 text-lg font-semibold tracking-[-0.02em] text-foreground">
            {course.title}
          </h3>

          <div className="mt-auto flex items-center justify-between pt-5">
            <span className="text-xl font-semibold tracking-[-0.02em] text-foreground">
              {formatPrice(course.price)}
            </span>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Star className="size-3.5 fill-amber-400 text-amber-400" />
              {course.rating}
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
