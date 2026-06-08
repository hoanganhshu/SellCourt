"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BlurFade } from "@/components/motion/blur-fade";
import { categories } from "@/lib/data/categories";
import { getCoursesByCategory } from "@/lib/data/courses";
import { cn } from "@/lib/utils";

const showcaseCategories = categories.filter(
  (c) => c.slug !== "combo-khoa-hoc" && getCoursesByCategory(c.slug).length > 0
);

// Strong accent colors per category for prominence
const accents: Record<string, { bar: string; tile: string; text: string; pill: string }> = {
  youtube: { bar: "from-red-500 to-orange-500", tile: "from-red-500 to-orange-500", text: "text-red-600", pill: "bg-red-50 text-red-700" },
  "cong-nghe-thong-tin": { bar: "from-blue-500 to-cyan-500", tile: "from-blue-500 to-cyan-500", text: "text-blue-600", pill: "bg-blue-50 text-blue-700" },
  mmo: { bar: "from-emerald-500 to-teal-500", tile: "from-emerald-500 to-teal-500", text: "text-emerald-600", pill: "bg-emerald-50 text-emerald-700" },
  "ngoai-ngu": { bar: "from-sky-500 to-blue-500", tile: "from-sky-500 to-blue-500", text: "text-sky-600", pill: "bg-sky-50 text-sky-700" },
  "thiet-ke-do-hoa": { bar: "from-pink-500 to-rose-500", tile: "from-pink-500 to-rose-500", text: "text-pink-600", pill: "bg-pink-50 text-pink-700" },
  marketing: { bar: "from-amber-500 to-yellow-500", tile: "from-amber-500 to-yellow-500", text: "text-amber-600", pill: "bg-amber-50 text-amber-700" },
  "dau-tu": { bar: "from-green-500 to-emerald-500", tile: "from-green-500 to-emerald-500", text: "text-green-600", pill: "bg-green-50 text-green-700" },
  "tin-hoc-van-phong": { bar: "from-slate-500 to-gray-500", tile: "from-slate-500 to-gray-500", text: "text-slate-600", pill: "bg-slate-100 text-slate-700" },
  "dung-phim": { bar: "from-purple-500 to-violet-500", tile: "from-purple-500 to-violet-500", text: "text-purple-600", pill: "bg-purple-50 text-purple-700" },
  "kinh-doanh": { bar: "from-orange-500 to-amber-500", tile: "from-orange-500 to-amber-500", text: "text-orange-600", pill: "bg-orange-50 text-orange-700" },
  tiktok: { bar: "from-fuchsia-500 to-pink-500", tile: "from-fuchsia-500 to-pink-500", text: "text-fuchsia-600", pill: "bg-fuchsia-50 text-fuchsia-700" },
};

const fallbackAccent = {
  bar: "from-violet-500 to-indigo-500",
  tile: "from-violet-500 to-indigo-500",
  text: "text-violet-600",
  pill: "bg-violet-50 text-violet-700",
};



export function CourseListsByCategory() {
  return (
    <section className="relative bg-gradient-to-b from-white via-[#faf8ff] to-white py-20 md:py-28">
      <div className="container">
        <BlurFade>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-violet-600/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-violet-700">
              Khóa học theo chủ đề
            </span>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:text-[3.25rem]">
              Chọn lĩnh vực bạn muốn{" "}
              <span className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-indigo-600 bg-clip-text text-transparent">
                phát triển
              </span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Cuộn ngang để khám phá — mỗi danh mục được tuyển chọn kỹ.
            </p>
          </div>
        </BlurFade>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {showcaseCategories.map((category, index) => {
            const categoryCourses = getCoursesByCategory(category.slug);
            if (categoryCourses.length === 0) return null;

            const accent = accents[category.slug] ?? fallbackAccent;

            return (
              <BlurFade key={category.id} delay={index * 0.05}>
                <Link
                  href={`/danh-muc/${category.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-black/[0.05] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className={cn("absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r opacity-50 transition-opacity group-hover:opacity-100", accent.bar)} />
                  <div className="flex items-start justify-between">
                    <div
                      className={cn(
                        "flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md",
                        accent.tile
                      )}
                    >
                      <category.icon className="size-7" strokeWidth={1.75} />
                    </div>
                    <span className={cn("rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider", accent.pill)}>
                      {category.courseCount}+ khóa
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold tracking-tight">
                    {category.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                    {category.description}
                  </p>
                  <div className="mt-auto pt-6">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors group-hover:text-violet-600">
                      Khám phá ngay <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </Link>
              </BlurFade>
            );
          })}
        </div>

        <BlurFade delay={0.2} className="mt-14 text-center">
          <Link
            href="/danh-muc"
            className="inline-flex items-center gap-2 rounded-full bg-[#111] px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.02]"
          >
            Khám phá tất cả danh mục
            <ArrowRight className="size-4" />
          </Link>
        </BlurFade>
      </div>
    </section>
  );
}
