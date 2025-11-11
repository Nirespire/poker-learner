/**
 * Poker Table Component - Main game table display
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GameState } from '../../types';
import { Card as CardComponent } from '../Card';
import { COLORS } from '../../utils/Constants';

interface PokerTableProps {
  gameState: GameState;
}

export const PokerTable: React.FC<PokerTableProps> = ({ gameState }) => {
  const { players, communityCards, pot, currentPlayerIndex } = gameState;

  const heroPlayer = players.find(p => p.isHero);
  const opponentPlayer = players.find(p => !p.isHero);

  if (!heroPlayer || !opponentPlayer) {
    return null;
  }

  return (
    <View style={styles.container}>
      {/* Opponent Section */}
      <View style={styles.playerSection}>
        <View style={styles.playerInfo}>
          <Text style={styles.playerName}>{opponentPlayer.name}</Text>
          <Text style={styles.playerStack}>${opponentPlayer.stackSize}</Text>
          {opponentPlayer.currentBet > 0 && (
            <View style={styles.betChip}>
              <Text style={styles.betText}>${opponentPlayer.currentBet}</Text>
            </View>
          )}
        </View>
        <View style={styles.cards}>
          {opponentPlayer.hasFolded ? (
            <Text style={styles.foldedText}>Folded</Text>
          ) : (
            <>
              <CardComponent card={null} faceDown={true} size="medium" />
              <CardComponent card={null} faceDown={true} size="medium" />
            </>
          )}
        </View>
      </View>

      {/* Table Center - Community Cards and Pot */}
      <View style={styles.tableCenter}>
        <View style={styles.potDisplay}>
          <Text style={styles.potLabel}>Pot</Text>
          <Text style={styles.potAmount}>${pot}</Text>
        </View>

        {communityCards.length > 0 && (
          <View style={styles.communityCards}>
            {communityCards.map((card, index) => (
              <CardComponent key={index} card={card} size="large" />
            ))}
          </View>
        )}

        <Text style={styles.streetLabel}>{gameState.street.toUpperCase()}</Text>
      </View>

      {/* Hero Section */}
      <View style={styles.playerSection}>
        <View style={styles.cards}>
          {heroPlayer.hasFolded ? (
            <Text style={styles.foldedText}>Folded</Text>
          ) : (
            <>
              {heroPlayer.holeCards.map((card, index) => (
                <CardComponent key={index} card={card} size="medium" />
              ))}
            </>
          )}
        </View>
        <View style={styles.playerInfo}>
          <Text style={[styles.playerName, styles.heroName]}>{heroPlayer.name}</Text>
          <Text style={styles.playerStack}>${heroPlayer.stackSize}</Text>
          {heroPlayer.currentBet > 0 && (
            <View style={styles.betChip}>
              <Text style={styles.betText}>${heroPlayer.currentBet}</Text>
            </View>
          )}
        </View>
      </View>

      {/* Active Player Indicator */}
      {currentPlayerIndex !== undefined && (
        <View style={styles.activeIndicator}>
          <Text style={styles.activeText}>
            {players[currentPlayerIndex]?.name}'s turn
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.TABLE_FELT,
    borderRadius: 20,
    borderWidth: 8,
    borderColor: COLORS.TABLE_BORDER,
    padding: 20,
    justifyContent: 'space-between',
  },
  playerSection: {
    alignItems: 'center',
  },
  playerInfo: {
    alignItems: 'center',
    marginVertical: 10,
  },
  playerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  heroName: {
    color: '#FFD700',
  },
  playerStack: {
    fontSize: 16,
    color: '#FFFFFF',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  cards: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  foldedText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontStyle: 'italic',
    opacity: 0.6,
  },
  betChip: {
    backgroundColor: COLORS.CHIP,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginTop: 8,
    borderWidth: 2,
    borderColor: '#DAA520',
  },
  betText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000000',
  },
  tableCenter: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  potDisplay: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginBottom: 15,
  },
  potLabel: {
    fontSize: 14,
    color: '#FFFFFF',
    textAlign: 'center',
    opacity: 0.8,
  },
  potAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFD700',
    textAlign: 'center',
  },
  communityCards: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 10,
  },
  streetLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 10,
    opacity: 0.7,
  },
  activeIndicator: {
    position: 'absolute',
    top: '50%',
    left: 20,
    backgroundColor: 'rgba(255, 215, 0, 0.9)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  activeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#000000',
  },
});
