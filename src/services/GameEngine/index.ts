/**
 * Game Engine - Main poker game logic and state management
 */

import { GameState, Player, Card, Action, Street, Position } from '../../types';
import { createDeck, shuffleDeck, dealCards } from '../../utils/PokerLogic/DeckManager';
import { evaluateHand, compareHands } from '../HandEvaluator';
import { DEFAULT_STACK_SIZE, DEFAULT_SMALL_BLIND, DEFAULT_BIG_BLIND } from '../../utils/Constants';

/**
 * Initialize a new game
 */
export function initializeGame(
  playerNames: string[] = ['You', 'Opponent'],
  stackSize: number = DEFAULT_STACK_SIZE
): GameState {
  const players: Player[] = playerNames.map((name, index) => ({
    id: `player_${index}`,
    name,
    position: index === 0 ? 'BB' : 'BTN',
    holeCards: [],
    stackSize,
    isHero: index === 0,
    currentBet: 0,
    hasFolded: false,
  }));

  return {
    street: 'preflop',
    pot: 0,
    communityCards: [],
    players,
    currentPlayerIndex: 0,
    dealerIndex: 1,
    smallBlind: DEFAULT_SMALL_BLIND,
    bigBlind: DEFAULT_BIG_BLIND,
    handNumber: 1,
  };
}

/**
 * Start a new hand
 */
export function startNewHand(gameState: GameState): GameState {
  const { players, dealerIndex, smallBlind, bigBlind } = gameState;

  // Rotate dealer button
  const newDealerIndex = (dealerIndex + 1) % players.length;

  // Create and shuffle deck
  let deck = createDeck();
  deck = shuffleDeck(deck);

  // Deal hole cards
  const updatedPlayers = players.map((player, index) => {
    const { cards, remaining } = dealCards(deck, 2);
    deck = remaining;

    return {
      ...player,
      holeCards: cards,
      currentBet: 0,
      hasFolded: false,
      position: getPosition(index, newDealerIndex, players.length),
    };
  });

  // Post blinds
  const sbIndex = (newDealerIndex + 1) % players.length;
  const bbIndex = (newDealerIndex + 2) % players.length;

  updatedPlayers[sbIndex].stackSize -= smallBlind;
  updatedPlayers[sbIndex].currentBet = smallBlind;

  updatedPlayers[bbIndex].stackSize -= bigBlind;
  updatedPlayers[bbIndex].currentBet = bigBlind;

  const initialPot = smallBlind + bigBlind;

  return {
    ...gameState,
    street: 'preflop',
    pot: initialPot,
    communityCards: [],
    players: updatedPlayers,
    currentPlayerIndex: (bbIndex + 1) % players.length,
    dealerIndex: newDealerIndex,
    handNumber: gameState.handNumber + 1,
  };
}

/**
 * Get position for player
 */
function getPosition(playerIndex: number, dealerIndex: number, numPlayers: number): Position {
  if (numPlayers === 2) {
    // Heads-up
    return playerIndex === dealerIndex ? 'BTN' : 'BB';
  }

  const offset = (playerIndex - dealerIndex + numPlayers) % numPlayers;

  if (offset === 1) return 'SB';
  if (offset === 2) return 'BB';
  if (offset === 0) return 'BTN';
  if (offset === numPlayers - 1) return 'CO';
  if (offset === numPlayers - 2) return 'MP';
  return 'EP';
}

/**
 * Process a player action
 */
export function processAction(
  gameState: GameState,
  action: Action,
  amount?: number
): GameState {
  const { players, currentPlayerIndex, pot } = gameState;
  const currentPlayer = players[currentPlayerIndex];

  if (currentPlayer.hasFolded) {
    throw new Error('Cannot act - player has folded');
  }

  let updatedPlayers = [...players];
  let updatedPot = pot;

  switch (action) {
    case 'fold':
      updatedPlayers[currentPlayerIndex] = {
        ...currentPlayer,
        hasFolded: true,
      };
      break;

    case 'check':
      // Check is only valid if there's no bet to call
      const maxBet = Math.max(...players.map(p => p.currentBet));
      if (currentPlayer.currentBet < maxBet) {
        throw new Error('Cannot check - there is a bet to call');
      }
      break;

    case 'call':
      const toCall = Math.max(...players.map(p => p.currentBet)) - currentPlayer.currentBet;
      const callAmount = Math.min(toCall, currentPlayer.stackSize);

      updatedPlayers[currentPlayerIndex] = {
        ...currentPlayer,
        stackSize: currentPlayer.stackSize - callAmount,
        currentBet: currentPlayer.currentBet + callAmount,
      };
      updatedPot += callAmount;
      break;

    case 'bet':
    case 'raise':
      if (!amount || amount <= 0) {
        throw new Error('Bet/raise amount must be specified and positive');
      }

      const betAmount = Math.min(amount, currentPlayer.stackSize);
      updatedPlayers[currentPlayerIndex] = {
        ...currentPlayer,
        stackSize: currentPlayer.stackSize - betAmount,
        currentBet: currentPlayer.currentBet + betAmount,
      };
      updatedPot += betAmount;
      break;

    case 'all-in':
      const allInAmount = currentPlayer.stackSize;
      updatedPlayers[currentPlayerIndex] = {
        ...currentPlayer,
        stackSize: 0,
        currentBet: currentPlayer.currentBet + allInAmount,
      };
      updatedPot += allInAmount;
      break;
  }

  // Move to next player
  let nextPlayerIndex = (currentPlayerIndex + 1) % players.length;

  // Skip folded players
  while (updatedPlayers[nextPlayerIndex].hasFolded && nextPlayerIndex !== currentPlayerIndex) {
    nextPlayerIndex = (nextPlayerIndex + 1) % players.length;
  }

  return {
    ...gameState,
    players: updatedPlayers,
    pot: updatedPot,
    currentPlayerIndex: nextPlayerIndex,
  };
}

