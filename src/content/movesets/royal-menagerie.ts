import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/The_Royal_Menagerie';
const thonky = 'https://www.thonky.com/final-fantasy-xiv/duties/the-royal-menagerie';
const pocket = 'https://ffxiv.guide/sb/shinryu';
const record = 'https://ffxivguide.akurosia.org/sb/the-royal-menagerie.html';

export const royalMenagerieMoveset: Moveset = {
  dutyId: 'royal-menagerie', difficulty: 'normal', researchedOn,
  sources: [
    { title: 'FFXIV Online Wiki — story trial', url: wiki, accessed: researchedOn, supports: 'Gauge, elemental attacks, wing attacks, add waves and platform damage.' },
    { title: 'Thonky — The Royal Menagerie', url: thonky, accessed: researchedOn, supports: 'Normal-mode tells and player responses across the three stages.' },
    { title: 'FFXIV Pocket Guide — level 70 story trial', url: pocket, accessed: researchedOn, supports: 'Shared tank hits, egg landings, add Fireball, breakable grid and tail priority.' },
    { title: 'Akurosia — The Royal Airship Landing, duty 387', url: record, accessed: researchedOn, supports: 'Enemy and action names. Includes data without independently established player-facing behavior.' },
  ],
  audit: {
    on: '2026-12-03', by: 'ValerIA', method: 'maintainer', encounters: ['shinryu'], added: 0,
    notes: 'Delegated independent manual inventory audit of d5d0584 before cards. Corrected evidence for existing entries including Akh Morn, Fireball, cocoon landings, the center tile, elemental responses and tail targeting.',
  },
  sourceGap: 'No in-game patch verification. Exact late rotation, tail targeting, tank target selection and several data-only action mappings remain unresolved. No separate Normal hard enrage established.',
  encounters: [{ encounterId: 'shinryu', entries: [
    { kind: 'arena', name: "Platform edges", effect: "Falling from the arena kills the player.", sources: [wiki], lethal: true, covers: 'wave' },
    { kind: 'arena', name: "Corrupted Aether", effect: "A full gauge signals an elemental attack. Read the cast and the arena tell.", sources: [wiki, thonky], covers: 'water' },
    { kind: 'cast', name: "Tidal Wave", effect: "Start close to the waterspout so the push away from it lands on the platform.", sources: [wiki, thonky, record], lethal: true, covers: 'wave' },
    { kind: 'arena', name: "Water pools", effect: "Water grants fire protection but increases lightning vulnerability. Use the cast name to decide where to stand.", sources: [wiki, thonky, record], covers: 'water' },
    { kind: 'cast', name: "Hellfire", effect: "Stand in water if available for the fire raidwide.", sources: [wiki, thonky, record], covers: 'water' },
    { kind: 'cast', name: "Judgment Bolt", effect: "Leave water before the lightning raidwide lands.", sources: [wiki, thonky, record], covers: 'water' },
    { kind: 'cast', name: "Hypernova", effect: "Gather on the stack marker to share damage.", sources: [thonky, record], covers: 'nova' },
    { kind: 'cast', name: "Akh Morn", effect: "Share the repeated tank hits and sustain healing until the sequence ends. Keep the party clear. Exact targeting descriptions differ.", sources: [wiki, thonky, record, pocket], covers: 'morn' },
    { kind: 'add', name: "Left Wing / Right Wing", effect: "The untargetable wings attack tanks and telegraph ice or lightning attacks.", sources: [wiki, record] },
    { kind: 'cast', name: "Spikesicle / Summon Icicle / Icicle Impact", effect: "Icicles cross the platform in successive lanes. Watch the next line before moving again.", sources: [wiki, thonky, record], covers: 'icicles' },
    { kind: 'cast', name: "Ice Storm", effect: "Ice damage hits the party.", sources: [wiki, thonky, record], covers: 'storm' },
    { kind: 'cast', name: "Earth Breath", effect: "Two marked players aim cones from Shinryu. Bait them away from allies and leave the telegraphed cones.", sources: [wiki, thonky], covers: 'breath' },
    { kind: 'transition', name: "Cocoon waves", effect: "Shinryu withdraws. Move away from the proximity markers and kill the dragons that hatch.", sources: [wiki, thonky], covers: 'eggs' },
    { kind: 'arena', name: "Cocoon / Massive Cocoon / Meteor Impact", effect: "Keep distance from each landing site, including four proximity landings in the third wave.", sources: [wiki, thonky, record], covers: 'eggs' },
    { kind: 'add', name: "Ginryu / Hakkinryu", effect: "Pick up the hatching dragons and defeat them before the transition.", sources: [wiki, thonky, record], covers: 'eggs' },
    { kind: 'cast', name: "Death Sentence", effect: "The large Hakkinryu strikes its tank hard. Establish enmity and keep that tank healthy.", sources: [wiki, record], covers: 'eggs' },
    { kind: 'cast', name: "Protostar", effect: "Party-wide damage follows the adds. Recover before the transition.", sources: [thonky, record], covers: 'escape' },
    { kind: 'transition', name: "Fetters / Active Time Maneuver", effect: "When chained, repeatedly press inputs to fill the gauge before time expires.", sources: [wiki, thonky], lethal: true, covers: 'escape' },
    { kind: 'cast', name: "Gyre Charge", effect: "After the transition, find an unmarked corner outside the broad charge lane.", sources: [wiki, thonky, record], lethal: true, covers: 'charge' },
    { kind: 'arena', name: "Breakable platforms", effect: "The final arena has nine tiles. The grey center tile cannot break, but Dragonfist still hits it. Watch for damaged tiles and holes when planning movement.", sources: [wiki, thonky], lethal: true, covers: 'tail' },
    { kind: 'cast', name: "Tail Slap", effect: "Leave the indicated lane. Hits damage outer tiles, and a damaged tile can break under the next strike.", sources: [wiki, thonky, record], lethal: true, covers: 'tail' },
    { kind: 'add', name: "Tail", effect: "Switch to the exposed tail after the slam and return to Shinryu when it disappears.", sources: [wiki, thonky, record], covers: 'tail' },
    { kind: 'debuff', name: "Burning Chains", effect: "The linked pair separates across intact floor to break the damaging tether.", sources: [wiki, thonky, record], covers: 'chains' },
    { kind: 'cast', name: "Levinbolt", effect: "Separate purple markers so lightning hits do not overlap other players.", sources: [wiki, thonky, record], covers: 'lightning' },
    { kind: 'cast', name: "Dragonfist", effect: "Leave the marked circle in the center.", sources: [wiki, thonky, record], covers: 'fist' },
    { kind: 'cast', name: "Diamond Dust / Thin Ice", effect: "Stop moving on the frozen floor to avoid sliding into a hole or over the edge.", sources: [wiki, thonky, record], lethal: true, covers: 'ice' },
    { kind: 'cast', name: "Earthen Fury", effect: "Raidwide damage can coincide with a platform being damaged or destroyed. Recheck the floor.", sources: [wiki, thonky], covers: 'earth' },
    { kind: 'cast', name: "Aerial Blast / Eye of the Storm", effect: "Keep moving toward the central whirlwind between knockbacks to stay on intact tiles.", sources: [wiki, thonky, record], lethal: true, covers: 'wind' },
    { kind: 'cast', name: "Akh Rhai", effect: "The wiki describes a stationary pulsing beam in the final phase. Its association with this recorded action and its targeting and timing need corroboration.", sources: [wiki, record] },
    { kind: 'debuff', name: "Green target marker", effect: "A late marker is reported near Tail Slap. Its targeting rule is unconfirmed.", sources: [wiki] },
    { kind: 'cast', name: "Attack", effect: "Listed in the Normal duty record. Distinct tell, phase or player response needs corroboration.", sources: [record] },
    { kind: 'cast', name: "Blazing Trail", effect: "Listed in the Normal duty record. Distinct tell, phase or player response needs corroboration.", sources: [record] },
    { kind: 'cast', name: "Collapse", effect: "Listed in the Normal duty record. Distinct tell, phase or player response needs corroboration.", sources: [record] },
    { kind: 'cast', name: "Dark Matter", effect: "Listed in the Normal duty record. Distinct tell, phase or player response needs corroboration.", sources: [record] },
    { kind: 'cast', name: "Fireball", effect: "Spawned dragons use Fireball during the add waves. Avoid the marked area when telegraphed. Exact geometry is unverified.", sources: [record, pocket], covers: 'eggs' },
    { kind: 'cast', name: "Spiked Tail", effect: "Listed in the Normal duty record. Distinct tell, phase or player response needs corroboration.", sources: [record] },
    { kind: 'cast', name: "Super Cyclone", effect: "Listed in the Normal duty record. Distinct tell, phase or player response needs corroboration.", sources: [record] },
    { kind: 'add', name: "Barrels of Firesand", effect: "Listed in the Normal duty record. Distinct tell, phase or player response needs corroboration.", sources: [record] },
    { kind: 'cast', name: "Unknown_1F8A / 1F91 / 1F92 / 1F94 / 1FCE / 1FCF / 2128 / 2142", effect: "Listed in the Normal duty record. Distinct tell, phase or player response needs corroboration.", sources: [record] },
    { kind: 'debuff', name: "Affixed / Down for the Count / Burns / Paralysis / Vulnerability Up / Poison / Suppuration", effect: "Listed in the Normal duty record. Distinct tell, phase or player response needs corroboration.", sources: [record] },
  ] }],
};
