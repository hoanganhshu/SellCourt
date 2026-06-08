import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { CourseGrid } from "@/components/courses/course-grid";
import { categories, getCategoryBySlug } from "@/lib/data/categories";
import { getCoursesByCategory } from "@/lib/data/courses";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Không tìm thấy" };
  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const categoryCourses = getCoursesByCategory(slug);

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Trang chủ", href: "/" },
          { label: "Danh mục", href: "/danh-muc" },
          { label: category.name },
        ]}
      />

      <section className="border-b section-soft">
        <div className="container py-12 md:py-16">
          <div className="flex items-start gap-5">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-xl border bg-card">
              <category.icon className="size-7 text-muted-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-semibold tracking-tighter sm:text-4xl">
                {category.name}
              </h1>
              <p className="mt-3 max-w-xl text-muted-foreground">
                {category.description}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {categoryCourses.length || category.courseCount} khóa học
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container">
          <CourseGrid courses={categoryCourses} />
        </div>
      </section>
    </>
  );
}
