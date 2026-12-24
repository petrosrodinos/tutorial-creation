import { RANKS } from "@/features/courses/utils/poker-cards.utils";

/** Ace first. The id is the rank letter used in card codes, such as "A" or "T". */
export const CardRankOptions: { id: string; label: string }[] = [
  { id: "A", label: "ace" },
  { id: "K", label: "king" },
  { id: "Q", label: "queen" },
  { id: "J", label: "jack" },
  { id: "T", label: "ten" },
  { id: "9", label: "nine" },
  { id: "8", label: "eight" },
  { id: "7", label: "seven" },
  { id: "6", label: "six" },
  { id: "5", label: "five" },
  { id: "4", label: "four" },
  { id: "3", label: "three" },
  { id: "2", label: "two" },
].filter(({ id }) => RANKS.includes(id));
