# Comprehensive AI Coding Prompt: Poker Learning Mobile App

## Project Overview

Create a mobile poker learning application (iOS and Android) that teaches beginners Texas Hold'em fundamentals through interactive gameplay with real-time educational feedback. The app must address critical gaps in existing poker learning apps by combining real poker hands, comprehensive pot odds instruction, hand analysis, and stable performance in a free-to-use package.

## Target Audience

Complete beginners to poker who need to learn:
- Basic poker rules and hand rankings
- Pot odds calculation and application
- Position awareness
- Basic betting strategy
- Hand reading fundamentals

## Technical Stack Recommendations

### Mobile Framework
- **Primary Option**: React Native (cross-platform iOS/Android from single codebase)
- **Alternative**: Flutter (if prefer Dart)
- **Native Alternative**: Swift (iOS) + Kotlin (Android) if maximum performance needed

### Backend (if needed)
- Firebase (authentication, cloud storage, analytics) OR
- Supabase (open-source alternative) OR
- Local-first architecture with SQLite (no backend required initially)

### State Management
- Redux Toolkit (React Native) or Riverpod (Flutter)

### Database
- SQLite for local data storage (user progress, statistics)
- AsyncStorage for simple key-value pairs

### Testing
- Jest + React Native Testing Library
- Detox for E2E testing

## Core Features Required

### 1. Interactive Poker Game Engine

#### Game Mechanics
- Full Texas Hold'em implementation (heads-up initially, expand to 6-max)
- AI opponents with adjustable difficulty levels:
  - **Beginner Bot**: Makes obvious mistakes, plays too many hands
  - **Learning Bot**: Plays reasonably but exploitably
  - **Competent Bot**: Solid fundamental play
- Game states: Pre-flop, Flop, Turn, River, Showdown
- Proper blind structure (small blind, big blind)
- Betting actions: Check, Bet, Call, Raise, Fold
- Pot calculation and side pot handling
- All-in scenarios
- Starting stack sizes (e.g., 100 big blinds)

#### Hand Evaluation
- Accurate hand ranking system (High Card → Royal Flush)
- Best 5-card hand selection from 7 cards
- Tie-breaking logic (kickers, etc.)
- Hand strength calculator (current hand strength + potential)

### 2. Real-Time Educational Overlay System

#### Live Assistance Features
Display during gameplay WITHOUT pausing:

**Pot Odds Calculator**
- Show current pot size
- Show amount needed to call
- Calculate pot odds ratio (e.g., "3:1")
- Calculate pot odds percentage (e.g., "25%")
- Display in unobtrusive corner widget

**Equity Calculator**
- Show estimated win probability vs. opponent range
- Update dynamically as community cards are revealed
- Visual representation (percentage + progress bar)
- "Outs" counter showing cards that improve your hand

**Decision Helper**
When it's player's turn, show:
- Color-coded action recommendations:
  - 🟢 GREEN: Strongly recommended (e.g., "Fold - negative EV")
  - 🟡 YELLOW: Reasonable option (e.g., "Call acceptable here")
  - 🔴 RED: Avoid (e.g., "Raising here is -EV")
- Brief one-sentence explanation (e.g., "Your pot odds are 3:1 but you need 4:1 to call profitably")
- NOT telling player exactly what to do, but teaching why actions are good/bad

**Position Indicator**
- Highlight current position (Early/Middle/Late/Blinds)
- Show explanatory text: "Late position - you act last, see what opponents do first"

**Hand Range Indicator**
- Show what hands are playable from current position
- Visual hand chart showing: Strong (green), Medium (yellow), Weak (red)

### 3. Post-Hand Analysis System

After each hand completes, show detailed breakdown:

**Hand Review Screen**
- Replay hand street-by-street with controls (play/pause/skip)
- Show hole cards of all players at showdown
- Display each decision point with analysis:
  - What you did
  - What you should have done (if different)
  - Why (mathematical reasoning)
  
**Key Metrics**
- Expected Value (EV) of your decisions
- Pot odds at each decision point
- Your equity vs. opponent's actual hand
- Money won/lost vs. optimal play

**Learning Highlights**
- 3-5 key takeaways from the hand
- Specific mistakes explained with examples
- Positive reinforcement for good decisions

