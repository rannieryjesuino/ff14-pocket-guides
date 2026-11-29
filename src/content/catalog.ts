import type { Duty } from './model'

const aurum = [
  { id: 'locksmith', name: 'Locksmith' },
  { id: 'coincounter', name: 'Coincounter' },
  { id: 'misers-mistress', name: "Miser’s Mistress" },
]
const dun = [
  { id: 'deathgaze', name: 'Deathgaze Hollow' },
  { id: 'ferdiad', name: 'Ferdiad Hollow' },
  { id: 'proto-ultima', name: 'Proto Ultima' },
  { id: 'scathach', name: 'Scathach' },
  { id: 'diabolos', name: 'Diabolos' },
]
const first = [{ id: 'erichthonios', name: 'Erichthonios' }]
const plague = [{ id: 'titania', name: 'Titania' }]
const refrain = [
  { id: 'garuda', name: 'Garuda' },
  { id: 'ifrit', name: 'Ifrit' },
  { id: 'titan', name: 'Titan' },
  { id: 'lahabrea', name: 'Lahabrea' },
  { id: 'ultima-weapon', name: 'Ultima Weapon' },
]

export const catalog: Duty[] = [
  { id: 'aurum-vale', family: 'aurum', name: 'The Aurum Vale', type: 'dungeon', expansion: 'arr', level: 47, difficulty: 'normal', party: 4, roulettes: ['leveling', 'mentor'], art: 'aurum', bosses: aurum },
  { id: 'dun-scaith', family: 'dun', name: 'Dun Scaith', type: 'alliance', expansion: 'hw', level: 60, difficulty: 'normal', party: 24, roulettes: ['allianceRaids', 'mentor'], art: 'dun', bosses: dun },
  { id: 'first-circle', family: 'asphodelos', name: 'Asphodelos: The First Circle', type: 'raid', expansion: 'ew', level: 90, difficulty: 'normal', party: 8, roulettes: ['normalRaids', 'mentor'], art: 'first-circle', bosses: first },
  { id: 'dancing-plague', family: 'plague', name: 'The Dancing Plague', type: 'trial', expansion: 'shb', level: 73, difficulty: 'normal', party: 8, roulettes: ['trials', 'mentor'], art: 'plague', bosses: plague },
  { id: 'first-circle-savage', family: 'asphodelos', name: 'Asphodelos: The First Circle (Savage)', type: 'savage', expansion: 'ew', level: 90, difficulty: 'savage', party: 8, roulettes: [], art: 'first-circle', bosses: first },
  { id: 'dancing-plague-extreme', family: 'plague', name: 'The Dancing Plague (Extreme)', type: 'trial', expansion: 'shb', level: 80, difficulty: 'extreme', party: 8, roulettes: ['mentor'], art: 'plague', bosses: plague },
  { id: 'weapons-refrain', family: 'refrain', name: "The Weapon's Refrain (Ultimate)", type: 'ultimate', expansion: 'sb', level: 70, difficulty: 'ultimate', party: 8, roulettes: [], art: 'refrain', bosses: refrain },
]

export const dutyById = new Map(catalog.map(duty => [duty.id, duty]))
