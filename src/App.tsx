import { useState } from "react"
import { languages } from "./languages"
import { getRandomQuestion } from "./utils"
import type { Question } from "./questions"
import type { Score } from "./components/ScoreBoard"

import ConfettiContainer from "./components/ConfettiContainer"
import Header from "./components/Header"
import StartScreen from "./components/StartScreen"
import ScoreBoard from "./components/ScoreBoard"
import GameStatus from "./components/GameStatus"
import QuestionCard from "./components/QuestionCard"
import LanguageChips from "./components/LanguageChips"
import WordLetters from "./components/WordLetters"
import AriaLiveStatus from "./components/AriaLiveStatus"
import Keyboard from "./components/Keyboard"
import NewGameButton from "./components/NewGameButton"
import HintButton from "./components/HintButton"
import ExitButton from "./components/ExitButton"

const MAX_HINTS: number = 2
const BEST_STREAK_KEY: string = "assembly-endgame-best-streak"

function loadBestStreak(): number {
    try {
        return Number(localStorage.getItem(BEST_STREAK_KEY)) || 0
    } catch {
        return 0
    }
}

function saveBestStreak(value: number): void {
    try {
        localStorage.setItem(BEST_STREAK_KEY, String(value))
    } catch {
        // ignore storage errors
    }
}

export default function AssemblyEndgame() {
    // State values
    const [screen, setScreen] = useState<"start" | "game">("start")
    const [currentQuestion, setCurrentQuestion] = useState<Question>((): Question => getRandomQuestion())
    const [guessedLetters, setGuessedLetters] = useState<string[]>([])
    const [hintsLeft, setHintsLeft] = useState<number>(MAX_HINTS)
    const [score, setScore] = useState<Score>((): Score => ({
        wins: 0,
        losses: 0,
        streak: 0,
        bestStreak: loadBestStreak(),
    }))

    // Derived values
    const currentWord: string = currentQuestion.answer
    const numGuessesLeft: number = languages.length - 1
    const wrongGuessCount: number =
        guessedLetters.filter((letter: string): boolean => !currentWord.includes(letter)).length
    const isGameWon: boolean =
        currentWord.split("").every((letter: string): boolean => guessedLetters.includes(letter))
    const isGameLost: boolean = wrongGuessCount >= numGuessesLeft
    const isGameOver: boolean = isGameWon || isGameLost
    const lastGuessedLetter: string = guessedLetters[guessedLetters.length - 1]
    const isLastGuessIncorrect: boolean =
        Boolean(lastGuessedLetter) && !currentWord.includes(lastGuessedLetter)

    // Static values
    const alphabet: string = "abcdefghijklmnopqrstuvwxyz"

    function recordWin(): void {
        const streak: number = score.streak + 1
        const bestStreak: number = Math.max(score.bestStreak, streak)
        setScore({ ...score, wins: score.wins + 1, streak, bestStreak })
        saveBestStreak(bestStreak)
    }

    function recordLoss(): void {
        setScore({ ...score, losses: score.losses + 1, streak: 0 })
    }

    function addGuessedLetter(letter: string): void {
        if (isGameOver || guessedLetters.includes(letter)) return

        const newGuessedLetters: string[] = [...guessedLetters, letter]
        setGuessedLetters(newGuessedLetters)

        const willWin: boolean =
            currentWord.split("").every((l: string): boolean => newGuessedLetters.includes(l))
        const newWrongCount: number =
            newGuessedLetters.filter((l: string): boolean => !currentWord.includes(l)).length

        if (willWin) {
            recordWin()
        } else if (newWrongCount >= numGuessesLeft) {
            recordLoss()
        }
    }

    function giveHint(): void {
        if (isGameOver || hintsLeft === 0) return

        const unguessedLetters: string[] =
            currentWord.split("").filter((l: string): boolean => !guessedLetters.includes(l))
        if (unguessedLetters.length === 0) return

        const randomLetter: string =
            unguessedLetters[Math.floor(Math.random() * unguessedLetters.length)]
        setHintsLeft(hintsLeft - 1)
        addGuessedLetter(randomLetter)
    }

    function startNewGame(): void {
        setCurrentQuestion(getRandomQuestion())
        setGuessedLetters([])
        setHintsLeft(MAX_HINTS)
    }

    function handlePlay(): void {
        startNewGame()
        setScreen("game")
    }

    function handleExit(): void {
        const gameInProgress: boolean = guessedLetters.length > 0 && !isGameOver
        if (gameInProgress) {
            const sure: boolean = window.confirm("Leave this game? It will count as a loss.")
            if (!sure) return
            recordLoss()
        }
        setScreen("start")
    }

    if (screen === "start") {
        return <StartScreen onPlay={handlePlay} bestStreak={score.bestStreak} />
    }

    return (
        <main>
            <ConfettiContainer isGameWon={isGameWon} />
            <Header />
            <ScoreBoard score={score} />

            <GameStatus
                isGameWon={isGameWon}
                isGameLost={isGameLost}
                isGameOver={isGameOver}
                isLastGuessIncorrect={isLastGuessIncorrect}
                wrongGuessCount={wrongGuessCount}
            />

            <QuestionCard
                question={currentQuestion.question}
                letterCount={currentWord.length}
            />

            <LanguageChips
                languages={languages}
                wrongGuessCount={wrongGuessCount}
            />

            <WordLetters
                currentWord={currentWord}
                guessedLetters={guessedLetters}
                isGameLost={isGameLost}
            />

            <AriaLiveStatus
                currentWord={currentWord}
                lastGuessedLetter={lastGuessedLetter}
                guessedLetters={guessedLetters}
                numGuessesLeft={numGuessesLeft - wrongGuessCount}
            />

            <Keyboard
                alphabet={alphabet}
                guessedLetters={guessedLetters}
                currentWord={currentWord}
                isGameOver={isGameOver}
                addGuessedLetter={addGuessedLetter}
            />

            <NewGameButton
                isGameOver={isGameOver}
                startNewGame={startNewGame}
            />

            <div className="controls">
                <HintButton
                    hintsLeft={hintsLeft}
                    isGameOver={isGameOver}
                    onHint={giveHint}
                />
                <ExitButton onExit={handleExit} />
            </div>
        </main>
    )
}