import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Đăng nhập",
};

export default function LoginPage() {
  return (
    <section className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 font-semibold">
            <span className="flex size-8 items-center justify-center rounded-md bg-foreground text-sm font-bold text-background">
              W
            </span>
          </Link>
          <h1 className="mt-6 text-2xl font-semibold tracking-tight">Đăng nhập</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Chào mừng trở lại WebSellCourt
          </p>
        </div>

        <form className="mt-8 space-y-4">
          <Input type="email" placeholder="Email" />
          <Input type="password" placeholder="Mật khẩu" />
          <div className="flex justify-end">
            <Link
              href="/quen-mat-khau"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Quên mật khẩu?
            </Link>
          </div>
          <Button type="submit" className="w-full" size="lg">
            Đăng nhập
          </Button>
        </form>

        <Separator className="my-6" />

        <p className="text-center text-sm text-muted-foreground">
          Chưa có tài khoản?{" "}
          <Link href="/dang-ky" className="font-medium text-foreground hover:underline">
            Đăng ký
          </Link>
        </p>
      </div>
    </section>
  );
}
