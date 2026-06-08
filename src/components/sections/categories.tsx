"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BlurFade } from "@/components/motion/blur-fade";
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger-container";
import { categories } from "@/lib/data/categories";
import { cn } from "@/lib/utils";

export function Categories() {
  return (
    <section className="bg-[#fbfaf7] pt-20 pb-24 md:pt-28 md:pb-32">
      <div className="container">
        <BlurFade>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Danh mục</p>
            <h2 className="section-heading mt-3">
              Tìm đúng lộ trình cho bạn
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              12 lĩnh vực được thiết kế cho nhu cầu học tập thực tế tại Việt Nam.
            </p>
          </div>
        </BlurFade>

        <StaggerContainer className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((cat) => (
            <StaggerItem key={cat.id}>
              <Link
                href={`/danh-muc/${cat.slug}`}
                className="group flex items-start gap-4 rounded-2xl border border-black/[0.06] bg-white p-6 shadow-[0_10px_30px_#11111108] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_60px_#11111112]"
              >
                <div
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ring-1 ring-black/[0.04]",
                    cat.color
                  )}
                >
                  <cat.icon className="size-5 text-foreground/60" strokeWidth={1.5} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold tracking-[-0.02em]">{cat.name}</h3>
                    <ArrowUpRight className="size-4 shrink-0 text-muted-foreground/40 transition-all duration-300 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {cat.description}
                  </p>
                  <p className="mt-3 text-xs font-medium text-muted-foreground/70">
                    {cat.courseCount} khóa học
                  </p>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <BlurFade delay={0.2} className="mt-12 text-center">
          <Link
            href="/danh-muc"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Xem tất cả danh mục
            <ArrowUpRight className="size-3.5" />
          </Link>
        </BlurFade>
      </div>
    </section>
  );
}
