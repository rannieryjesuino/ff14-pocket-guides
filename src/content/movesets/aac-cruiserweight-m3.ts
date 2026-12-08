import type { Moveset } from '../moveset';

const researchedOn = '2026-12-08';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/AAC_Cruiserweight_M3';
const icy = 'https://www.icy-veins.com/ffxiv/aac-cruiserweight-m3-normal-raid-guide';

// Inventory and independent audit precede guide cards.
export const aacCruiserweightM3Moveset: Moveset = {
  dutyId: 'aac-cruiserweight-m3', difficulty: 'normal', researchedOn,
  sources: [
    { title: 'Eorzea Database — AAC Cruiserweight M3', url: 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/9f10feac1d7/', supports: 'Official Normal duty requirements and party composition.', accessed: researchedOn },
    { title: 'FFXIV Community Wiki — AAC Cruiserweight M3', url: wiki, supports: 'Normal encounter phases and mechanics.', accessed: researchedOn },
    { title: 'Icy Veins — AAC Cruiserweight M3 Normal', url: icy, supports: 'Independent Normal phase walkthrough and response.', accessed: researchedOn },
  ],
  sourceGap: 'No live or combat-log verification; exact AoE dimensions, all random variants and a Normal enrage are not established. Sources differ on Pulp Smash target and describe Quarry Swamp differently; use line of sight, not a look-away instruction.',
  audit: { on: '2026-12-08', by: 'Codex GPT-6.1 Terra m2 blind-audit subagent', method: 'subagent', encounters: ['brute-abombinator'], added: 1, notes: 'Independent Normal-source research preceded comparison; counts for Winding Wildwinds and petrified adds rely on wiki. No live verification.' },
  encounters: [{ encounterId: 'brute-abombinator', entries: [
    { kind: 'arena', name: 'Arena edges and fire', effect: 'Players can fall from the first two platforms; the final arena has a damaging fire boundary.', sources: [wiki, icy], lethal: true },
    { kind: 'debuff', name: 'Vulnerability Up', effect: 'Avoidable attacks apply vulnerability stacks.', sources: [wiki] },
    { kind: 'cast', name: 'Brutal Impact', effect: 'Multi-hit physical raidwide, with more hits in later phases.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Stoneringer: The Bludgeoning', effect: 'The club signals a stored point-blank attack for Brutish Swing.', sources: [wiki, icy], covers: 'club' },
    { kind: 'cast', name: 'Stoneringer: The Stabbing', effect: 'The sword signals a stored donut attack for Brutish Swing.', sources: [wiki, icy], covers: 'sword' },
    { kind: 'cast', name: 'Brutish Swing', effect: 'Resolves the stored weapon attack; in the opening phase an off-tank shared tankbuster follows.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Brutal Smash', effect: 'The marked off-tank shares a physical tankbuster with the other tank after the opening Swing.', sources: [wiki] },
    { kind: 'cast', name: 'Spore Sac and Pollen', effect: 'Four circle telegraphs and extending vines generate more circles before adds appear.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Pulp Smash', effect: 'A marked stack is followed by a circle at its location and radiating conal attacks.', sources: [wiki, icy] },
    { kind: 'add', name: 'Blooming Abominations', effect: 'Four adds emerge; defeat or interrupt them and use the bodies as cover.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Crossing Crosswinds', effect: 'Three adds cast interruptible cross-shaped attacks.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Winding Wildwinds', effect: 'One add casts an interruptible donut attack.', sources: [wiki] },
    { kind: 'cast', name: 'Quarry Swamp and Stone Curse', effect: 'Hide behind an add or corpse from the boss; a hit petrifies and subsequent damage is lethal.', sources: [wiki, icy], lethal: true },
    { kind: 'cast', name: 'Explosion', effect: 'Three edge proximity attacks resolve sequentially in a triangle; stay far from each.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Neo Bombarian Special', effect: 'Raidwide and outward knockback; position at the north edge to reach the next platform.', sources: [wiki, icy], lethal: true },
    { kind: 'transition', name: 'Pillar tether and relocation', effect: 'On the second platform the boss tethers a pillar and jumps to it before resolving the weapon attack.', sources: [wiki, icy] },
    { kind: 'debuff', name: 'Directional Disregard', effect: 'While attached to a pillar, the boss has an enlarged hitbox and is omnidirectional.', sources: [wiki] },
    { kind: 'cast', name: 'Glower Power', effect: 'A frontal line attack coincides with marked individual lightning circles.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Abominable Blink', effect: 'A tank receives a flare proximity marker and moves away from the party.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Revenge of the Vines', effect: 'Magical raidwide damage, including instant uses in combinations.', sources: [wiki] },
    { kind: 'cast', name: 'Sporesplosion', effect: 'Three sets of circle AoEs appear as the boss tethers a pillar for its stored Swing.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Powerslam', effect: 'Physical raidwide destroys the platform and drops the party into the final arena.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Stoneringer 2: Stoneringers', effect: 'Both weapons appear; the glowing weapon indicates the first attack and the remaining weapon the next.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Lashing Lariat', effect: 'A raised or glowing arm indicates the side of a large cleave as the boss travels across the arena.', sources: [wiki, icy], covers: 'lariat' },
    { kind: 'cast', name: 'Slaminator', effect: 'A marked tower appears in the middle and the party shares its damage.', sources: [wiki, icy], covers: 'slaminator' },
    { kind: 'transition', name: 'Final phase combinations and repeat', effect: 'Weapon, wall, lariat, adds, line/spreads, tower and Quarry Swamp recur in combinations until defeat.', sources: [wiki, icy] },
  ] }],
};
