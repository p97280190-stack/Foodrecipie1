// Simple in-memory store for demo purposes. This is volatile and resets on deploys.
// In production, replace with a persistent database (Supabase, Neon, etc.)

export type Mood = {
  id: string
  value: string // e.g., "happy", "sad", "stressed"
  note?: string
  createdAt: string
}

export type Habit = {
  id: string
  title: string
  done: boolean
  createdAt: string
}

export type FridgeItem = {
  id: string
  name: string
  quantity: number
  expiresAt?: string
  createdAt: string
}

type Store = {
  moods: Mood[]
  habits: Habit[]
  fridge: FridgeItem[]
}

const store: Store = {
  moods: [],
  habits: [],
  fridge: [],
}

function uid() {
  // Prefer crypto.randomUUID when available
  try {
    return crypto.randomUUID()
  } catch {
    return Math.random().toString(36).slice(2)
  }
}

export const db = {
  // Moods
  listMoods(): Mood[] {
    return store.moods
  },
  createMood(input: Omit<Mood, "id" | "createdAt">): Mood {
    const item: Mood = { id: uid(), createdAt: new Date().toISOString(), ...input }
    store.moods.unshift(item)
    return item
  },
  updateMood(id: string, patch: Partial<Omit<Mood, "id" | "createdAt">>): Mood | null {
    const i = store.moods.findIndex((m) => m.id === id)
    if (i === -1) return null
    store.moods[i] = { ...store.moods[i], ...patch }
    return store.moods[i]
  },
  deleteMood(id: string): boolean {
    const before = store.moods.length
    const next = store.moods.filter((m) => m.id !== id)
    store.moods = next
    return next.length < before
  },

  // Habits
  listHabits(): Habit[] {
    return store.habits
  },
  createHabit(input: Omit<Habit, "id" | "createdAt">): Habit {
    const item: Habit = { id: uid(), createdAt: new Date().toISOString(), ...input }
    store.habits.unshift(item)
    return item
  },
  updateHabit(id: string, patch: Partial<Omit<Habit, "id" | "createdAt">>): Habit | null {
    const i = store.habits.findIndex((h) => h.id === id)
    if (i === -1) return null
    store.habits[i] = { ...store.habits[i], ...patch }
    return store.habits[i]
  },
  deleteHabit(id: string): boolean {
    const before = store.habits.length
    const next = store.habits.filter((h) => h.id !== id)
    store.habits = next
    return next.length < before
  },

  // Fridge
  listFridge(): FridgeItem[] {
    return store.fridge
  },
  createFridgeItem(input: Omit<FridgeItem, "id" | "createdAt">): FridgeItem {
    const item: FridgeItem = { id: uid(), createdAt: new Date().toISOString(), ...input }
    store.fridge.unshift(item)
    return item
  },
  updateFridgeItem(id: string, patch: Partial<Omit<FridgeItem, "id" | "createdAt">>): FridgeItem | null {
    const i = store.fridge.findIndex((f) => f.id === id)
    if (i === -1) return null
    store.fridge[i] = { ...store.fridge[i], ...patch }
    return store.fridge[i]
  },
  deleteFridgeItem(id: string): boolean {
    const before = store.fridge.length
    const next = store.fridge.filter((f) => f.id !== id)
    store.fridge = next
    return next.length < before
  },
}
