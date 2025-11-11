# Development Guide - Poker Learner

## Architecture Overview

### Core Systems

#### 1. Game Engine (`src/services/GameEngine`)
The game engine manages the entire poker game state and flow.

**Key Functions:**
- `initializeGame()` - Creates a new game with players
- `startNewHand()` - Deals cards and posts blinds
- `processAction()` - Handles player actions (fold, call, raise, etc.)
- `advanceStreet()` - Moves from preflop → flop → turn → river
- `determineWinner()` - Evaluates hands and awards pot

**Game State Flow:**
```
Initialize Game → Start Hand → Preflop Betting
  ↓
Flop → Betting Round → Turn → Betting Round → River → Betting Round
  ↓
Showdown → Determine Winner → New Hand
```

#### 2. Hand Evaluator (`src/services/HandEvaluator`)
Accurately evaluates poker hands using combinatorial analysis.

**Algorithm:**
1. Generate all 5-card combinations from 5-7 cards
2. Check each combination against hand types (Royal Flush → High Card)
3. Calculate numerical value including kickers
4. Return best hand

**Hand Ranking Values:**
```typescript
ROYAL_FLUSH: 10,000,000+
STRAIGHT_FLUSH: 9,000,000+
FOUR_OF_A_KIND: 8,000,000+
FULL_HOUSE: 7,000,000+
FLUSH: 6,000,000+
STRAIGHT: 5,000,000+
THREE_OF_A_KIND: 4,000,000+
TWO_PAIR: 3,000,000+
PAIR: 2,000,000+
HIGH_CARD: 1,000,000+
```

#### 3. Equity Calculator (`src/services/EquityCalculator`)
Uses Monte Carlo simulation to calculate win probability.

**Monte Carlo Process:**
```
For 1000 iterations:
  1. Create deck and remove known cards
  2. Shuffle remaining cards
  3. Deal random opponent cards (if unknown)
  4. Complete the board with random cards
  5. Evaluate both hands
  6. Record win/tie/loss

Return win% = wins / iterations
```

**Performance:**
- 1000 iterations ≈ 200-500ms
- Accurate within ±2% of true equity
- Runs in background to avoid UI blocking

#### 4. AI Player (`src/services/AIPlayer`)
Three difficulty levels with distinct personalities.

**Beginner Bot:**
- VPIP: 60-70% (plays too many hands)
- Doesn't understand pot odds
- Makes exploitable mistakes
- Calls too often without proper odds
- Folds strong hands occasionally

**Learning Bot:**
- VPIP: 30-40%
- Understands pot odds
- Position-aware
- Predictable patterns
- Rarely bluffs

**Competent Bot:**
- VPIP: 20-30%
- Tight-aggressive
- Balanced betting
- Adapts to opponent tendencies
- Occasional bluffs

### UI Components

#### Card Component
Renders a playing card with:
- Rank and suit symbols
- Color coding (red/black)
- Face-down animation
- Three sizes (small, medium, large)

#### Poker Table Component
Main game display showing:
- Player positions and stacks
- Hole cards (hero visible, opponent hidden)
- Community cards
- Pot size
- Current bets
- Active player indicator

#### Action Buttons
Poker actions with context:
- Fold (always available if bet to call)
- Check (no bet to call)
- Call (displays amount)
- Raise (opens slider modal)
- Bet (first bet on street)

#### Educational Overlay
Collapsible learning assistant with:
- Pot odds calculator
- Equity display
- Decision recommendations
- Position information

## Key Algorithms

### Fisher-Yates Shuffle
```typescript
for (let i = deck.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [deck[i], deck[j]] = [deck[j], deck[i]];
}
```
- O(n) time complexity
- Unbiased randomization
- Used for deck shuffling

### Pot Odds Calculation
```typescript
totalPot = pot + callAmount
requiredEquity = (callAmount / totalPot) * 100
ratio = totalPot : callAmount (simplified)
```

Example: Pot = $100, Call = $50
- Total pot = $150
- Required equity = 33.3%
- Pot odds = 3:1

### Expected Value
```typescript
EV = (winProbability × potSize) - (loseProbability × callAmount)
```

If EV > 0, the call is profitable long-term.

## Data Models

