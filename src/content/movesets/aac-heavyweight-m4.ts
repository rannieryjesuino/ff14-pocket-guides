import type { Moveset } from '../moveset';

const researchedOn = '2026-12-08';
const wiki = "https://ffxiv.consolegameswiki.com/wiki/AAC_Heavyweight_M4";
const icy = "https://www.icy-veins.com/ffxiv/aac-heavyweight-m4-normal-raid-guide";
export const aacHeavyweightM4Moveset: Moveset = {
  dutyId: 'aac-heavyweight-m4', difficulty: 'normal', researchedOn,
  sources: [
    { title: 'Square Enix — Patch 7.4 notes', url: 'https://na.finalfantasyxiv.com/lodestone/topics/detail/597d1b99656a1a0d3ba6501a48d43ec46c667068', supports: 'Normal tier level, item level, party size, release and roulette.', accessed: researchedOn },
    { title: 'Eorzea Database — AAC Heavyweight M4', url: 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/6e8717f3032/', supports: 'Official duty record (access unavailable during research).', accessed: researchedOn },
    { title: 'FFXIV Community Wiki — AAC Heavyweight M4', url: wiki, supports: 'Normal encounter mechanics.', accessed: researchedOn },
    { title: 'Icy Veins — AAC Heavyweight M4 Normal', url: icy, supports: 'Independent Normal walkthrough.', accessed: researchedOn },
  ],
  sourceGap: 'No live or combat-log verification; exact dimensions, illustrated orientation and a Normal enrage are unverified. Official duty page did not load during research.',
  audit: { on: '2026-12-08', by: 'Codex independent blind audit subagent', method: 'subagent', encounters: ['lindwurm'], added: 3, notes: 'Sources differ on displacement type; Fate of the Wurm is wiki-only.' },
  encounters: [{ encounterId: 'lindwurm', entries: [
    { kind: "arena", name: "Arena edge", effect: "The rectangular arena has lethal falls and later breaks apart.", sources: [wiki, icy], lethal: true },
    { kind: "debuff", name: "Vulnerability Up", effect: "Avoidable attacks apply vulnerability.", sources: [wiki] },
    { kind: "cast", name: "Twin tank auto-attacks", effect: "The boss auto-attacks both tanks.", sources: [wiki, icy] },
    { kind: "cast", name: "Grotesquerie", effect: "The cast applies delayed debuffs that change throughout the fight.", sources: [wiki, icy] },
    { kind: "cast", name: "Fourth-wall Fusion", effect: "A delayed stack attack overlaps Ravenous Reach.", sources: [wiki, icy] },
    { kind: "cast", name: "The Fixer", effect: "Magical raidwide.", sources: [wiki, icy] },
    { kind: "cast", name: "Bloodshed", effect: "One arm transforms to signal attacks.", sources: [wiki, icy], covers: 'scourge' },
    { kind: "cast", name: "Serpentine Scourge", effect: "The transformed arm cleaves its side.", sources: [wiki, icy], covers: 'scourge' },
    { kind: "cast", name: "Ravenous Reach", effect: "An extending head cleaves forward and leaves expanding flesh puddles.", sources: [wiki, icy], covers: 'reach' },
    { kind: "arena", name: "Burst", effect: "Flesh puddles expand and explode.", sources: [wiki, icy] },
    { kind: "cast", name: "Cruel Coil and Constrictor", effect: "A rotating body traps the party with a moving gap before a lethal crush.", sources: [wiki, icy], lethal: true, covers: 'coil' },
    { kind: "cast", name: "Visceral Burst", effect: "Separate tankbuster circles target both tanks.", sources: [wiki, icy], covers: 'visceral' },
    { kind: "debuff", name: "Bursting Grotesquerie", effect: "Delayed spread damage targets each player.", sources: [wiki, icy] },
    { kind: "cast", name: "Splattershed", effect: "Raidwide and enlarged arms.", sources: [wiki, icy] },
    { kind: "cast", name: "Feral Fission", effect: "Snakes appear in arena sections.", sources: [wiki, icy] },
    { kind: "cast", name: "Bring Down the House", effect: "Snake sections are destroyed leaving four alternating strips; the midline is then repaired.", sources: [wiki, icy], lethal: true },
    { kind: "debuff", name: "Fate of the Wurm", effect: "Players cannot jump during the broken-platform phase.", sources: [wiki] },
    { kind: "arena", name: "Dragon head lines", effect: "Dragon heads fire lines along two platform sections.", sources: [wiki, icy] },
    { kind: "cast", name: "Venomous Scourge", effect: "All players receive spread markers.", sources: [wiki, icy] },
    { kind: "debuff", name: "Flesh Forward and Flesh Back", effect: "Players are displaced in indicated directions.", sources: [wiki, icy] },
    { kind: "debuff", name: "Shared Grotesquerie", effect: "Delayed stack overlaps Ravenous Reach.", sources: [wiki, icy] },
    { kind: "debuff", name: "Directed Grotesquerie", effect: "Delayed directional cones resolve after arena restoration.", sources: [wiki, icy] },
    { kind: "transition", name: "Revival", effect: "The boss returns after reaching zero HP.", sources: [wiki, icy] },
    { kind: "cast", name: "Mindless Flesh", effect: "Sequential lines cover columns before a wide arm cleave.", sources: [wiki, icy] },
    { kind: "cast", name: "Dramatic Lysis", effect: "Players spread when Bursting Grotesquerie resolves and during the final phase.", sources: [wiki, icy] },
    { kind: "transition", name: "Repeated combinations", effect: "Mechanics repeat until defeat.", sources: [wiki, icy] },
  ] }],
};
