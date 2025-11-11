# Quick Start Guide - Poker Learner

## Get Up and Running in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

Wait for the installation to complete (~2-3 minutes).

### Step 2: Start the App
```bash
npm start
```

This will start the Expo development server and show you a QR code.

### Step 3: Run on Your Device

**Option A: Phone/Tablet (Recommended for first try)**
1. Install "Expo Go" from App Store (iOS) or Play Store (Android)
2. Scan the QR code with your camera (iOS) or Expo Go app (Android)
3. App will load on your device

**Option B: Simulator/Emulator**
- **iOS**: Press `i` in terminal (requires macOS + Xcode)
- **Android**: Press `a` in terminal (requires Android Studio)
- **Web**: Press `w` in terminal (works on any OS)

### Step 4: Play Your First Hand

1. **You start**: The game begins with you and an AI opponent
2. **Check the overlay**: Swipe up the blue bar to see:
   - Pot odds (if there's a bet)
   - Your hand strength
   - Recommended action with explanation
3. **Make a decision**: Tap Fold, Check, Call, or Raise
4. **Learn as you play**: The overlay explains why each action is good or bad
5. **Complete the hand**: Play through flop, turn, and river
6. **See the result**: Winner is announced, then a new hand starts

## Your First Decisions

### Pre-Flop (First Decision)
You're dealt two cards. The overlay shows:
- Your position (BTN = Button, BB = Big Blind)
- Recommendation based on your cards

**Try This:**
- Fold weak hands (low cards, not paired)
- Call or raise with good hands (pairs, high cards)

### Post-Flop (After Community Cards)
Three cards are dealt in the middle. Now you'll see:
- **Pot Odds**: "3:1 (33.3%)" means you risk $1 to win $3
- **Equity**: "65%" means you win 65% of the time
- **Recommendation**: Suggests fold/call/raise with reason

**Try This:**
- If equity > pot odds → Call is profitable
- If equity < pot odds → Fold to save money
- If you have a strong hand (pair, flush, straight) → Bet or raise

## Understanding the Overlay

### Pot Odds Section
```
Pot: $100
To Call: $50
Pot Odds: 3:1 (33.3%)
```
**Meaning**: You need to win 33.3% of the time for calling to break even.

### Hand Strength Section
```
[==============    ] 70% equity
```
**Meaning**: You'll win about 70% of the time if you see it through.

### Recommendation
```
✓ CALL
Great call! Your equity (70%) is well above
the required 33.3%.
```
**Meaning**: This is a profitable decision long-term.

## Common Scenarios

### Scenario 1: You Have a Flush Draw
```
Your Cards: 9♥ 8♥
Community Cards: K♥ 5♥ 2♣
Opponent bets $50 into $100 pot
```

**What the Overlay Shows:**
- Pot Odds: 3:1 (33.3% required)
- Equity: ~35-40% (9 outs to flush)
- **Recommendation: CALL** ✓

**Why?** You have enough equity to profitably call.

### Scenario 2: You're Chasing an Inside Straight
```
Your Cards: 9♠ 8♦
Community Cards: K♥ 7♣ 5♣
Opponent bets $50 into $50 pot
```

**What the Overlay Shows:**
- Pot Odds: 2:1 (50% required)
- Equity: ~17% (only 4 outs)
- **Recommendation: FOLD** ✗

**Why?** You don't have enough equity to call profitably.

### Scenario 3: You Have Top Pair
```
Your Cards: A♠ K♦
Community Cards: A♣ 8♥ 3♦
No bet yet
```

**What the Overlay Shows:**
- Hand Strength: ~80% equity
- **Recommendation: BET** ✓

**Why?** You have a strong hand, bet for value!

## Tips for Learning

### Focus on These Concepts First:
1. **Pot Odds**: Understand the ratio and percentage
2. **Equity**: Your win probability
3. **Position**: Button is best, early position is worst
4. **Starting Hands**: Play strong hands, fold weak ones

### Don't Worry About:
- Complex GTO (Game Theory Optimal) play
- Balancing ranges
- Advanced bluffing
- ICM (Independent Chip Model)

### Practice Makes Perfect:
- Play 10-20 hands to get comfortable
- Try different starting hands to see how they play
- Notice how pot odds change your decisions
- Experiment with raising vs calling

## Troubleshooting

### App Won't Load
- Make sure npm install finished
- Try `npm start -- --clear` to clear cache
- Check your Node.js version (need 16+)

### QR Code Not Working
- Make sure phone and computer are on same WiFi
- Try typing the URL manually into Expo Go
- Use tunnel mode: `npm start -- --tunnel`

### App Crashes
- This is an MVP, some edge cases might exist
- Refresh the app in Expo Go
- Report the issue with details of what you did

### Can't Make Decisions
- Make sure it's your turn (overlay shows current player)
- Check that you haven't folded
- Try restarting the hand

## Next Steps

Once you're comfortable with basic play:

1. **Read the README.md** for full feature list
2. **Check DEVELOPMENT.md** for technical details
3. **Experiment with different strategies**
4. **Notice patterns in AI behavior**
5. **Track your learning progress**

## Educational Resources

While playing, you'll learn:
- **Mathematics**: Pot odds, probability, expected value
- **Strategy**: Position, hand selection, bet sizing
- **Psychology**: Pattern recognition, decision making
- **Logic**: Risk/reward analysis, bankroll management

## Get Help

Having issues? Check:
- README.md - Complete documentation
- DEVELOPMENT.md - Technical details
- requirements.md - Original specifications
- Code comments - Inline explanations

---

**Ready to Play?** Run `npm start` and start learning! 🎰

Remember: The goal isn't to win every hand, it's to make +EV (positive expected value) decisions over time. The overlay helps you understand what those decisions are!

Good luck at the tables! ♠️♥️♣️♦️