**Save to Review Later**
- Bookmark interesting hands
- Categorize by lesson type (pot odds, bluffing, etc.)
- Build personal hand history database

### 4. Structured Lesson System

#### Lesson Categories

**Module 1: Fundamentals**
1. Hand rankings (interactive quiz)
2. Betting actions and their meanings
3. Blinds, antes, and betting rounds
4. Position importance
5. Starting hand selection

**Module 2: Pot Odds & Probability**
1. What are pot odds?
2. Calculating pot odds (ratio method)
3. Calculating pot odds (percentage method)
4. Comparing pot odds to win probability
5. Expected Value (EV) introduction
6. Counting outs
7. Rule of 2 and 4 (quick estimation)
8. Drawing hands vs. made hands

**Module 3: Hand Reading**
1. What is a range?
2. Narrowing opponent ranges by action
3. Board texture analysis
4. Relative hand strength
5. Drawing vs. made hand scenarios

**Module 4: Basic Strategy**
1. Pre-flop strategy by position
2. Continuation betting
3. When to fold (even good hands)
4. Pot control
5. Value betting basics

#### Lesson Format
- Short text explanation (2-3 paragraphs max)
- Visual diagrams/animations
- Interactive example (player makes decisions)
- Knowledge check quiz (3-5 questions)
- Practice hands focused on that concept
- Progress tracking (% complete per module)

### 5. Practice Mode with Scenarios

**Scenario-Based Training**
- Pre-built poker situations focusing on specific concepts
- Example scenarios:
  - "You have a flush draw on the flop. Should you call a bet?"
  - "You're in early position with pocket Jacks. What's your play?"
  - "The pot is $50, opponent bets $25. You have 8 outs. Call or fold?"

**Customizable Practice**
- Player can set:
  - Specific situation type (drawing hands, made hands, bluffs)
  - Position focus (practice BTN, BB, etc.)
  - Opponent aggression level
  - Stack depths
- Random hand generator within parameters

**Instant Feedback Mode**
- Toggle on/off
- When ON: Immediate explanation after every decision
- When OFF: Only review at end of hand (for testing knowledge)

### 6. Pot Odds Calculator & Reference Tool

**Standalone Calculator (accessible anytime)**
- Input: Pot size, bet to call
- Output: Pot odds ratio, percentage, required equity
- Reverse calculator: "I have X outs, what pot odds do I need?"

**Equity Calculator**
- Input your cards and board
- Input opponent's range (or specific hand)
- Calculate winning percentage
- Show runner-runner possibilities

**Quick Reference Guides**
- Hand ranking chart
- Starting hand chart by position
- Common pot odds scenarios (memorization aid)
- Outs chart (e.g., "9 outs = ~35% by river")
- Glossary of poker terms

### 7. Progress Tracking & Statistics

**Player Dashboard**
- Hands played (total)
- Win rate (% of hands won)
- Money won/lost (play money)
- Current streak (winning/losing sessions)
- Level/rank system (Beginner → Expert progression)

**Detailed Statistics**
- VPIP (Voluntarily Put $ In Pot %)
- PFR (Pre-Flop Raise %)
- AF (Aggression Factor)
- Showdown win rate
- Performance by position
- Most common mistakes (tracked by system)

**Achievement System**
- Unlock badges for milestones:
  - "First Royal Flush"
  - "100 Hands Played"
  - "Correct Pot Odds Decision 50 Times"
  - "Complete All Lessons"
  - "Win 10 Hands in a Row"

**Learning Progress**
- Lessons completed: X/40
- Quiz accuracy: X%
- Concept mastery breakdown:
  - Pot Odds: 75% (proficient)
  - Hand Reading: 40% (learning)
  - Position: 90% (mastered)

### 8. Quiz & Challenge System

**Daily Challenge**
- One poker scenario per day
- Timed decision-making
- Leaderboard comparison (local, not online)
- Rewards: bonus experience points

**Quiz Mode**
- Topic-specific quizzes (pot odds, hand rankings, etc.)
- Mixed quiz (random questions from all topics)
- Timed vs. untimed options
- Detailed answer explanations
- Track quiz history and scores

**Challenge Types**
- Speed decisions: Make correct decisions quickly
- Perfect hand: Play a hand with optimal decisions throughout
- Comeback challenge: Win from short stack
- Position master: Play from specific position optimally

