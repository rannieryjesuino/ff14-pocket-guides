import { describe, expect, it } from 'vitest'
import { guides } from './content'
import { catalog } from './content/catalog'
import { guideCoverage, summaryMechanics } from './content/model'
import { defaultFilters, matchesSearch, searchCatalog } from './search'
import { defaults, parsePersonalState, recordVisit, setUnlocks } from './state'

describe('catalog discovery', () => {
  it('finds variants by duty name or shorthand and can deep-link casts', () => {
    expect(searchCatalog({ ...defaultFilters, query: 'titania ex' }, {}).map(result => result.duty.id)).toEqual(['dancing-plague-extreme'])
    expect(searchCatalog({ ...defaultFilters, query: 'P1S' }, {})[0]?.duty.id).toBe('first-circle-savage')
    expect(searchCatalog({ ...defaultFilters, query: 'coinCounter 100-tonze Swing' }, {})[0]?.match?.mechanic.id).toBe('100-tonze-swing')
    expect(matchesSearch("Miser's Mistress", 'Miser’s Mistress')).toBe(true)
  })
  it('combines roulette, difficulty, progress and favorite filtering independently', () => {
    const filters = { ...defaultFilters, roulette: 'mentor', difficulty: 'extreme', unlockedOnly: true } as const
    expect(searchCatalog(filters, {}, ['dancing-plague-extreme'])).toEqual([])
    expect(searchCatalog(filters, { 'dancing-plague-extreme': true }, ['dancing-plague-extreme'])).toHaveLength(1)
    expect(searchCatalog({ ...filters, roulette: 'trials' }, { 'dancing-plague-extreme': true })).toEqual([])
  })
})

describe('personal state', () => {
  it('ignores malformed or stale values while keeping valid choices', () => {
    expect(parsePersonalState('{')).toEqual(defaults)
    const state = parsePersonalState(JSON.stringify({
      preferences: { theme: 'light', density: 'unknown', role: 'healer', depth: 'detailed' },
      favorites: ['aurum-vale', 'aurum-vale', 'missing'],
      recent: { bogus: true },
      lastBoss: { 'aurum-vale': 'coincounter', 'dun-scaith': 'coincounter' },
      unlocked: { 'aurum-vale': false, 'dun-scaith': 'false' },
    }))
    expect(state.preferences).toEqual({ ...defaults.preferences, theme: 'light', role: 'healer', depth: 'detailed' })
    expect(state.favorites).toEqual(['aurum-vale'])
    expect(state.recent).toEqual([])
    expect(state.lastBoss).toEqual({ 'aurum-vale': 'coincounter' })
    expect(state.unlocked).toEqual({ 'aurum-vale': false })
  })
  it('tracks visit order, last boss and individual overrides after a bulk action', () => {
    const first = recordVisit(defaults, 'aurum-vale', 'locksmith')
    const updated = recordVisit(recordVisit(first, 'dun-scaith', 'ferdiad'), 'aurum-vale', 'coincounter')
    expect(updated.recent).toEqual(['aurum-vale', 'dun-scaith'])
    expect(updated.lastBoss).toEqual({ 'aurum-vale': 'coincounter', 'dun-scaith': 'ferdiad' })
    expect(recordVisit(updated, 'aurum-vale', 'coincounter')).toBe(updated)
    const bulk = setUnlocks(updated, ['aurum-vale', 'dun-scaith'], true)
    expect(setUnlocks(bulk, ['dun-scaith'], false).unlocked).toEqual({ 'aurum-vale': true, 'dun-scaith': false })
  })
})

describe('presentation coverage', () => {
  it('prioritizes risk without changing phase order, and distinguishes partial or absent depth', () => {
    const aurumDuty = catalog.find(duty => duty.id === 'aurum-vale')!
    const aurumGuide = guides['aurum-vale']!
    expect(guideCoverage(aurumDuty, aurumGuide)).toBe('complete')
    expect(guideCoverage(aurumDuty, aurumGuide, 'detailed')).toBe('partial')
    expect(guideCoverage(aurumDuty, { ...aurumGuide, encounters: aurumGuide.encounters.slice(0, 1) })).toBe('partial')
    expect(guideCoverage(aurumDuty)).toBe('unavailable')
    const encounter = guides['first-circle-savage']!.encounters[0]!
    expect(encounter.phases[0]?.mechanics[0]?.id).toBe('heavy-hand')
    expect(summaryMechanics(encounter)[0]?.id).toBe('aetherial-shackles')
  })
})
