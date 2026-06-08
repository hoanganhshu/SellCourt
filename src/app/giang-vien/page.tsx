import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { courses } from "@/lib/data/courses";

export const metadata: Metadata = {
  title: "Giảng viên",
};

const instructors = Array.from(
  new Map(courses.map((c) => [c.instructor.slug, c.instructor])).values()
);

export default function InstructorsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Giảng viên"
        title="Đội ngũ chuyên gia"
        description="Học từ những người đang làm việc thực tế trong ngành."
      />
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {instructors.map((instructor) => {
              const instructorCourses = courses.filter(
                (c) => c.instructor.slug === instructor.slug
              );
              return (
                <Link
                  key={instructor.slug}
                  href={`/giang-vien/${instructor.slug}`}
                  className="group rounded-xl border bg-card p-6 text-center card-elevated transition-all hover:card-elevated-hover hover:-translate-y-0.5"
                >
                  <Image
                    src={instructor.avatar}
                    alt={instructor.name}
                    width={80}
                    height={80}
                    className="mx-auto rounded-full object-cover"
                  />
                  <h2 className="mt-4 font-semibold tracking-tight group-hover:underline">
                    {instructor.name}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">{instructor.title}</p>
                  <p className="mt-3 text-xs text-muted-foreground">
                    {instructorCourses.length} khóa học
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
