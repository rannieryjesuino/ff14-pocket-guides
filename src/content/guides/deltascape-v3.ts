import { FULL_PARTY, cluster, frontalCone, inOrOut, lineAt, players, raidwide, ring } from '../../diagram/templates';
import type { DiagramDef, Vec } from '../../diagram/types';
import type { Guide } from '../types';
import { deltascapeV3Moveset } from '../movesets/deltascape-v3';
import { withVisuals } from './shared';

const arena = { shape: 'square' as const };
const guide: Guide = {
  dutyId: 'deltascape-v3', difficulty: 'normal',
  encounters: [{ id: 'halicarnassus', name: 'Halicarnassus', coverage: { summary: 'partial', detailed: 'partial' },
    overview: 'Read the floor panels and markers. Avoid Ribbit for role panels, but take it deliberately for frog panels.',
    mechanics: [
      { id: 'maze', name: 'Aetherial Tear — escape', tell: 'The boss pulls the party into a sand maze.', categories: ['arena'], severity: 'lethal', summary: true, action: 'Follow the directional currents and reachable exits to the rift before the meteor lands.', consequence: 'Players still in the maze when time expires are killed.', details: ['Fast escape can grant Haste and Damage Up.', 'After returning, the tank reacquires the boss; enmity resets.'], roles: { tank: 'Reacquire the boss after returning.' } },
      { id: 'roles', name: 'The Playing Field — role panels', tell: 'The center panels display shields, crosses and swords.', categories: ['arena'], severity: 'high', summary: true, action: 'Stand on the panel matching your role: shield for tank, cross for healer, sword for DPS.', details: ['When Ribbit follows the role panels, dodge its cone before The Game resolves.'] },
      { id: 'frogs', name: 'The Playing Field — frog panels', tell: 'The center panels show frogs and Ribbit follows.', categories: ['arena', 'debuff'], severity: 'high', summary: true, action: 'Get hit by Ribbit to become a frog, then stand on a frog panel before The Game.', consequence: 'The wrong form or panel fails the check.' },
      { id: 'ribbit', name: 'Ribbit', tell: 'Halicarnassus turns toward a player for a wide frontal cone.', categories: ['cone', 'debuff'], severity: 'high', summary: true, action: 'Move behind or out of the cone, except when frog panels require you to take it.', consequence: 'A hit transforms you and prevents normal actions.' },
      { id: 'holy', name: 'Spellblade Holy / Holy Edge', tell: 'A shared stack marker and separate spread markers appear.', categories: ['stack', 'spread'], severity: 'high', summary: true, action: 'Unmarked players gather on the stack marker; spread-marked players stay clear of it and each other.', details: ['A later version marks everyone for individual spreads.'] },
      { id: 'thunder', name: 'Spellblade Thunder III', tell: 'A long line targets a player.', categories: ['line', 'debuff'], severity: 'high', summary: true, action: 'Sidestep out of the line.', roles: { healer: 'Cleanse Paralysis if a player is hit.' } },
      { id: 'blizzard', name: 'Spellblade Blizzard III', tell: 'A circle forms around the boss.', categories: ['aoe'], severity: 'high', summary: true, action: 'Move out of the circle.', consequence: 'A hit can freeze you.' },
      { id: 'fire', name: 'Spellblade Fire III', tell: 'A large donut forms around the boss.', categories: ['donut'], severity: 'high', summary: true, action: 'Move close to the boss or outside the donut.', consequence: 'A hit can apply a burn.' },
      { id: 'reapers', name: 'Place Dark Token — circles', tell: 'Soul Reapers appear and prepare circular attacks.', categories: ['adds', 'aoe'], severity: 'high', summary: true, action: 'Find a gap between their circles. In the diagonal pattern, wait for the circles to resolve, then spread individual markers in safe space.', details: ['The initial pattern can overlap narrow Queen’s Waltz cones.', 'The diagonal example is representative; read the live safe areas.'] },
      { id: 'edge', name: 'Place Dark Token — edge lines', tell: 'Soul Reapers line the arena edge and project lines across it.', categories: ['adds', 'line'], severity: 'high', summary: true, action: 'Find the tile without a line, and check for the overlapping Blizzard circle.', details: ['Do not assume a fixed safe tile.'] },
      { id: 'swords', name: 'The Queen’s Waltz — swords', tell: 'Narrow cones target the party from the boss.', categories: ['cone', 'aoe'], severity: 'high', summary: true, action: 'Bait the cones together, then move clear.', consequence: 'Being hit can knock you back.' },
      { id: 'board', name: 'Panel Swap / The Queen’s Waltz', tell: 'The board changes to dark panels crossed by a blue diagonal.', categories: ['arena', 'aoe'], severity: 'high', summary: true, action: 'Stay on blue panels when the dark panels erupt.', details: ['When Mindjack is cast, orient your character so the indicated relative march keeps you on blue.'] },
      { id: 'march', name: 'Mindjack — blue board', tell: 'Mindjack names a direction relative to your character’s facing.', categories: ['debuff', 'arena'], severity: 'high', summary: true, action: 'Face so the forced march carries you along the blue panels, not onto dark tiles.', details: ['Forward, backward, left and right are relative to your facing.'] },
      { id: 'march-stack', name: 'Mindjack / Spellblade Holy stack', tell: 'The party receives the same march direction while a stack marker appears.', categories: ['stack', 'debuff'], severity: 'high', summary: true, action: 'Gather, align facing and move together so the party stays with the marked player.', details: ['This late stack combination differs from navigating the blue board alone.'] },
      { id: 'dragon', name: 'Place Token / Great Dragon', tell: 'A Great Dragon appears.', categories: ['adds', 'cleave'], severity: 'high', summary: true, action: 'Tank the dragon facing away from the party and defeat it.', roles: { tank: 'Pick up the dragon and turn its Frost Breath away.', dps: 'Defeat the dragon.' } },
      { id: 'wave', name: 'Dimensional Wave', tell: 'Unavoidable party-wide damage.', categories: ['raidwide'], severity: 'moderate', summary: true, action: 'Heal the party after the hit.', roles: { healer: 'Restore the party.' } },
    ],
    phases: [{ id: 'fight', name: 'Encounter', order: 'variable', sequence: [{ note: 'The post-maze order and repetitions are not independently verified.' }, { mechanic: 'roles' }, { mechanic: 'board' }, { mechanic: 'dragon' }, { mechanic: 'maze' }, { mechanic: 'march-stack' }, { mechanic: 'frogs' }] }],
  }],
  sources: deltascapeV3Moveset.sources,
  validation: { status: 'approved', reviewedBy: 'Astri', aiAssisted: true, patchVerified: null, researchedOn: '2026-12-04', notes: 'Astri independently audited the Normal inventory before cards. Footage and current patch not verified; penalty names, unmapped actions and late order remain gaps.' },
};

