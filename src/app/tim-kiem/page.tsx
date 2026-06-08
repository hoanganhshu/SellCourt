import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { CourseGrid } from "@/components/courses/course-grid";
import { courses } from "@/lib/data/courses";

export const metadata: Metadata = {
  title: "Tìm kiếm",
};

export default function SearchPage() {
  return (
    <>
      <PageHeader
        title="Kết quả tìm kiếm"
        description="Tìm thấy 8 khóa học phù hợp."
      />
      <section className="py-12 md:py-16">
        <div className="container">
          <CourseGrid courses={courses} />
        </div>
      </section>
    </>
  );
}
