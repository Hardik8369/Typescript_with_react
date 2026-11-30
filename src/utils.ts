import { questions } from "./questions"
import type { Question } from "./questions"

export function getRandomQuestion(): Question {
    const randomIndex: number = Math.floor(Math.random() * questions.length)
    return questions[randomIndex]
}