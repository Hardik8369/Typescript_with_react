import type { JSX } from "react"

type StartScreenProps = {
    onPlay: () => void
    bestStreak: number
}

export default function StartScreen({ onPlay, bestStreak }: StartScreenProps): JSX.Element {
    return (
        <main className="start-screen">
            <h1>Assembly: Endgame</h1>
            <p>
                Answer the general knowledge question one letter at a time.
                Eight wrong guesses and Assembly takes over the programming world!
            </p>
            <p className="best-streak">🏆 Best streak: {bestStreak}</p>
            <button className="play-button" onClick={onPlay}>
                ▶ Play
            </button>
        </main>
    )
}