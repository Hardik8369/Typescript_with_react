import { useState } from "react"
import type { FormEvent, JSX } from "react"
import { getLastPlayer, loadScore } from "../storage"
import { categoryList } from "../questions"
import type { CategoryChoice } from "../questions"
import type { Score } from "./ScoreBoard"

type StartScreenProps = {
    onPlay: (name: string, category: CategoryChoice) => void
}

export default function StartScreen({ onPlay }: StartScreenProps): JSX.Element {
    const [name, setName] = useState<string>((): string => getLastPlayer())
    const [category, setCategory] = useState<CategoryChoice>("all")

    const trimmedName: string = name.trim()
    const savedScore: Score | null = trimmedName ? loadScore(trimmedName) : null

    function handleSubmit(event: FormEvent<HTMLFormElement>): void {
        event.preventDefault()
        if (!trimmedName) return
        onPlay(trimmedName, category)
    }

    return (
        <main className="start-screen">
            <div className="hero-logo">🧠</div>
            <h1>Assembly: Endgame</h1>
            <p className="tagline">
                Answer the general knowledge question one letter at a time.
                Make 8 wrong guesses and Assembly takes over the programming world!
            </p>

            <div className="feature-pills">
                <span>💀 8 lives</span>
                <span>💡 2 hints</span>
                <span>🔥 Win streaks</span>
                <span>🏆 Saved scores</span>
            </div>

            <form className="name-form" onSubmit={handleSubmit}>
                <input
                    className="name-input"
                    type="text"
                    placeholder="Enter your name"
                    maxLength={15}
                    value={name}
                    onChange={(event): void => setName(event.target.value)}
                    autoFocus
                />

                {trimmedName && (
                    <p className="player-info">
                        {savedScore
                            ? `Welcome back, ${trimmedName}! 🏆 Best streak: ${savedScore.bestStreak} · Wins: ${savedScore.wins}`
                            : `New player: ${trimmedName}. Let's go!`}
                    </p>
                )}

                <div className="category-picker">
                    <p className="category-title">Pick a category</p>
                    <div className="category-options">
                        <button
                            type="button"
                            className={category === "all" ? "category-chip selected" : "category-chip"}
                            onClick={(): void => setCategory("all")}
                        >
                            🎲 Random
                        </button>
                        {categoryList.map((cat) => (
                            <button
                                key={cat.id}
                                type="button"
                                className={category === cat.id ? "category-chip selected" : "category-chip"}
                                onClick={(): void => setCategory(cat.id)}
                            >
                                {cat.emoji} {cat.label}
                            </button>
                        ))}
                    </div>
                </div>

                <button className="play-button" type="submit" disabled={!trimmedName}>
                    ▶ Play
                </button>
            </form>
        </main>
    )
}