import type { Score } from "./components/ScoreBoard"

const PLAYERS_KEY: string = "assembly-endgame-players"
const LAST_PLAYER_KEY: string = "assembly-endgame-last-player"

type PlayerRecord = {
    name: string
    score: Score
}

type PlayersData = Record<string, PlayerRecord>

export const emptyScore: Score = {
    wins: 0,
    losses: 0,
    streak: 0,
    bestStreak: 0,
}

// "Hardik" and "hardik " are treated as the same player
function makeKey(name: string): string {
    return name.trim().toLowerCase()
}

function readPlayers(): PlayersData {
    try {
        const raw: string | null = localStorage.getItem(PLAYERS_KEY)
        return raw ? (JSON.parse(raw) as PlayersData) : {}
    } catch {
        return {}
    }
}

export function loadScore(name: string): Score | null {
    const record: PlayerRecord | undefined = readPlayers()[makeKey(name)]
    return record ? record.score : null
}

export function saveScore(name: string, score: Score): void {
    try {
        const players: PlayersData = readPlayers()
        players[makeKey(name)] = { name: name.trim(), score }
        localStorage.setItem(PLAYERS_KEY, JSON.stringify(players))
        localStorage.setItem(LAST_PLAYER_KEY, name.trim())
    } catch {
        // ignore storage errors
    }
}

export function getLastPlayer(): string {
    try {
        return localStorage.getItem(LAST_PLAYER_KEY) ?? ""
    } catch {
        return ""
    }
}