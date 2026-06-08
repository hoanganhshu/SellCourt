"use client";

import Link from "next/link";
import { ShoppingBag, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/utils";
import type { Course } from "@/lib/data/courses";

export function PurchaseCard({ course }: { course: Course }) {
  const discount = course.originalPrice
    ? Math.round((1 - course.price / course.originalPrice) * 100)
    : null;

  return (
    <div className="rounded-xl border bg-card p-6 card-elevated">
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-semibold tracking-tighter">
          {formatPrice(course.price)}
        </span>
        {course.originalPrice && (
          <span className="text-sm text-muted-foreground line-through">
            {formatPrice(course.originalPrice)}
          </span>
        )}
      </div>
      {discount && (
        <p className="mt-1 text-sm font-medium text-emerald-600">
          Tiết kiệm {discount}%
        </p>
      )}

      <div className="mt-6 flex flex-col gap-2">
        <Button size="lg" className="w-full" asChild>
          <Link href="/thanh-toan">
            <Zap className="size-4" />
            Mua ngay
          </Link>
        </Button>
        <Button size="lg" variant="outline" className="w-full" asChild>
          <Link href="/gio-hang">
            <ShoppingBag className="size-4" />
            Thêm vào giỏ
          </Link>
        </Button>
      </div>

      <Separator className="my-6" />

      <ul className="space-y-2.5 text-sm text-muted-foreground">
        <li>✓ Truy cập trọn đời</li>
        <li>✓ {course.lessonCount} bài học · {course.duration}</li>
        <li>✓ Chứng chỉ hoàn thành</li>
        <li>✓ Hoàn tiền trong 7 ngày</li>
      </ul>
    </div>
  );
}
