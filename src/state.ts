import { useEffect, useState } from 'react'
import { dutyById } from './content/catalog'
import type { Depth, Role } from './content/model'

export const storageKey = 'ff14-pocket-guides:v1'
const themes = ['dark', 'light', 'system'] as const
const densities = ['comfortable', 'compact'] as const
const playbacks = ['auto', 'manual'] as const

export type Preferences = {
  theme: typeof themes[number]
  density: typeof densities[number]
  playback: typeof playbacks[number]
  role: Role | 'all'
  depth: Depth
  language: 'en'
}
export type PersonalState = {
  preferences: Preferences
  favorites: string[]
  recent: string[]
  lastBoss: Record<string, string>
  unlocked: Record<string, boolean>
}
export const defaults: PersonalState = {
  preferences: { theme: 'dark', density: 'comfortable', playback: 'auto', role: 'all', depth: 'summary', language: 'en' },
  favorites: [], recent: [], lastBoss: {}, unlocked: {},
}

function objectOf(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {}
}

function oneOf<T extends string>(value: unknown, allowed: readonly T[], fallback: T): T {
  return typeof value === 'string' && allowed.includes(value as T) ? value as T : fallback
}

function validDutyIds(value: unknown): string[] {
  return Array.isArray(value) ? [...new Set(value.filter((id): id is string => typeof id === 'string' && dutyById.has(id)))] : []
}

export function parsePersonalState(value: string | null): PersonalState {
  try {
    const raw = objectOf(value ? JSON.parse(value) : null)
    const prefs = objectOf(raw.preferences)
    const lastBoss: PersonalState['lastBoss'] = {}
    const unlocked: PersonalState['unlocked'] = {}

    for (const [id, boss] of Object.entries(objectOf(raw.lastBoss))) {
      if (typeof boss === 'string' && dutyById.get(id)?.bosses.some(candidate => candidate.id === boss)) {
        lastBoss[id] = boss
      }
    }
    for (const [id, unlockedValue] of Object.entries(objectOf(raw.unlocked))) {
      if (dutyById.has(id) && typeof unlockedValue === 'boolean') unlocked[id] = unlockedValue
    }
    return {
      preferences: {
        theme: oneOf(prefs.theme, themes, defaults.preferences.theme),
        density: oneOf(prefs.density, densities, defaults.preferences.density),
        playback: oneOf(prefs.playback, playbacks, defaults.preferences.playback),
        role: oneOf(prefs.role, ['all', 'tank', 'healer', 'dps'], defaults.preferences.role),
        depth: oneOf(prefs.depth, ['summary', 'detailed'], defaults.preferences.depth),
        language: 'en',
      },
      favorites: validDutyIds(raw.favorites),
      recent: validDutyIds(raw.recent).slice(0, 8),
      lastBoss,
      unlocked,
    }
  } catch {
    return defaults
  }
}

export function recordVisit(state: PersonalState, dutyId: string, bossId?: string): PersonalState {
  if (state.recent[0] === dutyId && (!bossId || state.lastBoss[dutyId] === bossId)) return state
  return {
    ...state,
    recent: [dutyId, ...state.recent.filter(id => id !== dutyId)].slice(0, 8),
    lastBoss: bossId ? { ...state.lastBoss, [dutyId]: bossId } : state.lastBoss,
  }
}

export function setUnlocks(state: PersonalState, ids: string[], value: boolean): PersonalState {
  return { ...state, unlocked: { ...state.unlocked, ...Object.fromEntries(ids.map(id => [id, value])) } }
}

export function usePersonalState() {
  const [state, setState] = useState(() => {
    try { return parsePersonalState(window.localStorage.getItem(storageKey)) }
    catch { return defaults }
  })
  useEffect(() => {
    try { window.localStorage.setItem(storageKey, JSON.stringify(state)) }
    catch { /* Keep the session usable when storage is restricted. */ }
  }, [state])
  return [state, setState] as const
}
