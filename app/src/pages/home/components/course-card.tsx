import type { FC } from "react";
import { Link } from "react-router-dom";
import { LessonIcon } from "@/components/layout/lesson-icon";
import type { Course } from "@/features/courses/interfaces/courses.interfaces";
import { Routes } from "@/routes/routes";
import { useProgressStore } from "@/stores/progress";

interface CourseCardProps {
  course: Course;
}

export const CourseCard: FC<CourseCardProps> = ({ course }) => {
  const watchedIds = useProgressStore((state) => state.watchedLessonIds);
  const { lessons } = course;
  const watched = lessons.filter(({ id }) => watchedIds.includes(id)).length;
  const next = lessons.find(({ id }) => !watchedIds.includes(id)) ?? lessons[0];
  const action = !watched ? "Start" : watched < lessons.length ? `Continue: ${next.name}` : "Watch again";

  return (
    <div
      data-course-card={course.id}
      className="grid grid-cols-1 items-center gap-x-11 gap-y-6 rounded-lg bg-stage p-[clamp(20px,3vw,34px)] text-on-stage md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"
    >
      <div>
        <h3 className="text-[clamp(30px,3.8vw,42px)] font-bold">{course.name}</h3>
        <p className="mt-2 text-on-stage-soft">{course.summary}</p>
        <p className="mt-2 text-on-stage-soft">
          {lessons.length} lessons{watched ? `, ${watched} watched` : ""}
        </p>
        <Link
          to={Routes.lessons.byId(next.id)}
          className="mt-[18px] inline-block rounded-md bg-signal px-5 py-[11px] text-[19px] font-bold text-stage-deep hover:underline"
        >
          {action}
        </Link>
      </div>
      <ol className="grid grid-cols-4 gap-x-3 gap-y-3.5">
        {lessons.map((lesson) => (
          <li key={lesson.id}>
            <Link to={Routes.lessons.byId(lesson.id)} className="block text-sm leading-tight font-semibold text-on-stage hover:underline">
              <LessonIcon course={course} lesson={lesson} className="mb-1.5 [&_svg]:block [&_svg]:h-[52px] [&_svg]:max-w-full" />
              {lesson.name}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
};
