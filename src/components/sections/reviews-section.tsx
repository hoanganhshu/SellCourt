"use client";

import Image from "next/image";
import { BlurFade } from "@/components/motion/blur-fade";
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger-container";
import { Star, BadgeCheck } from "lucide-react";

const reviews = [
  {
    name: "Ngọc Linh",
    role: "Marketing Manager",
    course: "Performance Marketing 360°",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop",
    rating: 5,
    quote:
      "Mình mua khóa Performance Marketing và áp dụng được ngay vào campaign sau 2 tuần. ROI tăng rõ rệt, đáng từng đồng.",
    verified: true,
  },
  {
    name: "Phạm Đức",
    role: "Founder startup",
    course: "Full-Stack với Next.js",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    rating: 5,
    quote:
      "Khác hẳn Udemy. Nội dung sát thực tế, giảng viên trả lời nhanh. Mình deploy được sản phẩm thật sau khóa học.",
    verified: true,
  },
  {
    name: "Trần Mai",
    role: "Content Creator",
    course: "Combo TikTok + Marketing",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    rating: 5,
    quote:
      "Combo TikTok + Marketing giúp mình có hệ thống rõ ràng. Doanh thu từ content tăng sau tháng đầu tiên học.",
    verified: true,
  },
  {
    name: "Hoàng Long",
    role: "Freelancer",
    course: "Excel Power User",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    rating: 5,
    quote:
      "Khóa Excel thực sự hữu ích cho công việc văn phòng. Dashboard tự động tiết kiệm mình vài giờ mỗi tuần.",
    verified: true,
  },
  {
    name: "Thu Hà",
    role: "Designer",
    course: "Thiết kế UI System với Figma",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    rating: 5,
    quote:
      "Design system trong khóa học rất chuẩn. Mình dùng lại được 80% cho dự án client hiện tại.",
    verified: true,
  },
  {
    name: "Minh Tuấn",
    role: "YouTuber",
    course: "Kiếm Tiền Từ YouTube",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    rating: 5,
    quote:
      "Lộ trình rõ ràng, không lan man. Kênh mình tăng từ 2K lên 15K sub sau 3 tháng áp dụng.",
    verified: true,
  },
];

export function ReviewsSection() {
  return (
    <section className="bg-[#faf9f6] py-24 md:py-32">
      <div className="container">
        <BlurFade>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
              Đánh giá từ học viên
            </p>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Người đã mua nói gì?
            </h2>
            <p className="mt-4 text-muted-foreground">
              Hơn 40.000 học viên đã tin tưởng và hoàn thành khóa học trên WebSellCourt.
            </p>
            <div className="mt-6 flex items-center justify-center gap-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-5 fill-amber-400 text-amber-400" />
              ))}
              <span className="ml-2 text-lg font-semibold">4.8/5</span>
              <span className="text-muted-foreground">· 2.400+ đánh giá</span>
            </div>
          </div>
        </BlurFade>

        <StaggerContainer className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <StaggerItem key={review.name}>
              <article className="flex h-full flex-col rounded-2xl border border-black/[0.06] bg-white p-6 shadow-[0_8px_30px_#11111108] transition-shadow hover:shadow-[0_16px_50px_#11111112]">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Image
                      src={review.avatar}
                      alt={review.name}
                      width={44}
                      height={44}
                      className="rounded-full object-cover ring-2 ring-black/[0.04]"
                    />
                    <div>
                      <p className="font-semibold">{review.name}</p>
                      <p className="text-xs text-muted-foreground">{review.role}</p>
                    </div>
                  </div>
                  {review.verified && (
                    <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                      <BadgeCheck className="size-3" />
                      Đã mua
                    </span>
                  )}
                </div>

                <div className="mt-4 flex gap-0.5">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  &ldquo;{review.quote}&rdquo;
                </p>

                <p className="mt-4 border-t border-black/[0.06] pt-4 text-xs font-medium text-foreground/70">
                  Khóa đã mua: {review.course}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
