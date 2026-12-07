import type { Moveset } from '../moveset';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Asphodelos:_The_Second_Circle';
const icy = 'https://www.icy-veins.com/ffxiv/the-second-circle-normal-raid-guide';
const official = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/53197e092c0/';
const date = '2026-12-06';
export const asphodelos2Moveset: Moveset = {
  dutyId: 'asphodelos-2', difficulty: 'normal', researchedOn: date,
  sources: [
    { title: 'FFXIV Wiki — Asphodelos: The Second Circle', url: wiki, accessed: date, supports: 'Normal encounter inventory and hazards.' },
    { title: 'Icy Veins — The Second Circle Normal', url: icy, accessed: date, supports: 'Normal mechanic responses and later overlaps.' },
    { title: 'Lodestone — Asphodelos: The Second Circle', url: official, accessed: date, supports: 'Official duty metadata.' },
  ],
  sourceGap: 'Documentary accounts only; footage and combat logs were not inspected. Rare-phase order and any Normal enrage are not fully verified. The north-edge head position is documented by the wiki. Savage mechanics are excluded.',
  audit: { on: date, by: '/root/audit_p2 (GPT-6.1 Terra high)', method: 'subagent', encounters: ['hippokampos'], added: 2, notes: 'Added receding water and late repeat to audited pre-card inventory. No footage, log or Normal enrage verified.' },
  encounters: [{ encounterId: 'hippokampos', entries: [
    { kind: 'arena', name: 'Lethal arena edge', effect: 'Touching the arena edge kills.', sources: [wiki], lethal: true },
    { kind: 'cast', name: 'Murky Depths', effect: 'Unavoidable party-wide damage.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Doubled Impact', effect: 'Both tanks share a tankbuster away from the party.', sources: [wiki, icy], covers: 'doubled' },
    { kind: 'cast', name: 'Spoken Cataract', effect: 'The head cleaves one half and the body strikes a front-to-back line; find a space behind the head and beside the line.', sources: [wiki, icy], covers: 'cataract' },
    { kind: 'cast', name: 'Sewage Deluge', effect: 'Party-wide damage floods the arena; raised platforms and grates remain safe.', sources: [wiki, icy] },
    { kind: 'arena', name: 'Flooded floor', effect: 'Outside the platforms and grates, standing in sewage applies damage over time.', sources: [wiki, icy] },
    { kind: 'debuff', name: 'Dropsy', effect: 'Sewage inflicts a damage-over-time status.', sources: [wiki] },
    { kind: 'cast', name: 'Tainted Flood', effect: 'Marked players separate their circles; a late sequence leads rapidly into Predatory Sight.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Predatory Sight', effect: 'Each marked player must touch at least one other player when the marker resolves.', sources: [wiki, icy], covers: 'predatory' },
    { kind: 'debuff', name: 'Mark of Easy Prey', effect: 'The red marker punishes a player who is not touching another player at resolution.', sources: [wiki], covers: 'predatory' },
    { kind: 'cast', name: 'Shockwave', effect: 'A knockback from a corner platform must be positioned to avoid the water and boundary.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Dissociation', effect: 'The detached head attacks the half it faces after a delay; the wiki specifies its north-edge position in Normal.', sources: [wiki, icy], covers: 'dissociation' },
    { kind: 'add', name: 'Detached head', effect: 'The head signals the delayed half-room attack.', sources: [wiki, icy], covers: 'dissociation' },
    { kind: 'cast', name: 'Coherence', effect: 'A tank with a flare separates while the others share the line stack.', sources: [wiki, icy], covers: 'coherence' },
    { kind: 'cast', name: 'Sewage Eruption', effect: 'Repeated baited circles target players; group the bait and move together.', sources: [wiki, icy] },
    { kind: 'transition', name: 'Late combinations', effect: 'Dissociation overlaps Shockwave, and later overlaps Sewage Eruption and Coherence.', sources: [icy] },
    { kind: 'transition', name: 'Water recedes', effect: 'Flooded water recedes and the arena returns to dry floor between floods.', sources: [wiki, icy] },
    { kind: 'transition', name: 'Late repeat', effect: 'Later attacks repeat, including rapid Tainted Flood into Predatory Sight.', sources: [icy] },
  ] }],
};
