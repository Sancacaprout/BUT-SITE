import { notFound } from "next/navigation";
import { CoursePlayer } from "@/components/courses/course-player";
import { courses, getCourseBySlug } from "@/content/courses";

export function generateStaticParams() {
  return courses.map((course) => ({ courseSlug: course.slug }));
}

export default async function CoursePage({ params }: { params: Promise<{ courseSlug: string }> }) {
  const { courseSlug } = await params;
  const course = getCourseBySlug(courseSlug);

  if (!course) {
    notFound();
  }

  return <CoursePlayer course={course} />;
}
