import type { Moveset } from '../moveset';

const researchedOn = '2026-12-07';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/AAC_Light-heavyweight_M3';
const icy = 'https://www.icy-veins.com/ffxiv/aac-light-heavyweight-m3-normal-raid-guide';

// Inventory checkpoint only: no cards or audit have been authored yet.
export const aacLightHeavyweightM3Moveset: Moveset = {
  dutyId: 'aac-light-heavyweight-m3', difficulty: 'normal', researchedOn,
  sources: [
    { title: 'Eorzea Database — AAC Light-heavyweight M3', url: 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/107e7c1240f/', supports: 'Official duty level, party and item-level requirements, via indexed excerpt.', accessed: researchedOn },
    { title: 'FFXIV Community Wiki — AAC Light-heavyweight M3', url: wiki, supports: 'Normal encounter mechanics and combinations.', accessed: researchedOn },
    { title: 'Icy Veins — AAC Light-heavyweight M3 Normal', url: icy, supports: 'Independent Normal raid mechanics and phase walkthrough.', accessed: researchedOn },
  ],
  audit: { on: researchedOn, by: 'GPT-6.1 Terra High independent M3 audit subagent', method: 'subagent', encounters: ['brute-bomber'], added: 0, notes: 'Clarified boss hitbox, one-player towers, central point-blank and late-combination timing; no Normal enrage confirmed.' },
  sourceGap: 'No live or combat-log verification; exact hard enrage and precise geometry are not established. Official duty metadata is from the indexed Lodestone excerpt.',
  encounters: [{ encounterId: 'brute-bomber', entries: [
    { kind: 'arena', name: 'Fire boundary', effect: 'The square arena is surrounded by fire that inflicts damage over time.', sources: [wiki, icy] },
    { kind: 'debuff', name: 'Vulnerability Up and Sustained Damage', effect: 'Avoidable attacks can apply vulnerability or damage over time.', sources: [wiki] },
    { kind: 'cast', name: 'Brutal Impact', effect: 'Physical raidwide damage hits four times initially and six times after Doping Draught.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Knuckle Sandwich', effect: 'A split physical tankbuster targets a tank; both tanks share it.', sources: [wiki, icy], covers: 'sandwich' },
    { kind: 'cast', name: 'Brutal Lariat', effect: 'The boss charges across the arena and cleaves the raised-arm side; the opposite flank outside his hitbox is safe.', sources: [wiki, icy], covers: 'lariat' },
    { kind: 'cast', name: 'Murderous Mist', effect: 'A broad frontal cleave leaves the rear safe; hits inflict a cleansable poison.', sources: [wiki, icy], covers: 'mist' },
    { kind: 'cast', name: 'Barbarous Barrage', effect: 'Four towers require one player each and knock players away from their centers; knockback resistance works.', sources: [wiki, icy], covers: 'barrage' },
    { kind: 'cast', name: 'Fire Spin', effect: 'A rotating sequence of frontal cones follows the indicated direction.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Fuses of Fury', effect: 'Bombs with short fuses explode before those with long fuses.', sources: [wiki, icy] },
    { kind: 'add', name: 'Fuse bombs', effect: 'Untargetable bombs detonate in large area attacks according to their fuse length.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Doping Draught', effect: 'The boss gains increased damage and enhanced attacks for the rest of the fight.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Lariat Combo', effect: 'Two consecutive Lariats can strike the same or opposite sides.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Brutal Burn', effect: 'A stack marker deals heavy shared damage.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Infernal Spin', effect: 'Rotating cones combine with a central point-blank attack, expanding rings and later circles placed under players.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Explosive Rain', effect: 'A central area attack cascades into concentric rings during Infernal Spin.', sources: [wiki] },
    { kind: 'transition', name: 'Combined attacks and repeat', effect: 'The first Lariat coincides with long-fuse explosions; in another sequence short fuses explode after tower knockback and Mist follows long-fuse explosions. Mechanics repeat.', sources: [wiki, icy] },
  ] }],
};

