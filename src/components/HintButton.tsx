import type { JSX } from "react"

type HintButtonProps = {
    hintsLeft: number
    isGameOver: boolean
    onHint: () => void
}

export default function HintButton({ hintsLeft, isGameOver, onHint }: HintButtonProps): JSX.Element {
    return (
        <button
            className="control-button hint"
            onClick={onHint}
            disabled={isGameOver || hintsLeft === 0}
        >
            💡 Hint ({hintsLeft})
        </button>
    )
}