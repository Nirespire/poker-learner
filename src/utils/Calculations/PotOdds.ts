/**
 * Pot Odds Calculations
 */

import { PotOddsResult } from '../../types';

/**
 * Calculate pot odds given pot size and amount to call
 */
export function calculatePotOdds(potSize: number, callAmount: number): PotOddsResult {
  if (callAmount <= 0) {
    return {
      ratio: '0:1',
      percentage: 0,
      requiredEquity: 0,
    };
  }

  const totalPot = potSize + callAmount;
  const percentage = (callAmount / totalPot) * 100;

  // Calculate ratio (simplified)
  const ratio = simplifyRatio(totalPot / callAmount, 1);

  return {
    ratio: `${ratio.num}:${ratio.den}`,
    percentage: Math.round(percentage * 100) / 100,
    requiredEquity: Math.round(percentage * 100) / 100,
  };
}

/**
 * Calculate if a call is profitable given pot odds and equity
 */
export function isProfitableCall(potOdds: PotOddsResult, equity: number): boolean {
  return equity >= potOdds.requiredEquity;
}

/**
 * Calculate Expected Value (EV) of a call
 */
export function calculateCallEV(
  potSize: number,
  callAmount: number,
  winProbability: number
): number {
  const totalPot = potSize + callAmount;
  const evWin = winProbability * totalPot;
  const evLose = (1 - winProbability) * callAmount;

  return evWin - evLose;
}

/**
 * Calculate required pot odds for a given number of outs
 * Uses the simplified "Rule of 2 and 4"
 */
export function calculateRequiredOdds(outs: number, street: 'flop' | 'turn'): number {
  // Rule of 2 and 4:
  // - On flop (2 cards to come): multiply outs by 4
  // - On turn (1 card to come): multiply outs by 2
  const multiplier = street === 'flop' ? 4 : 2;
  const approximateEquity = Math.min(outs * multiplier, 100);

  return approximateEquity;
}

/**
 * Count outs based on current hand
 * This is a simplified version - more sophisticated version would analyze board texture
 */
export function estimateOuts(scenario: 'flush_draw' | 'straight_draw' | 'inside_straight' | 'overcard'): number {
  const outsMap = {
    flush_draw: 9,
    straight_draw: 8, // open-ended
    inside_straight: 4, // gutshot
    overcard: 6, // two overcards
  };

  return outsMap[scenario] || 0;
}

/**
 * Simplify a ratio to lowest terms
 */
function simplifyRatio(num: number, den: number): { num: number; den: number } {
  // Round to reasonable precision
  const precision = 10;
  num = Math.round(num * precision) / precision;
  den = Math.round(den * precision) / precision;

  // Find GCD and simplify
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const divisor = gcd(Math.abs(num), Math.abs(den));

  return {
    num: Math.round((num / divisor) * 10) / 10,
    den: Math.round((den / divisor) * 10) / 10,
  };
}

/**
 * Calculate pot odds percentage from ratio string
 */
export function ratioToPercentage(ratio: string): number {
  const [num, den] = ratio.split(':').map(Number);
  if (!num || !den) return 0;

  return (den / (num + den)) * 100;
}

/**
 * Format pot odds for display
 */
export function formatPotOdds(potOdds: PotOddsResult): string {
  return `${potOdds.ratio} (${potOdds.percentage.toFixed(1)}%)`;
}
