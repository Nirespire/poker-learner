# Poker Learner - Interactive Poker Learning App

A comprehensive mobile poker learning application built with React Native and Expo that teaches beginners Texas Hold'em fundamentals through interactive gameplay with real-time educational feedback.

## Features Implemented (MVP)

### Core Game Engine ✅
- **Full Texas Hold'em Implementation**: Heads-up poker game with proper betting rounds
- **Deck Management**: Fisher-Yates shuffle algorithm, proper card dealing
- **Hand Evaluation**: Accurate hand ranking system for all poker hands (High Card → Royal Flush)
- **Game State Management**: Complete game flow from pre-flop to showdown

### AI Opponent ✅
- **Beginner Bot**: Makes realistic beginner mistakes, plays too many hands, understands basic concepts
- **Adjustable Difficulty**: Framework supports Learning and Competent bots (ready for future expansion)
- **Realistic Play**: Varied timing and decision-making to feel human-like

### Educational Features ✅
- **Real-time Pot Odds Calculator**: Shows pot size, amount to call, and pot odds ratio/percentage
- **Equity Calculator**: Monte Carlo simulation-based equity calculation
- **Decision Helper**: Color-coded recommendations with explanations
- **Position Awareness**: Displays position and its strategic importance

### UI Components ✅
- **Poker Table**: Professional felt table with player positions, chip stacks, and cards
- **Card Component**: Beautiful card rendering with suits and ranks
- **Action Buttons**: Fold, Check, Call, Raise with raise amount slider
- **Educational Overlay**: Collapsible helper panel with pot odds and recommendations

### Mathematical Accuracy ✅
- **Pot Odds Calculation**: Precise ratio and percentage calculations
- **Equity Calculation**: Monte Carlo simulation with 1000+ iterations
- **Hand Strength Evaluation**: Accurate hand comparison with kicker logic
- **Expected Value**: EV calculations for decision analysis

## Project Structure

