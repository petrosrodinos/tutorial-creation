// The courses ship with the app, so these hooks read static content. When courses move to the API,
// only these hooks change: they become TanStack Query hooks over features/courses/services.

import { useMemo } from "react";
import { COURSES, findLesson } from "@/features/courses/content";
import type { Course, LessonLocation } from "@/features/courses/interfaces/courses.interfaces";

export const useCourses = (): Course[] => COURSES;

/** The lesson with this id and its course, or null if there is none. */
export const useLesson = (lessonId: string | undefined): LessonLocation | null => useMemo(() => findLesson(lessonId), [lessonId]);
