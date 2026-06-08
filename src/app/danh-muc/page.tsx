import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { categories } from "@/lib/data/categories";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Danh mục",
  description: "Khám phá 12 danh mục khóa học tại WebSellCourt.",
};

export default function CategoriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Danh mục"
        title="Tất cả danh mục"
        description="Chọn lĩnh vực phù hợp với mục tiêu phát triển của bạn."
      />
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/danh-muc/${cat.slug}`}
                className="group flex items-start gap-4 rounded-xl border bg-card p-6 card-elevated transition-all duration-300 hover:card-elevated-hover hover:-translate-y-0.5"
              >
                <div
                  className={cn(
                    "flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br",
                    cat.color
                  )}
                >
                  <cat.icon className="size-6 text-foreground/70" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold tracking-tight">{cat.name}</h2>
                    <ArrowUpRight className="size-4 text-muted-foreground opacity-0 transition-all group-hover:opacity-100" />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {cat.description}
                  </p>
                  <p className="mt-3 text-xs font-medium text-muted-foreground">
                    {cat.courseCount} khóa học
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
