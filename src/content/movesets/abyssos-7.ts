import type { Moveset } from '../moveset';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Abyssos:_The_Seventh_Circle';
const icy = 'https://www.icy-veins.com/ffxiv/the-seventh-circle-normal-raid-guide';
const official = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/0929b0c05bc/';
const pgg = 'https://progameguides.com/final-fantasy-xvi/final-fantasy-xiv-pandaemonium-abyssos-raid-guide/';
const date = '2026-12-06';
export const abyssos7Moveset: Moveset = {
  dutyId: 'abyssos-7', difficulty: 'normal', researchedOn: date,
  sources: [
    { title: 'FFXIV Wiki — Seventh Circle', url: wiki, accessed: date, supports: 'Normal abilities, adds and arena.' },
    { title: 'Icy Veins — Seventh Circle Normal', url: icy, accessed: date, supports: 'Normal tells, responses and late combinations.' },
    { title: 'Lodestone — Seventh Circle', url: official, accessed: date, supports: 'Official duty metadata.' },
    { title: 'Pro Game Guides — Abyssos Normal', url: pgg, accessed: date, supports: 'Normal dual-tank auto-attacks.' },
  ],
  sourceGap: 'Written sources only; no direct footage, log or game verification. The guides disagree on the tankbuster name; exact late order and a Normal enrage are not established.',
  audit: { on: date, by: '/root/audit_p7 (GPT-6.1 Terra high)', method: 'subagent', encounters: ['agdistis'], added: 1, notes: 'Added dual tank auto-attacks; tankbuster suffix disputed. Written sources only; no footage or enrage verification.' },
  encounters: [{ encounterId: 'agdistis', entries: [
    { kind: 'arena', name: 'Open edge', effect: 'Falling from the arena is lethal.', sources: [wiki, icy], lethal: true },
    { kind: 'debuff', name: 'Vulnerability Up', effect: 'Avoidable attacks increase damage taken.', sources: [wiki] },
    { kind: 'cast', name: 'Bough of Attis', effect: 'The boss strikes front or back; the front version follows with an indicated hand sweep that can knock players off.', sources: [wiki, icy], lethal: true },
    { kind: 'debuff', name: 'Down for the Count', effect: 'Being hit by Bough may briefly immobilize players.', sources: [wiki] },
    { kind: 'cast', name: "Hemitheos's Holy", effect: 'All players spread their individual areas.', sources: [wiki, icy], covers: 'holy' },
    { kind: 'cast', name: "Hemitheos's Glare III", effect: 'A large donut leaves the center safe; wait for platform restoration before crossing gaps.', sources: [wiki, icy], covers: 'glare' },
    { kind: 'cast', name: "Immortal's Obol", effect: 'Stand in one of three marked safe landing regions before the arena breaks.', sources: [wiki, icy], lethal: true },
    { kind: 'arena', name: 'Three platforms and bridges', effect: 'The broken arena becomes three small platforms connected by bridges.', sources: [wiki, icy] },
    { kind: 'cast', name: "Hemitheos's Aero II / III", effect: 'Both tanks receive separate area tankbusters; guides differ on the suffix.', sources: [wiki, icy], covers: 'aero' },
    { kind: 'cast', name: 'Spark of Life', effect: 'Party-wide damage applies Bleeding and later repeats.', sources: [wiki, icy] },
    { kind: 'debuff', name: 'Bleeding', effect: 'Spark of Life inflicts party damage over time.', sources: [wiki] },
    { kind: 'cast', name: 'Forbidden Fruit', effect: 'Untargetable adds appear on platforms and perform different attacks.', sources: [wiki, icy] },
    { kind: 'add', name: 'Immature Io', effect: 'An Io attacks its entire small platform with Static Moon; bridges can be safe.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Static Moon', effect: 'The Io fills its platform with an area attack.', sources: [wiki], covers: 'io' },
    { kind: 'add', name: 'Immature Stymphalide', effect: 'A bird charges in a line across its bridge and the opposite platform.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Stymphalide Strike', effect: 'The bird line crosses the bridge; narrow platform sides remain safe.', sources: [wiki] },
    { kind: 'cast', name: 'Blades of Attis', effect: 'Moving ground areas travel across platforms.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Burst / Big Burst', effect: 'Four meteor circles need occupants; unsoaked circles cause heavy party damage.', sources: [wiki, icy] },
    { kind: 'cast', name: "Hemitheos's Aero IV", effect: 'A knockback requires alignment to safe platforms or supported immunity.', sources: [wiki, icy], lethal: true },
    { kind: 'cast', name: 'Dual auto-attacks', effect: 'Both tanks receive auto-attacks and require sustained healing.', sources: [pgg] },
    { kind: 'transition', name: 'Late combinations', effect: 'Io attacks precede towers; birds overlap southern Bough, and birds or Io overlap the knockback.', sources: [wiki, icy] },
    { kind: 'transition', name: 'Late repeat', effect: 'Later patterns repeat until the boss is defeated.', sources: [wiki, icy] },
  ] }],
};
