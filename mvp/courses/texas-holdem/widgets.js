// HTML pieces shared by the poker exercises.

import { byId } from '../../app/kit/exercise.js';
import { cardName } from './cards.js';
import { cardFace } from './drawing.js';

export const pickOne = (list) => list[Math.floor(Math.random() * list.length)];

export const setText = (id, text) => {
  byId(id).textContent = text;
};

/** 0.654 -> '65%', and one decimal below ten percent. */
export const percent = (share) => `${(share * 100).toFixed(share < 0.1 ? 1 : 0)}%`;

export const cardSvg = (card, dimmed) =>
  `<svg class="playing-card" viewBox="0 0 44 62" aria-hidden="true">${cardFace(card, dimmed)}</svg>`;

/** A row of cards. `null` is a face-down card. With `bright`, every other card is dimmed. */
export const showCards = (cards, bright) => {
  const description = cards.map((card) => (card ? cardName(card) : 'hidden card')).join(', ');
  const images = cards.map((card) => cardSvg(card, bright && !bright.includes(card)));
  return `<div class="cards" role="img" aria-label="${description}">${images.join('')}</div>`;
};

/** Bars for [name, share, decimals] rows. */
export const meters = (rows) =>
  rows
    .map(
      ([name, share, decimals = 0]) =>
        `<span>${name}</span><i><b style="width:${share * 100}%"></b></i><span>${(share * 100).toFixed(decimals)}%</span>`,
    )
    .join('');
