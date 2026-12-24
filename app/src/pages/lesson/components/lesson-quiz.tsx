import { useState, type FC } from "react";
import { Button } from "@/components/ui/button";
import type { QuizQuestion } from "@/features/courses/interfaces/courses.interfaces";
import { cn } from "@/lib/utils";

interface QuizQuestionFieldProps {
  question: QuizQuestion;
}

const QuizQuestionField: FC<QuizQuestionFieldProps> = ({ question }) => {
  const [tried, setTried] = useState<number[]>([]);
  const last = tried.at(-1);

  return (
    <fieldset className="mt-3.5 mb-6 grid gap-2">
      <legend className="pb-2 text-lg font-semibold">{question.question}</legend>
      {question.options.map((option, index) => {
        const picked = tried.includes(index);
        const correct = index === question.answer;
        return (
          <Button
            key={option}
            variant="line"
            size="touch"
            onClick={() => setTried((previous) => [...previous.filter((i) => i !== index), index])}
            className={cn(
              "h-auto justify-start border-border text-left font-medium whitespace-normal",
              picked && correct && "border-signal bg-signal font-bold text-on-signal",
              picked && !correct && "border-alert bg-alert text-white",
            )}
          >
            {option}
          </Button>
        );
      })}
      <p role="status">
        {last === undefined ? "" : last === question.answer ? `Correct. ${question.explanation}` : "Not that one. Try again."}
      </p>
    </fieldset>
  );
};

interface LessonQuizProps {
  questions: QuizQuestion[];
}

export const LessonQuiz: FC<LessonQuizProps> = ({ questions }) => (
  <div>
    <h3 className="text-3xl font-bold">Check yourself</h3>
    <div className="mt-3">
      {questions.map((question) => (
        <QuizQuestionField key={question.question} question={question} />
      ))}
    </div>
  </div>
);
