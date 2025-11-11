/**
 * Game Screen - Main poker game screen
 */

import React, { useState, useEffect } from 'react';
import { View, StyleSheet, SafeAreaView, Alert } from 'react-native';
import { GameState, Action } from '../../types';
import { initializeGame, startNewHand, processAction, isBettingRoundComplete, advanceStreet, determineWinner, isHandOver, getAmountToCall, getMinRaiseAmount } from '../../services/GameEngine';
import { makeAIDecision } from '../../services/AIPlayer';
import { PokerTable } from '../../components/PokerTable';
import { ActionButtons } from '../../components/ActionButtons';
import { EducationalOverlay } from '../../components/EducationalOverlay';

export const GameScreen: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(initializeGame());
  const [overlayCollapsed, setOverlayCollapsed] = useState(false);
  const [isAIThinking, setIsAIThinking] = useState(false);

  // Start first hand on mount
  useEffect(() => {
    const newHand = startNewHand(gameState);
    setGameState(newHand);
  }, []);

  // Check if AI should act
  useEffect(() => {
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];

    if (currentPlayer && !currentPlayer.isHero && !isHandOver(gameState) && !isAIThinking) {
      // AI's turn
      handleAITurn();
    }
  }, [gameState.currentPlayerIndex, gameState.street]);

  const handleAITurn = async () => {
    setIsAIThinking(true);

    // Add a small delay to simulate thinking
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));

    const aiPlayer = gameState.players.find(p => !p.isHero);
    if (!aiPlayer) return;

    const aiDecision = makeAIDecision(gameState, aiPlayer.id, 'beginner');

    let newState = processAction(gameState, aiDecision.action, aiDecision.amount);

    // Check if betting round is complete
    if (isBettingRoundComplete(newState)) {
      if (isHandOver(newState)) {
        // Hand is over, determine winner
        const result = determineWinner(newState);
        handleHandEnd(newState, result);
      } else {
        // Advance to next street
        newState = advanceStreet(newState);
      }
    }

    setGameState(newState);
    setIsAIThinking(false);
  };

  const handlePlayerAction = (action: Action, amount?: number) => {
    if (isAIThinking) return;

    try {
      let newState = processAction(gameState, action, amount);

      // Check if hand ended (player folded or opponent folded)
      if (action === 'fold' || newState.players.filter(p => !p.hasFolded).length === 1) {
        const result = determineWinner(newState);
        handleHandEnd(newState, result);
        return;
      }

      // Check if betting round is complete
      if (isBettingRoundComplete(newState)) {
        if (newState.street === 'river') {
          // After river, go to showdown
          newState = { ...newState, street: 'showdown' };
          const result = determineWinner(newState);
          handleHandEnd(newState, result);
        } else {
          // Advance to next street
          newState = advanceStreet(newState);
        }
      }

      setGameState(newState);
    } catch (error) {
      Alert.alert('Invalid Action', error instanceof Error ? error.message : 'Unknown error');
    }
  };

  const handleHandEnd = (finalState: GameState, result: { winnerId: string; winAmount: number; showdown: boolean }) => {
    const winner = finalState.players.find(p => p.id === result.winnerId);

    setTimeout(() => {
      Alert.alert(
        'Hand Complete',
        `${winner?.name} wins $${result.winAmount}${result.showdown ? ' at showdown' : ''}!`,
        [
          {
            text: 'Next Hand',
            onPress: () => {
              // Award pot to winner
              const updatedPlayers = finalState.players.map(p =>
                p.id === result.winnerId
                  ? { ...p, stackSize: p.stackSize + result.winAmount }
                  : p
              );

              const stateWithWinner = { ...finalState, players: updatedPlayers, pot: 0 };

              // Start new hand
              const newHand = startNewHand(stateWithWinner);
              setGameState(newHand);
            },
          },
        ]
      );
    }, 1000);
  };

  const getAvailableActions = (): Action[] => {
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    if (!currentPlayer || !currentPlayer.isHero) return [];

    const amountToCall = getAmountToCall(gameState);
    const actions: Action[] = [];

    // Can always fold if there's a bet
    if (amountToCall > 0) {
      actions.push('fold');
    }

    // Can check if no bet to call
    if (amountToCall === 0) {
      actions.push('check');
      actions.push('bet');
    }

    // Can call if there's a bet
    if (amountToCall > 0 && currentPlayer.stackSize >= amountToCall) {
      actions.push('call');
    }

    // Can raise
    if (currentPlayer.stackSize > amountToCall) {
      actions.push('raise');
    }

    return actions;
  };

  const currentPlayer = gameState.players[gameState.currentPlayerIndex];
  const isHeroTurn = currentPlayer?.isHero;
  const amountToCall = getAmountToCall(gameState);
  const minRaise = getMinRaiseAmount(gameState);
  const heroPlayer = gameState.players.find(p => p.isHero);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.gameArea}>
        <PokerTable gameState={gameState} />
      </View>

      <View style={styles.overlayArea}>
        <EducationalOverlay
          gameState={gameState}
          showPotOdds={true}
          showEquity={true}
          showDecisionHelper={true}
          collapsed={overlayCollapsed}
          onToggle={() => setOverlayCollapsed(!overlayCollapsed)}
        />
      </View>

      {isHeroTurn && !isHandOver(gameState) && (
        <View style={styles.actionsArea}>
          <ActionButtons
            availableActions={getAvailableActions()}
            amountToCall={amountToCall}
            minRaise={minRaise}
            maxRaise={heroPlayer?.stackSize || 0}
            pot={gameState.pot}
            onAction={handlePlayerAction}
            disabled={isAIThinking}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1B5E20',
  },
  gameArea: {
    flex: 1,
    padding: 10,
  },
  overlayArea: {
    maxHeight: '35%',
  },
  actionsArea: {
    paddingBottom: 10,
  },
});
