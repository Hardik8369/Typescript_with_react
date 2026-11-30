import type { JSX } from "react"

type QuestionCardProps = {
    question: string
    letterCount: number
    categoryLabel: string
}

export default function QuestionCard({ question, letterCount, categoryLabel }: QuestionCardProps): JSX.Element {
    return (
        <section className="question-card">
            <span className="category-badge">{categoryLabel}</span>
            <p className="question-text">{question}</p>
            <p className="question-hint">{letterCount} letters</p>
        </section>
    )
}