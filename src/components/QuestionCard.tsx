interface QuestionCardProps {
    question: string
    letterCount: number
}

export default function QuestionCard({ question, letterCount }: QuestionCardProps) {
    return (
        <section className="question-card">
            <p className="question-text">{question}</p>
            <p className="question-hint">{letterCount} letters</p>
        </section>
    )
}