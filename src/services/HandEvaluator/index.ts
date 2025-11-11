/**
 * Hand Evaluator - Determines the best 5-card poker hand from 5-7 cards
 */

import { Card, HandRank, HandRankType } from '../../types';
import { RANK_VALUES, HAND_RANK_VALUES, HAND_RANK_DESCRIPTIONS } from '../../utils/Constants';

/**
 * Evaluate a hand of 5-7 cards and return the best 5-card hand
 */
export function evaluateHand(cards: Card[]): HandRank {
  if (cards.length < 5 || cards.length > 7) {
    throw new Error('Hand evaluation requires 5-7 cards');
  }

  // Generate all possible 5-card combinations
  const combinations = cards.length === 5 ? [cards] : getCombinations(cards, 5);

  // Evaluate each combination and find the best
  let bestHand: HandRank | null = null;

  for (const combo of combinations) {
    const hand = evaluateFiveCards(combo);
    if (!bestHand || hand.value > bestHand.value) {
      bestHand = hand;
    }
  }

  return bestHand!;
}

/**
 * Evaluate exactly 5 cards
 */
function evaluateFiveCards(cards: Card[]): HandRank {
  const sortedCards = [...cards].sort((a, b) => RANK_VALUES[b.rank] - RANK_VALUES[a.rank]);

  // Check for each hand type from highest to lowest
  const royalFlush = checkRoyalFlush(sortedCards);
  if (royalFlush) return royalFlush;

  const straightFlush = checkStraightFlush(sortedCards);
  if (straightFlush) return straightFlush;

  const fourOfAKind = checkFourOfAKind(sortedCards);
  if (fourOfAKind) return fourOfAKind;

  const fullHouse = checkFullHouse(sortedCards);
  if (fullHouse) return fullHouse;

  const flush = checkFlush(sortedCards);
  if (flush) return flush;

  const straight = checkStraight(sortedCards);
  if (straight) return straight;

  const threeOfAKind = checkThreeOfAKind(sortedCards);
  if (threeOfAKind) return threeOfAKind;

  const twoPair = checkTwoPair(sortedCards);
  if (twoPair) return twoPair;

  const pair = checkPair(sortedCards);
  if (pair) return pair;

  return checkHighCard(sortedCards);
}

/**
 * Get rank counts for hand
 */
function getRankCounts(cards: Card[]): Map<string, Card[]> {
  const counts = new Map<string, Card[]>();

  for (const card of cards) {
    const existing = counts.get(card.rank) || [];
    counts.set(card.rank, [...existing, card]);
  }

  return counts;
}

/**
 * Check if all cards are same suit
 */
function isFlush(cards: Card[]): boolean {
  return cards.every(card => card.suit === cards[0].suit);
}

/**
 * Check if cards form a straight
 */
function isStraight(cards: Card[]): boolean {
  const values = cards.map(c => RANK_VALUES[c.rank]);

  // Check for wheel (A-2-3-4-5)
  if (JSON.stringify(values.sort((a, b) => a - b)) === JSON.stringify([2, 3, 4, 5, 14])) {
    return true;
  }

  // Check for regular straight
  const sorted = values.sort((a, b) => b - a);
  for (let i = 0; i < sorted.length - 1; i++) {
    if (sorted[i] - sorted[i + 1] !== 1) {
      return false;
    }
  }

  return true;
}

/**
 * Calculate numerical value for hand comparison
 */
function calculateHandValue(type: HandRankType, cards: Card[]): number {
  const baseValue = HAND_RANK_VALUES[type] * 10000000;
  const kickers = cards.map((c, i) => RANK_VALUES[c.rank] * Math.pow(100, 4 - i));
  return baseValue + kickers.reduce((sum, val) => sum + val, 0);
}

// Hand checking functions
function checkRoyalFlush(cards: Card[]): HandRank | null {
  if (!isFlush(cards) || !isStraight(cards)) return null;

  const ranks = cards.map(c => c.rank).sort();
  const isRoyal = JSON.stringify(ranks) === JSON.stringify(['A', 'J', 'K', 'Q', 'T']);

  if (isRoyal) {
    return {
      type: 'ROYAL_FLUSH',
      cards,
      value: calculateHandValue('ROYAL_FLUSH', cards),
      description: HAND_RANK_DESCRIPTIONS.ROYAL_FLUSH,
    };
  }

  return null;
}

function checkStraightFlush(cards: Card[]): HandRank | null {
  if (isFlush(cards) && isStraight(cards)) {
    return {
      type: 'STRAIGHT_FLUSH',
      cards,
      value: calculateHandValue('STRAIGHT_FLUSH', cards),
      description: HAND_RANK_DESCRIPTIONS.STRAIGHT_FLUSH,
    };
  }
  return null;
}

function checkFourOfAKind(cards: Card[]): HandRank | null {
  const rankCounts = getRankCounts(cards);

  for (const [rank, rankCards] of rankCounts.entries()) {
    if (rankCards.length === 4) {
      const kicker = cards.find(c => c.rank !== rank)!;
      const handCards = [...rankCards, kicker];
      return {
        type: 'FOUR_OF_A_KIND',
        cards: handCards,
        value: calculateHandValue('FOUR_OF_A_KIND', handCards),
        description: `${HAND_RANK_DESCRIPTIONS.FOUR_OF_A_KIND} - ${rank}s`,
      };
    }
  }

  return null;
}

