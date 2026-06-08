"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Star, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn, formatPrice } from "@/lib/utils";
import { levelLabels, type Course } from "@/lib/data/courses";
import { getCategoryBySlug } from "@/lib/data/categories";

interface CourseCardProps {
  course: Course;
  className?: string;
}

export function CourseCard({ course, className }: CourseCardProps) {
  const category = getCategoryBySlug(course.categorySlug);
  const discount = course.originalPrice
    ? Math.round((1 - course.price / course.originalPrice) * 100)
    : null;

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={cn("group", className)}
    >
      <Link
        href={`/khoa-hoc/${course.slug}`}
        className="relative flex h-full flex-col overflow-hidden rounded-xl border bg-card card-elevated transition-all duration-400 group-hover:card-elevated-hover"
      >
        <div className="absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-br from-violet-500/[0.03] to-transparent pointer-events-none" />

        <div className="relative aspect-[16/10] overflow-hidden bg-muted">
          <Image
            src={course.thumbnail}
            alt={course.title}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
          <div className="absolute left-3 top-3 flex gap-1.5">
            {course.bestseller && (
              <Badge className="border-0 bg-foreground/90 text-background backdrop-blur-sm">
                Bán chạy
              </Badge>
            )}
            {course.isNew && (
              <Badge variant="secondary" className="backdrop-blur-sm">
                Mới
              </Badge>
            )}
            {discount && discount > 0 && (
              <Badge variant="outline" className="border-white/20 bg-black/40 text-white backdrop-blur-sm">
                -{discount}%
              </Badge>
            )}
          </div>
        </div>

        <div className="relative flex flex-1 flex-col gap-3 p-6">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              {category && <span>{category.name}</span>}
              <span className="opacity-30">·</span>
              <span>{levelLabels[course.level]}</span>
            </div>
            <ArrowUpRight className="size-4 shrink-0 text-muted-foreground/40 transition-all duration-300 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>

          <h3 className="line-clamp-2 text-[17px] font-semibold leading-snug tracking-[-0.02em] text-foreground">
            {course.title}
          </h3>

          <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {course.shortDescription}
          </p>

          <div className="mt-auto flex items-center gap-4 pt-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Star className="size-3.5 fill-amber-400 text-amber-400" />
              <span className="font-medium text-foreground">{course.rating}</span>
            </span>
            <span className="flex items-center gap-1">
              <Users className="size-3.5" />
              {(course.studentCount / 1000).toFixed(1)}K
            </span>
            <span className="flex items-center gap-1">
              <Clock className="size-3.5" />
              {course.duration}
            </span>
          </div>

          <div className="flex items-baseline gap-2.5 border-t border-border/60 pt-4">
            <span className="text-xl font-semibold tracking-[-0.02em]">
              {formatPrice(course.price)}
            </span>
            {course.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(course.originalPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
