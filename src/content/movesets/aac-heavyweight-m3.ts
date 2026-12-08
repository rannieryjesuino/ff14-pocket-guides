import type { Moveset } from '../moveset';

const researchedOn = '2026-12-08';
const wiki = "https://ffxiv.consolegameswiki.com/wiki/AAC_Heavyweight_M3";
const icy = "https://www.icy-veins.com/ffxiv/aac-heavyweight-m3-normal-raid-guide";
export const aacHeavyweightM3Moveset: Moveset = {
  dutyId: 'aac-heavyweight-m3', difficulty: 'normal', researchedOn,
  sources: [
    { title: 'Square Enix — Patch 7.4 notes', url: 'https://na.finalfantasyxiv.com/lodestone/topics/detail/597d1b99656a1a0d3ba6501a48d43ec46c667068', supports: 'Normal tier requirements, release, and roulette.', accessed: researchedOn },
    { title: 'Eorzea Database — AAC Heavyweight M3', url: 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/670eb3e2b6a/', supports: 'Official duty record (access unavailable during research).', accessed: researchedOn },
    { title: 'FFXIV Community Wiki — AAC Heavyweight M3', url: wiki, supports: 'Normal encounter mechanics.', accessed: researchedOn },
    { title: 'Icy Veins — AAC Heavyweight M3 Normal', url: icy, supports: 'Independent Normal walkthrough.', accessed: researchedOn },
  ],
  sourceGap: 'No live or combat-log verification; exact dimensions and a Normal enrage are unverified. Official duty page did not load during research.',
  audit: { on: '2026-12-08', by: 'Codex independent blind audit subagent', method: 'subagent', encounters: ['the-tyrant'], added: 1, notes: 'Sources disagree on sword tell name and Raw Steel tank target; Great Wall of Fire is wiki-only.' },
  encounters: [{ encounterId: 'the-tyrant', entries: [
    { kind: "arena", name: "Arena edge", effect: "The square arena has a lethal fall and later splits.", sources: [wiki, icy], lethal: true },
    { kind: "debuff", name: "Vulnerability Up", effect: "Avoidable attacks apply vulnerability.", sources: [wiki] },
    { kind: "cast", name: "Crown of Arcadia", effect: "Physical raidwide; later restores the arena.", sources: [wiki, icy] },
    { kind: "cast", name: "Scythe Smashdown", effect: "Scythe signals a donut attack.", sources: [wiki, icy], covers: 'scythe' },
    { kind: "cast", name: "Axe Smashdown", effect: "Axe signals a point-blank attack.", sources: [wiki, icy], covers: 'axe' },
    { kind: "cast", name: "Sword Smashdown", effect: "Sword signals a facing-relative cross.", sources: [wiki, icy], covers: 'sword' },
    { kind: "cast", name: "Void Stardust", effect: "Three individual strikes leave ground hazards.", sources: [wiki, icy] },
    { kind: "cast", name: "Trophy Weapons and Assault Evolved", effect: "A chain shows the order of jumps to three weapon attacks.", sources: [wiki, icy] },
    { kind: "cast", name: "Raw Steel Trophy and Dance of Domination", effect: "Repeated raid damage leaves lines that explode.", sources: [wiki, icy] },
    { kind: "cast", name: "Raw Steel Trophy: axe", effect: "The axe signals a shared tankbuster and non-tank spreads.", sources: [wiki] },
    { kind: "cast", name: "Raw Steel", effect: "Shared tankbuster with non-tank spreads.", sources: [wiki, icy] },
    { kind: "cast", name: "Charybdistopia", effect: "Reduces party HP to one.", sources: [wiki, icy] },
    { kind: "cast", name: "Ultimate Trophy Weapons and Assault Apex", effect: "Weapons resolve in appearance order, some leaving whirlwinds.", sources: [wiki, icy] },
    { kind: "arena", name: "Whirlwind cones", effect: "Whirlwinds fire two sets of cones.", sources: [wiki] },
    { kind: "transition", name: "Immortal Reign", effect: "The boss empowers himself.", sources: [wiki, icy] },
    { kind: "cast", name: "One and Only", effect: "Heavy raidwide damage.", sources: [wiki, icy] },
    { kind: "cast", name: "Meteorain", effect: "Four towers leave rocks; repeats.", sources: [wiki, icy] },
    { kind: "cast", name: "Foregone Fatality", effect: "Two tanks intercept portal tethers to preserve rocks while others stack.", sources: [wiki, icy], covers: 'fatality' },
    { kind: "cast", name: "Double Tyrannihilation", effect: "Two roomwide hits destroy nearest rocks; use two aligned rocks as cover.", sources: [wiki, icy], covers: 'double' },
    { kind: "cast", name: "Flatliner", effect: "Forced knockback splits the arena into two platforms.", sources: [wiki, icy], lethal: true },
    { kind: "cast", name: "Majestic Meteor", effect: "Targeted circles and portal lines overlap.", sources: [wiki, icy] },
    { kind: "cast", name: "Fire and Fury", effect: "Opposite proximity markers and cleaves.", sources: [wiki, icy] },
    { kind: "arena", name: "Knockback towers", effect: "Four then two towers knock players; aim for a platform.", sources: [wiki, icy] },
    { kind: "cast", name: "Arcadion Avalanche", effect: "The boss destroys the faced platform while towers resolve.", sources: [wiki, icy], lethal: true },
    { kind: "cast", name: "Heartbreak Kick", effect: "Multi-hit stack towers occur twice.", sources: [wiki, icy] },
    { kind: "cast", name: "Great Wall of Fire", effect: "Shared line tankbuster leaves a line hazard.", sources: [wiki] },
    { kind: "transition", name: "Repeated combinations", effect: "Later mechanics recur until defeat.", sources: [wiki, icy] },
  ] }],
};
