import { useEffect } from "react";

/** Lets a course recolour the whole page (see styles/courses/) while one of its lessons is open. */
export const useCourseTheme = (courseId: string) => {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.course = courseId;
    return () => {
      delete root.dataset.course;
    };
  }, [courseId]);
};
