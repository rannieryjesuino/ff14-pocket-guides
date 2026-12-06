import type { Moveset } from '../moveset';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Abyssos:_The_Sixth_Circle';
const icy = 'https://www.icy-veins.com/ffxiv/the-sixth-circle-normal-raid-guide';
const tavern = 'https://eorzeantavern.com/p6n-hegemone/';
const official = 'https://na.finalfantasyxiv.com/lodestone/topics/detail/5130fef15f5ffc6a72fd818eb1843a592e39b93c/';
const date = '2026-12-06';
export const abyssos6Moveset: Moveset = {
  dutyId: 'abyssos-6', difficulty: 'normal', researchedOn: date,
  sources: [
    { title: 'FFXIV Wiki — Sixth Circle', url: wiki, accessed: date, supports: 'Normal ability inventory and overlaps.' },
    { title: 'Icy Veins — Sixth Circle Normal', url: icy, accessed: date, supports: 'Normal mechanic tells and responses.' },
    { title: 'Eorzean Tavern — P6N', url: tavern, accessed: date, supports: 'Normal mechanics and Sigma.' },
    { title: 'Lodestone — Patch 6.2 notes', url: official, accessed: date, supports: 'Official normal raid metadata.' },
  ],
  sourceGap: 'Documentary sources only; no direct footage or combat-log verification. Written sources disagree about Strophe rotation advice; exact later order is uncertain.',
  audit: { on: date, by: '/root/audit_p6 (GPT-6.1 Terra high)', method: 'subagent', encounters: ['hegemone'], added: 1, notes: 'Added Transmission/Choros/Dark Ashes overlap. No direct footage or log; Strophe advice conflicts and rare Sigma configurations remain unverified.' },
  encounters: [{ encounterId: 'hegemone', entries: [
    { kind: 'arena', name: 'Lethal boundary', effect: 'The arena border kills players who touch it.', sources: [wiki], lethal: true },
    { kind: 'debuff', name: 'Vulnerability Up', effect: 'Avoidable hits increase damage taken.', sources: [wiki] },
    { kind: 'cast', name: 'Aetheric Polyominoid', effect: 'Needles mark safe or dangerous tiles; avoid pulsating tiles.', sources: [wiki, icy, tavern] },
    { kind: 'arena', name: 'Aetherial nexuses', effect: 'Needles mark groups of floor tiles with danger or safety.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Choros Ixou', effect: 'Hand directions indicate paired conal attacks; later these overlap marked tiles.', sources: [wiki, icy, tavern], covers: 'choros' },
    { kind: 'cast', name: "Hemitheos's Dark IV", effect: 'Unavoidable party-wide damage.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Transmission', effect: 'Tethered players receive a timed debuff and fire cones in the direction faced when it resolves.', sources: [wiki, icy, tavern], covers: 'transmission' },
    { kind: 'debuff', name: 'Glossomorph', effect: 'A timer leads to forced directional cone attacks; later all players have staggered timers.', sources: [wiki, icy], covers: 'transmission' },
    { kind: 'debuff', name: 'Out of Control', effect: 'Players are frozen while their cone resolves.', sources: [wiki], covers: 'transmission' },
    { kind: 'debuff', name: 'Sustained Damage', effect: 'Being struck by a Transmission cone applies damage over time.', sources: [wiki] },
    { kind: 'cast', name: 'Synergy', effect: 'Both tanks receive separate area tankbusters.', sources: [wiki, icy], covers: 'synergy' },
    { kind: 'debuff', name: 'Bleeding', effect: 'Synergy inflicts a damage-over-time effect.', sources: [wiki] },
    { kind: 'cast', name: 'Strophe Ixou', effect: 'Front and rear cones rotate in the direction indicated by arrows.', sources: [wiki, icy, tavern] },
    { kind: 'cast', name: 'Dark Ashes', effect: 'All players separate their targeted areas.', sources: [wiki, icy], covers: 'ashes' },
    { kind: 'cast', name: 'Aetherial Exchange / Polyominoid Sigma', effect: 'Tethered needles swap positions before tiles resolve; anticipate the destination safe tile. Some formations have no safe tile in a quadrant.', sources: [wiki, icy, tavern] },
    { kind: 'transition', name: 'Transmission + Choros Ixou + Dark Ashes', effect: 'Staggered cones overlap hand cleaves and later player spreads; spread while maintaining a safe facing.', sources: [wiki] },
    { kind: 'transition', name: 'Late overlaps', effect: 'Tile patterns overlap Choros, Transmission or Strophe in later sequences.', sources: [wiki, icy] },
    { kind: 'transition', name: 'Late repeat', effect: 'Later mechanics repeat until the boss is defeated.', sources: [wiki] },
  ] }],
};
