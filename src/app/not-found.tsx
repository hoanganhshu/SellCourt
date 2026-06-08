import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center py-20">
      <div className="container text-center">
        <p className="text-sm font-medium text-muted-foreground">404</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tighter">
          Không tìm thấy trang
        </h1>
        <p className="mt-3 text-muted-foreground">
          Trang bạn tìm kiếm không tồn tại hoặc đã được di chuyển.
        </p>
        <Button className="mt-8" asChild>
          <Link href="/">Về trang chủ</Link>
        </Button>
      </div>
    </section>
  );
}
