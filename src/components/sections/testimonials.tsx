"use client";

import { BlurFade } from "@/components/motion/blur-fade";
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger-container";
import { Star } from "lucide-react";

const featured = {
  quote:
    "Khác hẳn các nền tảng khóa học thông thường. Chất lượng giảng dạy và trải nghiệm đều rất cao cấp — giống như đang dùng một sản phẩm SaaS hàng đầu.",
  author: "Phạm Đức",
  role: "Founder · Startup công nghệ",
  rating: 5,
};

const others = [
  {
    quote:
      "Giao diện học rất sạch, nội dung thực chiến. Mình áp dụng được ngay vào công việc marketing sau 2 tuần.",
    author: "Ngọc Linh",
    role: "Marketing Manager",
    rating: 5,
  },
  {
    quote:
      "Combo TikTok + Marketing giúp mình có hệ thống rõ ràng. ROI khóa học trả về sau tháng đầu tiên.",
    author: "Trần Mai",
    role: "Content Creator",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="section-soft py-24 md:py-32">
      <div className="container">
        <BlurFade>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Đánh giá</p>
            <h2 className="section-heading mt-3">
              Học viên tin tưởng chúng tôi
            </h2>
          </div>
        </BlurFade>

        <BlurFade delay={0.1} className="mt-14">
          <blockquote className="relative overflow-hidden rounded-2xl border bg-card p-10 md:p-14 card-elevated">
            <div className="pointer-events-none absolute -right-8 -top-8 text-[120px] font-serif leading-none text-foreground/[0.03] select-none">
              &ldquo;
            </div>
            <div className="flex gap-1">
              {Array.from({ length: featured.rating }).map((_, i) => (
                <Star key={i} className="size-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="mt-6 max-w-3xl text-xl font-medium leading-relaxed tracking-[-0.01em] text-foreground md:text-2xl md:leading-relaxed">
              &ldquo;{featured.quote}&rdquo;
            </p>
            <footer className="mt-8 flex items-center gap-4">
              <div className="flex size-11 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background">
                {featured.author.charAt(0)}
              </div>
              <cite className="not-italic">
                <div className="font-semibold">{featured.author}</div>
                <div className="text-sm text-muted-foreground">{featured.role}</div>
              </cite>
            </footer>
          </blockquote>
        </BlurFade>

        <StaggerContainer className="mt-6 grid gap-6 md:grid-cols-2">
          {others.map((t) => (
            <StaggerItem key={t.author}>
              <blockquote className="flex h-full flex-col rounded-xl border bg-card p-7 card-elevated transition-all duration-400 hover:card-elevated-hover hover:-translate-y-0.5">
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-6 border-t border-border/60 pt-4">
                  <cite className="not-italic">
                    <div className="font-medium">{t.author}</div>
                    <div className="text-sm text-muted-foreground">{t.role}</div>
                  </cite>
                </footer>
              </blockquote>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