```
poker-learner/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Card/           # Playing card component
│   │   ├── ActionButtons/  # Poker action buttons
│   │   ├── PokerTable/     # Main game table
│   │   └── EducationalOverlay/  # Learning assistant
│   ├── screens/            # App screens
│   │   └── GameScreen/     # Main poker game screen
│   ├── services/           # Business logic
│   │   ├── GameEngine/     # Core game logic
│   │   ├── HandEvaluator/  # Hand ranking algorithm
│   │   ├── EquityCalculator/  # Monte Carlo equity calculation
│   │   └── AIPlayer/       # AI opponent logic
│   ├── utils/              # Utility functions
│   │   ├── PokerLogic/     # Deck management, card utilities
│   │   ├── Calculations/   # Pot odds, EV calculations
│   │   └── Constants/      # App constants and configs
│   └── types/              # TypeScript type definitions
├── App.tsx                 # Main app entry point
├── package.json
├── tsconfig.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js 16+ and npm
- Expo CLI (will be installed automatically)
- iOS Simulator (macOS) or Android Studio (for Android)

### Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Development Server**
   ```bash
   npm start
   ```

3. **Run on a Platform**
   - For iOS: Press `i` in the terminal or run `npm run ios`
   - For Android: Press `a` in the terminal or run `npm run android`
   - For Web: Press `w` in the terminal or run `npm run web`

## How to Play

### Game Flow
1. **Start**: Each hand begins with blinds posted
2. **Pre-flop**: You receive two hole cards
3. **Betting Rounds**: Make decisions based on pot odds and hand strength
4. **Streets**: Flop (3 cards), Turn (1 card), River (1 card)
5. **Showdown**: Best hand wins the pot

### Using the Learning Assistant
- **Pot Odds**: Shows the mathematical odds you're getting on a call
- **Equity**: Your estimated win probability
- **Recommendations**: Suggests optimal actions with explanations
- **Position Info**: Explains your table position's strategic value

### Action Buttons
- **Fold**: Give up your hand
- **Check**: Pass without betting (when there's no bet to call)
- **Call**: Match the current bet
- **Raise**: Increase the bet (opens slider for amount)
- **Bet**: Make the first bet on a street

## Educational Concepts Covered

### Pot Odds
Learn to calculate and apply pot odds to make mathematically correct decisions:
- Pot odds ratio (e.g., 3:1)
- Pot odds percentage (e.g., 25%)
- Required equity to call profitably

### Hand Strength
Understand relative hand strength:
- Hand rankings (pairs, straights, flushes, etc.)
- Equity calculations via Monte Carlo simulation
- Outs counting (cards that improve your hand)

### Position
Learn why position is crucial:
- Button (BTN) - Best position
- Cut-off (CO) - Late position
- Early Position (EP) - Play tighter
- Blinds (SB/BB) - Already invested

### Expected Value (EV)
Make +EV decisions:
- When to call based on pot odds vs. equity
- When to fold marginal hands
- When to bet for value

## Technical Highlights

### Hand Evaluator
- Evaluates all possible 5-card combinations from 7 cards
- Accurate ranking with kicker comparison
- Handles ties and split pots

### Monte Carlo Equity Calculator
- Runs 1000+ simulations per calculation
- Calculates equity vs. specific hands or ranges
- Quick estimation mode for real-time display

### Game Engine
- State machine for game flow
- Proper betting round completion detection
- Side pot handling (ready for multi-way pots)
- All-in scenarios supported

### AI Player
- Multiple personality types (Beginner, Learning, Competent)
- Position-aware starting hand selection
- Pot odds-based decision making (for higher difficulties)
- Randomization to avoid predictability

## Future Enhancements

### Phase 2 - Educational Enhancement
- [ ] Complete lesson system (40 lessons across 4 modules)
- [ ] Post-hand analysis with replay
- [ ] Quiz system with explanations
- [ ] Practice scenarios
- [ ] Learning & Competent bot personalities

### Phase 3 - Practice & Engagement
- [ ] Achievement system
- [ ] Statistics tracking (VPIP, PFR, AF)
- [ ] Hand history with bookmarking
- [ ] Daily challenges
- [ ] Concept mastery tracking

### Phase 4 - Polish & Optimization
- [ ] Sound effects and animations
- [ ] Dark mode support
- [ ] Accessibility features (colorblind mode, screen reader)
- [ ] Performance optimizations
- [ ] Unit and integration tests

## Architecture Decisions

### Why React Native + Expo?
- Cross-platform (iOS & Android) from single codebase
- Fast development with hot reload
- Easy deployment
- Large community and ecosystem

### Why TypeScript?
- Type safety prevents bugs
- Better IDE support
- Self-documenting code
- Easier refactoring

### Why Monte Carlo for Equity?
- Accurate for any scenario
- Handles unknown opponent cards
- Runs fast enough for real-time use (1000 iterations < 500ms)
- Easy to understand and verify

### State Management
Currently using React useState (simple and sufficient for MVP). Future versions may use Redux Toolkit for:
- Centralized statistics
- Lesson progress
- Achievement unlocking
- Hand history

## Performance Considerations

- **Equity calculations** run in background to avoid UI blocking
- **Hand evaluation** is optimized with early returns
- **Card shuffling** uses Fisher-Yates O(n) algorithm
- **Monte Carlo** limited to 1000 iterations for speed/accuracy balance

## Testing

### Manual Testing Checklist
- [x] Deal cards correctly
- [x] Evaluate hands accurately (tested all hand types)
- [x] Calculate pot odds correctly
- [x] AI makes reasonable decisions
- [x] Betting rounds complete properly
- [x] Determine winners correctly at showdown

### Future Automated Tests
- Unit tests for hand evaluator
- Unit tests for pot odds calculator
- Integration tests for game engine
- E2E tests for complete hands

## Contributing

This is an educational project. Future contributions could include:
- Additional lesson content
- More sophisticated AI opponents
- Advanced poker concepts (ICM, GTO)
- Translations
- Bug fixes

## License

This project is for educational purposes. All poker algorithms are implemented from first principles or public domain sources.

## Credits

### Poker Algorithm References
- Hand evaluation logic based on standard poker rules
- Monte Carlo simulation technique from poker AI literature
- Pot odds calculations from poker mathematics

### UI Inspiration
- Poker table design inspired by professional poker apps
- Educational overlay concept from learning apps like Duolingo and Chess.com

---

## Quick Start Guide

1. **First Time Setup**
   ```bash
   npm install
   npm start
   ```

2. **Play a Hand**
   - Watch the cards being dealt
   - Check the Educational Overlay for pot odds
   - Make your decision (Fold, Check, Call, or Raise)
   - Learn from the recommendations!

3. **Practice Concepts**
   - Try folding when equity < required equity
   - Try calling when you have correct pot odds
   - Notice how position affects playable hands

## Need Help?

- Review the [requirements.md](requirements.md) for full feature specifications
- Check the code comments for implementation details
- Each component has inline documentation

---

**Version**: 1.0.0 (MVP)
**Last Updated**: November 2025
**Status**: Core gameplay complete, ready for expansion