## User Interface Requirements

### Design Principles
- **Clean and uncluttered**: Poker table should be clear, not crowded with UI
- **Educational without overwhelming**: Info available but not intrusive
- **Mobile-optimized**: Large touch targets, readable text on small screens
- **Dark mode support**: Essential for poker apps
- **Accessibility**: Support for colorblind users, screen readers

### Key Screens

**1. Home Screen**
- Continue current session
- Quick play (jump right in)
- Lessons (grid of modules)
- Practice scenarios
- Progress/Stats
- Reference tools
- Settings

**2. Poker Table Screen**
- Poker table (top 2/3 of screen)
- Player position (bottom center)
- Opponent position (top center)
- Community cards (center)
- Pot size (clearly displayed)
- Current bet to call (if applicable)
- Player's chip stack and hole cards
- Action buttons (bottom): Check/Bet/Call/Raise/Fold
  - Raise button opens slider for amount
- Collapsible educational overlay (swipe up from bottom):
  - Pot odds calculator
  - Equity display
  - Decision helper
  - Hand strength meter
- Settings/Help (top corners)

**3. Hand Review Screen**
- Timeline scrubber (navigate through hand streets)
- Street-by-street action display
- Decision analysis for each action
- EV calculations
- Key learnings summary
- Buttons: Next Hand, Review Again, Save Hand

**4. Lesson Screen**
- Lesson title and progress
- Content (text, diagrams, animations)
- Interactive examples embedded
- Navigation: Previous, Next, Back to Lessons
- Practice hands button (applies lesson immediately)

**5. Progress Dashboard**
- Stats summary cards
- Graphs (hands over time, win rate trend)
- Recent achievements
- Lesson completion bars
- Leaderboard (vs. self, improvement tracking)

**6. Calculator/Reference Screen**
- Tabbed interface:
  - Pot Odds Calculator
  - Equity Calculator
  - Hand Charts
  - Quick Reference
  - Glossary

### Visual Design Elements

**Color Coding System**
- Green: Positive actions, strong hands, good decisions
- Yellow: Caution, medium strength, neutral decisions
- Red: Danger, weak hands, poor decisions
- Blue: Informational, neutral
- Purple: Special achievements, milestones

**Icons & Visual Feedback**
- Chip stacks: Animated chip icons
- Card animations: Smooth dealing animation
- Winning hands: Highlight with glow effect
- Correct decisions: ✓ with brief green flash
- Mistakes: ✗ with shake animation (not punishing, educational)

**Typography**
- Clear, readable fonts (Open Sans or Roboto)
- Hierarchy: Large for critical info (pot size, decisions), smaller for educational details
- High contrast for readability

## Data Models

### User Profile
```typescript
{
  id: string,
  username: string,
  createdAt: timestamp,
  level: number,
  experiencePoints: number,
  settings: {
    showPotOdds: boolean,
    showEquity: boolean,
    showDecisionHelper: boolean,
    showHandStrength: boolean,
    soundEnabled: boolean,
    vibrationEnabled: boolean,
    darkMode: boolean,
    colorBlindMode: boolean
  }
}
```

### Hand History
```typescript
{
  id: string,
  userId: string,
  timestamp: timestamp,
  players: Array<{
    position: string,
    holeCards: Array<Card>,
    stackSize: number,
    isHero: boolean
  }>,
  communityCards: Array<Card>,
  actions: Array<{
    street: 'preflop' | 'flop' | 'turn' | 'river',
    player: string,
    action: 'check' | 'bet' | 'call' | 'raise' | 'fold',
    amount?: number,
    potOdds?: number,
    equity?: number,
    isOptimal?: boolean,
    feedback?: string
  }>,
  result: {
    winner: string,
    winAmount: number,
    showdown: boolean
  },
  bookmarked: boolean,
  tags: Array<string>
}
```

### Lesson Progress
```typescript
{
  userId: string,
  lessonId: string,
  status: 'not_started' | 'in_progress' | 'completed',
  completedAt?: timestamp,
  quizScore?: number,
  practiceHandsCompleted: number
}
```

