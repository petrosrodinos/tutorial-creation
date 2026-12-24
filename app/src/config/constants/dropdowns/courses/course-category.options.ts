import { CourseCategories, type CourseCategory } from "@/features/courses/interfaces/courses.interfaces";

/** Section titles on the home page, in this order. */
export const CourseCategoryOptions: { id: CourseCategory; label: string }[] = [
  { id: CourseCategories.COMPUTERS_AND_SECURITY, label: "Computers and security" },
  { id: CourseCategories.GAMES_AND_STRATEGY, label: "Games and strategy" },
];

export function getCourseCategoryLabel(category: CourseCategory | string): string {
  return CourseCategoryOptions.find((option) => option.id === category)?.label ?? category;
}
