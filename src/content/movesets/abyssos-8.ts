import type { Moveset } from '../moveset';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Abyssos:_The_Eighth_Circle';
const icy = 'https://www.icy-veins.com/ffxiv/the-eighth-circle-normal-raid-guide';
const official = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/4d2ad8ae660/';
const date = '2026-12-06';
export const abyssos8Moveset: Moveset = {
  dutyId: 'abyssos-8', difficulty: 'normal', researchedOn: date,
  sources: [
    { title: 'FFXIV Wiki — Eighth Circle', url: wiki, accessed: date, supports: 'Normal abilities, tells and later variants.' },
    { title: 'Icy Veins — Eighth Circle Normal', url: icy, accessed: date, supports: 'Normal mechanics and responses.' },
    { title: 'Lodestone — Eighth Circle', url: official, accessed: date, supports: 'Official duty metadata.' },
  ],
  sourceGap: 'Written accounts only; no direct footage, combat log or game verification. Sources conflict on some cast spelling and Footfalls count; late variants are incompletely corroborated.',
  audit: { on: date, by: '/root/audit_p8 (GPT-6.1 Terra high)', method: 'subagent', encounters: ['hephaistos'], added: 1, notes: 'Added Petrifaction; spelling and Gorgoneion severity vary across written sources. No direct footage or log.' },
  encounters: [{ encounterId: 'hephaistos', entries: [
    { kind: 'arena', name: 'Fire boundary', effect: 'The wall inflicts heavy damage over time; the arena has a border.', sources: [wiki] },
    { kind: 'debuff', name: 'Burns', effect: 'Touching the fire boundary inflicts damage over time.', sources: [wiki] },
    { kind: 'debuff', name: 'Vulnerability Up', effect: 'Avoidable attacks increase damage taken.', sources: [wiki] },
    { kind: 'cast', name: 'Genesis of Flame', effect: 'Party-wide damage.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Sunforge', effect: 'Serpent signals a center line; phoenix signals unsafe sides and a safe center.', sources: [wiki, icy], covers: 'sunforge' },
    { kind: 'cast', name: 'Flameviper', effect: 'A tankbuster; the wiki describes a small line area and Bleeding.', sources: [wiki, icy], covers: 'flameviper' },
    { kind: 'debuff', name: 'Bleeding', effect: 'The tank takes damage over time after Flameviper.', sources: [wiki], covers: 'flameviper' },
    { kind: 'cast', name: 'Reforged Reflection', effect: 'The freed arm or legs indicate the upcoming sequence.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Into the Shadows', effect: 'Two moving Gorgons emerge with gaze attacks; look away as they appear.', sources: [wiki, icy], covers: 'gorgons' },
    { kind: 'cast', name: 'Petrifaction / Petrification', effect: 'The Gorgons resolve gaze attacks when they emerge; turn away.', sources: [wiki, icy], covers: 'gorgons' },
    { kind: 'add', name: 'Gorgons', effect: 'After the gazes, both adds must be defeated before their casts complete.', sources: [wiki, icy], covers: 'gorgons' },
    { kind: 'debuff', name: 'Petrification', effect: 'Looking at a Gorgon gaze immobilizes the player and increases damage taken.', sources: [wiki, icy], covers: 'gorgons' },
    { kind: 'enrage', name: 'Gorgoneion', effect: 'Defeat both Gorgons before their dangerous raid-damaging cast finishes; the wiki varies on whether it always wipes.', sources: [wiki, icy], lethal: true, covers: 'gorgons' },
    { kind: 'cast', name: 'Gorgospit', effect: 'The boss aims a dangerous line at a player; later illusions attack the arena edges.', sources: [wiki, icy] },
    { kind: 'add', name: 'Illusory Hephaistos', effect: 'Later corner illusions fire edge lines during the Gorgon sequence.', sources: [wiki] },
    { kind: 'cast', name: 'Ektothermos', effect: 'Party-wide damage after the Gorgon sequence.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Fourfold Flames / Fires', effect: 'Corner proximity impacts leave puddles; sources use differing names.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Cthonic Vent', effect: 'Tethered puddles erupt, then serpents jump to other puddles for subsequent eruptions.', sources: [wiki, icy], covers: 'vent' },
    { kind: 'arena', name: 'Lava puddles', effect: 'Puddles left by the corner impacts are targets for Cthonic Vent.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Blazing Footfalls', effect: 'A line knockback is followed by ordered landing-point knockbacks; the wiki says immunity is ineffective.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Rearing Rampage', effect: 'Party-wide damage after Footfalls.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Volcanic Torches', effect: 'Flames trace closed floor regions that erupt; later fewer flames are used.', sources: [wiki, icy], covers: 'torches' },
    { kind: 'cast', name: "Hemitheos's Flare", effect: 'Players spread individual circles while resolving Torches; the name is given by the wiki.', sources: [wiki, icy], covers: 'torches' },
    { kind: 'transition', name: 'Late variants', effect: 'Gorgons overlap illusion lines; later Vent and Footfalls repeat with additional tells.', sources: [wiki] },
  ] }],
};
