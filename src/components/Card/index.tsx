/**
 * Card Component - Displays a playing card
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card as CardType } from '../../types';
import { COLORS } from '../../utils/Constants';

interface CardProps {
  card: CardType | null;
  faceDown?: boolean;
  size?: 'small' | 'medium' | 'large';
}

const CARD_SIZES = {
  small: { width: 40, height: 56, fontSize: 16 },
  medium: { width: 60, height: 84, fontSize: 24 },
  large: { width: 80, height: 112, fontSize: 32 },
};

const SUIT_SYMBOLS = {
  hearts: '♥',
  diamonds: '♦',
  clubs: '♣',
  spades: '♠',
};

const SUIT_COLORS = {
  hearts: COLORS.RED_SUIT,
  diamonds: COLORS.RED_SUIT,
  clubs: COLORS.BLACK_SUIT,
  spades: COLORS.BLACK_SUIT,
};

export const Card: React.FC<CardProps> = ({ card, faceDown = false, size = 'medium' }) => {
  const dimensions = CARD_SIZES[size];

  if (!card || faceDown) {
    return (
      <View style={[styles.card, { width: dimensions.width, height: dimensions.height }, styles.cardBack]}>
        <View style={styles.cardBackPattern} />
      </View>
    );
  }

  const suitColor = SUIT_COLORS[card.suit];

  return (
    <View style={[styles.card, { width: dimensions.width, height: dimensions.height }]}>
      <View style={styles.cardContent}>
        <Text style={[styles.rank, { fontSize: dimensions.fontSize, color: suitColor }]}>
          {card.rank}
        </Text>
        <Text style={[styles.suit, { fontSize: dimensions.fontSize * 0.8, color: suitColor }]}>
          {SUIT_SYMBOLS[card.suit]}
        </Text>
      </View>
      <View style={[styles.cardContent, styles.cardContentBottom]}>
        <Text style={[styles.rank, { fontSize: dimensions.fontSize, color: suitColor }]}>
          {card.rank}
        </Text>
        <Text style={[styles.suit, { fontSize: dimensions.fontSize * 0.8, color: suitColor }]}>
          {SUIT_SYMBOLS[card.suit]}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#CCCCCC',
    margin: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardBack: {
    backgroundColor: COLORS.CARD_BACK,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardBackPattern: {
    width: '80%',
    height: '80%',
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    backgroundColor: COLORS.CARD_BACK,
  },
  cardContent: {
    position: 'absolute',
    top: 4,
    left: 4,
    alignItems: 'center',
  },
  cardContentBottom: {
    top: undefined,
    bottom: 4,
    right: 4,
    left: undefined,
    transform: [{ rotate: '180deg' }],
  },
  rank: {
    fontWeight: 'bold',
    lineHeight: undefined,
  },
  suit: {
    lineHeight: undefined,
    marginTop: -4,
  },
});
