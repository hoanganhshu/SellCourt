"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/motion/blur-fade";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="py-28 md:py-36">
      <div className="container">
        <BlurFade>
          <div className="relative overflow-hidden rounded-[1.25rem] section-dark px-8 py-20 text-center md:px-16 md:py-28">
            <div className="absolute inset-0 grid-pattern-dark opacity-50" />
            <div className="pointer-events-none absolute left-1/2 top-1/2 size-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,oklch(0.5_0.14_265/25%)_0%,transparent_65%)]" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

            <div className="relative mx-auto max-w-2xl">
              <p className="eyebrow text-white/40">Bắt đầu hôm nay</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl lg:leading-[1.08]">
                Đầu tư vào kỹ năng
                <br />
                <span className="text-gradient-light">sinh lời suốt đời</span>
              </h2>
              <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-[var(--premium-muted)] sm:text-lg">
                Hoàn tiền 7 ngày. Không hài lòng — không mất gì.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                <Button
                  size="lg"
                  className="btn-shine-dark h-[52px] min-w-[240px] rounded-xl bg-white px-8 text-base font-semibold text-black hover:bg-white/90"
                  asChild
                >
                  <Link href="/khoa-hoc">
                    Bắt đầu học ngay
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-[52px] min-w-[180px] rounded-xl border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                  asChild
                >
                  <Link href="/lien-he">Tư vấn miễn phí</Link>
                </Button>
              </div>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
