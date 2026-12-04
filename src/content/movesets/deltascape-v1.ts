import type { Moveset } from '../moveset';

const researchedOn = '2026-12-04';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Deltascape_V1.0';
const guide = 'https://ffxiv.guide/sb/o1';
const notes = 'https://cavendishquests.wordpress.com/instances/raids/omega-normal/';
const official = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/8e7cf4fcca2/';
const arena = 'https://eorzeantavern.com/o1n-alte-roite/';
const actions = 'https://finalfantasy.fandom.com/wiki/Deltascape_V1.0';
const video = 'https://www.youtube.com/watch?v=qYRb6TGin8A';

// Phase 1 research only. All entries remain gaps until independently audited and
// mapped to cards or deliberate omissions. IDs are provisional: O1 is not yet
// in the catalog or guide registry. Do not infer an audit or current patch test.
// The video's published chapter markers are 0:47 opening, 1:29 orbs, 2:21
// ice/lightning, 2:55 combinations, 3:17 Classical Elements, 4:10 Charybdis.
// The video itself was inaccessible to the research tool; these are author-
// supplied navigation points, not independently observed footage timestamps.
// Normal sources do not establish an enrage, adds, exact late rotation, or
// whether Thunderbolt is a separate normal action; audit these against footage.
// Twin Bolt sources disagree on damage being split versus two targets; Clamp's
// knockback is not mentioned by the second guide. Verify both before diagrams.
export const deltascapeV1Moveset: Moveset = {
  dutyId: 'deltascape-v1',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: 'Console Games Wiki — Deltascape V1.0', url: wiki, supports: 'Normal encounter ability list, hazards and Charybdis.', accessed: researchedOn },
    { title: 'FFXIV Pocket Guide — Deltascape V1.0 Normal', url: guide, supports: 'Attack script, elemental combinations and player responses.', accessed: researchedOn },
    { title: 'Cavendish Quests — Omega Normal', url: notes, supports: 'Normal-mode elemental pattern notes, including later variations.', accessed: researchedOn },
    { title: 'The Lodestone — Deltascape V1.0', url: official, supports: 'Official duty listing checked by Astri during audit.', accessed: researchedOn },
    { title: 'Eorzean Tavern — Alte Roite Normal', url: arena, supports: 'Open arena edge and encounter overview.', accessed: researchedOn },
    { title: 'Final Fantasy Wiki — Deltascape V1.0', url: actions, supports: 'Normal action list; Thunderbolt is listed without an effect.', accessed: researchedOn },
    { title: 'Mrhappy — Deltascape V1.0 Normal video guide', url: video, supports: 'Author-supplied chapter timestamps only; playback was not accessible.', accessed: researchedOn },
  ],
  sourceGap: 'Video playback unavailable; chapter markers are supplied by the video description and were not observed. Confirm late patterns, enrage, Thunderbolt, Twin Bolt damage model, Clamp knockback and exact English cast spelling independently. No in-game or current-patch verification.',
  audit: { on: researchedOn, by: 'Astri (independent session)', method: 'fresh-session', encounters: ['alte-roite'], added: 1, notes: 'Normal-mode sources and chapter metadata independently audited before cards. Footage playback not verified; later variation and Thunderbolt remain gaps.' },
  encounters: [{
    encounterId: 'alte-roite',
    entries: [
      { kind: 'arena', name: 'Open arena edge', effect: 'The circular platform has an unguarded edge; knockbacks and sliding can send players off.', sources: [arena, guide], lethal: true, covers: 'elements' },
      { kind: 'cast', name: 'Wyrm Tail', effect: 'Moderate damage to the primary threat target; also written Wyrmtail in one guide.', sources: [wiki, guide], covers: 'wyrm-tail' },
      { kind: 'cast', name: 'Flame', effect: 'Raidwide damage precedes the appearance of fire orbs.', sources: [wiki, guide], covers: 'orbs' },
      { kind: 'arena', name: 'Fire Orbs', effect: 'Orbs grow then explode in circles, inflicting stacking Vulnerability Up; Breathwing and Downburst move them.', sources: [wiki, guide, notes], covers: 'orbs' },
      { kind: 'debuff', name: 'Vulnerability Up', effect: 'Orb explosions apply stacks that make subsequent damage more dangerous.', sources: [wiki, guide], covers: 'orbs' },
      { kind: 'cast', name: 'Roar', effect: 'Recurring raidwide damage, including after Charybdis.', sources: [wiki, guide], covers: 'roar' },
      { kind: 'cast', name: 'Breathwing', effect: 'Boss moves to the platform edge and knocks players and fire orbs away from its position.', sources: [wiki, guide, notes], lethal: true, covers: 'breathwing' },
      { kind: 'cast', name: 'Twin Bolt', effect: 'Hits the main tank and the nearest player; the off-tank can take the second hit. Whether damage is shared or independently applied remains unverified.', sources: [wiki, guide], covers: 'twin-bolt' },
      { kind: 'cast', name: 'Clamp', effect: 'A frontal column attack; the wiki also describes knockback, which the other guide does not specify.', sources: [wiki, guide], covers: 'clamp' },
      { kind: 'arena', name: 'Thin Ice', effect: 'Mist at the perimeter precedes an icy floor; moving while it is active makes players slide.', sources: [wiki, guide, notes], covers: 'ice' },
      { kind: 'cast', name: 'Levinbolt', effect: 'Purple markers identify player lightning circles; spread to avoid overlap. One guide spells this Levin Bolt.', sources: [wiki, guide, notes], covers: 'levinbolt' },
      { kind: 'cast', name: 'Blaze', effect: 'One player receives a stack marker for shared damage.', sources: [wiki, guide], covers: 'blaze' },
      { kind: 'cast', name: 'Downburst', effect: 'A central tornado knocks players and orbs outward; being caught inside the tornado at resolution kills.', sources: [wiki, guide], lethal: true, covers: 'elements' },
      { kind: 'transition', name: 'The Classical Elements', effect: 'Combined phase repeats with different orb patterns and ice, Downburst, spread or stack; the second pattern positions players between inner orbs before the push.', sources: [wiki, guide, notes], covers: 'elements' },
      { kind: 'transition', name: 'The Classical Elements (later variation)', effect: 'A third normal pattern is noted: return after an explosion, then move outward again; exact order and safe positions require verification.', sources: [notes] },
      { kind: 'cast', name: 'Charybdis', effect: 'Reduces the party to 1 HP; Roar often follows, requiring healing.', sources: [wiki, guide], lethal: true, covers: 'charybdis' },
      { kind: 'cast', name: 'Thunderbolt (unconfirmed)', effect: 'Listed among normal actions by one source without an effect; whether distinct from Levinbolt is unknown.', sources: [actions] },
    ],
  }],
};
