"use client";

import { StaggerContainer, StaggerItem } from "@/components/motion/stagger-container";
import { CourseCard } from "@/components/courses/course-card";
import type { Course } from "@/lib/data/courses";

export function CourseGrid({ courses }: { courses: Course[] }) {
  if (courses.length === 0) {
    return (
      <div className="rounded-xl border bg-card p-12 text-center">
        <p className="text-muted-foreground">Chưa có khóa học trong danh mục này.</p>
      </div>
    );
  }

  return (
    <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((course) => (
        <StaggerItem key={course.id}>
          <CourseCard course={course} />
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}
