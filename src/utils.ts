import { questions } from "./questions"
import type { CategoryChoice, Question } from "./questions"

export function getRandomQuestion(category: CategoryChoice = "all"): Question {
    const pool: Question[] =
        category === "all"
            ? questions
            : questions.filter((q: Question): boolean => q.category === category)

    const randomIndex: number = Math.floor(Math.random() * pool.length)
    return pool[randomIndex]
}