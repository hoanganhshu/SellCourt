import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  combos,
  getComboBySlug,
  getComboCourses,
} from "@/lib/data/courses";
import { formatPrice } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return combos.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const combo = getComboBySlug(slug);
  if (!combo) return { title: "Không tìm thấy" };
  return { title: combo.title, description: combo.description };
}

export default async function ComboDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const combo = getComboBySlug(slug);
  if (!combo) notFound();

  const includedCourses = getComboCourses(combo);
  const savings = Math.round((1 - combo.price / combo.originalPrice) * 100);

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Trang chủ", href: "/" },
          { label: "Combo", href: "/combo" },
          { label: combo.title },
        ]}
      />

      <section className="pb-20">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
            <div>
              <Badge className="mb-4">Tiết kiệm {savings}%</Badge>
              <h1 className="text-3xl font-semibold tracking-tighter sm:text-4xl">
                {combo.title}
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">{combo.description}</p>

              <div className="relative mt-8 aspect-video overflow-hidden rounded-xl border">
                <Image
                  src={combo.thumbnail}
                  alt={combo.title}
                  fill
                  className="object-cover"
                />
              </div>

              <Separator className="my-10" />

              <h2 className="text-xl font-semibold tracking-tight">
                Khóa học trong combo
              </h2>
              <div className="mt-6 space-y-4">
                {includedCourses.map((course) => (
                  <Link
                    key={course.id}
                    href={`/khoa-hoc/${course.slug}`}
                    className="flex items-center gap-4 rounded-xl border bg-card p-4 transition-colors hover:bg-muted/50"
                  >
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-lg">
                      <Image
                        src={course.thumbnail}
                        alt={course.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-medium tracking-tight">{course.title}</h3>
                      <p className="text-sm text-muted-foreground line-through">
                        {formatPrice(course.price)}
                      </p>
                    </div>
                    <Check className="size-5 shrink-0 text-emerald-600" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:sticky lg:top-20 lg:self-start">
              <div className="rounded-xl border bg-card p-6 card-elevated">
                <p className="text-sm text-muted-foreground">Giá combo</p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-3xl font-semibold tracking-tighter">
                    {formatPrice(combo.price)}
                  </span>
                  <span className="text-muted-foreground line-through">
                    {formatPrice(combo.originalPrice)}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-emerald-600">
                  Tiết kiệm {formatPrice(combo.originalPrice - combo.price)}
                </p>
                <Button size="lg" className="mt-6 w-full" asChild>
                  <Link href="/thanh-toan">Mua combo ngay</Link>
                </Button>
                <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                  <li>✓ Truy cập {includedCourses.length} khóa học</li>
                  <li>✓ Truy cập trọn đời</li>
                  <li>✓ Hoàn tiền 7 ngày</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
