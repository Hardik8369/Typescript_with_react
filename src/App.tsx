import { useState } from "react"
import { languages } from "./languages"
import { getRandomQuestion } from "./utils"
import { emptyScore, loadScore, saveScore } from "./storage"
import { categoryList } from "./questions"
import { isMuted, playClick, playCorrect, playLose, playWin, playWrong, setMuted } from "./sounds"
import type { CategoryChoice, Question } from "./questions"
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
import MuteButton from "./components/MuteButton"

const MAX_HINTS: number = 2

export default function AssemblyEndgame() {
    // State values
    const [screen, setScreen] = useState<"start" | "game">("start")
    const [playerName, setPlayerName] = useState<string>("")
    const [category, setCategory] = useState<CategoryChoice>("all")
    const [currentQuestion, setCurrentQuestion] = useState<Question>((): Question => getRandomQuestion())
    const [guessedLetters, setGuessedLetters] = useState<string[]>([])
    const [hintsLeft, setHintsLeft] = useState<number>(MAX_HINTS)
    const [score, setScore] = useState<Score>(emptyScore)
    const [soundMuted, setSoundMuted] = useState<boolean>((): boolean => isMuted())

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

    // Label shown on the question card (uses the category of the current question)
    const currentCategory = categoryList.find((c) => c.id === currentQuestion.category)
    const categoryLabel: string = currentCategory
        ? `${currentCategory.emoji} ${currentCategory.label}`
        : ""

    // Static values
    const alphabet: string = "abcdefghijklmnopqrstuvwxyz"

    function updateScore(newScore: Score): void {
        setScore(newScore)
        saveScore(playerName, newScore)
    }

    function recordWin(): void {
        const streak: number = score.streak + 1
        updateScore({
            ...score,
            wins: score.wins + 1,
            streak,
            bestStreak: Math.max(score.bestStreak, streak),
        })
    }

    function recordLoss(): void {
        updateScore({ ...score, losses: score.losses + 1, streak: 0 })
    }

    function toggleMute(): void {
        const newValue: boolean = !soundMuted
        setSoundMuted(newValue)
        setMuted(newValue)
        if (!newValue) playClick() // confirms that sound is back on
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
            playWin()
            recordWin()
        } else if (newWrongCount >= numGuessesLeft) {
            playLose()
            recordLoss()
        } else if (currentWord.includes(letter)) {
            playCorrect()
        } else {
            playWrong()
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

    function loadQuestion(chosenCategory: CategoryChoice): void {
        setCurrentQuestion(getRandomQuestion(chosenCategory))
        setGuessedLetters([])
        setHintsLeft(MAX_HINTS)
    }

    // Used by the New Game button: keeps the same category
    function startNewGame(): void {
        loadQuestion(category)
    }

    function handlePlay(name: string, chosenCategory: CategoryChoice): void {
        const savedScore: Score = loadScore(name) ?? emptyScore
        setPlayerName(name)
        setCategory(chosenCategory)
        setScore(savedScore)
        saveScore(name, savedScore)
        loadQuestion(chosenCategory)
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
        return <StartScreen onPlay={handlePlay} />
    }

    return (
        <main className="game-screen">
            <ConfettiContainer isGameWon={isGameWon} />

            <div className="topbar">
                <div className="topbar-left">
                    <Header />
                    <p className="player-name">👤 {playerName}</p>
                </div>
                <div className="topbar-right">
                    <ScoreBoard score={score} />
                    <MuteButton isMuted={soundMuted} onToggle={toggleMute} />
                </div>
            </div>

            <div className="play-area">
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
                    categoryLabel={categoryLabel}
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

                <div className="controls">
                    <HintButton
                        hintsLeft={hintsLeft}
                        isGameOver={isGameOver}
                        onHint={giveHint}
                    />
                    <NewGameButton
                        isGameOver={isGameOver}
                        startNewGame={startNewGame}
                    />
                    <ExitButton onExit={handleExit} />
                </div>
            </div>
        </main>
    )
}