/**
 * Check if betting round is complete
 */
export function isBettingRoundComplete(gameState: GameState): boolean {
  const { players } = gameState;

  // Get players who haven't folded
  const activePlayers = players.filter(p => !p.hasFolded);

  if (activePlayers.length <= 1) {
    return true;
  }

  // Check if all active players have equal bets or are all-in
  const maxBet = Math.max(...players.map(p => p.currentBet));
  const allBetsEqual = activePlayers.every(
    p => p.currentBet === maxBet || p.stackSize === 0
  );

  return allBetsEqual;
}

/**
 * Advance to next street
 */
export function advanceStreet(gameState: GameState): GameState {
  const { street } = gameState;

  const streetOrder: Street[] = ['preflop', 'flop', 'turn', 'river', 'showdown'];
  const currentIndex = streetOrder.indexOf(street);

  if (currentIndex === -1 || currentIndex >= streetOrder.length - 1) {
    return gameState;
  }

  const nextStreet = streetOrder[currentIndex + 1];

  // Create and shuffle deck for community cards
  let deck = createDeck();
  deck = shuffleDeck(deck);

  // Remove hole cards from deck
  const allHoleCards = gameState.players.flatMap(p => p.holeCards);
  deck = deck.filter(card =>
    !allHoleCards.some(hc => hc.rank === card.rank && hc.suit === card.suit)
  );

  let newCommunityCards = [...gameState.communityCards];

  // Deal community cards based on street
  if (nextStreet === 'flop') {
    const { cards } = dealCards(deck, 3);
    newCommunityCards = cards;
  } else if (nextStreet === 'turn' || nextStreet === 'river') {
    const { cards } = dealCards(deck, 1);
    newCommunityCards.push(cards[0]);
  }

  // Reset current bets for new betting round
  const updatedPlayers = gameState.players.map(p => ({
    ...p,
    currentBet: 0,
  }));

  // Start action after dealer button
  const firstToAct = (gameState.dealerIndex + 1) % gameState.players.length;

  return {
    ...gameState,
    street: nextStreet,
    communityCards: newCommunityCards,
    players: updatedPlayers,
    currentPlayerIndex: firstToAct,
  };
}

/**
 * Determine winner and award pot
 */
export function determineWinner(gameState: GameState): {
  winnerId: string;
  winAmount: number;
  showdown: boolean;
} {
  const { players, pot, communityCards } = gameState;

  const activePlayers = players.filter(p => !p.hasFolded);

  // If only one player remains, they win
  if (activePlayers.length === 1) {
    return {
      winnerId: activePlayers[0].id,
      winAmount: pot,
      showdown: false,
    };
  }

  // Showdown - evaluate hands
  const playerHands = activePlayers.map(player => ({
    player,
    hand: evaluateHand([...player.holeCards, ...communityCards]),
  }));

  // Find best hand
  let bestHand = playerHands[0];
  for (const ph of playerHands) {
    if (compareHands(ph.hand, bestHand.hand) > 0) {
      bestHand = ph;
    }
  }

  return {
    winnerId: bestHand.player.id,
    winAmount: pot,
    showdown: true,
  };
}

/**
 * Check if hand is over
 */
export function isHandOver(gameState: GameState): boolean {
  const activePlayers = gameState.players.filter(p => !p.hasFolded);

  // Hand is over if only one player remains or we reached showdown
  return activePlayers.length <= 1 || gameState.street === 'showdown';
}

/**
 * Get current bet to call for active player
 */
export function getAmountToCall(gameState: GameState): number {
  const currentPlayer = gameState.players[gameState.currentPlayerIndex];
  const maxBet = Math.max(...gameState.players.map(p => p.currentBet));

  return Math.max(0, maxBet - currentPlayer.currentBet);
}

/**
 * Get minimum raise amount
 */
export function getMinRaiseAmount(gameState: GameState): number {
  const maxBet = Math.max(...gameState.players.map(p => p.currentBet));
  const currentPlayer = gameState.players[gameState.currentPlayerIndex];

  // Minimum raise is typically 2x the current bet
  return Math.min(maxBet * 2 - currentPlayer.currentBet, currentPlayer.stackSize);
}
