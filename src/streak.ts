const KEY = 'okwuplay.streak'

export type Streak = { count: number; lastDay: string | null } // lastDay is YYYY-MM-DD

export function dayKey(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function loadStreak(): Streak {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Streak) : { count: 0, lastDay: null }
  } catch {
    return { count: 0, lastDay: null }
  }
}

// Call this when a word is solved. Solving more words on the same day counts once.
export function recordPlay(now: Date = new Date()): Streak {
  const today = dayKey(now)
  const current = loadStreak()
  if (current.lastDay === today) return current

  const yesterday = new Date(now)
  yesterday.setDate(yesterday.getDate() - 1)

  const next: Streak = {
    count: current.lastDay === dayKey(yesterday) ? current.count + 1 : 1,
    lastDay: today,
  }

  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // Storage can be blocked, for example in private mode. The game still works without a streak.
  }
  return next
}