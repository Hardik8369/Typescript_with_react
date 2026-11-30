import type { JSX } from "react"

export type Score = {
    wins: number
    losses: number
    streak: number
    bestStreak: number
}

type ScoreBoardProps = {
    score: Score
}

export default function ScoreBoard({ score }: ScoreBoardProps): JSX.Element {
    return (
        <section className="scoreboard">
            <div>
                <span className="score-label">Wins</span>
                <span className="score-value">{score.wins}</span>
            </div>
            <div>
                <span className="score-label">Losses</span>
                <span className="score-value">{score.losses}</span>
            </div>
            <div>
                <span className="score-label">Streak 🔥</span>
                <span className="score-value">{score.streak}</span>
            </div>
            <div>
                <span className="score-label">Best 🏆</span>
                <span className="score-value">{score.bestStreak}</span>
            </div>
        </section>
    )
}