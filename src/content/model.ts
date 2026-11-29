export const types = {
  dungeon: 'Dungeon', trial: 'Trial', raid: 'Normal Raid', alliance: 'Alliance Raid',
  savage: 'Savage Raid', ultimate: 'Ultimate',
} as const
export const expansions = {
  arr: 'A Realm Reborn', hw: 'Heavensward', sb: 'Stormblood',
  shb: 'Shadowbringers', ew: 'Endwalker',
} as const
export const difficulties = {
  normal: 'Normal', extreme: 'Extreme', savage: 'Savage', ultimate: 'Ultimate',
} as const
export const roulettes = {
  leveling: 'Leveling', highLevel: 'High-level Dungeons', trials: 'Trials',
  normalRaids: 'Normal Raids', allianceRaids: 'Alliance Raids', mentor: 'Mentor',
} as const
export const categories = {
  avoid: 'Avoid AoE', debuff: 'Debuff', gaze: 'Gaze', stack: 'Stack', spread: 'Spread',
  tankbuster: 'Tankbuster', raidwide: 'Raidwide', knockback: 'Knockback', adds: 'Adds',
  towers: 'Towers', tether: 'Tether', movement: 'Movement', assignment: 'Assignment',
} as const
export const roles = { all: 'All roles', tank: 'Tank', healer: 'Healer', dps: 'DPS' } as const
export const depthLabels = { summary: 'Summary', detailed: 'Detailed' } as const
export const coverageLabels = { complete: 'Complete', partial: 'Partial', unavailable: 'Unavailable' } as const

export type DutyType = keyof typeof types
export type Roulette = keyof typeof roulettes
export type Difficulty = keyof typeof difficulties
export type Role = Exclude<keyof typeof roles, 'all'>
export type Depth = keyof typeof depthLabels
export type Coverage = keyof typeof coverageLabels
export type Risk = 'wipe' | 'lethal' | 'high' | 'routine'
export type Art = 'aurum' | 'dun' | 'first-circle' | 'plague' | 'refrain'
export type Point = readonly [number, number]
export type Tone = 'danger' | 'safe' | 'water' | 'ice' | 'fire' | 'neutral'

export type Zone =
  | { shape: 'circle' | 'ring'; at: Point; radius: number; tone: Tone; inner?: number }
  | { shape: 'rect'; at: Point; width: number; height: number; tone: Tone }
  | { shape: 'cone'; at: Point; radius: number; angle: number; width: number; tone: Tone }
  | { shape: 'line'; from: Point; to: Point; width: number; tone: Tone }

export type Token = {
  id: string
  kind: 'player' | 'boss' | 'fruit' | 'tower' | 'add'
  at: Point
  label?: string
}
export type Frame = { label: string; zones?: Zone[]; tokens?: Token[]; path?: readonly [Point, Point] }
export type Diagram = {
  arena: 'circle' | 'square' | 'deck' | 'schematic'
  description: string
  frames: Frame[]
}

export type Mechanic = {
  id: string
  name: string
  category: keyof typeof categories
  action: string
  tell: string
  risk: Risk
  details?: string
  roles?: Partial<Record<Role, string>>
  diagram?: Diagram
  strategies?: Record<string, { action: string; details?: string; roles?: Partial<Record<Role, string>>; diagram?: Diagram }>
  summary?: false
}
export type Encounter = {
  id: string
  name: string
  coverage: Record<Depth, Coverage>
  phases: { name: string; sequence?: 'ordered'; mechanics: Mechanic[] }[]
  strategies?: { id: string; name: string; note: string }[]
  note?: string
}
export type Source = { title: string; url: string; supports: string }
export type Guide = {
  review: 'pending' | 'approved'
  sourceChecked: string
  verifiedPatch: string | null
  sources: Source[]
  encounters: Encounter[]
}
export type Duty = {
  id: string
  family: string
  name: string
  expansion: keyof typeof expansions
  type: DutyType
  difficulty: Difficulty
  level: number
  party: number
  roulettes: Roulette[]
  art: Art
  bosses: { id: string; name: string }[]
}

export function guideCoverage(duty: Duty, guide?: Guide, depth: Depth = 'summary'): Coverage {
  const statuses = guide?.encounters.map(encounter => encounter.coverage[depth]) ?? []
  if (!statuses.some(status => status !== 'unavailable')) return 'unavailable'
  return statuses.length === duty.bosses.length && statuses.every(status => status === 'complete') ? 'complete' : 'partial'
}

const riskOrder: Record<Risk, number> = { wipe: 0, lethal: 1, high: 2, routine: 3 }

export function summaryMechanics(encounter: Encounter): Mechanic[] {
  return encounter.phases.flatMap(phase => phase.mechanics)
    .filter(mechanic => mechanic.summary !== false)
    .sort((a, b) => riskOrder[a.risk] - riskOrder[b.risk])
}
