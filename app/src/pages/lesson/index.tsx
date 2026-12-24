import { useEffect, type FC } from "react";
import { Navigate, useParams } from "react-router-dom";
import { SiteHeader } from "@/components/layout/site-header";
import { useLesson } from "@/features/courses/hooks/use-courses";
import { usePageMetadata } from "@/hooks/use-page-metadata";
import { ExerciseSection } from "@/pages/lesson/components/exercise-section";
import { LessonFooter } from "@/pages/lesson/components/lesson-footer";
import { LessonMenu } from "@/pages/lesson/components/lesson-menu";
import { LessonQuiz } from "@/pages/lesson/components/lesson-quiz";
import { ScenePlayer } from "@/pages/lesson/components/scene-player";
import { SidePanel } from "@/pages/lesson/components/side-panel";
import { useCourseTheme } from "@/pages/lesson/hooks/use-course-theme";
import { Routes } from "@/routes/routes";

const LessonPage: FC = () => {
  const { lessonId } = useParams();
  const location = useLesson(lessonId);
  useCourseTheme(location?.course.id ?? "");
  usePageMetadata({ title: location ? `${location.lesson.name} · ${location.course.name}` : undefined });

  useEffect(() => window.scrollTo(0, 0), [lessonId]);

  if (!location) return <Navigate to={Routes.home} replace />;
  const { course, lesson } = location;

  return (
    <>
      <SiteHeader title={course.name} intro={course.intro} showHomeLink>
        <LessonMenu course={course} current={lesson} />
      </SiteHeader>
      <main>
        <ScenePlayer course={course} lesson={lesson} />
        <ExerciseSection lesson={lesson} />
        <section aria-label="More about this lesson">
          <div
            key={lesson.id}
            className="page-container grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] items-start gap-x-[52px] gap-y-9 py-[38px]"
          >
            <SidePanel lesson={lesson} />
            <LessonQuiz questions={lesson.quiz} />
          </div>
        </section>
      </main>
      <LessonFooter course={course} lesson={lesson} />
    </>
  );
};

export default LessonPage;
