import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { combos } from "@/lib/data/courses";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Combo khóa học",
  description: "Gói khóa học tiết kiệm với lộ trình học hoàn chỉnh.",
};

export default function ComboPage() {
  return (
    <>
      <PageHeader
        eyebrow="Combo"
        title="Combo khóa học"
        description="Học theo lộ trình, tiết kiệm chi phí — gói được thiết kế bởi chuyên gia."
      />
      <section className="py-12 md:py-16">
        <div className="container space-y-6">
          {combos.map((combo) => {
            const savings = Math.round(
              (1 - combo.price / combo.originalPrice) * 100
            );
            return (
              <Link
                key={combo.id}
                href={`/combo/${combo.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border bg-card card-elevated transition-all duration-300 hover:card-elevated-hover hover:-translate-y-1 lg:flex-row"
              >
                <div className="relative aspect-[16/9] lg:aspect-auto lg:w-2/5">
                  <Image
                    src={combo.thumbnail}
                    alt={combo.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <Badge className="absolute left-4 top-4">
                    Tiết kiệm {savings}%
                  </Badge>
                </div>
                <div className="flex flex-1 flex-col justify-center p-8">
                  <h2 className="text-2xl font-semibold tracking-tight">
                    {combo.title}
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {combo.description}
                  </p>
                  <div className="mt-5 flex items-baseline gap-3">
                    <span className="text-2xl font-semibold tracking-tighter">
                      {formatPrice(combo.price)}
                    </span>
                    <span className="text-muted-foreground line-through">
                      {formatPrice(combo.originalPrice)}
                    </span>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium">
                    Xem chi tiết
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
