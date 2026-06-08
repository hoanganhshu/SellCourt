"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/motion/blur-fade";
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger-container";
import { FeaturedSpotlight } from "@/components/courses/featured-spotlight";
import { FeaturedCard } from "@/components/courses/featured-card";
import { Button } from "@/components/ui/button";
import { getFeaturedCourses } from "@/lib/data/courses";

export function FeaturedCourses() {
  const featured = getFeaturedCourses();
  const [spotlight, ...rest] = featured;

  if (!spotlight) return null;

  return (
    <section className="relative overflow-hidden bg-white py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
      <div className="pointer-events-none absolute right-0 top-24 size-[560px] rounded-full bg-violet-100/50 blur-3xl" />

      <div className="container relative">
        <BlurFade>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Featured courses</p>
              <h2 className="mt-3 text-4xl font-semibold tracking-[-0.045em] text-balance sm:text-5xl lg:text-6xl lg:leading-[1.03]">
                Khóa học đáng mua nhất tuần này.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                Không hiển thị hàng trăm lựa chọn gây nhiễu. Chúng tôi chọn ra vài khóa có lộ trình rõ, đánh giá cao và khả năng ứng dụng nhanh.
              </p>
            </div>

            <Button
              size="lg"
              variant="outline"
              className="h-12 shrink-0 rounded-full border-black/[0.08] bg-white px-6 font-semibold shadow-sm hover:bg-[#f8f7f4]"
              asChild
            >
              <Link href="/khoa-hoc">
                Xem tất cả
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </BlurFade>

        <div className="mt-12 lg:mt-14">
          <FeaturedSpotlight course={spotlight} />
        </div>

        {rest.length > 0 && (
          <div className="mt-8">
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Cũng được đề xuất bởi đội ngũ biên tập
            </p>
            <StaggerContainer className="grid gap-5 sm:grid-cols-2">
              {rest.map((course) => (
                <StaggerItem key={course.id}>
                  <FeaturedCard course={course} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        )}
      </div>
    </section>
  );
}
