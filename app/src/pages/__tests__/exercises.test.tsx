import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, test, vi } from "vitest";
import { COURSES } from "@/features/courses/content";
import { EXERCISES } from "@/pages/lesson/components/exercises";

const Exercise = (lessonId: string) => {
  const Component = EXERCISES[lessonId];
  return <Component />;
};

/** Radix sliders move with the arrow keys. */
const nudge = (name: string, key: "ArrowRight" | "ArrowLeft" | "End" | "Home", times = 1) => {
  const thumb = screen.getByRole("slider", { name: new RegExp(name) });
  for (let i = 0; i < times; i++) fireEvent.keyDown(thumb, { key });
};

/** The live result, not the number beside a slider (an <output> is a status too). */
const result = () => {
  const regions = screen.getAllByRole("status").filter((element) => element.tagName !== "OUTPUT");
  expect(regions).toHaveLength(1);
  return regions[0];
};

const choose = async (label: string, option: string) => {
  await userEvent.click(screen.getByRole("combobox", { name: label }));
  await userEvent.click(await screen.findByRole("option", { name: option }));
};

describe("every exercise", () => {
  for (const course of COURSES) {
    for (const lesson of course.lessons) {
      test(`${lesson.id} renders without errors`, () => {
        const errors = vi.spyOn(console, "error");
        const { container } = render(Exercise(lesson.id));
        expect(container.textContent).not.toMatch(/undefined|NaN/);
        expect(errors).not.toHaveBeenCalled();
        errors.mockRestore();
      });
    }
  }
});

