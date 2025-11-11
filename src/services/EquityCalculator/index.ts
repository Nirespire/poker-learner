/**
 * Equity Calculator using Monte Carlo simulation
 */

import { Card, EquityResult } from '../../types';
import { createDeck, shuffleDeck, removeCardsFromDeck } from '../../utils/PokerLogic/DeckManager';
import { evaluateHand, compareHands } from '../HandEvaluator';
import { MONTE_CARLO_ITERATIONS } from '../../utils/Constants';

/**
 * Calculate equity using Monte Carlo simulation
 * @param heroHoleCards - Hero's hole cards
 * @param villainHoleCards - Villain's hole cards (if known) or null for random
 * @param communityCards - Current community cards
 * @param iterations - Number of simulations to run
 */
export function calculateEquity(
  heroHoleCards: Card[],
  villainHoleCards: Card[] | null,
  communityCards: Card[],
  iterations: number = MONTE_CARLO_ITERATIONS
): EquityResult {
  let wins = 0;
  let ties = 0;
  let losses = 0;

  // Remove known cards from deck
  const knownCards = [...heroHoleCards, ...communityCards];
  if (villainHoleCards) {
    knownCards.push(...villainHoleCards);
  }

  for (let i = 0; i < iterations; i++) {
    let deck = createDeck();
    deck = removeCardsFromDeck(deck, knownCards);
    deck = shuffleDeck(deck);

    // Deal villain cards if not known
    let villainCards = villainHoleCards;
    if (!villainCards) {
      villainCards = deck.slice(0, 2);
      deck = deck.slice(2);
    }

    // Complete the board
    const cardsNeeded = 5 - communityCards.length;
    const fullBoard = [...communityCards, ...deck.slice(0, cardsNeeded)];

    // Evaluate both hands
    const heroHand = evaluateHand([...heroHoleCards, ...fullBoard]);
    const villainHand = evaluateHand([...villainCards, ...fullBoard]);

    const result = compareHands(heroHand, villainHand);

    if (result > 0) {
      wins++;
    } else if (result === 0) {
      ties++;
    } else {
      losses++;
    }
  }

  return {
    winProbability: (wins / iterations) * 100,
    tieProbability: (ties / iterations) * 100,
    loseProbability: (losses / iterations) * 100,
    outs: calculateOuts(heroHoleCards, communityCards),
  };
}

/**
 * Calculate outs - cards that improve hero's hand to likely winning
 * This is a simplified version
 */
function calculateOuts(holeCards: Card[], communityCards: Card[]): Card[] {
  if (communityCards.length < 3) return [];

  const outs: Card[] = [];
  let deck = createDeck();
  deck = removeCardsFromDeck(deck, [...holeCards, ...communityCards]);

  // Current hand strength
  const currentHand = evaluateHand([...holeCards, ...communityCards]);

  // Test each remaining card to see if it improves the hand
  for (const card of deck) {
    const testBoard = [...communityCards, card];
    const newHand = evaluateHand([...holeCards, ...testBoard.slice(0, 5)]);

    // If the new hand is better, it's an out
    if (newHand.value > currentHand.value) {
      outs.push(card);
    }
  }

  return outs;
}

/**
 * Calculate equity against a range of hands
 * @param heroHoleCards - Hero's hole cards
 * @param villainRange - Array of possible villain hands
 * @param communityCards - Current community cards
 */
export function calculateEquityVsRange(
  heroHoleCards: Card[],
  villainRange: Card[][],
  communityCards: Card[]
): EquityResult {
  let totalWins = 0;
  let totalTies = 0;
  let totalLosses = 0;

  // Calculate equity against each hand in the range
  for (const villainHand of villainRange) {
    const equity = calculateEquity(heroHoleCards, villainHand, communityCards, 100);
    totalWins += equity.winProbability;
    totalTies += equity.tieProbability;
    totalLosses += equity.loseProbability;
  }

  const numHands = villainRange.length;

  return {
    winProbability: totalWins / numHands,
    tieProbability: totalTies / numHands,
    loseProbability: totalLosses / numHands,
    outs: calculateOuts(heroHoleCards, communityCards),
  };
}

/**
 * Calculate hand strength vs random hand
 */
export function calculateHandStrengthVsRandom(
  holeCards: Card[],
  communityCards: Card[]
): number {
  const equity = calculateEquity(holeCards, null, communityCards, 500);
  return equity.winProbability;
}

/**
 * Quick equity estimate without Monte Carlo (for real-time display)
 * Uses hand ranking and outs as heuristic
 */
export function quickEquityEstimate(
  holeCards: Card[],
  communityCards: Card[]
): number {
  if (communityCards.length < 3) {
    // Pre-flop or no community cards
    return estimatePreFlopEquity(holeCards);
  }

  const allCards = [...holeCards, ...communityCards];
  const currentHand = evaluateHand(allCards);

  // Rough estimates based on hand type
  const handTypeEquity: Record<string, number> = {
    ROYAL_FLUSH: 100,
    STRAIGHT_FLUSH: 100,
    FOUR_OF_A_KIND: 95,
    FULL_HOUSE: 90,
    FLUSH: 75,
    STRAIGHT: 70,
    THREE_OF_A_KIND: 60,
    TWO_PAIR: 50,
    PAIR: 40,
    HIGH_CARD: 30,
  };

  return handTypeEquity[currentHand.type] || 30;
}

/**
 * Estimate pre-flop equity based on hand strength
 */
function estimatePreFlopEquity(holeCards: Card[]): number {
  if (holeCards.length !== 2) return 50;

  const [card1, card2] = holeCards;
  const isPair = card1.rank === card2.rank;
  const isSuited = card1.suit === card2.suit;

  // Rough pre-flop equity estimates
  if (isPair) {
    if (card1.rank === 'A' || card1.rank === 'K') return 85;
    if (card1.rank === 'Q' || card1.rank === 'J') return 70;
    return 60;
  }

  if (card1.rank === 'A' || card2.rank === 'A') {
    return isSuited ? 65 : 60;
  }

  if ((card1.rank === 'K' || card2.rank === 'K') && (card1.rank === 'Q' || card2.rank === 'Q')) {
    return isSuited ? 60 : 55;
  }

  return isSuited ? 50 : 45;
}
