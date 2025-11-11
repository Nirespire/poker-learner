/**
 * Educational Overlay - Shows pot odds, equity, and decision helper
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { GameState, DecisionHelp } from '../../types';
import { calculatePotOdds } from '../../utils/Calculations/PotOdds';
import { quickEquityEstimate } from '../../services/EquityCalculator';
import { getAmountToCall } from '../../services/GameEngine';
import { COLORS } from '../../utils/Constants';

interface EducationalOverlayProps {
  gameState: GameState;
  showPotOdds?: boolean;
  showEquity?: boolean;
  showDecisionHelper?: boolean;
  collapsed?: boolean;
  onToggle?: () => void;
}

export const EducationalOverlay: React.FC<EducationalOverlayProps> = ({
  gameState,
  showPotOdds = true,
  showEquity = true,
  showDecisionHelper = true,
  collapsed = false,
  onToggle,
}) => {
  const heroPlayer = gameState.players.find(p => p.isHero);

  if (!heroPlayer) return null;

  const amountToCall = getAmountToCall(gameState);
  const potOdds = calculatePotOdds(gameState.pot, amountToCall);
  const equity = quickEquityEstimate(heroPlayer.holeCards, gameState.communityCards);

  const decisionHelp = getDecisionHelp(gameState, potOdds.requiredEquity, equity, amountToCall);

  if (collapsed) {
    return (
      <TouchableOpacity style={styles.collapsedBar} onPress={onToggle}>
        <Text style={styles.collapsedText}>📊 Show Helper</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Learning Assistant</Text>
        <TouchableOpacity onPress={onToggle}>
          <Text style={styles.collapseButton}>▼</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Pot Odds Section */}
        {showPotOdds && amountToCall > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Pot Odds</Text>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Pot:</Text>
              <Text style={styles.value}>${gameState.pot}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>To Call:</Text>
              <Text style={styles.value}>${amountToCall}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Pot Odds:</Text>
              <Text style={[styles.value, styles.highlight]}>
                {potOdds.ratio} ({potOdds.percentage.toFixed(1)}%)
              </Text>
            </View>
          </View>
        )}

        {/* Equity Section */}
        {showEquity && gameState.communityCards.length >= 3 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Hand Strength</Text>
            <View style={styles.equityBar}>
              <View style={[styles.equityFill, { width: `${equity}%` }]} />
            </View>
            <Text style={styles.equityText}>{equity.toFixed(1)}% equity</Text>
          </View>
        )}

        {/* Decision Helper Section */}
        {showDecisionHelper && decisionHelp && (
          <View style={[styles.section, styles.decisionSection]}>
            <Text style={styles.sectionTitle}>Recommendation</Text>
            <View style={[
              styles.recommendationBadge,
              { backgroundColor: getRecommendationColor(decisionHelp.recommendation) }
            ]}>
              <Text style={styles.recommendationText}>{decisionHelp.action.toUpperCase()}</Text>
            </View>
            <Text style={styles.explanation}>{decisionHelp.explanation}</Text>
          </View>
        )}

        {/* Position Info */}
        <View style={styles.section}>
          <Text style={styles.positionText}>
            Position: {heroPlayer.position}
            {getPositionExplanation(heroPlayer.position)}
          </Text>
        </View>
      </View>
    </View>
  );
};

function getDecisionHelp(
  gameState: GameState,
  requiredEquity: number,
  currentEquity: number,
  amountToCall: number
): DecisionHelp | null {
  if (amountToCall === 0) {
    // No bet to call
    if (currentEquity > 65) {
      return {
        action: 'bet',
        recommendation: 'strongly_recommended',
        explanation: 'You have a strong hand. Bet for value!',
      };
    }
    return {
      action: 'check',
      recommendation: 'acceptable',
      explanation: 'No bet to call. Check and see the next card.',
    };
  }

  // There's a bet to call
  if (currentEquity >= requiredEquity + 10) {
    return {
      action: 'call',
      recommendation: 'strongly_recommended',
      explanation: `Great call! Your equity (${currentEquity.toFixed(1)}%) is well above the required ${requiredEquity.toFixed(1)}%.`,
    };
  }

  if (currentEquity >= requiredEquity) {
    return {
      action: 'call',
      recommendation: 'acceptable',
      explanation: `Acceptable call. Your equity (${currentEquity.toFixed(1)}%) meets pot odds of ${requiredEquity.toFixed(1)}%.`,
    };
  }

  return {
    action: 'fold',
    recommendation: 'strongly_recommended',
    explanation: `Fold. You need ${requiredEquity.toFixed(1)}% equity but only have ${currentEquity.toFixed(1)}%.`,
  };
}

function getRecommendationColor(recommendation: string): string {
  switch (recommendation) {
    case 'strongly_recommended':
      return COLORS.STRONG_ACTION;
    case 'acceptable':
      return COLORS.CAUTION_ACTION;
    case 'avoid':
      return COLORS.DANGER_ACTION;
    default:
      return COLORS.INFO_ACTION;
  }
}

function getPositionExplanation(position: string): string {
  const explanations: Record<string, string> = {
    BTN: ' (Best position - act last)',
    CO: ' (Late position - good spot)',
    MP: ' (Middle position)',
    EP: ' (Early position - be careful)',
    SB: ' (Small blind - act first)',
    BB: ' (Big blind - already invested)',
  };

  return explanations[position] || '';
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  collapsedBar: {
    backgroundColor: 'rgba(33, 150, 243, 0.9)',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    alignItems: 'center',
  },
  collapsedText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },
  collapseButton: {
    fontSize: 18,
    color: COLORS.INFO_ACTION,
  },
  content: {
    padding: 15,
  },
  section: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666666',
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4,
  },
  label: {
    fontSize: 14,
    color: '#666666',
  },
  value: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
  },
  highlight: {
    color: COLORS.INFO_ACTION,
  },
  equityBar: {
    height: 20,
    backgroundColor: '#E0E0E0',
    borderRadius: 10,
    overflow: 'hidden',
    marginVertical: 8,
  },
  equityFill: {
    height: '100%',
    backgroundColor: COLORS.STRONG_ACTION,
  },
  equityText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
    textAlign: 'center',
  },
  decisionSection: {
    backgroundColor: '#F5F5F5',
    padding: 12,
    borderRadius: 8,
  },
  recommendationBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    marginVertical: 8,
  },
  recommendationText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  explanation: {
    fontSize: 13,
    color: '#555555',
    lineHeight: 18,
  },
  positionText: {
    fontSize: 12,
    color: '#666666',
    fontStyle: 'italic',
  },
});
