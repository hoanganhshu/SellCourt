import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Đăng ký",
};

export default function RegisterPage() {
  return (
    <section className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 font-semibold">
            <span className="flex size-8 items-center justify-center rounded-md bg-foreground text-sm font-bold text-background">
              W
            </span>
          </Link>
          <h1 className="mt-6 text-2xl font-semibold tracking-tight">Tạo tài khoản</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Bắt đầu hành trình học tập của bạn
          </p>
        </div>

        <form className="mt-8 space-y-4">
          <Input placeholder="Họ và tên" />
          <Input type="email" placeholder="Email" />
          <Input type="password" placeholder="Mật khẩu" />
          <p className="text-xs text-muted-foreground">
            Bằng việc đăng ký, bạn đồng ý với{" "}
            <Link href="/dieu-khoan-su-dung" className="underline">
              điều khoản sử dụng
            </Link>
          </p>
          <Button type="submit" className="w-full" size="lg">
            Đăng ký
          </Button>
        </form>

        <Separator className="my-6" />

        <p className="text-center text-sm text-muted-foreground">
          Đã có tài khoản?{" "}
          <Link href="/dang-nhap" className="font-medium text-foreground hover:underline">
            Đăng nhập
          </Link>
        </p>
      </div>
    </section>
  );
}
