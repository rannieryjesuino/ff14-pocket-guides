import { addsAppear, FULL_PARTY, players, ring } from '../../diagram/templates';
import type { DiagramDef, Effect, Vec } from '../../diagram/types';
import { edensPromiseEternityMoveset } from '../movesets/edens-promise-eternity';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const arena = { shape: 'circle' as const, edge: 'deadly' as const };
const start = ring(8, 15);
const lane: Vec[] = [[-5,-35],[5,-35],[-5,-23],[5,-23],[-5,23],[5,23],[-5,35],[5,35]];
const diagram = (captions: string[], positions: Vec[][], effects: Effect[], alt: string, note: string): DiagramDef => ({
  arena, steps: captions.map((caption) => ({ caption })),
  entities: [{ kind: 'boss', id: 'boss', pos: [0,0] }, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((p,i) => [p.id, positions.map((frame) => frame[i]!)])))],
  effects, keyStep: captions.length-1, alt, note,
});
// All effects and positions are schematic rather than measured hitboxes.
const levi = diagram(['Cast: the Leviathan crystal is tethered','Use the middle lane'], [start,lane], [
  { kind: 'line', from: [-30,-50], dir: 180, width: 28, length: 100, resolve: 1 }, { kind: 'line', from: [30,-50], dir: 180, width: 28, length: 100, resolve: 1 },
], 'For Leviathan Cast, stand in the center lane between the side attacks.', 'Lane widths and positions are illustrative.');
const stored = diagram(['Stock: remember Leviathan and Garuda','Release: use their shared safe space'], [start,lane], [
  { kind: 'line', from: [-30,-50], dir: 180, width: 28, length: 100, resolve: 1 }, { kind: 'line', from: [30,-50], dir: 180, width: 28, length: 100, resolve: 1 },
  { kind: 'line', from: [-50,0], dir: 90, width: 24, length: 100, resolve: 1 },
], 'For this Leviathan and Garuda example, use the middle lane away from the cardinal cross. Other stored pairs need different safe spaces.', 'One example only; other crystal pairs and effect widths vary.');
const spread = ring(8,34);
const stack = ring(8,7,0,[0,18]);
const shiva = diagram(['Diamond Dust: spread before the icy floor','Resolve the spread markers','Then group for the stack'], [start,spread,stack], [
  ...['t1','t2','h1','h2'].map((on): Effect => ({ kind: 'marker', marker: 'spread', on, r: 8, resolve: 1, steps: [0,1] })),
  { kind: 'marker', marker: 'stack', on: 'h1', r: 10, resolve: 2, steps: [2,2] },
], 'After Diamond Dust, spread before the floor becomes icy, then group for the stack.', 'Marked players and positions are illustrative; the icy floor affects movement.');
const firstSafe: Vec[] = [[-31,23],[-24,23],[-17,23],[-10,23],[-31,32],[-24,32],[-17,32],[-10,32]];
const secondSafe: Vec[] = [[-31,-8],[-24,-8],[-17,-8],[-10,-8],[-31,1],[-24,1],[-17,1],[-10,1]];
const titan = diagram(['Earthen Fury: watch boulder spawn order','Start by the later small boulders','Move into the first cleared area'], [start,firstSafe,secondSafe], [
  { kind: 'circle', at: [-20,-4], r: 16, resolve: 1, steps: [0,1] }, { kind: 'circle', at: [-20,28], r: 16, resolve: 2, steps: [0,2] }, { kind: 'circle', at: [30,-8], r: 23, resolve: 1, steps: [0,1] },
], 'After Earthen Fury, stand near the later small boulders away from the large ones, then move to the first cleared area.', 'Representative boulder positions, size and order; read the actual spawns.');
const guide: Guide = {
  dutyId: 'edens-promise-eternity', difficulty: 'normal', encounters: [{ id: 'edens-promise', name: "Eden's Promise", coverage: { summary: 'partial', detailed: 'partial' }, overview: 'This Normal encounter has one boss and a platform intermission. This draft covers selected mechanics.', mechanics: [
    { id: 'levi', name: 'Cast — Leviathan', tell: 'The boss tethers the blue Leviathan crystal.', categories: ['line'], severity: 'high', summary: true, action: 'Stand in the middle lane between the side attacks.' },
    { id: 'stock', name: 'Stock / Release', tell: 'The boss stores two primal crystals, then casts Release.', categories: ['aoe'], severity: 'high', summary: true, action: 'Remember both crystals and use a spot safe from both attacks.', details: ['The diagram shows Leviathan and Garuda only. Different pairs have different safe spaces.'] },
    { id: 'platforms', name: 'Guardian of Eden intermission', tell: 'The boss becomes untargetable and a glowing circle transports the party.', categories: ['adds','arena'], severity: 'high', summary: true, action: 'Fight the adds and use each glowing circle to reach the next platform; resolve the markers and knockbacks.', details: ['On the first platform, aim the two marked cones away from the line stack. On the second, share the healer markers and prepare for the side knockback. On the third, prepare for a center knockback.', 'The memory gauge reaching zero is not a failure condition.'] },
    { id: 'shiva', name: 'Junction Shiva / Diamond Dust', tell: 'The boss tethers Shiva before Diamond Dust.', categories: ['spread','stack','arena'], severity: 'high', summary: true, action: 'Spread before the floor becomes icy; after spreads resolve, group for the stack.', details: ['A later glowing-arm cleave combines with spreads; move to the safe side.'] },
    { id: 'titan', name: 'Junction Titan / Earthen Fury', tell: 'The boss tethers Titan before Earthen Fury and boulders appear in sequence.', categories: ['aoe','arena'], severity: 'high', summary: true, action: 'Start near the later small boulders, away from the large ones; move into the first cleared area.', details: ['For the later glowing-arm cleave, move to the safe side and share the stack.'] },
  ], phases: [{ id: 'selected', name: 'Selected mechanics', order: 'variable', sequence: [{ mechanic: 'levi' }, { mechanic: 'platforms' }, { mechanic: 'stock' }, { mechanic: 'shiva' }, { mechanic: 'titan' }, { note: 'Junction order varies; other primal and platform mechanics remain gaps.' }] }] }], sources: edensPromiseEternityMoveset.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: '2026-12-06', notes: 'Partial Normal draft; no current-patch gameplay inspected and the trigger file was not reviewed by the implementer.' },
};
export const edensPromiseEternity = withVisuals(guide, { levi, stock: stored, shiva, titan,
  platforms: addsAppear({ arena, bossAt: null, adds: [{ id: 'memory', label: 'Memory', pos: [0,0] }, { id: 'a1', label: 'Add', pos: [-25,-20] }, { id: 'a2', label: 'Add', pos: [25,-20] }, { id: 'a3', label: 'Add', pos: [-25,20] }, { id: 'a4', label: 'Add', pos: [25,20] }], captions: ['Guardian: adds approach the memory', 'Defeat adds; use the next transport circle'], extra: [{ kind: 'arrow', from: [0,25], to: [0,43], tone: 'safe' }], alt: 'During the platform intermission, defeat the adds attacking the memory and use each glowing transport circle to move on.', note: 'First platform shown schematically; add and transport positions vary.' }),
});
