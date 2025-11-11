/**
 * Core TypeScript types and interfaces for the Poker Learner App
 */

// Card types
export type Suit = 'hearts' | 'diamonds' | 'clubs' | 'spades';
export type Rank = '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | 'T' | 'J' | 'Q' | 'K' | 'A';

export interface Card {
  suit: Suit;
  rank: Rank;
}

// Hand ranking types
export type HandRankType =
  | 'HIGH_CARD'
  | 'PAIR'
  | 'TWO_PAIR'
  | 'THREE_OF_A_KIND'
  | 'STRAIGHT'
  | 'FLUSH'
  | 'FULL_HOUSE'
  | 'FOUR_OF_A_KIND'
  | 'STRAIGHT_FLUSH'
  | 'ROYAL_FLUSH';

export interface HandRank {
  type: HandRankType;
  cards: Card[];
  value: number; // Numerical value for comparison
  description: string;
}

// Game state types
export type Street = 'preflop' | 'flop' | 'turn' | 'river' | 'showdown';
export type Action = 'check' | 'bet' | 'call' | 'raise' | 'fold' | 'all-in';
export type Position = 'SB' | 'BB' | 'BTN' | 'CO' | 'MP' | 'EP';

export interface PlayerAction {
  street: Street;
  player: string;
  action: Action;
  amount?: number;
  potOdds?: number;
  equity?: number;
  isOptimal?: boolean;
  feedback?: string;
}

export interface Player {
  id: string;
  position: Position;
  holeCards: Card[];
  stackSize: number;
  isHero: boolean;
  name: string;
  currentBet: number;
  hasFolded: boolean;
}

export interface GameState {
  street: Street;
  pot: number;
  communityCards: Card[];
  players: Player[];
  currentPlayerIndex: number;
  dealerIndex: number;
  smallBlind: number;
  bigBlind: number;
  handNumber: number;
}

// User Profile and Settings
export interface UserSettings {
  showPotOdds: boolean;
  showEquity: boolean;
  showDecisionHelper: boolean;
  showHandStrength: boolean;
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  darkMode: boolean;
  colorBlindMode: boolean;
}

export interface UserProfile {
  id: string;
  username: string;
  createdAt: number;
  level: number;
  experiencePoints: number;
  settings: UserSettings;
}

// Hand History
export interface HandHistory {
  id: string;
  userId: string;
  timestamp: number;
  players: Player[];
  communityCards: Card[];
  actions: PlayerAction[];
  result: {
    winner: string;
    winAmount: number;
    showdown: boolean;
  };
  bookmarked: boolean;
  tags: string[];
}

// Lesson System
export type LessonStatus = 'not_started' | 'in_progress' | 'completed';

export interface LessonProgress {
  userId: string;
  lessonId: string;
  status: LessonStatus;
  completedAt?: number;
  quizScore?: number;
  practiceHandsCompleted: number;
}

export interface Lesson {
  id: string;
  title: string;
  module: number;
  order: number;
  content: string;
  visualAids?: string[];
  quizQuestions: QuizQuestion[];
  practiceScenarios: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

// Statistics
export interface Statistics {
  userId: string;
  totalHandsPlayed: number;
  handsWon: number;
  totalChipsWon: number;
  vpip: number; // Voluntarily Put $ In Pot
  pfr: number; // Pre-Flop Raise
  aggressionFactor: number;
  showdownWinRate: number;
  positionStats: {
    [position: string]: {
      handsPlayed: number;
      winRate: number;
    };
  };
  conceptMastery: {
    [concept: string]: number; // 0-100
  };
  lastUpdated: number;
}

// Achievements
export type AchievementRequirementType =
  | 'hands_played'
  | 'hands_won'
  | 'lessons_completed'
  | 'correct_decisions';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: {
    type: AchievementRequirementType;
    threshold: number;
  };
  unlockedBy: string[]; // user IDs
}

// Equity Calculation
export interface EquityResult {
  winProbability: number;
  tieProbability: number;
  loseProbability: number;
  outs: Card[];
}

// Pot Odds
export interface PotOddsResult {
  ratio: string; // e.g., "3:1"
  percentage: number; // e.g., 25
  requiredEquity: number; // same as percentage
}

// AI Difficulty
export type BotDifficulty = 'beginner' | 'learning' | 'competent';

export interface BotPersonality {
  difficulty: BotDifficulty;
  vpipRange: [number, number]; // Percentage range
  pfrMultiplier: number;
  aggressionLevel: number;
  understandsPotOdds: boolean;
  positionAware: boolean;
  adaptToPlayer: boolean;
}

// Decision Helper
export type DecisionRecommendation = 'strongly_recommended' | 'acceptable' | 'avoid';

export interface DecisionHelp {
  action: Action;
  recommendation: DecisionRecommendation;
  explanation: string;
  ev?: number; // Expected Value
}

// Practice Scenarios
export interface PracticeScenario {
  id: string;
  title: string;
  description: string;
  setup: {
    heroCards: Card[];
    communityCards: Card[];
    pot: number;
    toCall: number;
    position: Position;
    villainAction: string;
  };
  correctAction: Action;
  explanation: string;
  concept: string; // e.g., "pot odds", "bluffing", "hand reading"
}