### Statistics
```typescript
{
  userId: string,
  totalHandsPlayed: number,
  handsWon: number,
  totalChipsWon: number,
  vpip: number,
  pfr: number,
  aggressionFactor: number,
  showdownWinRate: number,
  positionStats: {
    [position: string]: {
      handsPlayed: number,
      winRate: number
    }
  },
  conceptMastery: {
    [concept: string]: number // 0-100
  },
  lastUpdated: timestamp
}
```

### Achievement
```typescript
{
  id: string,
  name: string,
  description: string,
  icon: string,
  requirement: {
    type: 'hands_played' | 'hands_won' | 'lessons_completed' | 'correct_decisions',
    threshold: number
  },
  unlockedBy: Array<string> // user IDs
}
```

## Game Logic Requirements

### Card Deck Management
- Standard 52-card deck
- Proper shuffling algorithm (Fisher-Yates)
- Ensure no duplicate cards in single hand
- Reset deck between hands

### Hand Evaluation Algorithm
```
Implement these functions:
1. evaluateHand(cards: Array<Card>): HandRank
   - Input: 5-7 cards
   - Output: Best 5-card hand with rank
   
2. compareHands(hand1: HandRank, hand2: HandRank): number
   - Returns: 1 (hand1 wins), -1 (hand2 wins), 0 (tie)
   
3. getHandStrength(holeCards: Array<Card>, communityCards: Array<Card>): number
   - Returns: 0-1 probability of winning vs. random hand
```

### Pot Odds Calculation
```
calculatePotOdds(potSize: number, callAmount: number): {
  ratio: string, // e.g., "3:1"
  percentage: number, // e.g., 25
  requiredEquity: number // same as percentage
}
```

### Equity Calculation
```
calculateEquity(
  heroHoleCards: Array<Card>,
  villainRange: Array<Array<Card>> | Array<Card>,
  communityCards: Array<Card>
): {
  winProbability: number,
  tieProbability: number,
  loseProbability: number,
  outs: Array<Card> // cards that improve hero's hand to winning
}
```

Use Monte Carlo simulation (run 1000-10000 random runouts) for approximate equity calculation.

### AI Opponent Logic

**Beginner Bot**
- Plays 60-70% of hands (too loose)
- Rarely raises pre-flop
- Calls too often (chasing draws without odds)
- Folds strong hands to pressure occasionally
- No concept of position

**Learning Bot**
- Plays 30-40% of hands (reasonable but predictable)
- Raises with premium hands
- Understands basic pot odds
- Some position awareness
- Exploitable patterns (e.g., always c-bets flop)

**Competent Bot**
- Plays 20-30% of hands (tight-aggressive)
- Position-aware starting hand selection
- Correctly applies pot odds
- Adjusts to player tendencies (simple counter-strategy)
- Balanced betting patterns

**AI Decision-Making Framework**
```
makeDecision(gameState: GameState): Action {
  1. Calculate hand strength
  2. Calculate pot odds if facing bet
  3. Estimate opponent range based on actions
  4. Calculate equity vs. range
  5. Apply bot personality modifiers
  6. Return action (with randomization to avoid being perfectly predictable)
}
```

### Expected Value Calculations
For post-hand analysis:
```
calculateEV(
  action: Action,
  potSize: number,
  equity: number,
  callAmount: number
): number {
  if (action === 'call') {
    return (equity * (potSize + callAmount)) - callAmount
  }
  // Similar logic for bet, raise
  // EV of fold is always 0
}
```

## Educational Content Requirements

### Lesson Content

All lessons must include:
1. **Plain-language explanation**: Avoid jargon unless defined
2. **Visual aids**: Diagrams, example hands, charts
3. **Interactive elements**: Click to reveal, drag-and-drop, etc.
4. **Real examples**: Show actual poker scenarios
5. **Practice opportunity**: Immediate application

### Example Lesson: "Calculating Pot Odds (Ratio Method)"

