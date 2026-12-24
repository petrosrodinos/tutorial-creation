import { act, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { COURSES } from "@/features/courses/content";
import { usePlaybackStore } from "@/stores/playback";
import { useProgressStore } from "@/stores/progress";
import { renderAt } from "@/test/render-app";

vi.mock("@/features/narration/services/narration.services", () => ({
  getVoicePack: vi.fn(() => Promise.reject(new Error("HTTP 404"))),
}));

const crypto = COURSES[0];
const poker = COURSES[1];

describe("lesson page", () => {
  beforeEach(() => {
    useProgressStore.setState({ watchedLessonIds: [] });
    usePlaybackStore.setState({ speed: "1", voiceEnabled: true });
  });
  afterEach(() => {
    vi.useRealTimers();
    delete document.documentElement.dataset.course;
  });

  test("shows the lesson, its menu, exercise, side panel and quiz", () => {
    const lesson = crypto.lessons[0];
    renderAt(`/lessons/${lesson.id}`);
    const player = screen.getByRole("region", { name: "Lesson player" });
    expect(within(player).getByRole("heading", { name: lesson.name })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Lessons" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: lesson.name })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("heading", { name: lesson.exercise.title })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "In your code" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Check yourself" })).toBeInTheDocument();
    expect(screen.getByTestId("stage").querySelector("svg")).not.toBeNull();
    expect(screen.getAllByRole("button", { name: /^Scene \d+:/ })).toHaveLength(lesson.scenes.length);
  });

  test("a poker lesson shows tips and turns the page green", () => {
    const lesson = poker.lessons[0];
    renderAt(`/lessons/${lesson.id}`);
    expect(screen.getByRole("heading", { name: lesson.tips!.title })).toBeInTheDocument();
    expect(document.documentElement.dataset.course).toBe("texas-holdem");
  });

  test("an unknown lesson goes back to the home page", () => {
    renderAt("/lessons/does-not-exist");
    expect(screen.getByRole("heading", { level: 2, name: "Computers and security" })).toBeInTheDocument();
  });

  test("Next and Back move between scenes and the caption follows", async () => {
    const lesson = crypto.lessons[1];
    renderAt(`/lessons/${lesson.id}`);
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByRole("button", { name: `Scene 2: ${lesson.scenes[1].title}` })).toHaveAttribute("aria-current", "step");
    expect(screen.getByText(lesson.scenes[1].sentences[0])).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByRole("button", { name: `Scene 1: ${lesson.scenes[0].title}` })).toHaveAttribute("aria-current", "step");
    await user.click(screen.getByRole("button", { name: `Scene 3: ${lesson.scenes[2].title}` }));
    expect(screen.getByText(lesson.scenes[2].sentences[0])).toBeInTheDocument();
  });

  test("the arrow keys and the space bar control the player", async () => {
    const lesson = crypto.lessons[1];
    renderAt(`/lessons/${lesson.id}`);
    const user = userEvent.setup();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("button", { name: `Scene 2: ${lesson.scenes[1].title}` })).toHaveAttribute("aria-current", "step");
    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("button", { name: `Scene 1: ${lesson.scenes[0].title}` })).toHaveAttribute("aria-current", "step");
    await user.keyboard(" ");
    expect(screen.getByRole("button", { name: "Pause" })).toBeInTheDocument();
    await user.keyboard(" ");
    expect(screen.getByRole("button", { name: "Play" })).toBeInTheDocument();
  });

  test("without a recording it falls back and still plays the whole lesson to the end", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const lesson = poker.lessons[0];
    renderAt(`/lessons/${lesson.id}`);
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    await user.click(screen.getByRole("button", { name: "Play" }));
    expect(screen.getByRole("button", { name: "Pause" })).toBeInTheDocument();
    await act(() => vi.advanceTimersByTimeAsync(100));
    expect(screen.getByText(/The recorded voice did not load \(HTTP 404\)/)).toBeInTheDocument();

    await act(() => vi.advanceTimersByTimeAsync(10 * 60 * 1000));
    expect(screen.getByRole("button", { name: "Play again" })).toBeInTheDocument();
    expect(screen.getByText("Lesson finished. Try the exercise below.")).toBeInTheDocument();
    expect(useProgressStore.getState().watchedLessonIds).toEqual([lesson.id]);
    expect(within(screen.getByRole("navigation", { name: "Lessons" })).getByText("Watched")).toBeInTheDocument();
  });

  test("with the voice off it reads the captions on its own", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const lesson = crypto.lessons[0];
    renderAt(`/lessons/${lesson.id}`);
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    await user.click(screen.getByRole("button", { name: "Voice on" }));
    expect(screen.getByRole("button", { name: "Voice off" })).toHaveAttribute("aria-pressed", "false");
    await user.click(screen.getByRole("button", { name: "Play" }));
    await act(() => vi.advanceTimersByTimeAsync(10 * 60 * 1000));
    expect(screen.queryByText(/did not load/)).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Play again" })).toBeInTheDocument();
  });

  test("the footer leads to the next lesson, and the last one back home", async () => {
    const user = userEvent.setup();
    renderAt(`/lessons/${crypto.lessons[0].id}`);
    await user.click(screen.getByRole("button", { name: `Next: ${crypto.lessons[1].name}` }));
    expect(screen.getByRole("link", { name: crypto.lessons[1].name })).toHaveAttribute("aria-current", "page");
  });

  test("the last lesson's footer goes home", async () => {
    const user = userEvent.setup();
    renderAt(`/lessons/${crypto.lessons.at(-1)!.id}`);
    expect(screen.getByText(crypto.lastLessonText)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "All tutorials" }));
    expect(screen.getByRole("heading", { level: 2, name: "Computers and security" })).toBeInTheDocument();
  });

  test("the quiz marks right and wrong answers", async () => {
    const user = userEvent.setup();
    const lesson = crypto.lessons[0];
    renderAt(`/lessons/${lesson.id}`);
    const { question, options, answer, explanation } = lesson.quiz[0];
    const group = screen.getByRole("group", { name: question });
    const wrong = options.findIndex((_, i) => i !== answer);
    await user.click(within(group).getByRole("button", { name: options[wrong] }));
    expect(within(group).getByRole("status")).toHaveTextContent("Not that one. Try again.");
    await user.click(within(group).getByRole("button", { name: options[answer] }));
    expect(within(group).getByRole("status")).toHaveTextContent(`Correct. ${explanation}`);
  });

  test("the speed is remembered", async () => {
    const user = userEvent.setup();
    renderAt(`/lessons/${crypto.lessons[0].id}`);
    await user.click(screen.getByRole("combobox", { name: "Speed" }));
    await user.click(await screen.findByRole("option", { name: "Faster" }));
    expect(usePlaybackStore.getState().speed).toBe("1.2");
    expect(JSON.parse(localStorage.getItem("playback")!).state.speed).toBe("1.2");
  });

  test("the code can be copied", async () => {
    const user = userEvent.setup();
    const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
    const lesson = crypto.lessons[0];
    renderAt(`/lessons/${lesson.id}`);
    await user.click(screen.getByRole("button", { name: "Copy code" }));
    expect(writeText).toHaveBeenCalledWith(lesson.code!.source);
    expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument();
  });
});
