import type { Moveset } from '../moveset';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/The_Gilded_Araya';
const destructoid = 'https://www.destructoid.com/the-gilded-araya-ffxiv-trial-guide/';
const official = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/17ba391b62b/';
const mmogah = 'https://www.mmogah.com/it/news/ffxiv/ffxiv-patch-655-the-gilded-araya-trial-guide-how-to-unlock-it-and-defeat-asura';
const date = '2026-12-06';
export const gildedArayaMoveset: Moveset = {
  dutyId: 'the-gilded-araya', difficulty: 'normal', researchedOn: date,
  sources: [
    { title: 'FFXIV Wiki — The Gilded Araya', url: wiki, accessed: date, supports: 'Normal ability inventory and later variants.' },
    { title: 'Destructoid — The Gilded Araya', url: destructoid, accessed: date, supports: 'Normal screenshot walkthrough and responses.' },
    { title: 'Lodestone — The Gilded Araya', url: official, accessed: date, supports: 'Official duty metadata.' },
    { title: 'MMOGAH — The Gilded Araya', url: mmogah, accessed: date, supports: 'Ordered Chaos as described in a video-derived guide.' },
  ],
  sourceGap: 'Written and screenshot-based accounts; no independently inspected footage, combat log or in-game verification. Ordered Chaos is video-derived and Many Faces lacks independent corroboration. Late variants and any enrage are not fully verified.',
  audit: { on: date, by: '/root/audit_araya (GPT-6.1 Terra high)', method: 'subagent', encounters: ['asura'], added: 2, notes: 'Added Ordered Chaos and separate Chakra spread marker; corrected attributions. No direct footage, log or enrage verification.' },
  encounters: [{ encounterId: 'asura', entries: [
    { kind: 'cast', name: 'Lower Realm', effect: 'Party-wide damage creates a dangerous arena border.', sources: [wiki, destructoid] },
    { kind: 'arena', name: 'Lethal border', effect: 'The arena edge is lethal after Lower Realm.', sources: [wiki], lethal: true },
    { kind: 'cast', name: 'Asuri Chakra', effect: 'Center and concentric ring areas leave narrow safe gaps; later casts overlap player circles.', sources: [wiki, destructoid], covers: 'chakra' },
    { kind: 'debuff', name: 'Asuri Chakra spread markers', effect: 'Later Chakra casts also place circles on random players.', sources: [wiki] },
    { kind: 'cast', name: 'Cutting Jewel', effect: 'The tank receives a telegraphed area tankbuster.', sources: [wiki, destructoid] },
    { kind: 'cast', name: 'Ephemerality', effect: 'Party-wide damage is followed by clones and their circular areas.', sources: [wiki, destructoid] },
    { kind: 'add', name: 'Phantom Asura clones', effect: 'Clones create point-blank circles with short tells.', sources: [wiki, destructoid] },
    { kind: 'add', name: 'Giant Asura', effect: 'A large clone repeats the boss attack from outside the arena.', sources: [wiki, destructoid] },
    { kind: 'cast', name: 'Iconography: Pedestal Purge', effect: 'A boss-centered circle precedes a much larger circle from the giant clone.', sources: [wiki, destructoid], covers: 'pedestal' },
    { kind: 'cast', name: 'Iconography: Wheel of Deincarnation', effect: 'A boss-centered donut precedes a larger donut from the giant clone.', sources: [wiki, destructoid], covers: 'wheel' },
    { kind: 'cast', name: 'Iconography: Bladewise', effect: 'A line from the boss precedes a wider line from the giant clone.', sources: [wiki, destructoid], covers: 'bladewise' },
    { kind: 'cast', name: 'Iconic Execution', effect: 'The giant clone repeats the preceding attack from its position.', sources: [wiki, destructoid] },
    { kind: 'cast', name: 'Iconic Transcendence', effect: 'The giant clone relocates before repeating Iconography; re-find it.', sources: [wiki] },
    { kind: 'cast', name: 'Six-bladed Khadga', effect: 'Six half-room cleaves resolve in the telegraphed sequence, with the last three repeating the first three.', sources: [wiki, destructoid] },
    { kind: 'cast', name: 'The Face of Wrath / The Face of Delight', effect: 'Move to the floor color opposite the displayed mask.', sources: [wiki, destructoid] },
    { kind: 'cast', name: 'Myriad Aspects', effect: 'Two successive cone sets resolve; move into cleared space.', sources: [wiki, destructoid] },
    { kind: 'cast', name: 'Bladescatter', effect: 'Sequential line areas rotate around the arena.', sources: [wiki] },
    { kind: 'cast', name: 'Many Faces', effect: 'A rotating line cleave sequence is described in the Normal walkthrough.', sources: [destructoid] },
    { kind: 'cast', name: 'Ordered Chaos', effect: 'A video-derived guide reports late player-marked spread areas.', sources: [mmogah] },
    { kind: 'transition', name: 'Late repeats', effect: 'Iconography repeats with the relocating clone and Asuri Chakra repeats with spread circles.', sources: [wiki] },
  ] }],
};
