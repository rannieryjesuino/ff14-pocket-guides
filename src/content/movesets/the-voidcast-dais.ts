import type { Moveset } from '../moveset';

const icy = 'https://www.icy-veins.com/ffxiv/the-voidcast-dais-trial-guide';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/The_Voidcast_Dais';
const twin = 'https://twinfinite.net/guides/ffxiv-the-voidcast-dais-trial-normal-guide/';
const official = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/f1f90009296/';
const date = '2026-12-06';

export const voidcastDaisMoveset: Moveset = {
  dutyId: 'the-voidcast-dais', difficulty: 'normal', researchedOn: date,
  sources: [
    { title: 'Icy Veins — The Voidcast Dais', url: icy, accessed: date, supports: 'Normal phase abilities and strategies.' },
    { title: 'FFXIV Online Wiki — The Voidcast Dais', url: wiki, accessed: date, supports: 'Normal phase abilities, markers and arena.' },
    { title: 'Twinfinite — The Voidcast Dais Normal', url: twin, accessed: date, supports: 'Normal encounter walkthrough.' },
    { title: 'The Lodestone — The Voidcast Dais', url: official, accessed: date, supports: 'Official duty metadata.' },
  ],
  sourceGap: 'Written walkthroughs only; no fight footage, combat log or in-game observation. Sources differ on some enhanced Shadow Crescent timing and exact knockback-marker positioning. Icy Veins spells Eventide Fall differently.',
  audit: { on: date, by: '/root/audit_voidcast (GPT-6.1 Terra high)', method: 'subagent', encounters: ['golbez'], added: 0, notes: 'Spark into Eventide is sequential; Shadow Crescent ordering and knockback positioning remain uncertain. No footage, combat log or Normal enrage verified.' },
  encounters: [{ encounterId: 'golbez', entries: [
    { kind: 'arena', name: 'Open arena edge', effect: 'Players can fall from the square platform and die.', sources: [wiki, icy], lethal: true },
    { kind: 'cast', name: 'Terrastorm', effect: 'An orb moves to a corner and explodes over a large area.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Crescent Blade', effect: 'Golbez faces a player and cleaves the half in front of him.', sources: [wiki, icy], covers: 'crescent' },
    { kind: 'cast', name: 'Arctic Assault', effect: 'Icicle walls indicate attacks across opposite quadrants; use the safe quadrants.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Void Meteor', effect: 'Both tanks take multi-hit area tankbusters and should separate from each other and the party.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Lingering Spark', effect: 'Repeated ground areas are baited under players.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Binding Cold', effect: 'Party-wide damage applies Frostbite.', sources: [wiki, icy] },
    { kind: 'debuff', name: 'Frostbite', effect: 'Damage over time follows Binding Cold.', sources: [wiki, icy] },
    { kind: 'transition', name: "Azdaja's Shadow (transition)", effect: 'Golbez channels Azdaja and moves to the next phase.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Black Fang', effect: 'Transition damage strikes the whole party; Icy Veins describes multiple pulses followed by a heavier hit.', sources: [wiki, icy] },
    { kind: 'cast', name: "Azdaja's Shadow (empowerment)", effect: 'Golbez empowers a subsequent Shadow Crescent.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Shadow Crescent', effect: 'A frontal cleave is followed quickly by a point-blank area; spread or stack markers can follow.', sources: [wiki, icy], covers: 'shadow' },
    { kind: 'cast', name: 'Burning Shade', effect: 'Players spread their individual markers.', sources: [wiki], covers: 'shadow' },
    { kind: 'cast', name: 'Immolating Shade', effect: 'The party shares a stack marker.', sources: [wiki], covers: 'shadow' },
    { kind: 'cast', name: "Dragon's Descent", effect: 'A player is marked with knockback and two towers appear; position to soak them without falling. Icy Veins uses this cast name for the sequence.', sources: [icy, wiki], covers: 'towers' },
    { kind: 'arena', name: 'Meteor towers', effect: 'One tower requires at least one player and the three-spire tower at least three.', sources: [icy], covers: 'towers' },
    { kind: 'add', name: 'Dragon tether', effect: 'A dragon tethers a player and fires a line toward them; direct it away from the group.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Double Meteor', effect: 'Two proximity impacts appear on one side; move to the opposite side.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Gale Sphere', effect: 'Clones appear in sequence and create orb lanes across the arena in that order.', sources: [wiki, icy], covers: 'gale' },
    { kind: 'add', name: 'Gale Sphere clones', effect: 'Four phantoms appear at the edge before their orbs attack in order.', sources: [wiki, icy], covers: 'gale' },
    { kind: 'cast', name: 'Void Stardust', effect: 'Opposing edge areas travel along the platform and curve inward; move into an already cleared outside lane.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Eventide Fall', effect: 'Both healers receive line stacks; divide into groups and avoid taking both.', sources: [wiki, icy], covers: 'eventide' },
    { kind: 'debuff', name: 'Magic Vulnerability Up', effect: 'The first Eventide Fall line makes another hit dangerous.', sources: [icy], covers: 'eventide' },
    { kind: 'transition', name: 'Late repeats', effect: 'Spark leads into Eventide Fall, and Gale Sphere leads into Shadow Crescent, before earlier mechanics repeat.', sources: [icy] },
  ] }],
};
