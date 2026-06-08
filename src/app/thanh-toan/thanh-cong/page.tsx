import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Đặt hàng thành công",
};

export default function SuccessPage() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center py-20">
      <div className="container">
        <div className="mx-auto max-w-md text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-50">
            <CheckCircle2 className="size-8 text-emerald-600" />
          </div>
          <h1 className="mt-6 text-3xl font-semibold tracking-tighter">
            Thanh toán thành công
          </h1>
          <p className="mt-3 text-muted-foreground">
            Cảm ơn bạn đã mua khóa học. Bạn có thể bắt đầu học ngay bây giờ.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button size="lg" asChild>
              <Link href="/hoc-vien">
                Vào học ngay
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/khoa-hoc">Khám phá thêm</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
