"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gift, Sparkles, Timer } from "lucide-react";
import { motion } from "framer-motion";
import { BlurFade } from "@/components/motion/blur-fade";
import { Button } from "@/components/ui/button";
import { combos } from "@/lib/data/courses";
import { formatPrice } from "@/lib/utils";

export function PromotionsSection() {
  return (
    <section className="relative overflow-hidden bg-[#111] py-24 text-white md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,#7c5cff44_0%,transparent_60%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="container relative">
        <BlurFade>
          <div className="flex flex-col items-center text-center">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-5 py-2 text-sm font-bold uppercase tracking-wider text-amber-300"
            >
              <Gift className="size-4" />
              Ưu đãi đặc biệt
              <Sparkles className="size-4" />
            </motion.div>

            <h2 className="mt-8 max-w-3xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              Combo khóa học
              <span className="block text-transparent bg-gradient-to-r from-amber-300 via-violet-300 to-cyan-300 bg-clip-text">
                Tiết kiệm đến 35%
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-lg text-white/60">
              Mua theo lộ trình — học liền mạch, giá tốt hơn mua lẻ. Ưu đãi có hạn trong tháng này.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/80">
              <Timer className="size-4 text-amber-300" />
              Kết thúc ưu đãi: 30/06/2026
            </div>
          </div>
        </BlurFade>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {combos.map((combo, i) => {
            const savings = Math.round(
              (1 - combo.price / combo.originalPrice) * 100
            );
            const saved = combo.originalPrice - combo.price;

            return (
              <BlurFade key={combo.id} delay={0.1 + i * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm"
                >
                  <Link href={`/combo/${combo.slug}`} className="flex flex-col sm:flex-row">
                    <div className="relative aspect-[16/10] sm:w-2/5 sm:aspect-auto sm:min-h-[220px]">
                      <Image
                        src={combo.thumbnail}
                        alt={combo.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-amber-400 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-black">
                        -{savings}%
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-center p-8">
                      <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                        {combo.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/55">
                        {combo.description}
                      </p>
                      <div className="mt-6 flex flex-wrap items-baseline gap-3">
                        <span className="text-3xl font-semibold tracking-tighter">
                          {formatPrice(combo.price)}
                        </span>
                        <span className="text-base text-white/40 line-through">
                          {formatPrice(combo.originalPrice)}
                        </span>
                      </div>
                      <p className="mt-2 text-sm font-medium text-emerald-400">
                        Tiết kiệm {formatPrice(saved)}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-white/80 group-hover:text-white">
                        Mua combo ngay
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              </BlurFade>
            );
          })}
        </div>

        <BlurFade delay={0.3} className="mt-12 text-center">
          <Button
            size="lg"
            className="h-14 rounded-full bg-gradient-to-r from-amber-400 to-amber-300 px-10 text-base font-bold text-black hover:from-amber-300 hover:to-amber-200"
            asChild
          >
            <Link href="/combo">
              Xem tất cả ưu đãi combo
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </BlurFade>
      </div>
    </section>
  );
}