**Content**:
```
Pot odds tell you whether calling a bet is mathematically profitable.

[DIAGRAM: Poker table showing pot = $100, opponent bets $50]

Question: Should you call this $50 bet?

To find out, calculate your pot odds:
1. Add the bet to the current pot: $100 + $50 = $150
2. Divide total pot by amount you must call: $150 ÷ $50 = 3
3. Express as ratio: 3:1 (read as "three to one")

This means: For every $1 you risk, you could win $3.

[INTERACTIVE: Slider to adjust pot and bet amounts, shows ratio update live]

Now, you need to know if your hand is worth calling.
- If you have a 25% (1 in 4) chance to win, you break even
- Better than 25%? Calling is profitable! ✓
- Worse than 25%? Calling loses money. ✗

[QUIZ]
Pot is $80, opponent bets $40. What are your pot odds?
a) 2:1
b) 3:1
c) 4:1
[Correct answer: b) 3:1, with explanation]

[PRACTICE HANDS BUTTON]: Play 5 hands focused on pot odds
```

### Decision Helper Explanations

Keep explanations SHORT (one sentence) but informative:

Examples:
- "Pot odds are 2:1 but you need 3:1 to call with your flush draw. Fold."
- "You're getting 4:1 on a call with ~50% equity. Great call!"
- "In early position, this hand is too weak. Fold and wait for better spots."
- "Your straight beats most hands villain can have here. Bet for value!"
- "Drawing to inside straight (4 outs) = ~8% equity. Need 11:1 odds but only getting 3:1. Fold."

### Mistake Categories to Track

System should identify and categorize mistakes:
1. **Pot odds errors**: Calling without proper odds, folding with correct odds
2. **Position mistakes**: Playing weak hands from early position
3. **Chasing mistakes**: Calling with insufficient equity
4. **Value mistakes**: Not betting strong hands, betting weak hands
5. **Aggression errors**: Too passive or too aggressive
6. **Hand reading errors**: Not considering opponent's range

## Non-Functional Requirements

### Performance
- App launch: < 3 seconds to home screen
- Hand deal animation: < 1 second
- Equity calculations: < 500ms (use web worker/isolate)
- Smooth animations: 60 FPS minimum
- Low battery consumption (optimize calculations)

### Reliability
- No crashes (implement comprehensive error handling)
- Auto-save game state (resume after app closes)
- Offline functionality (all core features work without internet)
- Data persistence (progress saved locally)

### Usability
- Intuitive interface (new users understand within 30 seconds)
- Helpful onboarding (first-time tutorial)
- Tooltips for all features (tap "?" icons)
- Undo last action (in practice mode only)
- Adjustable animation speed

### Scalability (Future)
- Modular architecture (easy to add new features)
- Support for tournament mode (future enhancement)
- Multi-table capability (future enhancement)
- Multiplayer option (future enhancement)
- Backend integration possible (currently local-first)

### Accessibility
- Screen reader support (VoiceOver/TalkBack)
- Colorblind-friendly mode (use patterns + colors)
- Adjustable text size
- High contrast mode
- Haptic feedback for important actions

### Security & Privacy
- No personal data collection (GDPR compliant)
- No login required for basic features
- Optional local account (just username, no email)
- Data stored locally (no server transmission)
- No ads or tracking

## Development Phases

### Phase 1: MVP (Minimum Viable Product)
**Core Features**:
- Basic poker game engine (heads-up vs. 1 AI)
- Beginner bot only
- Pot odds calculator (live overlay)
- 5 essential lessons (hand rankings, pot odds basics, position)
- Basic statistics tracking
- Hand history (last 10 hands)

**Timeline**: 4-6 weeks

### Phase 2: Educational Enhancement
**Add**:
- All 4 lesson modules (40 lessons total)
- Post-hand analysis system
- Decision helper overlay
- Equity calculator
- Knowledge quizzes
- Learning & Competent bots

**Timeline**: 4-6 weeks

### Phase 3: Practice & Engagement
**Add**:
- Scenario-based practice mode
- Achievement system
- Daily challenges
- Comprehensive reference tools
- Hand bookmarking
- Detailed statistics dashboard

**Timeline**: 3-4 weeks

### Phase 4: Polish & Optimization
**Focus**:
- UI/UX refinement
- Performance optimization
- Bug fixes
- Accessibility improvements
- User testing and feedback
- App store preparation

**Timeline**: 2-3 weeks

## Testing Requirements

### Unit Tests
- Card deck shuffling (randomness verification)
- Hand evaluation accuracy (test all hand types)
- Pot odds calculation precision
- Equity calculation accuracy (vs. known scenarios)
- AI decision-making consistency

