import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Check,
  Clock,
  Play,
  Star,
  Users,
  BookOpen,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { CourseGrid } from "@/components/courses/course-grid";
import { PurchaseCard } from "@/components/courses/purchase-card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  courses,
  getCourseBySlug,
  levelLabels,
} from "@/lib/data/courses";
import { getCategoryBySlug } from "@/lib/data/categories";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return { title: "Không tìm thấy" };
  return {
    title: course.title,
    description: course.shortDescription,
  };
}

export default async function CourseDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  const category = getCategoryBySlug(course.categorySlug);
  const related = courses
    .filter((c) => c.categorySlug === course.categorySlug && c.id !== course.id)
    .slice(0, 3);

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Trang chủ", href: "/" },
          { label: "Khóa học", href: "/khoa-hoc" },
          ...(category
            ? [{ label: category.name, href: `/danh-muc/${category.slug}` }]
            : []),
          { label: course.title },
        ]}
      />

      <section className="pb-20">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-12">
            <div>
              <div className="flex flex-wrap gap-2">
                {course.bestseller && <Badge>Bán chạy</Badge>}
                {course.isNew && <Badge variant="secondary">Mới</Badge>}
                <Badge variant="outline">{levelLabels[course.level]}</Badge>
              </div>

              <h1 className="mt-4 text-3xl font-semibold tracking-tighter text-balance sm:text-4xl">
                {course.title}
              </h1>

              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                {course.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Star className="size-4 fill-amber-400 text-amber-400" />
                  <span className="font-medium text-foreground">{course.rating}</span>
                  ({course.reviewCount} đánh giá)
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="size-4" />
                  {course.studentCount.toLocaleString("vi-VN")} học viên
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="size-4" />
                  {course.duration}
                </span>
                <span className="flex items-center gap-1.5">
                  <BookOpen className="size-4" />
                  {course.lessonCount} bài học
                </span>
              </div>

              <div className="relative mt-8 aspect-video overflow-hidden rounded-xl border bg-muted">
                <Image
                  src={course.thumbnail}
                  alt={course.title}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <button className="flex size-16 items-center justify-center rounded-full bg-white/90 shadow-lg transition-transform hover:scale-105">
                    <Play className="size-6 fill-foreground text-foreground ml-0.5" />
                  </button>
                </div>
              </div>

              <div className="mt-10 lg:hidden">
                <PurchaseCard course={course} />
              </div>

              <Separator className="my-10" />

              <div>
                <h2 className="text-xl font-semibold tracking-tight">
                  Bạn sẽ học được gì
                </h2>
                <ul className="mt-4 space-y-3">
                  {course.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-3 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                      <span className="text-muted-foreground">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Separator className="my-10" />

              <div>
                <h2 className="text-xl font-semibold tracking-tight">Giảng viên</h2>
                <div className="mt-4 flex items-center gap-4">
                  <Image
                    src={course.instructor.avatar}
                    alt={course.instructor.name}
                    width={56}
                    height={56}
                    className="rounded-full object-cover"
                  />
                  <div>
                    <Link
                      href={`/giang-vien/${course.instructor.slug}`}
                      className="font-medium hover:underline"
                    >
                      {course.instructor.name}
                    </Link>
                    <p className="text-sm text-muted-foreground">
                      {course.instructor.title}
                    </p>
                  </div>
                </div>
              </div>

              {related.length > 0 && (
                <>
                  <Separator className="my-10" />
                  <div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      Khóa học liên quan
                    </h2>
                    <div className="mt-6">
                      <CourseGrid courses={related} />
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="hidden lg:block">
              <div className="sticky top-20">
                <PurchaseCard course={course} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
