import type { JSX } from "react"

type MuteButtonProps = {
    isMuted: boolean
    onToggle: () => void
}

export default function MuteButton({ isMuted, onToggle }: MuteButtonProps): JSX.Element {
    return (
        <button
            className="mute-button"
            onClick={onToggle}
            aria-label={isMuted ? "Turn sound on" : "Turn sound off"}
            title={isMuted ? "Sound off" : "Sound on"}
        >
            {isMuted ? "🔇" : "🔊"}
        </button>
    )
}