import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { getCourseBySlug } from "@/lib/data/courses";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Giỏ hàng",
};

const cartItems = [
  { slug: "tiktok-viral-2025", quantity: 1 },
  { slug: "excel-power-user", quantity: 1 },
];

export default function CartPage() {
  const items = cartItems
    .map((item) => ({ ...item, course: getCourseBySlug(item.slug) }))
    .filter((item) => item.course);

  const subtotal = items.reduce(
    (sum, item) => sum + (item.course?.price ?? 0) * item.quantity,
    0
  );

  return (
    <>
      <PageHeader title="Giỏ hàng" description="Xem lại các khóa học trước khi thanh toán." />
      <section className="py-12 md:py-16">
        <div className="container">
          {items.length === 0 ? (
            <div className="rounded-xl border bg-card p-16 text-center">
              <p className="text-muted-foreground">Giỏ hàng trống.</p>
              <Button className="mt-6" asChild>
                <Link href="/khoa-hoc">Khám phá khóa học</Link>
              </Button>
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
              <div className="space-y-4">
                {items.map(({ course }) =>
                  course ? (
                    <div
                      key={course.id}
                      className="flex gap-4 rounded-xl border bg-card p-4 card-elevated"
                    >
                      <div className="relative size-24 shrink-0 overflow-hidden rounded-lg">
                        <Image
                          src={course.thumbnail}
                          alt={course.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div>
                          <Link
                            href={`/khoa-hoc/${course.slug}`}
                            className="font-medium tracking-tight hover:underline"
                          >
                            {course.title}
                          </Link>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {course.instructor.name}
                          </p>
                        </div>
                        <p className="font-semibold">{formatPrice(course.price)}</p>
                      </div>
                    </div>
                  ) : null
                )}
              </div>

              <div className="h-fit rounded-xl border bg-card p-6 card-elevated lg:sticky lg:top-20">
                <h2 className="font-semibold">Tóm tắt đơn hàng</h2>
                <Separator className="my-4" />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tạm tính</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="mt-2 flex justify-between font-semibold">
                  <span>Tổng cộng</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <Button size="lg" className="mt-6 w-full" asChild>
                  <Link href="/thanh-toan">Tiếp tục thanh toán</Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
