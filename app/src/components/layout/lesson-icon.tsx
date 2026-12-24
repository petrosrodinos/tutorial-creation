import type { FC } from "react";
import type { Course, Lesson } from "@/features/courses/interfaces/courses.interfaces";
import { cn } from "@/lib/utils";

interface LessonIconProps {
  course: Course;
  lesson: Lesson;
  className?: string;
}

/** The small picture of a lesson (a signal flag, a playing card…), drawn by its course as SVG markup. */
export const LessonIcon: FC<LessonIconProps> = ({ course, lesson, className }) => (
  <span aria-hidden="true" className={cn("lesson-icon block", className)} dangerouslySetInnerHTML={{ __html: course.lessonIcon(lesson) }} />
);
