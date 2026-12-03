# 🧠 Assembly Endgame Quiz

A general knowledge word-guessing game built with **React + TypeScript + Vite**. Read the question, guess the answer one letter at a time, and keep the programming world safe from Assembly. Every wrong guess knocks out a language. Make 8 wrong guesses and Assembly takes over!

🔗 **Live demo:** [your-app-name.vercel.app](https://typescript-with-react-eight.vercel.app/)

<!-- Add screenshots here after you take them:
![Start screen](./screenshots/start.png)
![Game screen](./screenshots/game.png)
-->

## ✨ Features

- **General knowledge questions** instead of random words, across 5 categories: Food, India, Animals, World and Fun (plus a Random mode)
- **Player profiles**: enter your name and your wins, losses, current streak and best streak are saved per player
- **Hints**: 2 hints per game, each reveals one random letter
- **Exit button** with a confirmation (leaving mid-game counts as a loss)
- **Sound effects** for correct, wrong, win and lose, generated with the Web Audio API (no audio files), with a mute button that is remembered
- **Confetti** when you win 🎉
- **Responsive design** that fits one screen on desktop and works on phones
- **Accessible**: screen-reader live updates for guesses and game status

## 🛠️ Tech Stack

| Area | Tool |
| --- | --- |
| UI | React 19 |
| Language | TypeScript |
| Build tool | Vite |
| Styling | Plain CSS (glassmorphism, gradients, animations) |
| Helpers | `clsx`, `react-confetti` |
| Storage | Browser `localStorage` |
| Hosting | Vercel |

## 🚀 Getting Started

**Requirements:** [Node.js](https://nodejs.org/) 18 or newer.

```bash
# 1. Clone the repository
git clone https://github.com/Hardik8369/Typescript_with_react.git

# 2. Go into the folder
cd Typescript_with_react

# 3. Install dependencies
npm install

# 4. Start the dev server
npm run dev
```

Then open the link it prints, usually `http://localhost:5173`.

### Other scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Type-checks and builds for production |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs the linter |

## 🎮 How to Play

1. Enter your name and pick a category (or Random).
2. Read the question and look at the number of letters in the answer.
3. Click letters on the keyboard. Correct letters appear in the word, wrong ones knock out a programming language.
4. Use a 💡 hint if you are stuck (2 per game).
5. Guess the whole word to win. Lose all 8 lives and Assembly wins.

## 📁 Project Structure

```
src/
├── components/
│   ├── AriaLiveStatus.tsx    # Screen-reader updates
│   ├── ConfettiContainer.tsx # Win animation
│   ├── ExitButton.tsx
│   ├── GameStatus.tsx        # Win / lose / farewell banner
│   ├── Header.tsx
│   ├── HintButton.tsx
│   ├── Keyboard.tsx
│   ├── LanguageChips.tsx     # The 8 "lives"
│   ├── MuteButton.tsx
│   ├── NewGameButton.tsx
│   ├── QuestionCard.tsx
│   ├── ScoreBoard.tsx
│   ├── StartScreen.tsx       # Name input + category picker
│   └── WordLetters.tsx
├── App.tsx                   # Game state and logic
├── index.css                 # All styles
├── languages.ts              # The programming languages (lives)
├── main.tsx                  # App entry point
├── questions.ts              # Questions, answers and categories
├── sounds.ts                 # Web Audio sound effects
├── storage.ts                # Per-player score saving
└── utils.ts                  # Random question picker
```

## ➕ Adding Your Own Questions

Open `src/questions.ts` and add a line to the `questions` array:

```ts
{ category: "food", question: "Which fruit is the king of fruits in India?", answer: "mango" },
```

Rules for the `answer`:
- lowercase
- a single word
- letters `a` to `z` only (no spaces, numbers or hyphens), for example `tajmahal` instead of `Taj Mahal`

## 💾 About Saved Scores

Scores are stored in the browser with `localStorage`, so they stay on the same device and browser but do not sync between devices. Clearing site data removes them. A shared leaderboard would need a backend and database.

## 🔮 Ideas for the Future

- [ ] More questions in every category
- [ ] Global leaderboard with a backend database
- [ ] Difficulty levels
- [ ] Timer mode
- [ ] Resume an unfinished game

## 🙏 Credits

Based on the *Assembly: Endgame* project idea from the Scrimba React course, rebuilt in TypeScript with a quiz twist, player profiles, categories, sounds and a new UI.

## 👤 Author

**Hardik K M**
GitHub: [@Hardik8369](https://github.com/Hardik8369)