### Integration Tests
- Complete hand flow (pre-flop → showdown)
- Lesson completion and progress tracking
- Statistics calculation and persistence
- Achievement unlocking
- Settings changes application

### UI Tests
- Screen navigation
- Button functionality
- Animation smoothness
- Responsive layouts (different screen sizes)
- Orientation changes

### User Acceptance Tests
- First-time user onboarding
- Complete a lesson
- Play 10 hands with educational overlay
- Review hand history
- Use calculators
- Verify learning through quiz

## Success Metrics

### User Engagement
- Daily active users (target: 60% retention day 7)
- Average session length (target: 15+ minutes)
- Lessons completed per user (target: 10 within first week)
- Hands played per session (target: 20+)

### Learning Effectiveness
- Quiz accuracy improvement over time (target: +30% from first to last quiz)
- Decrease in tracked mistakes (target: -50% after 100 hands)
- Concept mastery progression (target: 5 concepts to "proficient" within 2 weeks)

### App Quality
- Crash-free rate (target: 99.5%+)
- Average app rating (target: 4.5+ stars)
- Load time performance (target: 95% of launches < 3 seconds)

## Deliverables

1. **Full source code** (commented, organized)
2. **Build instructions** (README with setup steps)
3. **Architecture documentation** (component diagram, data flow)
4. **User manual** (in-app help documentation)
5. **Test suite** (unit, integration, UI tests)
6. **Design assets** (icons, graphics, color palette)
7. **App store assets** (screenshots, descriptions)

## Additional Considerations

### Monetization (Optional, Future)
If considering paid features:
- Core learning remains free
- Premium content: Advanced lessons, tournament mode
- One-time purchase model (no subscriptions)
- No ads in educational content
- Price: $4.99-$9.99 for premium

### Localization
Initially English only, but structure code for easy translation:
- Externalize all strings
- Use i18n library
- Future languages: Spanish, Portuguese, Mandarin

### Analytics (Privacy-Friendly)
Track (anonymously, locally):
- Feature usage (which features most popular)
- Common drop-off points (where users get stuck)
- Lesson completion rates
- Average session metrics
- No personal identifiers, no data transmitted

### Community Features (Future)
Possible enhancements:
- Share interesting hands (generate shareable image)
- Compare stats with friends (opt-in)
- Custom challenges (create and share scenarios)
- Community-contributed lessons

## Known Challenges & Solutions

### Challenge 1: Accurate Equity Calculation
**Problem**: Real-time equity calculation computationally expensive
**Solution**: 
- Use Monte Carlo simulation (1000 iterations for speed)
- Run in background thread/web worker
- Cache common scenarios
- Show "calculating..." for < 500ms, then display

