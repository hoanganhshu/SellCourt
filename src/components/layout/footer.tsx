import Link from "next/link";
import { categories } from "@/lib/data/categories";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  product: [
    { href: "/khoa-hoc", label: "Khóa học" },
    { href: "/combo", label: "Combo" },
    { href: "/danh-muc", label: "Danh mục" },
    { href: "/giang-vien", label: "Giảng viên" },
  ],
  support: [
    { href: "/cau-hoi-thuong-gap", label: "FAQ" },
    { href: "/huong-dan", label: "Hướng dẫn" },
    { href: "/lien-he", label: "Liên hệ" },
    { href: "/chinh-sach-hoan-tien", label: "Hoàn tiền" },
  ],
  company: [
    { href: "/ve-chung-toi", label: "Về chúng tôi" },
    { href: "/blog", label: "Blog" },
  ],
  legal: [
    { href: "/dieu-khoan-su-dung", label: "Điều khoản" },
    { href: "/chinh-sach-bao-mat", label: "Bảo mật" },
    { href: "/chinh-sach-cookie", label: "Cookie" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
              <span className="flex size-7 items-center justify-center rounded-md bg-foreground text-xs font-bold text-background">
                W
              </span>
              WebSellCourt
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Nền tảng khóa học trực tuyến cao cấp. Học từ chuyên gia, phát triển kỹ năng thực tế.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-medium">Sản phẩm</h4>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium">Danh mục</h4>
            <ul className="mt-4 space-y-2.5">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/danh-muc/${cat.slug}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium">Hỗ trợ</h4>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-10" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} WebSellCourt. All rights reserved.
          </p>
          <div className="flex gap-6">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
