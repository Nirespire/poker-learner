/**
 * AI Player Logic - Bot opponents with different difficulty levels
 */

import { GameState, Action, BotDifficulty, BotPersonality, Card } from '../../types';
import { getAmountToCall, getMinRaiseAmount } from '../GameEngine';
import { calculateEquity, quickEquityEstimate } from '../EquityCalculator';
import { calculatePotOdds } from '../../utils/Calculations/PotOdds';
import { RANK_VALUES } from '../../utils/Constants';

/**
 * Bot personalities for different difficulty levels
 */
const BOT_PERSONALITIES: Record<BotDifficulty, BotPersonality> = {
  beginner: {
    difficulty: 'beginner',
    vpipRange: [60, 70], // Plays too many hands
    pfrMultiplier: 0.3, // Rarely raises preflop
    aggressionLevel: 0.4, // Too passive
    understandsPotOdds: false,
    positionAware: false,
    adaptToPlayer: false,
  },
  learning: {
    difficulty: 'learning',
    vpipRange: [30, 40], // Reasonable range
    pfrMultiplier: 0.6,
    aggressionLevel: 0.6,
    understandsPotOdds: true,
    positionAware: true,
    adaptToPlayer: false,
  },
  competent: {
    difficulty: 'competent',
    vpipRange: [20, 30], // Tight-aggressive
    pfrMultiplier: 0.8,
    aggressionLevel: 0.75,
    understandsPotOdds: true,
    positionAware: true,
    adaptToPlayer: true,
  },
};

/**
 * Make AI decision based on game state and difficulty
 */
export function makeAIDecision(
  gameState: GameState,
  aiPlayerId: string,
  difficulty: BotDifficulty = 'beginner'
): { action: Action; amount?: number } {
  const personality = BOT_PERSONALITIES[difficulty];
  const aiPlayer = gameState.players.find(p => p.id === aiPlayerId);

  if (!aiPlayer) {
    throw new Error('AI player not found');
  }

  const amountToCall = getAmountToCall(gameState);
  const minRaise = getMinRaiseAmount(gameState);

  // Add some delay randomization to feel more human-like
  const thinkingTime = 500 + Math.random() * 1500;

  // Different logic based on street
  if (gameState.street === 'preflop') {
    return makePreflopDecision(gameState, aiPlayer.holeCards, personality, amountToCall, minRaise);
  } else {
    return makePostflopDecision(gameState, aiPlayer, personality, amountToCall, minRaise);
  }
}

/**
 * Pre-flop decision making
 */
function makePreflopDecision(
  gameState: GameState,
  holeCards: Card[],
  personality: BotPersonality,
  amountToCall: number,
  minRaise: number
): { action: Action; amount?: number } {
  const handStrength = evaluatePreflopHand(holeCards);

  // Beginner bot - makes mistakes
  if (personality.difficulty === 'beginner') {
    // Plays too many hands
    if (handStrength < 20 && Math.random() > 0.6) {
      return { action: 'fold' };
    }

    // Rarely raises, mostly calls
    if (handStrength > 70 && Math.random() > 0.7) {
      return { action: 'raise', amount: minRaise };
    }

    if (amountToCall > 0) {
      return Math.random() > 0.3 ? { action: 'call' } : { action: 'fold' };
    }

    return { action: 'check' };
  }

  // Learning bot - plays reasonably
  if (personality.difficulty === 'learning') {
    if (handStrength < 40) {
      return amountToCall > gameState.bigBlind * 2 ? { action: 'fold' } : { action: 'call' };
    }

    if (handStrength > 70) {
      return Math.random() > 0.5 ? { action: 'raise', amount: minRaise } : { action: 'call' };
    }

    if (amountToCall > 0) {
      return handStrength > 50 ? { action: 'call' } : { action: 'fold' };
    }

    return Math.random() > 0.5 ? { action: 'check' } : { action: 'bet', amount: gameState.bigBlind * 3 };
  }

  // Competent bot - solid play
  if (personality.difficulty === 'competent') {
    // Position-aware starting hand selection
    const isLatePosition = gameState.currentPlayerIndex === gameState.dealerIndex;

    const threshold = isLatePosition ? 35 : 50;

    if (handStrength < threshold) {
      return { action: 'fold' };
    }

    if (handStrength > 75) {
      // Strong hand - raise
      const raiseSize = gameState.bigBlind * (3 + Math.floor(Math.random() * 2));
      return { action: 'raise', amount: Math.min(raiseSize, minRaise * 1.5) };
    }

    if (amountToCall > 0) {
      if (handStrength > 55) {
        return Math.random() > 0.3 ? { action: 'call' } : { action: 'raise', amount: minRaise };
      }
      return { action: 'call' };
    }

    // No bet to call
    return Math.random() > 0.4 ? { action: 'bet', amount: gameState.bigBlind * 3 } : { action: 'check' };
  }

  return { action: 'check' };
}

/**
 * Post-flop decision making
 */
