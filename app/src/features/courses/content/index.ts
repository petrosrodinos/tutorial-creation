// Every course, in the order of the home page. To add one, create a folder like cryptography/ and list it here.

import type { Course, LessonLocation } from "@/features/courses/interfaces/courses.interfaces";
import { cryptographyCourse } from "@/features/courses/content/cryptography/course";
import { texasHoldemCourse } from "@/features/courses/content/texas-holdem/course";

export const COURSES: Course[] = [cryptographyCourse, texasHoldemCourse];

export function findLesson(lessonId: string | undefined): LessonLocation | null {
  for (const course of COURSES) {
    const lesson = course.lessons.find(({ id }) => id === lessonId);
    if (lesson) return { course, lesson };
  }
  return null;
}
