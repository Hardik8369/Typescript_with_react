const MUTE_KEY: string = "assembly-endgame-muted"

let audioContext: AudioContext | null = null
let muted: boolean = loadMuted()

function loadMuted(): boolean {
    try {
        return localStorage.getItem(MUTE_KEY) === "true"
    } catch {
        return false
    }
}

function getContext(): AudioContext | null {
    try {
        if (!audioContext) {
            audioContext = new AudioContext()
        }
        // Browsers start audio "suspended" until the user clicks something
        if (audioContext.state === "suspended") {
            void audioContext.resume()
        }
        return audioContext
    } catch {
        return null
    }
}

export function isMuted(): boolean {
    return muted
}

export function setMuted(value: boolean): void {
    muted = value
    try {
        localStorage.setItem(MUTE_KEY, String(value))
    } catch {
        // ignore storage errors
    }
}

// Plays one note. "delay" is in seconds from now.
function playTone(
    frequency: number,
    duration: number,
    type: OscillatorType = "sine",
    delay: number = 0,
    volume: number = 0.15
): void {
    if (muted) return
    const ctx: AudioContext | null = getContext()
    if (!ctx) return

    const start: number = ctx.currentTime + delay
    const oscillator: OscillatorNode = ctx.createOscillator()
    const gain: GainNode = ctx.createGain()

    oscillator.type = type
    oscillator.frequency.value = frequency

    // Quick fade in and out so the notes don't click or pop
    gain.gain.setValueAtTime(0.0001, start)
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)

    oscillator.connect(gain)
    gain.connect(ctx.destination)
    oscillator.start(start)
    oscillator.stop(start + duration + 0.05)
}

export function playCorrect(): void {
    playTone(660, 0.12, "sine")
    playTone(880, 0.16, "sine", 0.09)
}

export function playWrong(): void {
    playTone(180, 0.28, "sawtooth", 0, 0.12)
}

export function playWin(): void {
    const notes: number[] = [523, 659, 784, 1047] // C E G C
    notes.forEach((note: number, index: number): void => {
        playTone(note, 0.22, "triangle", index * 0.13)
    })
}

export function playLose(): void {
    const notes: number[] = [392, 330, 262, 196] // falling notes
    notes.forEach((note: number, index: number): void => {
        playTone(note, 0.3, "sawtooth", index * 0.22, 0.1)
    })
}

export function playClick(): void {
    playTone(500, 0.06, "square", 0, 0.06)
}