### GameState
```typescript
{
  street: 'preflop' | 'flop' | 'turn' | 'river' | 'showdown',
  pot: number,
  communityCards: Card[],
  players: Player[],
  currentPlayerIndex: number,
  dealerIndex: number,
  smallBlind: number,
  bigBlind: number,
  handNumber: number
}
```

### Player
```typescript
{
  id: string,
  position: 'SB' | 'BB' | 'BTN' | 'CO' | 'MP' | 'EP',
  holeCards: Card[],
  stackSize: number,
  isHero: boolean,
  name: string,
  currentBet: number,
  hasFolded: boolean
}
```

### Card
```typescript
{
  suit: 'hearts' | 'diamonds' | 'clubs' | 'spades',
  rank: '2' | '3' | ... | 'T' | 'J' | 'Q' | 'K' | 'A'
}
```

## Testing Strategy

### Unit Tests
Test individual functions in isolation.

**Hand Evaluator Tests:**
```typescript
// Test royal flush detection
const cards = [
  { rank: 'A', suit: 'hearts' },
  { rank: 'K', suit: 'hearts' },
  { rank: 'Q', suit: 'hearts' },
  { rank: 'J', suit: 'hearts' },
  { rank: 'T', suit: 'hearts' }
];
const hand = evaluateHand(cards);
expect(hand.type).toBe('ROYAL_FLUSH');
```

**Pot Odds Tests:**
```typescript
const potOdds = calculatePotOdds(100, 50);
expect(potOdds.ratio).toBe('3:1');
expect(potOdds.percentage).toBe(33.33);
```

### Integration Tests
Test component interactions.

**Game Flow Test:**
```typescript
1. Initialize game
2. Start hand
3. Process preflop actions
4. Advance to flop
5. Process flop actions
6. Continue through river
7. Verify correct winner
```

### Manual Testing Checklist

**Card Dealing:**
- [ ] 52 cards in deck
- [ ] No duplicate cards
- [ ] 2 hole cards per player
- [ ] Correct community cards (3-1-1)

**Hand Evaluation:**
- [ ] Royal Flush beats all
- [ ] Straight Flush beats Quads
- [ ] Flush beats Straight
- [ ] Full House beats Flush
- [ ] Kickers work correctly
- [ ] Ties handled properly

**Pot Odds:**
- [ ] Ratio calculation correct
- [ ] Percentage matches ratio
- [ ] Required equity accurate

**AI Behavior:**
- [ ] Beginner makes mistakes
- [ ] AI doesn't always instant-act
- [ ] Decisions seem reasonable

**UI/UX:**
- [ ] Cards display correctly
- [ ] Buttons work as expected
- [ ] Pot updates correctly
- [ ] Winner announced properly

## Performance Optimization

### Current Optimizations
1. **Monte Carlo Iterations**: Limited to 1000 for speed
2. **Hand Evaluation**: Early returns for higher hands
3. **Deck Operations**: Spread operator for immutability (fast in JS)
4. **UI Updates**: React state batching

### Future Optimizations
1. **Web Workers**: Run equity calculations in background thread
2. **Memoization**: Cache hand evaluations
3. **Lookup Tables**: Pre-compute hand rankings
4. **Virtual Lists**: For hand history (when implemented)

## Adding New Features

### Example: Adding a Third Difficulty Level

**1. Define Personality**
```typescript
// In src/services/AIPlayer/index.ts
const BOT_PERSONALITIES: Record<BotDifficulty, BotPersonality> = {
  // ... existing
  expert: {
    difficulty: 'expert',
    vpipRange: [18, 25],
    pfrMultiplier: 0.9,
    aggressionLevel: 0.85,
    understandsPotOdds: true,
    positionAware: true,
    adaptToPlayer: true,
  }
};
```

**2. Update Types**
```typescript
// In src/types/index.ts
export type BotDifficulty = 'beginner' | 'learning' | 'competent' | 'expert';
```

**3. Implement Logic**
```typescript
// Add expert-specific decision making in makeAIDecision()
if (personality.difficulty === 'expert') {
  // More sophisticated logic
  // GTO-inspired ranges
  // Bluff frequency based on board texture
}
```

### Example: Adding Statistics Tracking

