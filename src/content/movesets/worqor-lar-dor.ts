import type { Moveset } from '../moveset';

const researchedOn = '2026-12-07';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Worqor_Lar_Dor';
const icy = 'https://www.icy-veins.com/ffxiv/worqor-lar-dor-trial-guide';
const thonky = 'https://www.thonky.com/final-fantasy-xiv/duties/worqor-lar-dor';
const gamerescape = 'https://gamerescape.com/2024/07/09/ffxiv-dawntrail-guide-level-93-trial/';

// Inventory checkpoint: no cards have been authored yet.
export const worqorLarDorMoveset: Moveset = {
  dutyId: 'worqor-lar-dor',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: 'Lodestone — Worqor Lar Dor', url: 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/2fc80be63e2/', supports: 'Official duty name, level and party requirements.', accessed: researchedOn },
    { title: 'FFXIV Online Wiki — Worqor Lar Dor', url: wiki, supports: 'Normal encounter mechanics and repeated phase combinations.', accessed: researchedOn },
    { title: 'Icy Veins — Worqor Lar Dor', url: icy, supports: 'Normal phase mechanics, adds and wipe condition.', accessed: researchedOn },
    { title: 'Thonky — Worqor Lar Dor', url: thonky, supports: 'Independent Normal mechanic descriptions and player responses.', accessed: researchedOn },
    { title: 'Gamer Escape — Level 93 Trial', url: gamerescape, supports: 'Normal encounter phases, ice blocks and later feather variation.', accessed: researchedOn },
  ],
  sourceGap: 'The listed guides differ on Blighted Bolt targeting, beacon names, and Eruption target count; verify with Normal footage before diagrams. Exact enrage outside the beacon gauge and all damage thresholds are unverified.',
  audit: { on: '2026-12-07', by: 'Codex independent audit subagent /root/blind_audit', method: 'subagent', encounters: ['valigarmanda'], added: 0, notes: 'Six-feather repeat, targetable ice block and Ruin Foretold initial damage/untargetability not confirmed by audit sources; no omissions questioned; no firsthand gameplay observation.' },
  encounters: [{ encounterId: 'valigarmanda', entries: [
    { name: 'Deadly arena edge', kind: 'arena', effect: 'Players can fall from the elevated platform.', sources: [wiki, icy], lethal: true, covers: 'open-edge' },
    { name: 'Strangling Coil', kind: 'cast', effect: 'A spinning wind tell precedes a donut attack; the middle is safe.', sources: [wiki, icy, thonky] },
    { name: 'Slithering Strike', kind: 'cast', effect: 'Raised claws precede a large close-range attack.', sources: [wiki, icy, thonky] },
    { name: 'Susurrant Breath', kind: 'cast', effect: 'Energy gathers in the open beak before a wide cone; the north corners are safe.', sources: [wiki, thonky] },
    { name: 'Trauma and Concussion', kind: 'debuff', effect: 'Avoidable attacks apply Trauma and damage over time; two Trauma stacks cause a cleansable incapacitation.', sources: [wiki, icy] },
    { name: 'Ice Talon', kind: 'cast', effect: 'Both tanks receive area tankbusters that apply Frostbite.', sources: [wiki, thonky] },
    { name: 'Skyruin', kind: 'transition', effect: 'Party damage and elemental damage over time accompany a change to the ice or thunder arena.', sources: [wiki, icy, thonky] },
    { name: 'Levitation tiles', kind: 'arena', effect: 'Glowing tiles in the thunder arena grant Levitation while occupied.', sources: [wiki, thonky] },
    { name: 'Thunderous Breath', kind: 'cast', effect: 'Arena-wide attack avoided by standing on a Levitation tile.', sources: [wiki, icy, thonky], covers: 'elemental-breath' },
    { name: 'Hail of Feathers', kind: 'cast', effect: 'Feathers land and deal party-wide damage; four appear initially and six in a later repeat.', sources: [wiki, icy, gamerescape] },
    { name: 'Blighted Bolt', kind: 'cast', effect: 'Feathers explode and player-targeted circles resolve; sources differ on which players are targeted.', sources: [wiki, icy, thonky] },
    { name: 'Arcane Lightning', kind: 'cast', effect: 'Thunder spheres fire parallel lines across the arena, leaving a gap.', sources: [wiki, icy, thonky] },
    { name: 'Arcane Sphere', kind: 'add', effect: 'Untargetable elemental spheres telegraph thunder lines or radial ice lines.', sources: [wiki, icy] },
    { name: 'Disaster Zone', kind: 'transition', effect: 'Party-wide damage ends the elemental phase and restores the arena.', sources: [wiki, icy] },
    { name: 'Rumbling Avalanche', kind: 'cast', effect: 'Arrows indicate an incoming side lane avalanche that knocks back players hit.', sources: [wiki, icy, thonky], covers: 'ice-patterns' },
    { name: 'Freezing Dust', kind: 'cast', effect: 'Players must keep moving through the Freezing Up countdown or become frozen.', sources: [wiki, icy, thonky], covers: 'ice-patterns' },
    { name: 'Freezing Up and Deep Freeze', kind: 'debuff', effect: 'The countdown penalizes standing still with an incapacitating freeze.', sources: [wiki, thonky] },
    { name: 'Ice block', kind: 'add', effect: 'A frozen player can be trapped in a targetable block that other players must break.', sources: [gamerescape] },
    { name: 'Arcane Chilling Cataclysm', kind: 'cast', effect: 'Two ice spheres simultaneously fire radial lines; find a gap in both patterns.', sources: [wiki, thonky] },
    { name: 'Ruinfall', kind: 'cast', effect: 'Both tanks soak the central tower while the party handles a north-origin knockback and southern circles.', sources: [wiki, icy, thonky], lethal: true, covers: 'ruinfall' },
    { name: 'Ruin Foretold', kind: 'transition', effect: 'Party-wide damage precedes the boss becoming untargetable and summoning beacons as Ruinous Power rises.', sources: [wiki, icy, gamerescape] },
    { name: 'Flame-kissed Beacon', kind: 'add', effect: 'One of three immobile beacons to destroy before the gauge fills.', sources: [wiki] },
    { name: 'Thunderous Beacon', kind: 'add', effect: 'One of three beacons to destroy before the gauge fills.', sources: [wiki, icy] },
    { name: 'Glacial Beacon', kind: 'add', effect: 'One of three immobile beacons to destroy before the gauge fills.', sources: [wiki] },
    { name: 'Ruinous Power', kind: 'enrage', effect: 'Failure to destroy the beacons before the gauge reaches full wipes the party.', sources: [wiki, icy], lethal: true, covers: 'beacons' },
    { name: 'Beacon-phase alternating cones', kind: 'cast', effect: 'Alternating telegraphed cones leave changing safe lanes during the beacon phase.', sources: [wiki, thonky] },
    { name: 'Calamitous Cry', kind: 'cast', effect: 'A line stack targets players while the party navigates beacon-phase cones.', sources: [wiki, icy, thonky], covers: 'beacons' },
    { name: 'Tulidisaster', kind: 'cast', effect: 'Three party-wide hits end the beacon sequence; failure to destroy adds causes a wipe.', sources: [wiki, icy, thonky], lethal: true },
    { name: 'Perpetual Conflagration', kind: 'debuff', effect: 'After the intermission, the party takes damage over time and increased damage for the rest of the fight.', sources: [wiki, icy] },
    { name: 'Eruption', kind: 'cast', effect: 'Repeated ground circles follow targeted players after the intermission.', sources: [wiki, icy, thonky] },
    { name: 'Repeated elemental phases', kind: 'transition', effect: 'Thunder and ice return with overlapping spheres, breath, avalanche and freezing mechanics before the fight repeats.', sources: [wiki, icy] },
  ] }],
};
