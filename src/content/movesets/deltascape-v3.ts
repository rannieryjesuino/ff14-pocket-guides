import type { Moveset } from '../moveset';

const researchedOn = '2026-12-04';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Deltascape_V3.0';
const escape = 'https://ffxiv.gamerescape.com/wiki/Deltascape_V3.0';
const guide = 'https://ffxiv.guide/sb/o3';
const data = 'https://ffxivguide.akurosia.org/sb/deltascape-v3-0.html';
const comfy = 'https://www.thecomfywizard.com/posts/omega-deltascape-guide-normal';
const cavendish = 'https://cavendishquests.wordpress.com/instances/raids/omega-normal/';

// Astri independently audited this inventory before any cards were written.
// Gamer Escape was accessible through indexed search text, not the page itself.
export const deltascapeV3Moveset: Moveset = {
  dutyId: 'deltascape-v3', difficulty: 'normal', researchedOn,
  sources: [
    { title: 'Console Games Wiki — Deltascape V3.0', url: wiki, supports: 'Normal phases, named add attacks, statuses and maze failure.', accessed: researchedOn },
    { title: 'Gamer Escape — Deltascape V3.0', url: escape, supports: 'Indexed Normal phase and ability descriptions.', accessed: researchedOn },
    { title: 'FFXIV Pocket Guide — Deltascape V3.0 Normal', url: guide, supports: 'Phase scripts, role and frog panels, variants and responses.', accessed: researchedOn },
    { title: 'A Kurosia — Deltascape V3.0 Normal', url: data, supports: 'Encounter-associated action and status names, without reliable mechanic attribution.', accessed: researchedOn },
    { title: 'The Comfy Wizard — Omega Deltascape Normal', url: comfy, supports: 'Concise role, add and maze responses.', accessed: researchedOn },
    { title: 'Cavendish Quests — Omega Normal', url: cavendish, supports: 'Independent audit comparison of Normal mechanics.', accessed: researchedOn },
  ],
  sourceGap: 'No footage or current-patch play verified; Gamer Escape was read from indexed search text. Sources disagree on the middle Soul Reaper count (five vs six), phase labels and panel-change cast name; exact placement and cast mapping require independent confirmation. Data-only Uplift, Holy Blur and Earthly Dance mappings are uncertain. Confirm late rotation, frog timing, maze failure, status names and whether a separate boss enrage exists.',
  audit: { on: researchedOn, by: 'Astri (independent session)', method: 'fresh-session', encounters: ['halicarnassus'], added: 1, notes: 'Compared Normal Pocket Guide, Console Games Wiki and Cavendish notes before cards. Added late Mindjack with Holy stack; footage and current patch not verified. Reaper counts, panel penalties and data-only action mappings remain uncertain.' },
  encounters: [{ encounterId: 'halicarnassus', entries: [
    { kind: 'cast', name: 'Ribbit', effect: 'Wide frontal cone transforms those hit into frogs; avoid except when frog panels require the transformation.', sources: [wiki, escape, guide], covers: 'ribbit' },
    { kind: 'debuff', name: 'Toad', effect: 'Transformation prevents normal actions; frog panels require it but role panels do not.', sources: [wiki, guide, data], covers: 'frogs' },
    { kind: 'cast', name: 'Spellblade Thunder III', effect: 'Line AoE aimed at a player; dodge sideways. A hit applies Paralysis and Vulnerability Up; healers can cleanse Paralysis.', sources: [wiki, escape, guide], covers: 'thunder' },
    { kind: 'cast', name: 'Spellblade Blizzard III', effect: 'Point-blank circle around boss; move out. A hit can inflict Deep Freeze and Vulnerability Up.', sources: [wiki, escape, guide], covers: 'blizzard' },
    { kind: 'cast', name: 'Spellblade Fire III', effect: 'Donut AoE; stand close to the boss or beyond its outer edge. A hit can inflict Burns and Vulnerability Up.', sources: [wiki, escape, guide], covers: 'fire' },
    { kind: 'cast', name: 'Spellblade Holy', effect: 'Can mark one player for shared damage while others receive spreads, or apply spreads to the whole party; respond to actual markers.', sources: [wiki, escape, guide], covers: 'holy' },
    { kind: 'cast', name: 'Holy Edge', effect: 'Marked players place individual circular AoEs away from others; in the later Reaper combination wait for their attack before spreading.', sources: [wiki, guide], covers: 'holy' },
    { kind: 'cast', name: 'Place Dark Token — four Reapers', effect: 'Summons four untargetable Soul Reapers at intercardinals; their circles leave the middle and outer edges safe.', sources: [wiki, guide], covers: 'reapers' },
    { kind: 'add', name: 'Soul Reapers', effect: 'Untargetable adds use circle or line attacks depending on formation.', sources: [wiki, escape, guide], covers: 'reapers' },
    { kind: 'cast', name: 'Cross Reaper', effect: 'Soul Reapers use point-blank circles; find gaps while handling any overlapping player markers.', sources: [wiki, guide], covers: 'reapers' },
    { kind: 'cast', name: 'The Queen’s Waltz — swords / Sword Dance', effect: 'Narrow cones target players from the boss; bait together and move clear. Hits knock players back according to the wiki.', sources: [wiki, escape, guide], covers: 'swords' },
    { kind: 'arena', name: 'The Playing Field — role panels', effect: 'Stand on the matching shield, cross or sword panel for tank, healer or DPS respectively when The Game resolves.', sources: [wiki, escape, guide], covers: 'roles' },
    { kind: 'cast', name: 'The Game', effect: 'Resolves the panel check; wrong or missing panel causes heavy damage and penalties. Sources disagree on the exact damage penalty name.', sources: [wiki, escape, comfy], covers: 'roles' },
    { kind: 'transition', name: 'Panel Swap — blue diagonal board', effect: 'Floor changes to dark tiles with a blue diagonal; later Waltz attacks threaten the dark tiles.', sources: [escape, guide, wiki], covers: 'board' },
    { kind: 'cast', name: 'The Queen’s Waltz — pillars / Earthly Dance', effect: 'Dark tiles erupt; remain on the blue diagonal. The wiki describes damage and knock-up.', sources: [wiki, escape, guide, data], covers: 'board' },
    { kind: 'cast', name: 'Place Token', effect: 'Summons a Great Dragon; a tank picks it up and faces it away while DPS defeat it.', sources: [wiki, escape, comfy], covers: 'dragon' },
    { kind: 'add', name: 'Great Dragon', effect: 'Targetable add with a dangerous frontal attack; tank away from the group and defeat it.', sources: [wiki, escape, guide], covers: 'dragon' },
    { kind: 'cast', name: 'Frost Breath', effect: 'Great Dragon frontal cleave; keep its facing away from the party.', sources: [wiki, escape], covers: 'dragon' },
    { kind: 'cast', name: 'Mindjack / Forced March', effect: 'Forward, backward, left or right march is relative to character facing. Orient to stay on blue tiles or move with the stack.', sources: [wiki, escape, guide], covers: 'march' },
    { kind: 'cast', name: 'Mindjack and Spellblade Holy stack', effect: 'The same march direction is applied while a player has the stack marker; align facing and move together to share the hit.', sources: [wiki, escape, guide], covers: 'march-stack' },
    { kind: 'cast', name: 'Place Dark Token — diagonal Reapers and Holy Edge', effect: 'Reapers cover parts of the blue-board layout while all players receive spreads; wait for their circles, then spread in safe areas. Sources differ on five versus six adds.', sources: [wiki, guide], covers: 'reapers' },
    { kind: 'transition', name: 'Aetherial Tear — sand maze', effect: 'Boss becomes untargetable and pulls players into a directional sand maze; follow currents and exits to the rift. Fast escape grants Haste and Damage Up; tank reacquires boss after enmity reset.', sources: [wiki, escape, guide], covers: 'maze' },
    { kind: 'arena', name: 'Maze meteor / timeout', effect: 'Players still in the maze when time expires are killed by a meteor, according to the wiki.', sources: [wiki], lethal: true, covers: 'maze' },
    { kind: 'transition', name: 'Return and late combinations', effect: 'After the maze, boss returns with role panels plus Ribbit, Mindjack plus stack, and later repeated mechanics. Exact repeat order is not verified.', sources: [wiki, escape, guide] },
    { kind: 'cast', name: 'Place Dark Token — edge Reapers / Gusting Gouge', effect: 'Reapers along the edge project lines leaving one safe tile; Blizzard can overlap.', sources: [wiki, escape, guide], covers: 'edge' },
    { kind: 'arena', name: 'The Playing Field — frog panels', effect: 'Get hit by Ribbit and stand on a frog panel when The Game resolves; avoid the transformation when role panels appear.', sources: [wiki, escape, guide], covers: 'frogs' },
    { kind: 'cast', name: 'Dimensional Wave', effect: 'Party-wide damage; heal the group.', sources: [wiki, escape, guide], covers: 'wave' },
    { kind: 'debuff', name: 'Vulnerability Up, Paralysis, Deep Freeze and Burns', effect: 'Avoidable attacks apply damage vulnerability and element-specific hindrances; Paralysis is described as dispellable.', sources: [wiki, escape, data] },
    { kind: 'debuff', name: 'Panel failure penalty', effect: 'The wiki reports Damage Down and Vulnerability Up; Gamer Escape instead says suppuration. Confirm exact current effect.', sources: [wiki, escape, data] },
    { kind: 'cast', name: 'Uplift (unmapped)', effect: 'Listed in the Normal encounter action data; its actual visual and mechanic mapping are not established by this source.', sources: [data] },
    { kind: 'cast', name: 'Holy Blur (unmapped)', effect: 'Listed in the Normal encounter action data; relation to the Holy stack or other damage is unverified.', sources: [data] },
  ] }],
};