### Challenge 2: AI Feels Robotic
**Problem**: Predictable AI ruins learning experience
**Solution**:
- Add randomization to decisions (even Competent Bot makes mistakes 5% of time)
- Vary timing of actions (don't instant-respond)
- Multiple AI personalities within each difficulty level
- Adapt to player style over time (simple counter-strategy)

### Challenge 3: Educational Overlay Clutters Screen
**Problem**: Too much information overwhelming
**Solution**:
- Collapsible overlays (default: minimized)
- User controls which helpers to show (settings)
- Progressive disclosure (show basics first, advanced later)
- Tutorial teaches how to use overlays

### Challenge 4: Keeping Content Accurate
**Problem**: Poker strategy content must be correct
**Solution**:
- Consult poker training resources (Upswing, Red Chip Poker)
- Use poker solver for specific scenario verification
- Beta test with experienced players
- Include disclaimer (teaching fundamentals, not advanced GTO)

### Challenge 5: Balancing Education vs. Fun
**Problem**: Too educational = boring, too game-like = not learning
**Solution**:
- Reward system (XP for correct decisions, not just wins)
- Achievements for learning milestones
- Varied content (lessons + quizzes + practice + challenges)
- Let users skip lessons if they want (direct to practice)
- Celebrate progress frequently

## Final Notes for AI Implementation

### Code Quality Standards
- Write clean, readable code with meaningful variable names
- Comment complex logic (especially poker algorithms)
- Follow mobile app best practices (separation of concerns)
- Use TypeScript/strong typing for type safety
- Implement proper error handling (try-catch, null checks)

### Development Approach
1. Start with game engine foundation (card dealing, hand evaluation)
2. Build basic UI to test game engine
3. Add AI opponents
4. Implement educational overlays
5. Create lesson system
6. Add statistics and progression
7. Polish UI/UX
8. Test extensively

### Documentation Needs
For each component, document:
- Purpose and responsibility
- Public interface/API
- Example usage
- Edge cases and limitations
- Dependencies

### Git Workflow
- Main branch: Stable, production-ready code
- Develop branch: Integration branch
- Feature branches: Individual features
- Commit messages: Clear description of changes
- Tag releases: v1.0.0, v1.1.0, etc.

### Key Files Structure
```
/src
  /components
    /PokerTable
    /Card
    /ChipStack
    /ActionButtons
    /EducationalOverlay
  /screens
    /HomeScreen
    /GameScreen
    /LessonScreen
    /StatsScreen
    /CalculatorScreen
  /services
    /GameEngine
    /HandEvaluator
    /EquityCalculator
    /AIPlayer
  /utils
    /PokerLogic
    /Calculations
    /Constants
  /data
    /lessons
    /achievements
    /handRankings
  /store
    /slices (Redux)
  /assets
    /images
    /sounds
    /fonts
```

### Performance Optimization Tips
- Lazy load lessons (don't load all 40 at startup)
- Optimize card images (use SVG or optimized PNGs)
- Memoize expensive calculations
- Virtual scrolling for long lists
- Debounce user inputs where appropriate
- Profile app with React Native Performance Monitor

### Testing Strategy
- Test poker logic independently (can run in Node.js)
- Mock AI for faster UI tests
- Use snapshot testing for components
- Test on multiple device sizes/resolutions
- Test with slow animations (accessibility)
- Test offline functionality

## Success Criteria for Completion

The app is considered complete when:
1. ✅ User can play a full hand of poker against AI
2. ✅ Pot odds calculator displays accurate information during gameplay
3. ✅ At least 10 lessons are playable and interactive
4. ✅ Post-hand analysis shows decision quality feedback
5. ✅ Statistics track user progress accurately
6. ✅ App runs smoothly on iOS and Android (60 FPS)
7. ✅ No crashes during 100-hand test session
8. ✅ First-time user completes onboarding successfully
9. ✅ User can complete a full lesson → quiz → practice hand workflow
10. ✅ All calculators provide mathematically correct outputs

## Support Resources

### Poker Algorithm References
- [Wikipedia: Poker probability](https://en.wikipedia.org/wiki/Poker_probability)
- [TwoPlusTwo Forums](https://forumserver.twoplustwo.com/) (poker math discussions)
- [PokerStove](http://www.pokerstove.com/) (equity calculator for verification)
- [Cactus Kev's Poker Hand Evaluator](http://suffe.cool/poker/evaluator.html)

### UI/UX Inspiration
- Existing poker apps (PokerStars, 888poker) for table layout
- Duolingo for lesson progression structure
- Brilliant.org for interactive educational content
- Chess.com for post-game analysis format

### React Native Resources
- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [React Navigation](https://reactnavigation.org/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [React Native Paper](https://reactnativepaper.com/) (UI components)

### Mathematics/Algorithms
- Probability theory for equity calculations
- Combinatorics for hand evaluation
- Monte Carlo simulation techniques
- Fisher-Yates shuffle algorithm

---

## IMPORTANT: Prioritize These Aspects

1. **Accuracy first**: Poker math must be correct (pot odds, equity, hand rankings)
2. **Stability second**: No crashes, smooth performance
3. **Educational value third**: Clear, helpful explanations
4. **Aesthetics fourth**: Clean but don't over-design

A ugly app that teaches correctly is better than a beautiful app that teaches wrong information.

## Questions for Clarification (Answer Before Starting)

Before beginning implementation, confirm:
1. Preferred tech stack: React Native, Flutter, or Native?
2. Target minimum OS versions: iOS 13+? Android 8+?
3. Offline-only or plan for future online features?
4. Preferred database: SQLite, Realm, or AsyncStorage?
5. Any existing design system/brand guidelines to follow?
6. Target app size limit (consider market with limited storage)?
7. Accessibility priority level (WCAG AA compliance needed)?
8. Monetization model from start or fully free?