describe("cryptography exercises", () => {
  test("Caesar: Eve finds the key among 25 attempts", async () => {
    render(Exercise("keys"));
    expect(screen.getByText("Phhw ph dw qrrq")).toBeInTheDocument();
    const attempts = screen.getByTestId("attempts");
    expect(attempts.children).toHaveLength(25);
    expect(attempts.children[2]).toHaveTextContent("Meet me at noon");
    expect(attempts.children[2].className).toMatch(/bg-alert/);
    nudge("Key", "ArrowRight");
    expect(screen.getByText("Qiix qi ex rssr")).toBeInTheDocument();
    await userEvent.clear(screen.getByLabelText("Your message"));
    expect(screen.getByText("…")).toBeInTheDocument();
  });

  test("XOR: tapping a key bit changes the result, and the same key undoes it", async () => {
    render(Exercise("xor"));
    expect(screen.getByText(/72 \^ 107 = 35, 35 \^ 107 = 72 \(H\)/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Key bit 1: 0" }));
    expect(screen.getByText(/72 \^ 235 = 163, 163 \^ 235 = 72 \(H\)/)).toBeInTheDocument();
  });

  test("Hash: one changed character flips about half the bits", async () => {
    render(Exercise("hash"));
    expect(result()).toHaveTextContent(/of 256 bits flipped/);
    const second = screen.getByLabelText("Second text");
    await userEvent.clear(second);
    await userEvent.type(second, "pay Bob 10");
    expect(result()).toHaveTextContent("Identical fingerprints");
  });

  test("Exchange: both sides agree, and Eve can hunt", async () => {
    render(Exercise("exchange"));
    expect(screen.getByText("Eve only sees 8 and 19. Both sides end with 2.")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Hunt as Eve" }));
    expect(result()).toHaveTextContent("Found Alice's secret, 6, after 6 tries.");
    nudge("Alice's secret", "ArrowRight");
    expect(result()).toHaveTextContent("");
  });

  test("RSA: the message comes back, and equal primes are refused", async () => {
    render(Exercise("rsa"));
    expect(screen.getByText("n=3233 e=7")).toBeInTheDocument();
    expect(screen.getByText(/% 3233 = 42$/)).toBeInTheDocument();
    await choose("Second prime", "53");
    expect(screen.getByText("Choose two different primes.")).toBeInTheDocument();
  });

  test("Signatures: a changed message is rejected", async () => {
    render(Exercise("signatures"));
    expect(result()).toHaveTextContent("Valid: this is what Alice signed");
    await userEvent.type(screen.getByLabelText("Bob receives"), "0");
    expect(result()).toHaveTextContent("Rejected: the message was changed");
  });

  test("Quantum: the rhythm splits 15", async () => {
    render(Exercise("quantum"));
    expect(result()).toHaveTextContent("Repeats every 4, so 15 = 3 × 5");
    expect(screen.getByRole("img", { name: "Remainders repeating in a rhythm" }).querySelectorAll("rect")).toHaveLength(32);
    nudge("Multiplier", "ArrowRight");
    expect(result()).toHaveTextContent("3 already shares the factor 3");
  });

  test("Post-quantum: too much error breaks the message", () => {
    render(Exercise("postquantum"));
    expect(result()).toHaveTextContent("Bob reads 1: correct");
    nudge("Error added", "End");
    expect(result()).toHaveTextContent("Bob reads 0: wrong, too much error");
  });
});

describe("poker exercises", () => {
  afterEach(() => vi.useRealTimers());

  test("Best five: picking, checking and revealing", async () => {
    const user = userEvent.setup();
    render(Exercise("poker-goal"));
    const cards = screen.getAllByRole("button", { pressed: false });
    expect(cards).toHaveLength(7);
    await user.click(screen.getByRole("button", { name: "Check my five" }));
    expect(result()).toHaveTextContent("Pick 5 more");
    for (const card of cards.slice(0, 6)) await user.click(card);
    expect(result()).toHaveTextContent("That is already five. Tap one to remove it.");
    expect(screen.getAllByRole("button", { pressed: true })).toHaveLength(5);
    await user.click(screen.getByRole("button", { name: "Show me" }));
    expect(screen.getAllByRole("button", { pressed: true })).toHaveLength(5);
    await user.click(screen.getByRole("button", { name: "Check my five" }));
    expect(result()).toHaveTextContent(/^Correct: /);
    await user.click(screen.getByRole("button", { name: "New cards" }));
    expect(result()).toHaveTextContent("Pick five cards");
  });

  test("Showdown: answering explains and keeps score", async () => {
    const user = userEvent.setup();
    render(Exercise("poker-hands"));
    expect(result()).toHaveTextContent("Who wins?");
    await user.click(screen.getByRole("button", { name: "Split pot" }));
    expect(result()).toHaveTextContent(/^(Correct|Not quite): /);
    expect(screen.getByText(/Score: \d of 1\./)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Next hand" }));
    expect(screen.getByText(/^Score: \d of 1$/)).toBeInTheDocument();
  });

  test("Turn order: exactly one seat is right", async () => {
    const user = userEvent.setup();
    render(Exercise("poker-round"));
    let correct = 0;
    for (const name of ["You", "Ana", "Ben", "Cleo", "Dev", "Eli"]) {
      await user.click(screen.getByRole("button", { name }));
      if (result().textContent?.startsWith("Correct.")) correct++;
    }
    expect(correct).toBe(1);
    await user.click(screen.getByRole("button", { name: "Another question" }));
    expect(result()).toHaveTextContent("");
  });

  test("Betting moves: every move explains itself", async () => {
    const user = userEvent.setup();
    render(Exercise("poker-betting"));
    expect(screen.getByText(/^Ben bets \d+$/)).toBeInTheDocument();
    for (const move of ["Fold", "Check", "Call", "Bet or raise", "All-in"]) {
      await user.click(screen.getByRole("button", { name: move }));
      expect(within(result()).getAllByText(/\w/).length).toBeGreaterThan(0);
    }
    await user.click(screen.getByRole("button", { name: "Another situation" }));
    expect(screen.getByText("Nobody has bet yet")).toBeInTheDocument();
  });

  test("Starting hand: a pair cannot be suited", async () => {
    render(Exercise("poker-start"));
    expect(result()).toHaveTextContent(/^Wins (6[2-8])% against one random hand$/);
    expect(screen.getAllByRole("progressbar")).toHaveLength(5);
    await choose("Second card", "ace");
    expect(screen.getByRole("combobox", { name: "Suits" })).toBeDisabled();
    expect(result()).toHaveTextContent(/^Wins (8[3-7])% against one random hand$/);
  });

  test("Call decision: a cheap call with nine outs is right, a dear one is not", async () => {
    render(Exercise("poker-odds"));
    expect(result()).toHaveTextContent("Call");
    expect(screen.getByText(/Shortcut: 9 × 2 = 18%/)).toBeInTheDocument();
    nudge("Ben bets", "End");
    expect(result()).toHaveTextContent("Fold");
    await choose("Cards to come", "two, after an all-in");
    expect(screen.getByText(/Shortcut: 9 × 4 = 36%/)).toBeInTheDocument();
  });

  test("Heads-up: a whole hand can be played against the computer", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(Exercise("poker-think"));
    for (let step = 0; step < 40; step++) {
      const nextHand = screen.getByRole("button", { name: "Next hand" });
      if (!nextHand.hasAttribute("disabled")) break;
      const check = screen.getByRole("button", { name: /^(Check|Call \d+)$/ });
      if (!check.hasAttribute("disabled")) await user.click(check);
      await act(() => vi.advanceTimersByTimeAsync(1000));
    }
    expect(screen.getByRole("button", { name: "Next hand" })).toBeEnabled();
    expect(screen.getByText(/^Computer: \d+ chips/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Next hand" }));
    expect(screen.getByRole("button", { name: "Next hand" })).toBeDisabled();
  });
});
