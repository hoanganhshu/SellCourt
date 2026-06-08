import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { StatCards } from "@/components/dashboard/stat-cards";
import { courses } from "@/lib/data/courses";

export const metadata: Metadata = {
  title: "Học viên",
};

const enrolledCourses = courses.slice(0, 3);

export default function StudentDashboardPage() {
  return (
    <>
      <PageHeader
        eyebrow="Học viên"
        title="Xin chào, Ngọc Linh"
        description="Tiếp tục hành trình học tập của bạn."
      />

      <section className="border-b">
        <div className="container py-10">
          <StatCards />
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container space-y-10">
          <div className="rounded-2xl border bg-card p-6 md:p-8 card-elevated">
            <p className="text-sm font-medium text-muted-foreground">Tiếp tục học</p>
            <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl sm:w-48">
                <Image
                  src={enrolledCourses[0].thumbnail}
                  alt={enrolledCourses[0].title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-semibold tracking-tight">
                  {enrolledCourses[0].title}
                </h2>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                  <div className="h-full w-[45%] rounded-full bg-foreground" />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">45% hoàn thành</p>
                <Button className="mt-4" asChild>
                  <Link href={`/hoc-vien/khoa-hoc/${enrolledCourses[0].slug}/hoc`}>
                    Tiếp tục học
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold tracking-tight">Khóa học của tôi</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {enrolledCourses.map((course) => (
                <Link
                  key={course.id}
                  href={`/hoc-vien/khoa-hoc/${course.slug}/hoc`}
                  className="group flex gap-4 rounded-xl border bg-card p-4 transition-all hover:card-elevated-hover hover:-translate-y-0.5"
                >
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={course.thumbnail}
                      alt={course.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-medium tracking-tight line-clamp-2 group-hover:underline">
                      {course.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                      <BookOpen className="size-3" />
                      {course.lessonCount} bài học
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
