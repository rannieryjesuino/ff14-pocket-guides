import { describe, expect, it } from 'vitest'
import { guides } from '.'
import { catalog } from './catalog'
import { categories, depthLabels, difficulties, expansions, guideCoverage, roulettes, summaryMechanics, types } from './model'
import type { Diagram, Point } from './model'

function unique(ids: string[]) {
  expect(ids.every(id => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id))).toBe(true)
  expect(new Set(ids).size).toBe(ids.length)
}

function checkPoint(point: Point) {
  expect(point.every(value => Number.isFinite(value) && value >= 0 && value <= 100)).toBe(true)
}

function checkPlayer(id: string, party: number) {
  expect(id).toMatch(/^[THD][1-9]\d*$/)
  if (party === 4) expect(['T1', 'H1', 'D1', 'D2']).toContain(id)
  if (party === 8) expect(['T1', 'T2', 'H1', 'H2', 'D1', 'D2', 'D3', 'D4']).toContain(id)
}

function checkDiagram(diagram: Diagram, party: number) {
  expect(diagram).toBeDefined()
  expect(diagram.description.trim()).not.toBe('')
  if (diagram.arena === 'flow') {
    expect(diagram.nodes.length).toBeGreaterThanOrEqual(2)
    expect(diagram.nodes.length).toBeLessThanOrEqual(4)
    for (const node of diagram.nodes) {
      expect(node.label.trim()).not.toBe('')
      node.players?.forEach(id => checkPlayer(id, party))
    }
    return
  }
  expect(diagram.frames.length).toBeGreaterThan(0)
  if (diagram.alternatives) expect(diagram.frames.length).toBeGreaterThan(1)
  for (const frame of diagram.frames) {
    expect(frame.label.trim()).not.toBe('')
    expect(Boolean(frame.tokens?.length || frame.zones?.length || frame.paths?.length)).toBe(true)
    unique(frame.tokens?.map(token => token.id.toLowerCase()) ?? [])
    expect(frame.tokens?.filter(token => token.kind === 'player').length ?? 0).toBeLessThanOrEqual(party)
    frame.tokens?.forEach(token => {
      checkPoint(token.at)
      if (token.kind === 'player') checkPlayer(token.id, party)
    })
    frame.paths?.forEach(path => path.forEach(checkPoint))
    for (const zone of frame.zones ?? []) {
      if (zone.shape === 'line') {
        checkPoint(zone.from)
        checkPoint(zone.to)
      } else {
        checkPoint(zone.at)
        if (zone.shape === 'rect') {
          expect(zone.at[0] + zone.width).toBeLessThanOrEqual(100)
          expect(zone.at[1] + zone.height).toBeLessThanOrEqual(100)
        } else {
          expect(zone.radius).toBeGreaterThan(0)
          if (zone.shape === 'ring') expect(zone.inner).toBeLessThan(zone.radius)
        }
      }
    }
  }
}

describe('versioned catalog and guides', () => {
  it('keeps stable, distinct IDs and valid roulette and variant references', () => {
    unique(catalog.map(duty => duty.id))
    for (const duty of catalog) {
      expect(duty.type in types && duty.expansion in expansions && duty.difficulty in difficulties).toBe(true)
      expect(duty.level).toBeGreaterThan(0)
      expect(duty.party).toBeGreaterThan(0)
      expect(duty.roulettes.every(key => key in roulettes)).toBe(true)
      expect(new Set(duty.roulettes).size).toBe(duty.roulettes.length)
      unique(duty.bosses.map(boss => boss.id))
      expect(duty.bosses.length).toBeGreaterThan(0)
      expect(catalog.filter(variant => variant.family === duty.family && variant.difficulty === duty.difficulty)).toHaveLength(1)
    }
    expect(Object.keys(guides).every(id => catalog.some(duty => duty.id === id))).toBe(true)
  })

  it.each(catalog.map(duty => [duty.name, duty] as const))('validates %s coverage, sources, strategy links and diagrams', (_name, duty) => {
    const guide = guides[duty.id]
    if (!guide) {
      expect(guideCoverage(duty, guide)).toBe('unavailable')
      return
    }
    expect(['approved', 'pending']).toContain(guide.review)
    expect(guide.sourceChecked).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(guide.sources.length).toBeGreaterThan(0)
    for (const source of guide.sources) {
      expect(new URL(source.url).protocol).toBe('https:')
      expect(source.supports.trim()).not.toBe('')
    }
    const ids = guide.encounters.map(encounter => encounter.id)
    unique(ids)
    expect(ids).toEqual(duty.bosses.filter(boss => ids.includes(boss.id)).map(boss => boss.id))
    if (guideCoverage(duty, guide) === 'complete') expect(ids).toHaveLength(duty.bosses.length)
    for (const encounter of guide.encounters) {
      expect(encounter.name).toBe(duty.bosses.find(boss => boss.id === encounter.id)?.name)
      expect(Object.keys(encounter.coverage).sort()).toEqual(Object.keys(depthLabels).sort())
      if (encounter.coverage.summary !== 'unavailable') expect(summaryMechanics(encounter).length).toBeGreaterThan(0)
      const mechanics = encounter.phases.flatMap(phase => phase.mechanics)
      unique(mechanics.map(mechanic => mechanic.id))
      unique(encounter.strategies?.map(strategy => strategy.id) ?? [])
      for (const mechanic of mechanics) {
        expect(mechanic.category in categories).toBe(true)
        expect(mechanic.action.trim()).not.toBe('')
        expect(mechanic.tell.trim()).not.toBe('')
        checkDiagram(mechanic.diagram, duty.party)
        for (const [key, override] of Object.entries(mechanic.strategies ?? {})) {
          expect(encounter.strategies?.some(strategy => strategy.id === key)).toBe(true)
          expect(override.action.trim()).not.toBe('')
          checkDiagram(override.diagram ?? mechanic.diagram, duty.party)
        }
      }
    }
  })
})
