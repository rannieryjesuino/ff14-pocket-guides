import type { Moveset } from '../moveset';

const researchedOn = '2026-12-08';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/AAC_Cruiserweight_M2';
const icy = 'https://www.icy-veins.com/ffxiv/aac-cruiserweight-m2-normal-raid-guide';

// Independently audited inventory checkpoint; guide cards follow separately.
export const aacCruiserweightM2Moveset: Moveset = {
  dutyId: 'aac-cruiserweight-m2', difficulty: 'normal', researchedOn,
  sources: [
    { title: 'Eorzea Database — AAC Cruiserweight M2', url: 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/708f405c964/', supports: 'Official Normal duty metadata.', accessed: researchedOn },
    { title: 'FFXIV Community Wiki — AAC Cruiserweight M2', url: wiki, supports: 'Normal fight mechanics and landscape variations.', accessed: researchedOn },
    { title: 'Icy Veins — AAC Cruiserweight M2 Normal', url: icy, supports: 'Independent phase and object mechanics.', accessed: researchedOn },
  ],
  audit: { on: '2026-12-08', by: 'Codex GPT-6.1 Terra m1 blind-audit subagent', method: 'subagent', encounters: ['sugar-riot'], added: 0, notes: 'Independently researched two Normal guides before comparison. Pudding Party target role differs across sources; precise bridge and cloud-hit counts rely on wiki.' },
  sourceGap: 'No raw combat log or in-game verification; exhaustive repeats, exact enrage and some object placement details remain unverified. Sources differ on Pudding Party target selection, so no fixed role is assumed.',
  encounters: [{ encounterId: 'sugar-riot', entries: [
    { kind: 'arena', name: 'Arena boundary', effect: 'A dangerous boundary surrounds the arena throughout the fight.', sources: [wiki, icy], lethal: true },
    { kind: 'debuff', name: 'Vulnerability Up', effect: 'Avoidable attacks inflict vulnerability stacks.', sources: [wiki] },
    { kind: 'cast', name: 'Mousse Mural', effect: 'Magical raidwide damage; also restores the normal arena after a landscape.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Single Style — Paint Bomb', effect: 'Painted bombs land at tethered locations and burst in large circles.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Single Style — Heaven Bomb', effect: 'Winged bombs jump in their facing direction before exploding in large circles.', sources: [wiki, icy], covers: 'winged-bombs' },
    { kind: 'cast', name: 'Single Style — Sweet Shot', effect: 'Painted arrows fire line attacks through the arena.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Single Style — Throw-up Target', effect: 'A target directs the arrows toward itself, changing their line paths.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Pudding Party', effect: 'A marked player receives a multi-hit stack attack.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Color Riot', effect: 'Both tanks receive circular magical tankbusters.', sources: [wiki, icy] },
    { kind: 'transition', name: 'Sugarscape — desert', effect: 'The painted landscape transforms the arena to a desert.', sources: [wiki, icy] },
    { kind: 'debuff', name: 'Layer — sun and Sweltering', effect: 'A painted sun applies persistent damage over time in the desert.', sources: [wiki, icy] },
    { kind: 'arena', name: 'Layer — cacti and Spray Pain', effect: 'Cacti grow in sets and explode in circles once fully grown.', sources: [wiki, icy] },
    { kind: 'arena', name: 'Layer — quicksand and Six Fulms Under', effect: 'Quicksand appears in the middle, then elsewhere; remaining inside too long kills the player.', sources: [wiki, icy], lethal: true, covers: 'quicksand' },
    { kind: 'cast', name: 'Mousse Touch-up', effect: 'All players receive spread circle attacks.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Double Style', effect: 'Two painted object types resolve together; bomb, winged bomb, arrows and target combinations require identifying safe areas.', sources: [wiki, icy] },
    { kind: 'transition', name: 'Sugarscape — river', effect: 'The arena changes to three grassy regions connected by bridges across water.', sources: [wiki, icy] },
    { kind: 'debuff', name: 'River elemental resistance', effect: 'Standing in water grants fire resistance and reduces lightning resistance.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Taste of Thunder', effect: 'Thunder spread attacks target all players and apply magic vulnerability; overlap is dangerous and water magnifies the damage.', sources: [wiki, icy], lethal: true },
    { kind: 'cast', name: 'Taste of Fire', effect: 'Fire stack attacks target both healers and apply magic vulnerability; use two separated groups in water.', sources: [wiki, icy], lethal: true },
    { kind: 'arena', name: 'Layer — rain and flooded river', effect: 'Stormy rain makes the water inflict Dropsy and spawns repeated circle telegraphs.', sources: [wiki, icy] },
    { kind: 'add', name: 'Layer — Tempest Piece and Highlightning', effect: 'A cloud attacks a large area, moves and attacks again for three total hits; move away from its region using bridges.', sources: [wiki, icy], lethal: true },
    { kind: 'transition', name: 'Later repeats', effect: 'Mechanics repeat until Sugar Riot is defeated.', sources: [wiki, icy] },
  ] }],
};

