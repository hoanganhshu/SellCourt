import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { CourseGrid } from "@/components/courses/course-grid";
import { courses } from "@/lib/data/courses";

export const metadata: Metadata = {
  title: "Khóa học",
  description: "Khám phá tất cả khóa học trực tuyến chất lượng cao tại WebSellCourt.",
};

export default function CoursesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Khóa học"
        title="Tất cả khóa học"
        description="Được chọn lọc bởi đội ngũ chuyên gia — tập trung vào kỹ năng thực chiến."
      />
      <section className="py-12 md:py-16">
        <div className="container">
          <CourseGrid courses={courses} />
        </div>
      </section>
    </>
  );
}
