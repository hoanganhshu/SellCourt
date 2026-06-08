"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { categories } from "@/lib/data/categories";

const navLinks = [
  { href: "/khoa-hoc", label: "Khóa học" },
  { href: "/combo", label: "Combo" },
  { href: "/danh-muc", label: "Danh mục" },
  { href: "/giang-vien", label: "Giảng viên" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/75 backdrop-blur-2xl backdrop-saturate-150 supports-[backdrop-filter]:bg-background/65">
      <div className="container flex h-[60px] items-center justify-between">
        <div className="flex items-center gap-10">
          <Link
            href="/"
            className="flex items-center gap-2.5 font-semibold tracking-[-0.02em]"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-foreground text-xs font-bold text-background">
              W
            </span>
            <span className="hidden sm:inline">WebSellCourt</span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex">
            <div
              className="relative"
              onMouseEnter={() => setCategoriesOpen(true)}
              onMouseLeave={() => setCategoriesOpen(false)}
            >
              <button
                className={cn(
                  "rounded-lg px-4 py-2.5 text-base font-semibold text-muted-foreground transition-colors hover:text-foreground",
                  categoriesOpen && "text-foreground bg-muted/60"
                )}
              >
                Danh mục
              </button>

              {categoriesOpen && (
                <div className="absolute left-0 top-full pt-3">
                  <div className="w-[540px] rounded-2xl border bg-card/95 p-5 shadow-[0_24px_64px_oklch(0_0_0/12%)] backdrop-blur-xl card-elevated">
                    <div className="grid grid-cols-2 gap-1">
                      {categories.map((cat) => (
                        <Link
                          key={cat.id}
                          href={`/danh-muc/${cat.slug}`}
                          className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-colors hover:bg-muted/80"
                          onClick={() => setCategoriesOpen(false)}
                        >
                          <cat.icon className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.5} />
                          <div>
                            <div className="font-medium">{cat.name}</div>
                            <div className="text-xs text-muted-foreground">
                              {cat.courseCount} khóa học
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {navLinks.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-4 py-2.5 text-base font-semibold text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1.5">
          <Button variant="ghost" size="icon" asChild className="hidden sm:flex text-muted-foreground">
            <Link href="/tim-kiem" aria-label="Tìm kiếm">
              <Search className="size-4" />
            </Link>
          </Button>

          <Button variant="ghost" size="icon" asChild className="text-muted-foreground">
            <Link href="/gio-hang" aria-label="Giỏ hàng">
              <ShoppingBag className="size-4" />
            </Link>
          </Button>

          <Button variant="ghost" size="default" asChild className="hidden sm:inline-flex text-base font-semibold text-muted-foreground">
            <Link href="/dang-nhap">Đăng nhập</Link>
          </Button>

          <Button
            size="default"
            asChild
            className="hidden sm:inline-flex h-10 px-6 text-base font-bold shadow-[0_2px_12px_oklch(0_0_0/10%)]"
          >
            <Link href="/dang-ky">Đăng ký</Link>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t bg-background/95 px-5 py-5 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl px-4 py-3 text-sm font-medium transition-colors hover:bg-muted"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 flex gap-2">
              <Button variant="outline" size="sm" asChild className="flex-1">
                <Link href="/dang-nhap">Đăng nhập</Link>
              </Button>
              <Button size="sm" asChild className="flex-1 font-semibold">
                <Link href="/dang-ky">Bắt đầu</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
