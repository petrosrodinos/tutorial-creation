import type { FC } from "react";
import { Link } from "react-router-dom";
import { LessonIcon } from "@/components/layout/lesson-icon";
import type { Course, Lesson } from "@/features/courses/interfaces/courses.interfaces";
import { cn } from "@/lib/utils";
import { Routes } from "@/routes/routes";
import { useProgressStore } from "@/stores/progress";

interface LessonMenuProps {
  course: Course;
  current: Lesson;
}

export const LessonMenu: FC<LessonMenuProps> = ({ course, current }) => {
  const watchedIds = useProgressStore((state) => state.watchedLessonIds);

  return (
    <nav aria-label="Lessons" className="page-container grid grid-cols-4 items-start gap-2 pb-[18px] md:auto-cols-fr md:grid-flow-col">
      {course.lessons.map((lesson) => {
        const isCurrent = lesson.id === current.id;
        return (
          <Link
            key={lesson.id}
            to={Routes.lessons.byId(lesson.id)}
            aria-current={isCurrent ? "page" : undefined}
            className={cn(
              "rounded-md p-1.5 text-sm leading-tight font-semibold hover:bg-hover",
              isCurrent && "bg-stage text-on-stage hover:bg-stage",
            )}
          >
            <LessonIcon
              course={course}
              lesson={lesson}
              className="mb-1.5 [&_svg]:block [&_svg]:h-9 [&_svg]:max-w-full md:[&_svg]:h-[46px]"
            />
            {lesson.name}
            {watchedIds.includes(lesson.id) && <small className="block text-[13px] font-medium">Watched</small>}
          </Link>
        );
      })}
    </nav>
  );
};
