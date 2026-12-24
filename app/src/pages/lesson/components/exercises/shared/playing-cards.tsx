import type { FC } from "react";
import { cardFace } from "@/features/courses/content/texas-holdem/drawing";
import { cardName, type Card } from "@/features/courses/utils/poker-cards.utils";
import { cn } from "@/lib/utils";

interface PlayingCardProps {
  /** null is a face-down card. */
  card: Card | null;
  dimmed?: boolean;
  className?: string;
}

export const PlayingCard: FC<PlayingCardProps> = ({ card, dimmed = false, className }) => (
  <svg
    className={cn("playing-card block w-[62px] max-w-full flex-[0_1_62px]", className)}
    viewBox="0 0 44 62"
    aria-hidden="true"
    dangerouslySetInnerHTML={{ __html: cardFace(card, dimmed) }}
  />
);

interface CardRowProps {
  cards: (Card | null)[];
  /** When given, every other card is dimmed. */
  bright?: Card[];
}

/** A row of cards, read out as one image. */
export const CardRow: FC<CardRowProps> = ({ cards, bright }) => (
  <div className="flex gap-1.5" role="img" aria-label={cards.map((card) => (card ? cardName(card) : "hidden card")).join(", ")}>
    {cards.map((card, index) => (
      <PlayingCard key={(card ?? "hidden") + index} card={card} dimmed={Boolean(bright && card && !bright.includes(card))} />
    ))}
  </div>
);
