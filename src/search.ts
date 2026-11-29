import { catalog } from './content/catalog'
import { guides } from './content'
import { categories, difficulties, expansions, types } from './content/model'
import type { Duty, Mechanic, Roulette } from './content/model'

export type Filters = {
  query: string
  type: keyof typeof types | ''
  expansion: keyof typeof expansions | ''
  level: string
  difficulty: keyof typeof difficulties | ''
  roulette: Roulette | ''
  unlockedOnly: boolean
}
export const defaultFilters: Filters = {
  query: '', type: '', expansion: '', level: '', difficulty: '', roulette: '', unlockedOnly: false,
}

export function searchable(text: string): string {
  return text.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f'’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
}

export function matchesSearch(query: string, text: string): boolean {
  const terms = searchable(query).split(' ').filter(Boolean)
  const normalized = searchable(text)
  return terms.every(term => normalized.includes(term))
}

const aliases: Record<string, string> = {
  'first-circle': 'P1N Pandaemonium',
  'first-circle-savage': 'P1S Pandaemonium',
  'dancing-plague-extreme': 'Titania EX',
  'weapons-refrain': 'UWU',
}
const indexed = catalog.map(duty => {
  const mechanics = guides[duty.id]?.encounters.flatMap(encounter =>
    encounter.phases.flatMap(phase => phase.mechanics.map(mechanic => ({ mechanic, bossId: encounter.id }))),
  ) ?? []
  const heading = [duty.name, aliases[duty.id], types[duty.type], difficulties[duty.difficulty], expansions[duty.expansion], ...duty.bosses.map(boss => boss.name)].join(' ')
  return { duty, mechanics, heading }
})

export type SearchResult = {
  duty: Duty
  match?: { mechanic: Mechanic; bossId: string }
}

export function searchCatalog(filters: Filters, unlocked: Record<string, boolean>, favorites?: string[]): SearchResult[] {
  return indexed.flatMap(({ duty, mechanics, heading }) => {
    if ((filters.type && duty.type !== filters.type) ||
        (filters.expansion && duty.expansion !== filters.expansion) ||
        (filters.level && duty.level !== Number(filters.level)) ||
        (filters.difficulty && duty.difficulty !== filters.difficulty) ||
        (filters.roulette && !duty.roulettes.includes(filters.roulette)) ||
        (filters.unlockedOnly && !unlocked[duty.id]) ||
        (favorites && !favorites.includes(duty.id))) return []

    if (matchesSearch(filters.query, heading)) return [{ duty }]
    const match = mechanics.find(({ mechanic }) =>
      matchesSearch(filters.query, [heading, mechanic.name, categories[mechanic.category]].join(' ')),
    )
    return match ? [{ duty, match }] : []
  })
}
