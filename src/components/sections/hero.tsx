"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { TrustBar } from "@/components/sections/trust-bar";
import { HeroShowcase } from "@/components/sections/hero-showcase";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#fbfaf7]">
      <div className="absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(circle_at_50%_0%,#e8ddff_0%,transparent_54%)] opacity-70" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:linear-gradient(to_bottom,black,transparent_72%)]" />

      <div className="container relative pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <div>
            <Reveal delay={0}>
              <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/80 px-3.5 py-1.5 text-sm shadow-sm backdrop-blur-xl">
                <Sparkles className="size-3.5 text-violet-500" />
                <span className="text-muted-foreground">
                  Marketplace khóa học được tuyển chọn
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.07}>
              <h1 className="mt-7 max-w-3xl text-[3.25rem] font-semibold leading-[0.98] tracking-[-0.055em] text-balance sm:text-6xl lg:text-[4.9rem]">
                Học kỹ năng thực chiến.
                <span className="block text-[#7c5cff]">Không học đại trà.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground">
                WebSellCourt tập trung vào những khóa học có lộ trình rõ, giảng viên thực chiến và kết quả đo được. Một trải nghiệm học tinh gọn, đáng tin, không giống chợ khóa học đại trà.
              </p>
            </Reveal>

            <Reveal delay={0.21}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button
                  size="lg"
                  className="h-[52px] rounded-full bg-[#111111] px-7 text-base font-semibold shadow-[0_14px_40px_#11111122] hover:bg-black"
                  asChild
                >
                  <Link href="/khoa-hoc">
                    Khám phá khóa học
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-[52px] rounded-full border-black/[0.08] bg-white/80 px-7 text-base shadow-sm backdrop-blur-xl hover:bg-white"
                  asChild
                >
                  <Link href="/combo">Xem combo lộ trình</Link>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="mt-8 grid max-w-xl gap-3 text-sm text-muted-foreground sm:grid-cols-3">
                {[
                  "Hoàn tiền 7 ngày",
                  "Truy cập trọn đời",
                  "Chứng chỉ hoàn thành",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-emerald-600" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.35}>
              <div className="mt-10 flex items-center gap-3 rounded-2xl border border-black/[0.06] bg-white/70 p-3 shadow-sm backdrop-blur-xl sm:max-w-md">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/10">
                  <ShieldCheck className="size-5" />
                </div>
                <div>
                  <p className="text-sm font-medium">40.000+ học viên đã đăng ký</p>
                  <p className="text-xs text-muted-foreground">
                    Đánh giá trung bình 4.8/5 từ các khóa nổi bật.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <HeroShowcase />
        </div>

        <TrustBar />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
    </section>
  );
}
