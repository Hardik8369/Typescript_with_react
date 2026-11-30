import type { JSX } from "react"

type ExitButtonProps = {
    onExit: () => void
}

export default function ExitButton({ onExit }: ExitButtonProps): JSX.Element {
    return (
        <button className="control-button exit" onClick={onExit}>
            ✖ Exit
        </button>
    )
}