function checkFullHouse(cards: Card[]): HandRank | null {
  const rankCounts = getRankCounts(cards);
  let trips: Card[] | null = null;
  let pair: Card[] | null = null;

  for (const rankCards of rankCounts.values()) {
    if (rankCards.length === 3 && !trips) {
      trips = rankCards;
    } else if (rankCards.length === 2 && !pair) {
      pair = rankCards;
    } else if (rankCards.length === 3 && trips && !pair) {
      pair = rankCards.slice(0, 2);
    }
  }

  if (trips && pair) {
    const handCards = [...trips, ...pair];
    return {
      type: 'FULL_HOUSE',
      cards: handCards,
      value: calculateHandValue('FULL_HOUSE', handCards),
      description: `${HAND_RANK_DESCRIPTIONS.FULL_HOUSE} - ${trips[0].rank}s over ${pair[0].rank}s`,
    };
  }

  return null;
}

function checkFlush(cards: Card[]): HandRank | null {
  if (isFlush(cards)) {
    return {
      type: 'FLUSH',
      cards,
      value: calculateHandValue('FLUSH', cards),
      description: HAND_RANK_DESCRIPTIONS.FLUSH,
    };
  }
  return null;
}

function checkStraight(cards: Card[]): HandRank | null {
  if (isStraight(cards)) {
    return {
      type: 'STRAIGHT',
      cards,
      value: calculateHandValue('STRAIGHT', cards),
      description: HAND_RANK_DESCRIPTIONS.STRAIGHT,
    };
  }
  return null;
}

function checkThreeOfAKind(cards: Card[]): HandRank | null {
  const rankCounts = getRankCounts(cards);

  for (const [rank, rankCards] of rankCounts.entries()) {
    if (rankCards.length === 3) {
      const kickers = cards.filter(c => c.rank !== rank).slice(0, 2);
      const handCards = [...rankCards, ...kickers];
      return {
        type: 'THREE_OF_A_KIND',
        cards: handCards,
        value: calculateHandValue('THREE_OF_A_KIND', handCards),
        description: `${HAND_RANK_DESCRIPTIONS.THREE_OF_A_KIND} - ${rank}s`,
      };
    }
  }

  return null;
}

function checkTwoPair(cards: Card[]): HandRank | null {
  const rankCounts = getRankCounts(cards);
  const pairs: Card[][] = [];

  for (const rankCards of rankCounts.values()) {
    if (rankCards.length === 2) {
      pairs.push(rankCards);
    }
  }

  if (pairs.length >= 2) {
    // Sort pairs by rank value
    pairs.sort((a, b) => RANK_VALUES[b[0].rank] - RANK_VALUES[a[0].rank]);
    const topPairs = pairs.slice(0, 2);
    const kicker = cards.find(c =>
      c.rank !== topPairs[0][0].rank && c.rank !== topPairs[1][0].rank
    )!;
    const handCards = [...topPairs[0], ...topPairs[1], kicker];

    return {
      type: 'TWO_PAIR',
      cards: handCards,
      value: calculateHandValue('TWO_PAIR', handCards),
      description: `${HAND_RANK_DESCRIPTIONS.TWO_PAIR} - ${topPairs[0][0].rank}s and ${topPairs[1][0].rank}s`,
    };
  }

  return null;
}

function checkPair(cards: Card[]): HandRank | null {
  const rankCounts = getRankCounts(cards);

  for (const [rank, rankCards] of rankCounts.entries()) {
    if (rankCards.length === 2) {
      const kickers = cards.filter(c => c.rank !== rank).slice(0, 3);
      const handCards = [...rankCards, ...kickers];
      return {
        type: 'PAIR',
        cards: handCards,
        value: calculateHandValue('PAIR', handCards),
        description: `${HAND_RANK_DESCRIPTIONS.PAIR} - ${rank}s`,
      };
    }
  }

  return null;
}

function checkHighCard(cards: Card[]): HandRank {
  return {
    type: 'HIGH_CARD',
    cards,
    value: calculateHandValue('HIGH_CARD', cards),
    description: `${HAND_RANK_DESCRIPTIONS.HIGH_CARD} - ${cards[0].rank} high`,
  };
}

/**
 * Compare two hands
 * Returns: 1 if hand1 wins, -1 if hand2 wins, 0 if tie
 */
export function compareHands(hand1: HandRank, hand2: HandRank): number {
  if (hand1.value > hand2.value) return 1;
  if (hand1.value < hand2.value) return -1;
  return 0;
}

/**
 * Get all combinations of k elements from array
 */
function getCombinations<T>(array: T[], k: number): T[][] {
  if (k === 0) return [[]];
  if (k > array.length) return [];

  const result: T[][] = [];

  function backtrack(start: number, current: T[]) {
    if (current.length === k) {
      result.push([...current]);
      return;
    }

    for (let i = start; i < array.length; i++) {
      current.push(array[i]);
      backtrack(i + 1, current);
      current.pop();
    }
  }

  backtrack(0, []);
  return result;
}

/**
 * Get the strength of current hand (0-1, where 1 is strongest possible)
 */
export function getHandStrength(holeCards: Card[], communityCards: Card[]): number {
  const allCards = [...holeCards, ...communityCards];
  if (allCards.length < 5) return 0;

  const hand = evaluateHand(allCards);
  const maxValue = calculateHandValue('ROYAL_FLUSH', allCards);

  return hand.value / maxValue;
}
