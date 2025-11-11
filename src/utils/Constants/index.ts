/**
 * Constants used throughout the Poker Learner application
 */

import { Rank, Suit, HandRankType } from '../../types';

// Card Constants
export const SUITS: Suit[] = ['hearts', 'diamonds', 'clubs', 'spades'];

export const RANKS: Rank[] = ['2', '3', '4', '5', '6', '7', '8', '9', 'T', 'J', 'Q', 'K', 'A'];

export const RANK_VALUES: Record<Rank, number> = {
  '2': 2,
  '3': 3,
  '4': 4,
  '5': 5,
  '6': 6,
  '7': 7,
  '8': 8,
  '9': 9,
  'T': 10,
  'J': 11,
  'Q': 12,
  'K': 13,
  'A': 14,
};

// Hand Ranking Values (higher is better)
export const HAND_RANK_VALUES: Record<HandRankType, number> = {
  HIGH_CARD: 1,
  PAIR: 2,
  TWO_PAIR: 3,
  THREE_OF_A_KIND: 4,
  STRAIGHT: 5,
  FLUSH: 6,
  FULL_HOUSE: 7,
  FOUR_OF_A_KIND: 8,
  STRAIGHT_FLUSH: 9,
  ROYAL_FLUSH: 10,
};

// Hand Ranking Descriptions
export const HAND_RANK_DESCRIPTIONS: Record<HandRankType, string> = {
  HIGH_CARD: 'High Card',
  PAIR: 'One Pair',
  TWO_PAIR: 'Two Pair',
  THREE_OF_A_KIND: 'Three of a Kind',
  STRAIGHT: 'Straight',
  FLUSH: 'Flush',
  FULL_HOUSE: 'Full House',
  FOUR_OF_A_KIND: 'Four of a Kind',
  STRAIGHT_FLUSH: 'Straight Flush',
  ROYAL_FLUSH: 'Royal Flush',
};

// Game Settings
export const DEFAULT_STACK_SIZE = 2000; // 100 big blinds
export const DEFAULT_SMALL_BLIND = 10;
export const DEFAULT_BIG_BLIND = 20;

// UI Colors
export const COLORS = {
  // Action Colors
  STRONG_ACTION: '#4CAF50', // Green
  CAUTION_ACTION: '#FFC107', // Yellow/Amber
  DANGER_ACTION: '#F44336', // Red
  INFO_ACTION: '#2196F3', // Blue
  ACHIEVEMENT: '#9C27B0', // Purple

  // Suits
  RED_SUIT: '#D32F2F',
  BLACK_SUIT: '#212121',

  // Table
  TABLE_FELT: '#2E7D32',
  TABLE_BORDER: '#1B5E20',

  // UI
  BACKGROUND_LIGHT: '#FFFFFF',
  BACKGROUND_DARK: '#121212',
  CARD_BACK: '#1565C0',
  CHIP: '#FFD700',
};

// Position Order (for dealing and action)
export const POSITION_ORDER = ['SB', 'BB', 'BTN', 'CO', 'MP', 'EP'];

// Experience Points
export const XP_REWARDS = {
  HAND_PLAYED: 10,
  HAND_WON: 25,
  CORRECT_DECISION: 50,
  LESSON_COMPLETED: 200,
  QUIZ_PASSED: 100,
  ACHIEVEMENT_UNLOCKED: 500,
};

// Level Thresholds (cumulative XP needed)
export const LEVEL_THRESHOLDS = [
  0,     // Level 1
  500,   // Level 2
  1500,  // Level 3
  3000,  // Level 4
  5000,  // Level 5
  7500,  // Level 6
  10500, // Level 7
  14000, // Level 8
  18000, // Level 9
  25000, // Level 10
];

// Animation Durations (in milliseconds)
export const ANIMATION_DURATIONS = {
  CARD_DEAL: 300,
  CHIP_MOVEMENT: 400,
  BUTTON_PRESS: 150,
  FADE_IN: 200,
  FADE_OUT: 200,
};

// Monte Carlo Simulation Settings
export const MONTE_CARLO_ITERATIONS = 1000;

// Storage Keys
export const STORAGE_KEYS = {
  USER_PROFILE: '@poker_learner:user_profile',
  STATISTICS: '@poker_learner:statistics',
  HAND_HISTORY: '@poker_learner:hand_history',
  LESSON_PROGRESS: '@poker_learner:lesson_progress',
  ACHIEVEMENTS: '@poker_learner:achievements',
  SETTINGS: '@poker_learner:settings',
};

// Mistake Categories
export const MISTAKE_CATEGORIES = [
  'pot_odds_error',
  'position_mistake',
  'chasing_mistake',
  'value_mistake',
  'aggression_error',
  'hand_reading_error',
] as const;

// Common Poker Terms (for glossary)
export const POKER_TERMS = {
  VPIP: 'Voluntarily Put money In Pot - percentage of hands where you put money in preflop',
  PFR: 'Pre-Flop Raise - percentage of hands where you raise preflop',
  AF: 'Aggression Factor - ratio of bets/raises to calls',
  EV: 'Expected Value - average amount you win/lose on a decision',
  GTO: 'Game Theory Optimal - mathematically perfect strategy',
  EQUITY: 'Your probability of winning the hand',
  OUTS: 'Cards that improve your hand to likely winning',
  POT_ODDS: 'Ratio of pot size to amount you need to call',
  IMPLIED_ODDS: 'Potential future winnings in addition to current pot',
  RANGE: 'Set of possible hands opponent could have',
  CBET: 'Continuation Bet - bet after raising preflop',
};
