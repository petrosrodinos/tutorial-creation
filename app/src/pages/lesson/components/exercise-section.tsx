import type { FC } from "react";
import type { Lesson } from "@/features/courses/interfaces/courses.interfaces";
import { EXERCISES } from "@/pages/lesson/components/exercises";

interface ExerciseSectionProps {
  lesson: Lesson;
}

export const ExerciseSection: FC<ExerciseSectionProps> = ({ lesson }) => {
  const Exercise = EXERCISES[lesson.id];
  return (
    <section aria-labelledby="exercise-title" className="bg-exercise pt-9 pb-[42px]">
      <div className="page-container">
        <h3 id="exercise-title" className="mb-1.5 text-3xl font-bold">
          {lesson.exercise.title}
        </h3>
        <p>{lesson.exercise.intro}</p>
        <div data-testid="exercise" className="mt-5 grid gap-[18px] font-medium">
          {Exercise && <Exercise key={lesson.id} />}
        </div>
      </div>
    </section>
  );
};