function makePostflopDecision(
  gameState: GameState,
  aiPlayer: any,
  personality: BotPersonality,
  amountToCall: number,
  minRaise: number
): { action: Action; amount?: number } {
  const equity = quickEquityEstimate(aiPlayer.holeCards, gameState.communityCards);

  // Beginner bot - doesn't understand pot odds
  if (personality.difficulty === 'beginner') {
    if (equity < 30 && Math.random() > 0.5) {
      return { action: 'fold' };
    }

    if (equity > 60) {
      return Math.random() > 0.7 ? { action: 'bet', amount: gameState.pot * 0.5 } : { action: 'call' };
    }

    // Often chases draws without proper odds
    if (amountToCall > 0) {
      return Math.random() > 0.4 ? { action: 'call' } : { action: 'fold' };
    }

    return { action: 'check' };
  }

  // Learning bot - understands pot odds
  if (personality.difficulty === 'learning') {
    const potOdds = calculatePotOdds(gameState.pot, amountToCall);

    if (amountToCall > 0) {
      // Use pot odds to make decision
      if (equity >= potOdds.requiredEquity) {
        return { action: 'call' };
      } else {
        return { action: 'fold' };
      }
    }

    if (equity > 65) {
      // Value bet
      const betSize = gameState.pot * 0.6;
      return { action: 'bet', amount: Math.min(betSize, aiPlayer.stackSize) };
    }

    return { action: 'check' };
  }

  // Competent bot - balanced strategy
  if (personality.difficulty === 'competent') {
    const potOdds = calculatePotOdds(gameState.pot, amountToCall);

    if (amountToCall > 0) {
      // Consider bluffing occasionally (10% of the time when equity is marginal)
      if (equity < potOdds.requiredEquity && equity > 25 && Math.random() > 0.9) {
        return { action: 'raise', amount: minRaise };
      }

      if (equity >= potOdds.requiredEquity + 5) {
        // Good spot - sometimes raise
        return Math.random() > 0.6 ? { action: 'call' } : { action: 'raise', amount: minRaise };
      }

      if (equity >= potOdds.requiredEquity) {
        return { action: 'call' };
      }

      return { action: 'fold' };
    }

    // No bet to call
    if (equity > 70) {
      // Strong hand - bet for value
      const betSize = gameState.pot * (0.5 + Math.random() * 0.3);
      return { action: 'bet', amount: Math.min(betSize, aiPlayer.stackSize * 0.7) };
    }

    if (equity > 45 && Math.random() > 0.7) {
      // Medium hand - sometimes bet
      const betSize = gameState.pot * 0.4;
      return { action: 'bet', amount: betSize };
    }

    return { action: 'check' };
  }

  return { action: 'check' };
}

/**
 * Evaluate pre-flop hand strength (0-100)
 */
function evaluatePreflopHand(holeCards: Card[]): number {
  if (holeCards.length !== 2) return 0;

  const [card1, card2] = holeCards;
  const rank1 = RANK_VALUES[card1.rank];
  const rank2 = RANK_VALUES[card2.rank];

  const isPair = card1.rank === card2.rank;
  const isSuited = card1.suit === card2.suit;
  const highCard = Math.max(rank1, rank2);
  const gap = Math.abs(rank1 - rank2);

  let strength = 0;

  // Pocket pairs
  if (isPair) {
    strength = 50 + (highCard * 3);
    if (highCard >= 13) strength = 95; // AA, KK
    if (highCard >= 12) strength = Math.max(strength, 85); // QQ
    if (highCard >= 11) strength = Math.max(strength, 75); // JJ
    return Math.min(strength, 100);
  }

  // High cards
  const cardSum = rank1 + rank2;
  strength = cardSum * 1.5;

  // Suited bonus
  if (isSuited) {
    strength += 10;
  }

  // Connected cards bonus
  if (gap <= 1) {
    strength += 5;
  }

  // Ace high hands
  if (highCard === 14) {
    strength += 15;
  }

  // King high hands
  if (highCard === 13) {
    strength += 10;
  }

  return Math.min(Math.max(strength, 0), 100);
}

/**
 * Get AI player's typical VPIP for difficulty
 */
export function getAIVPIP(difficulty: BotDifficulty): number {
  const personality = BOT_PERSONALITIES[difficulty];
  const [min, max] = personality.vpipRange;
  return (min + max) / 2;
}

/**
 * Should AI fold to pressure?
 */
export function shouldFoldToPressure(
  equity: number,
  difficulty: BotDifficulty,
  betSize: number,
  pot: number
): boolean {
  const personality = BOT_PERSONALITIES[difficulty];

  if (difficulty === 'beginner') {
    // Beginner sometimes folds strong hands to pressure
    return equity < 60 && Math.random() > 0.4;
  }

  // Calculate pot odds and compare to equity
  const potOdds = calculatePotOdds(pot, betSize);

  return equity < potOdds.requiredEquity;
}
