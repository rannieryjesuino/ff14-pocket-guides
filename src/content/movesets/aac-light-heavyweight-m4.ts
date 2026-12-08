import type { Moveset } from '../moveset';

const researchedOn = '2026-12-07';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/AAC_Light-heavyweight_M4';
const icy = 'https://www.icy-veins.com/ffxiv/aac-light-heavyweight-m4-normal-raid-guide';
const official = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/d247d8e66b5/';

// Inventory checkpoint only: no cards or audit have been authored yet.
export const aacLightHeavyweightM4Moveset: Moveset = {
  dutyId: 'aac-light-heavyweight-m4', difficulty: 'normal', researchedOn,
  sources: [
    { title: 'FFXIV Community Wiki — AAC Light-heavyweight M4', url: wiki, supports: 'Normal encounter mechanics and phases.', accessed: researchedOn },
    { title: 'Icy Veins — AAC Light-heavyweight M4 Normal', url: icy, supports: 'Independent Normal mechanics and phase walkthrough.', accessed: researchedOn },
    { title: 'Eorzea Database — AAC Light-heavyweight M4', url: official, supports: 'Official duty identity; indexed excerpt only.', accessed: researchedOn },
  ],
  audit: { on: researchedOn, by: 'Codex GPT-6.1 Terra independent blind audit agent, M4 session', method: 'subagent', encounters: ['wicked-thunder'], added: 0, notes: 'Corrected the timing of cannon hits and subsequent platform destruction; no unconfirmed entries or questioned omissions.' },
  sourceGap: 'Official page could not be opened; its indexed excerpt confirms the duty identity only. No live or raw combat-log verification; precise sequence variations and a hard enrage are not established.',
  encounters: [{ encounterId: 'wicked-thunder', entries: [
    { kind: 'arena', name: 'Grid and open edge', effect: 'The arena has sixteen square tiles and falling from the edge or a destroyed tile is fatal.', sources: [wiki, icy], lethal: true, covers: 'stampeding' },
    { kind: 'debuff', name: 'Vulnerability Up and Sustained Damage', effect: 'Avoidable attacks may apply vulnerability or damage over time.', sources: [wiki] },
    { kind: 'cast', name: 'Wrath of Zeus', effect: 'Magical raidwide damage.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Sidewise Spark', effect: 'Lightning gathers at one side before a half-arena cleave on that side.', sources: [wiki, icy], covers: 'sidewise' },
    { kind: 'cast', name: "Shadows' Sabbath", effect: 'Descending rings summon clones that execute Sidewise Spark; later a winged clone performs Bewitching Flight.', sources: [wiki, icy] },
    { kind: 'add', name: 'Wicked Thunder clones', effect: 'Untargetable clones perform queued half-arena cleaves or wing attacks.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Wicked Jolt', effect: 'A magical line tankbuster.', sources: [wiki, icy], covers: 'jolt' },
    { kind: 'cast', name: 'Stampeding Thunder', effect: 'Multi-hit cannon damage strikes three columns; a subsequent telegraphed attack destroys them, leaving one intact. Players on destroyed tiles fall.', sources: [wiki, icy], lethal: true, covers: 'stampeding' },
    { kind: 'cast', name: 'Threefold Blast', effect: 'Three sequential front-or-back half-arena blasts follow cannon-side indicators on the surviving column.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Fourfold Blast', effect: 'Four sequential front-or-back half-arena blasts follow cannon-side indicators.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Fivefold Blast', effect: 'Five sequential front-or-back half-arena blasts follow cannon-side indicators.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Thunderslam', effect: 'Baited circles appear on player locations following later Blast sequences and inflict lightning resistance down.', sources: [wiki] },
    { kind: 'cast', name: 'Thunderstorm', effect: 'All-player spread markers inflict lightning resistance down; overlap can kill.', sources: [wiki, icy], lethal: true },
    { kind: 'transition', name: 'Arena restoration', effect: 'The destroyed arena returns after Blast sequences.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Wicked Bolt', effect: 'Five-hit magical stack attack.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Bewitching Flight', effect: 'Wing lasers mark lines; their residual lightning lines later expand and explode in a random order. A later clone creates a crossing pattern.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Burst', effect: 'Residual lightning lines expand into wide line attacks after the initial wing lasers.', sources: [wiki] },
    { kind: 'cast', name: 'Witch Hunt', effect: 'Fast circle telegraphs spiral inward or outward.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Soaring Soulpress', effect: 'A physical stack attack targets a player.', sources: [wiki, icy] },
    { kind: 'transition', name: 'Final phase', effect: 'Below 20% health, the boss leaves one arena column and gains omnidirectional positioning.', sources: [wiki, icy] },
    { kind: 'enrage', name: 'Wicked Hypercannon', effect: 'A repeated multi-hit shared line attack occupies the remaining floor, with baited circles between casts; healing and mitigation are needed.', sources: [wiki, icy], covers: 'hypercannon' },
  ] }],
};