**1. Create Storage Service**
```typescript
// src/services/Storage/index.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

export async function saveStatistics(stats: Statistics) {
  await AsyncStorage.setItem(
    STORAGE_KEYS.STATISTICS,
    JSON.stringify(stats)
  );
}

export async function loadStatistics(): Promise<Statistics | null> {
  const data = await AsyncStorage.getItem(STORAGE_KEYS.STATISTICS);
  return data ? JSON.parse(data) : null;
}
```

**2. Track in Game Screen**
```typescript
// In GameScreen, after hand ends:
const updateStats = (action: PlayerAction) => {
  // Increment hands played
  // Update VPIP if voluntarily put money in
  // Update PFR if raised preflop
  // Calculate aggression factor
  // Save to storage
};
```

**3. Display in Stats Screen**
```typescript
// src/screens/StatsScreen/index.tsx
export const StatsScreen: React.FC = () => {
  const [stats, setStats] = useState<Statistics>();

  useEffect(() => {
    loadStatistics().then(setStats);
  }, []);

  return (
    <View>
      <Text>Hands Played: {stats?.totalHandsPlayed}</Text>
      <Text>VPIP: {stats?.vpip.toFixed(1)}%</Text>
      {/* ... */}
    </View>
  );
};
```

## Common Issues & Solutions

### Issue: Equity calculation too slow
**Solution:**
- Reduce MONTE_CARLO_ITERATIONS from 1000 to 500
- Use quickEquityEstimate() for real-time display
- Run full equity calculation in background

### Issue: Hand evaluation incorrect
**Solution:**
- Verify rank values in Constants
- Check combination generation logic
- Test with known hands
- Compare against poker solver

### Issue: AI makes nonsensical plays
**Solution:**
- Add more randomization
- Verify equity calculations
- Check pot odds logic
- Add logging to decision making

### Issue: Game state inconsistency
**Solution:**
- Always use immutable updates
- Validate state transitions
- Add error boundaries
- Log state changes

## Best Practices

### Code Style
```typescript
// Use descriptive variable names
const potOddsRequiredEquity = calculatePotOdds(pot, toCall).requiredEquity;

// Add comments for complex logic
// Monte Carlo iteration: simulate random runouts
for (let i = 0; i < iterations; i++) {
  // ...
}

// Use TypeScript types
function evaluateHand(cards: Card[]): HandRank {
  // ...
}
```

### State Management
```typescript
// Immutable updates
setGameState(prevState => ({
  ...prevState,
  pot: prevState.pot + amount
}));

// Avoid direct mutation
// BAD: gameState.pot += amount
// GOOD: setGameState({...gameState, pot: gameState.pot + amount})
```

### Error Handling
```typescript
try {
  const result = processAction(gameState, action, amount);
  setGameState(result);
} catch (error) {
  Alert.alert(
    'Invalid Action',
    error instanceof Error ? error.message : 'Unknown error'
  );
}
```

## Debugging Tips

### Logging Game State
```typescript
// Add to GameScreen for debugging
useEffect(() => {
  console.log('Game State:', {
    street: gameState.street,
    pot: gameState.pot,
    currentPlayer: gameState.players[gameState.currentPlayerIndex]?.name
  });
}, [gameState]);
```

### Testing Hand Evaluation
```typescript
// Create specific scenarios
const testHand = [
  { rank: 'A', suit: 'hearts' },
  { rank: 'A', suit: 'diamonds' },
  { rank: 'K', suit: 'spades' },
  { rank: 'K', suit: 'clubs' },
  { rank: 'K', suit: 'hearts' }
];
console.log(evaluateHand(testHand)); // Should be Full House
```

### Verifying Pot Odds
```typescript
// Known scenarios
console.log(calculatePotOdds(100, 50));  // Should be 3:1, 33.33%
console.log(calculatePotOdds(200, 100)); // Should be 3:1, 33.33%
console.log(calculatePotOdds(100, 100)); // Should be 2:1, 50%
```

## Resources

### Poker Mathematics
- [Poker Mathematics Textbook](https://en.wikipedia.org/wiki/Poker_probability)
- [TwoPlusTwo Forums](https://forumserver.twoplustwo.com/)
- [Upswing Poker Training](https://upswingpoker.com/)

### React Native
- [Official Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)

### TypeScript
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)

---

**Happy Coding!** 🎰♠️♥️♣️♦️
