import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Thanh toán",
};

const orderTotal = 1_480_000;

export default function CheckoutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Thanh toán"
        title="Hoàn tất đơn hàng"
        description="Thanh toán an toàn — dữ liệu được mã hóa SSL."
      />
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="mx-auto grid max-w-4xl gap-10 lg:grid-cols-[1fr_320px]">
            <div className="space-y-8">
              <div className="rounded-xl border bg-card p-6">
                <h2 className="font-semibold">Thông tin liên hệ</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Input placeholder="Họ và tên" />
                  <Input type="email" placeholder="Email" />
                  <Input placeholder="Số điện thoại" className="sm:col-span-2" />
                </div>
              </div>

              <div className="rounded-xl border bg-card p-6">
                <h2 className="font-semibold">Phương thức thanh toán</h2>
                <div className="mt-4 space-y-2">
                  {["MoMo", "VNPay", "Chuyển khoản ngân hàng"].map((method) => (
                    <label
                      key={method}
                      className="flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition-colors hover:bg-muted/50 has-[:checked]:border-foreground has-[:checked]:bg-muted/30"
                    >
                      <input
                        type="radio"
                        name="payment"
                        defaultChecked={method === "MoMo"}
                        className="size-4"
                      />
                      <span className="text-sm font-medium">{method}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="h-fit rounded-xl border bg-card p-6 card-elevated lg:sticky lg:top-20">
              <h2 className="font-semibold">Đơn hàng</h2>
              <Separator className="my-4" />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">TikTok Viral Masterclass</span>
                  <span>890.000₫</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Excel Power User</span>
                  <span>590.000₫</span>
                </div>
              </div>
              <Separator className="my-4" />
              <div className="flex justify-between font-semibold">
                <span>Tổng</span>
                <span>{formatPrice(orderTotal)}</span>
              </div>
              <Button size="lg" className="mt-6 w-full" asChild>
                <Link href="/thanh-toan/thanh-cong">Thanh toán {formatPrice(orderTotal)}</Link>
              </Button>
              <p className="mt-4 text-center text-xs text-muted-foreground">
                Bằng việc thanh toán, bạn đồng ý với{" "}
                <Link href="/dieu-khoan-su-dung" className="underline">
                  điều khoản sử dụng
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
