import type { FC } from "react";
import { useNavigate } from "react-router-dom";
import { SiteFooter } from "@/components/layout/site-footer";
import { Button } from "@/components/ui/button";
import type { Course, Lesson } from "@/features/courses/interfaces/courses.interfaces";
import { Routes } from "@/routes/routes";
import { useProgressStore } from "@/stores/progress";

interface LessonFooterProps {
  course: Course;
  lesson: Lesson;
}

export const LessonFooter: FC<LessonFooterProps> = ({ course, lesson }) => {
  const navigate = useNavigate();
  const watchedIds = useProgressStore((state) => state.watchedLessonIds);
  const next = course.lessons[course.lessons.indexOf(lesson) + 1];
  const allWatched = course.lessons.every(({ id }) => watchedIds.includes(id));
  const text = allWatched ? course.finishedText : next ? `Up next: ${next.summary}` : course.lastLessonText;

  return (
    <SiteFooter creditsHtml={course.credits}>
      <p>{text}</p>
      <Button
        variant="signal"
        size="touch"
        className="text-[19px]"
        onClick={() => navigate(next ? Routes.lessons.byId(next.id) : Routes.home)}
      >
        {next ? `Next: ${next.name}` : "All tutorials"}
      </Button>
    </SiteFooter>
  );
};
