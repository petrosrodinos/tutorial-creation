import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";
import { COURSES } from "@/features/courses/content";
import { useProgressStore } from "@/stores/progress";
import { renderAt } from "@/test/render-app";

describe("home page", () => {
  test("lists every course under its category, with every lesson", () => {
    useProgressStore.setState({ watchedLessonIds: [] });
    renderAt("/");
    expect(screen.getByRole("heading", { level: 2, name: "Computers and security" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Games and strategy" })).toBeInTheDocument();
    for (const course of COURSES) {
      expect(screen.getByRole("heading", { level: 3, name: course.name })).toBeInTheDocument();
      for (const lesson of course.lessons)
        expect(screen.getByRole("link", { name: lesson.name })).toHaveAttribute("href", `/lessons/${lesson.id}`);
    }
    expect(screen.getAllByRole("link", { name: "Start" })).toHaveLength(COURSES.length);
  });

  test("offers to continue with the first unwatched lesson", () => {
    const [first, second] = COURSES[0].lessons;
    useProgressStore.setState({ watchedLessonIds: [first.id] });
    renderAt("/");
    expect(screen.getByRole("link", { name: `Continue: ${second.name}` })).toHaveAttribute("href", `/lessons/${second.id}`);
    expect(screen.getByText(`${COURSES[0].lessons.length} lessons, 1 watched`)).toBeInTheDocument();
  });

  test("opens a lesson", async () => {
    useProgressStore.setState({ watchedLessonIds: [] });
    renderAt("/");
    const lesson = COURSES[1].lessons[2];
    await userEvent.click(screen.getByRole("link", { name: lesson.name }));
    const player = await screen.findByRole("region", { name: "Lesson player" });
    expect(within(player).getByRole("heading", { level: 2, name: lesson.name })).toBeInTheDocument();
  });
});
