/**
 * Deck Management - Creating, shuffling, and dealing cards
 */

import { Card, Suit, Rank } from '../../types';
import { SUITS, RANKS } from '../Constants';

/**
 * Creates a standard 52-card deck
 */
export function createDeck(): Card[] {
  const deck: Card[] = [];

  for (const suit of SUITS) {
    for (const rank of RANKS) {
      deck.push({ suit, rank });
    }
  }

  return deck;
}

/**
 * Fisher-Yates shuffle algorithm for randomizing deck
 */
export function shuffleDeck(deck: Card[]): Card[] {
  const shuffled = [...deck];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

/**
 * Deal cards from the deck
 */
export function dealCards(deck: Card[], count: number): { cards: Card[]; remaining: Card[] } {
  if (count > deck.length) {
    throw new Error(`Cannot deal ${count} cards from deck of ${deck.length}`);
  }

  const cards = deck.slice(0, count);
  const remaining = deck.slice(count);

  return { cards, remaining };
}

/**
 * Remove specific cards from deck (useful for equity calculations)
 */
export function removeCardsFromDeck(deck: Card[], cardsToRemove: Card[]): Card[] {
  return deck.filter(card =>
    !cardsToRemove.some(removed =>
      card.suit === removed.suit && card.rank === removed.rank
    )
  );
}

/**
 * Convert card to string representation
 */
export function cardToString(card: Card): string {
  const suitSymbols: Record<Suit, string> = {
    hearts: '♥',
    diamonds: '♦',
    clubs: '♣',
    spades: '♠',
  };

  return `${card.rank}${suitSymbols[card.suit]}`;
}

/**
 * Convert string to card (e.g., "Ah" -> {rank: 'A', suit: 'hearts'})
 */
export function stringToCard(str: string): Card | null {
  if (str.length !== 2 && str.length !== 3) return null;

  const rank = str[0] as Rank;
  const suitChar = str.length === 2 ? str[1] : str.slice(1);

  const suitMap: Record<string, Suit> = {
    'h': 'hearts',
    '♥': 'hearts',
    'd': 'diamonds',
    '♦': 'diamonds',
    'c': 'clubs',
    '♣': 'clubs',
    's': 'spades',
    '♠': 'spades',
  };

  const suit = suitMap[suitChar.toLowerCase()];

  if (!suit || !RANKS.includes(rank)) {
    return null;
  }

  return { rank, suit };
}

/**
 * Check if two cards are equal
 */
export function cardsEqual(card1: Card, card2: Card): boolean {
  return card1.rank === card2.rank && card1.suit === card2.suit;
}

/**
 * Check if deck has duplicate cards (validation)
 */
export function hasDuplicates(cards: Card[]): boolean {
  for (let i = 0; i < cards.length; i++) {
    for (let j = i + 1; j < cards.length; j++) {
      if (cardsEqual(cards[i], cards[j])) {
        return true;
      }
    }
  }
  return false;
}