// The following positions and sizes illustrate the response, not measured geometry.
const placements = (start: Vec[], end: Vec[]) => Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [start[i]!, end[i]!]]));
const boss = { kind: 'boss' as const, id: 'boss', pos: [0, 0] as Vec };
const roleEnd: Vec[] = [[-20, -7], [-20, 1], [20, -7], [20, 1], [-20, 19], [-13, 19], [13, 19], [20, 19]];
const panels: DiagramDef = {
  arena, steps: [{ caption: 'The Playing Field: identify role panels' }, { caption: 'Stand on the panel matching your role' }],
  entities: [boss, ...players(FULL_PARTY, placements(ring(8, 38), roleEnd)),
    ...([['T', [-17, -4]], ['H', [17, -4]], ['D', [-17, 20]], ['D2', [17, 20]]] as [string, Vec][]).map(([id, pos]) => ({ kind: 'add' as const, id, label: id === 'D2' ? 'D' : id, pos, size: 3 }))],
  effects: ([[-17, -4], [17, -4], [-17, 20], [17, 20]] as Vec[]).map((at) => ({ kind: 'circle' as const, at, r: 9, tone: 'safe' as const })), keyStep: 1,
  alt: 'Stand on a shield panel as tank, cross as healer, or sword as DPS. Avoid Ribbit when role panels are displayed.', note: 'T, H and D label panels, not enemies; layout illustrative.',
};
const frogPositions = cluster(8, [0, 18], 8);
const frogs: DiagramDef = {
  arena, steps: [{ caption: 'Frog panels: take the Ribbit cone' }, { caption: 'As frogs, stand on a frog panel' }],
  entities: [{ ...boss, facing: 180 }, ...players(FULL_PARTY, placements(frogPositions, frogPositions)), { kind: 'add', id: 'frog', label: 'Frog', pos: [0, 18], size: 3 }],
  effects: [{ kind: 'cone', at: 'boss', dir: 180, angle: 165, r: 42, tone: 'warn', resolve: 0, steps: [0, 0] }, { kind: 'circle', at: [0, 18], r: 14, tone: 'safe', steps: [1, 1] }], keyStep: 1,
  alt: 'When frog panels appear, take Ribbit to become a frog and stand on a frog panel before The Game.', note: 'Frog label denotes a panel; positions illustrative.',
};
const ribbit: DiagramDef = {
  arena, steps: [{ caption: 'Ribbit: wide cone toward a player' }, { caption: 'Avoid the cone unless frog panels require it' }],
  entities: [{ ...boss, facing: 0 }, ...players(FULL_PARTY, placements(ring(8, 18), ring(8, 13, 0, [0, 26])))],
  effects: [{ kind: 'cone', at: 'boss', dir: 0, angle: 165, r: 45, tone: 'danger', resolve: 1 }], keyStep: 1,
  alt: 'Move out of Ribbit’s wide cone unless frog panels require you to be transformed.', note: 'Cone and positions schematic.',
};
const holyStart = ring(8, 20);
const holyEnd: Vec[] = [[-5, 23], [0, 26], [5, 23], [0, 18], [-5, 18], [5, 18], [-33, -23], [33, -23]];
const holy: DiagramDef = {
  arena, steps: [{ caption: 'Spellblade Holy: stack and spreads appear' }, { caption: 'Stack together; spread markers stay apart' }],
  entities: [boss, ...players(FULL_PARTY, placements(holyStart, holyEnd))],
  effects: [{ kind: 'marker', marker: 'stack', on: 'h1', r: 9, resolve: 1 }, { kind: 'marker', marker: 'spread', on: 'd3', r: 7, resolve: 1 }, { kind: 'marker', marker: 'spread', on: 'd4', r: 7, resolve: 1 }], keyStep: 1,
  alt: 'Unmarked players join the stack marker; the two spread-marked players stay away from the stack and each other.', note: 'Target assignments and radii illustrative.',
};
const reapers: DiagramDef = {
  arena, steps: [{ caption: 'Soul Reapers telegraph circles' }, { caption: 'Wait in gaps, then spread marked circles' }],
  entities: [boss, { kind: 'add', id: 'a', label: 'R', pos: [-23, -23] }, { kind: 'add', id: 'b', label: 'R', pos: [23, 23] },
    ...players(FULL_PARTY, placements([[-35, 12], [-28, 15], [-20, 18], [-12, 21], [12, -21], [20, -18], [28, -15], [35, -12]], [[-40, 10], [-32, 18], [-24, 26], [-16, 34], [16, -34], [24, -26], [32, -18], [40, -10]]))],
  effects: [{ kind: 'circle', at: 'a', r: 19, tone: 'danger', resolve: 0, steps: [0, 0] }, { kind: 'circle', at: 'b', r: 19, tone: 'danger', resolve: 0, steps: [0, 0] }, ...FULL_PARTY.map((m) => ({ kind: 'marker' as const, marker: 'spread' as const, on: m.id, r: 4, resolve: 1, steps: [0, 1] as [number, number] }))], keyStep: 1,
  alt: 'Find a safe gap between Reaper circles. When all players are marked, wait for the Reaper attacks, then spread the individual circles in safe space.', note: 'Representative hazards and positions only; actual add count and safe gaps vary.',
};
const edge: DiagramDef = {
  arena, steps: [{ caption: 'Edge Reapers project lines; Blizzard overlaps' }, { caption: 'Use the open tile outside Blizzard' }],
  entities: [boss, ...([[-30, -46], [-10, -46], [10, -46]] as Vec[]).map((pos, i) => ({ kind: 'add' as const, id: `r${i}`, label: 'R', pos })),
    ...players(FULL_PARTY, placements(ring(8, 20), [[30, -35], [38, -35], [30, -27], [38, -27], [30, -19], [38, -19], [30, -11], [38, -11]]))],
  effects: [...[0, 1, 2].map((i) => ({ kind: 'line' as const, from: `r${i}`, dir: 180, width: 16, length: 92, tone: 'danger' as const, resolve: 1 })), { kind: 'circle', at: [0, 0], r: 17, tone: 'danger', resolve: 1 }], keyStep: 1,
  alt: 'Read the edge Reaper lines and find an open tile while also staying outside the overlapping Blizzard circle.', note: 'Representative lines, gap and circle size; read the live pattern.',
};
const boardEnd = [[-34, -34], [-25, -25], [-16, -16], [-7, -7], [7, 7], [16, 16], [25, 25], [34, 34]] as Vec[];
const board: DiagramDef = {
  arena, steps: [{ caption: 'Panel Swap: identify the blue diagonal' }, { caption: 'Stand on blue as dark panels erupt' }],
  entities: [boss, ...players(FULL_PARTY, placements(ring(8, 32), boardEnd))],
  effects: [{ kind: 'line', from: [-48, -48], dir: 135, width: 20, length: 136, tone: 'safe' }], keyStep: 1,
  alt: 'The Queen’s Waltz erupts on dark panels. Stand on the blue diagonal.', note: 'Green band represents blue safe panels; orientation schematic.',
};
const march: DiagramDef = {
  ...board, steps: [{ caption: 'Mindjack: read the relative march direction' }, { caption: 'Face so the march stays on blue panels' }],
  entities: [boss, ...players(FULL_PARTY, placements(boardEnd.map(([x, y]) => [x - 5, y - 5]), boardEnd))],
  effects: [...board.effects, { kind: 'arrow', from: [-32, -32], to: [-22, -22], tone: 'safe' }],
  alt: 'Orient for the named relative Mindjack direction so the forced march stays on the blue diagonal.', note: 'One example march direction; adjust facing to the actual call.',
};
const marchStack: DiagramDef = {
  arena, steps: [{ caption: 'Mindjack: same direction and stack marker' }, { caption: 'Face alike and move together with the stack' }],
  entities: [boss, ...players(FULL_PARTY, placements(cluster(8, [-12, 18], 6), cluster(8, [12, 18], 6)))],
  effects: [{ kind: 'marker', marker: 'stack', on: 'h1', r: 9, resolve: 1 }, { kind: 'arrow', from: [-12, 18], to: [12, 18], tone: 'safe' }], keyStep: 1,
  alt: 'For the shared Mindjack direction and stack, align facing and march together with the marked player.', note: 'Direction is an example; face for the actual march call.',
};
const maze: DiagramDef = {
  arena, steps: [{ caption: 'Aetherial Tear: read the sand currents' }, { caption: 'Follow currents and exits to the rift in time' }],
  entities: [{ kind: 'add', id: 'exit', label: 'Rift', pos: [36, -36] }, ...players(FULL_PARTY, placements(cluster(8, [-22, 20], 13), cluster(8, [20, -20], 13)))],
  effects: [{ kind: 'arrow', from: [-24, 4], to: [-8, 4], tone: 'safe' }, { kind: 'arrow', from: [8, -8], to: [8, -24], tone: 'safe' }], keyStep: 1,
  alt: 'Follow the directional sand currents and available exits to reach the rift before the fatal meteor.', note: 'Currents and rift are symbolic; no route or maze layout is implied.',
};
const swords: DiagramDef = {
  arena, steps: [{ caption: 'The Queen’s Waltz: bait narrow cones together' }, { caption: 'Move out of the baited cones' }],
  entities: [boss, ...players(FULL_PARTY, placements(cluster(8, [0, 28], 5), cluster(8, [28, 12], 6)))],
  effects: [{ kind: 'cone', at: 'boss', dir: 180, angle: 30, r: 50, tone: 'danger', resolve: 1 }], keyStep: 1,
  alt: 'The Queen’s Waltz aims narrow cones at the party. Bait them together, then move clear.', note: 'Grouped cones shown as one representative sector; angle and positions illustrative.',
};
export const deltascapeV3: Guide = withVisuals(guide, {
  maze, roles: panels, frogs, ribbit, holy, reapers, edge, board, march, swords, 'march-stack': marchStack,
  thunder: lineAt({ arena, target: 'd1', captions: ['Thunder III: a line targets a player', 'Sidestep out of the line'], alt: 'Spellblade Thunder III targets a player with a line. Step sideways out of it.', note: 'Target and width illustrative.' }),
  blizzard: inOrOut({ arena, shape: 'circle', r: 24, captions: ['Blizzard III: circle around the boss', 'Move out of the circle'], alt: 'Spellblade Blizzard III hits a circle around the boss. Move out.', note: 'Radius illustrative.' }),
  fire: inOrOut({ arena, shape: 'donut', r: 15, captions: ['Fire III: donut around the boss', 'Move close or beyond the outer edge'], alt: 'Spellblade Fire III hits a donut. Move close to the boss or outside its outer edge.', note: 'Inner safe spot shown; size illustrative.' }),
  dragon: frontalCone({ arena, captions: ['Great Dragon: frontal Frost Breath', 'Tank faces it away from the party'], alt: 'A tank picks up the Great Dragon and faces its frontal Frost Breath away while the party defeats it.', note: 'Boss token represents the dragon; cone size illustrative.' }),
  wave: raidwide({ arena, caption: 'Dimensional Wave: heal the party', alt: 'Dimensional Wave damages the party. Healers restore the group.' }),
});
