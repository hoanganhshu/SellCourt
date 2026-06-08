"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/motion/blur-fade";
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger-container";
import { Button } from "@/components/ui/button";
import { combos } from "@/lib/data/courses";
import { formatPrice } from "@/lib/utils";

export function ComboSection() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="container">
        <BlurFade>
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="eyebrow">Combo tiết kiệm</p>
              <h2 className="section-heading mt-3">
                Lộ trình hoàn chỉnh, giá tốt hơn
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Gói khóa học được thiết kế theo lộ trình — học liền mạch, tiết kiệm đến 35%.
              </p>
            </div>
            <Button variant="outline" size="lg" asChild>
              <Link href="/combo">
                Xem tất cả combo
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </BlurFade>

        <StaggerContainer className="mt-14 grid gap-6 lg:grid-cols-2">
          {combos.map((combo) => {
            const savings = Math.round(
              (1 - combo.price / combo.originalPrice) * 100
            );
            return (
              <StaggerItem key={combo.id}>
                <Link
                  href={`/combo/${combo.slug}`}
                  className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-black/[0.06] bg-white shadow-[0_12px_40px_#1111110a] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_70px_#11111116] sm:flex-row"
                >
                  <div className="relative aspect-[16/10] sm:aspect-auto sm:w-2/5">
                    <Image
                      src={combo.thumbnail}
                      alt={combo.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-foreground px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-background">
                      -{savings}%
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-center p-8">
                    <h3 className="text-xl font-semibold tracking-[-0.02em]">
                      {combo.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {combo.description}
                    </p>
                    <div className="mt-5 flex items-baseline gap-3">
                      <span className="text-2xl font-semibold tracking-tighter">
                        {formatPrice(combo.price)}
                      </span>
                      <span className="text-sm text-muted-foreground line-through">
                        {formatPrice(combo.originalPrice)}
                      </span>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                      Xem chi tiết
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
