import type { Moveset } from '../moveset';

const icy = 'https://www.icy-veins.com/ffxiv/storms-crown-trial-guide';
const pgg = 'https://progameguides.com/final-fantasy/final-fantasy-xiv-storms-crown-normal-guide/';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Storm%27s_Crown';
const lodestone = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/7db24777c99/';
const date = '2026-12-06';

// The independent inventory audit was completed before mechanic cards.
export const stormsCrownMoveset: Moveset = {
  dutyId: 'storms-crown', difficulty: 'normal', researchedOn: date,
  sources: [
    { title: "Icy Veins — Storm's Crown", url: icy, accessed: date, supports: 'Normal mechanics and phase sequences.' },
    { title: "Pro Game Guides — Storm's Crown Normal", url: pgg, accessed: date, supports: 'Normal phase mechanics and overlaps.' },
    { title: "FFXIV Online Wiki — Storm's Crown", url: wiki, accessed: date, supports: 'Normal casts and statuses.' },
    { title: "The Lodestone — Storm's Crown", url: lodestone, accessed: date, supports: 'Official duty metadata.' },
  ],
  sourceGap: 'Written walkthroughs only; combat footage and logs have not been independently inspected. The second account covers some late mechanics incompletely. Sources differ on the sword throw order, Curling Iron knockback scope, Impact center lethality and Blow Away naming; Bold Boulder proximity is reported by Icy Veins. No hard enrage confirmed.',
  audit: { on: date, by: '/root/audit_storms (GPT-6.1 Terra high)', method: 'subagent', encounters: ['barbariccia'], added: 4, notes: 'Added Void Aero, Windburn, Sustaining Damage and Vulnerability Up. Curling Iron scope differs between sources; no footage inspected.' },
  encounters: [{ encounterId: 'barbariccia', entries: [
    { kind: 'cast', name: 'Void Aero IV', effect: 'Party-wide damage.', sources: [icy, pgg] },
    { kind: 'cast', name: 'Savage Barbery', effect: 'A thrown sword creates an impact area and either a line or donut, indicated by the sword animation.', sources: [icy, pgg], covers: 'barbery' },
    { kind: 'cast', name: 'Hair Raid', effect: 'The boss dashes to the sword and cleaves toward the arena; safe areas are beside the sword at the wall.', sources: [icy, pgg], covers: 'hair-raid' },
    { kind: 'cast', name: 'Void Aero III', effect: 'Both tanks share a tankbuster.', sources: [icy, pgg], covers: 'void-aero-iii' },
    { kind: 'cast', name: 'Teasing Tangles', effect: 'Players are tethered in pairs to hair circles and slowed; leaving pulls them back and inflicts damage over time.', sources: [icy, pgg], covers: 'tangles' },
    { kind: 'debuff', name: 'Tangled', effect: 'Movement is slowed while tethered to a hair circle.', sources: [icy, pgg], covers: 'tangles' },
    { kind: 'cast', name: 'Secret Breeze', effect: 'Dodge successive cones while remaining inside the tether circle.', sources: [icy, pgg], covers: 'tangles' },
    { kind: 'cast', name: 'Deadly Twist', effect: 'Stack for shared damage.', sources: [icy, pgg] },
    { kind: 'cast', name: 'Hair Spray', effect: 'Several marked players receive area attacks and must spread.', sources: [icy, pgg] },
    { kind: 'cast', name: 'Curling Iron', effect: 'Raid damage and a knockback before transition; sources differ on knockback scope.', sources: [icy, wiki] },
    { kind: 'transition', name: 'Second phase', effect: 'The boss transforms and the wind restricts the arena.', sources: [icy, pgg] },
    { kind: 'cast', name: 'Catabasis', effect: 'Heavy party-wide transition damage.', sources: [icy, pgg] },
    { kind: 'arena', name: 'Wind boundary', effect: 'The outer wind restricts the arena in phase two.', sources: [icy] },
    { kind: 'cast', name: 'Brutal Rush', effect: 'Fast straight-line attacks target players.', sources: [icy, pgg] },
    { kind: 'cast', name: 'Winding Gale', effect: 'Curved lines and the arena center are dangerous.', sources: [icy, pgg] },
    { kind: 'cast', name: 'Brittle Boulder', effect: 'Marked players leave a large ground area that must be vacated.', sources: [icy, pgg] },
    { kind: 'cast', name: 'Boulder Break', effect: 'Both tanks receive area tankbusters and separate from each other and the party.', sources: [icy, pgg] },
    { kind: 'cast', name: 'Knuckle Drum', effect: 'Repeated party damage culminates in a heavier hit.', sources: [icy, pgg] },
    { kind: 'cast', name: 'Trample', effect: 'A stack shares damage while a tank handles a separate proximity marker.', sources: [icy] },
    { kind: 'cast', name: 'Bold Boulder', effect: 'A tank takes a proximity marker away from the party.', sources: [icy] },
    { kind: 'cast', name: 'Tousle', effect: 'Moving tornado hazards appear from the center.', sources: [pgg] },
    { kind: 'cast', name: 'Tornado Chain', effect: 'A central area followed by a donut overlaps other hazards, including tether circles.', sources: [icy, wiki], covers: 'tornado-chain' },
    { kind: 'cast', name: 'Blow Away', effect: 'Baited ground areas overlap line attacks.', sources: [icy] },
    { kind: 'cast', name: 'Touchdown', effect: 'Knockback overlaps tether circles and ring attacks.', sources: [icy] },
    { kind: 'cast', name: 'Impact', effect: 'A central knockback can send players toward the boundary. Icy Veins warns that standing under the center kills; the wiki describes light damage.', sources: [icy, wiki], covers: 'impact' },
    { kind: 'cast', name: 'Dry Blows', effect: 'Small arena areas appear during line attacks.', sources: [icy] },
    { kind: 'cast', name: 'Void Aero', effect: 'Wide areas appear at player positions.', sources: [wiki] },
    { kind: 'debuff', name: 'Windburn', effect: 'The phase-two wind boundary inflicts damage over time.', sources: [wiki] },
    { kind: 'debuff', name: 'Sustaining Damage', effect: 'Crossing the tether circle pulls the player back and inflicts damage over time.', sources: [wiki], covers: 'tangles' },
    { kind: 'debuff', name: 'Vulnerability Up', effect: 'Avoidable attacks can increase damage taken.', sources: [wiki] },
    { kind: 'debuff', name: 'Down for the Count', effect: 'The party is stunned during the transition after Curling Iron.', sources: [wiki] },
    { kind: 'transition', name: 'Late repeats', effect: 'Later mechanics repeat with tether, tornado and ring overlaps.', sources: [icy, pgg] },
  ] }],
};
