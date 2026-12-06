import { FULL_PARTY, linesPattern, players, ring, stackOn } from '../../diagram/templates';
import type { DiagramDef, Vec } from '../../diagram/types';
import { edensPromiseAnamorphosisMoveset } from '../movesets/edens-promise-anamorphosis';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const arena = { shape: 'circle' as const, edge: 'deadly' as const };
const start = ring(8, 12);
const close: Vec[] = [[-14,-18],[-14,-6],[-14,6],[-14,18],[14,-18],[14,-6],[14,6],[14,18]];
const far: Vec[] = [[-34,-18],[-34,-6],[-34,6],[-34,18],[34,-18],[34,-6],[34,6],[34,18]];
// Positions, line widths, and knockback distances are schematic.
const burnt = (element: 'fire' | 'lightning'): DiagramDef => ({
  arena,
  steps: [{ caption: `Burnt Strike: ${element} aura and center line` }, { caption: element === 'fire' ? 'Stand close outside the line' : 'Move well away from the line' }, { caption: element === 'fire' ? 'The line knocks outward' : 'The wider blast follows immediately' }],
  entities: [{ kind: 'boss', id: 'boss', pos: [0,-40], facing: 180 }, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((p,i) => [p.id, [start[i]!, element === 'fire' ? close[i]! : far[i]!, far[i]!]])))],
  effects: [{ kind: 'line', from: [0,-50], dir: 180, width: 20, length: 100, resolve: 1, steps: [0,1] }, ...(element === 'lightning' ? [{ kind: 'line' as const, from: [0,-50] as Vec, dir: 180, width: 48, length: 100, resolve: 2, steps: [1,2] as [number,number] }] : [{ kind: 'arrow' as const, from: [-15,0] as Vec, to: [-30,0] as Vec, tone: 'warn' as const, steps: [2,2] as [number,number] }, { kind: 'arrow' as const, from: [15,0] as Vec, to: [30,0] as Vec, tone: 'warn' as const, steps: [2,2] as [number,number] }])],
  keyStep: 1,
  alt: element === 'fire' ? 'Fire Burnt Strike hits the center line then knocks players outward. Stand close outside the line to stay on the platform.' : 'Lightning Burnt Strike hits the center line then a wider line immediately. Stand far enough to the side before the first hit.',
  note: 'Line widths, positions and knockback distance are illustrative.',
});
// The serpent and clone orientations below are one illustrative arrangement.
const serpentSafe: Vec[] = [[-12,25],[-4,25],[4,25],[12,25],[-12,34],[-4,34],[4,34],[12,34]];
const shifting: DiagramDef = {
  arena,
  steps: [{ caption: 'Shifting Sky: center knockback' }, { caption: 'Move behind the serpent' }, { caption: 'Lightning clone: avoid the wider blast' }, { caption: 'Fire clone: stand close for knockback' }],
  entities: [{ kind: 'add', id: 'serpent', label: 'Serpent', pos: [0,0], steps: [1,1] }, { kind: 'add', id: 'clone', label: 'Clone', pos: [0,-40], steps: [2,3] }, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((p,i) => [p.id, [start[i]!, serpentSafe[i]!, far[i]!, close[i]!]])))],
  effects: [{ kind: 'knockback', at: [0,0], r: 32, tone: 'warn', resolve: 0, steps: [0,0] }, { kind: 'cone', at: [0,0], dir: 0, angle: 270, r: 55, resolve: 1, steps: [1,1] }, { kind: 'line', from: [0,-50], dir: 180, width: 48, length: 100, resolve: 2, steps: [2,2] }, { kind: 'line', from: [0,-50], dir: 180, width: 20, length: 100, resolve: 3, steps: [3,3] }],
  keyStep: 3, alt: 'Shifting Sky knocks from the center, then the serpent attacks most of the arena. Stand behind it, then resolve the lightning clone line followed by the fire clone line.', note: 'Clone directions and effect sizes are illustrative; fire then knocks outward.',
};
const outer: Vec[] = [[-37,-18],[-37,-6],[-37,6],[-37,18],[-32,-18],[-32,-6],[-32,6],[-32,18]];
const guide: Guide = {
  dutyId: 'edens-promise-anamorphosis', difficulty: 'normal',
  encounters: [{ id: 'fatebreaker', name: 'Fatebreaker', coverage: { summary: 'partial', detailed: 'partial' }, overview: 'Watch the aura: fire and lightning change the same named attacks. This draft covers selected Normal mechanics.', mechanics: [
    { id: 'fire', name: 'Burnt Strike — fire', tell: 'A red fire aura and center line appear.', categories: ['line','knockback'], severity: 'lethal', summary: true, action: 'Stand close to the line but outside it; the follow-up knocks outward.', consequence: 'The knockback can send you off the platform.' },
    { id: 'lightning', name: 'Burnt Strike — lightning', tell: 'A blue lightning aura and center line appear.', categories: ['line','aoe'], severity: 'high', summary: true, action: 'Move far to the side before the first line; a wider blast follows immediately.' },
    { id: 'fire-bound', name: 'Bound of Faith — fire', tell: 'A player is stunned and receives a stack marker while fire is active.', categories: ['stack'], severity: 'high', summary: true, action: 'Stack on the marked player to share the hit.', details: ['Lightning instead inflicts heavy damage over time on the stunned player; heal them.'] },
    { id: 'shifting', name: 'Shifting Sky', tell: 'The boss leaves and a knockback begins the sequence.', categories: ['knockback','cone','line'], severity: 'lethal', summary: true, action: 'Start near the center, dodge behind the serpent, then resolve the lightning and fire clone lines in order.' },
    { id: 'prismatic', name: 'Prismatic Deception', tell: 'The boss and two copies hide around the edge.', categories: ['line'], severity: 'high', summary: true, action: 'Find an outermost copy and stand beyond it to avoid all three lines.' },
  ], phases: [{ id: 'selected', name: 'Selected mechanics', order: 'variable', sequence: [{ mechanic: 'fire' }, { mechanic: 'lightning' }, { mechanic: 'fire-bound' }, { mechanic: 'shifting' }, { mechanic: 'prismatic' }, { note: 'Other variants and overlaps remain gaps.' }] }] }],
  sources: edensPromiseAnamorphosisMoveset.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: '2026-12-06', notes: 'Partial Normal draft; trigger file was not reviewed by the implementer and no current-patch gameplay was inspected.' },
};
export const edensPromiseAnamorphosis = withVisuals(guide, {
  fire: burnt('fire'), lightning: burnt('lightning'), shifting,
  'fire-bound': stackOn({ arena, target: 'h1', captions: ['Bound of Faith: fire stack on the target', 'Share the marked hit'], alt: 'For fire Bound of Faith, stack on the stunned marked player to share damage.', note: 'Target and positions are illustrative.' }),
  prismatic: linesPattern({ arena, bossAt: null, lines: [{ from: [-20,-50], dir: 180, width: 14 }, { from: [0,-50], dir: 180, width: 14 }, { from: [20,-50], dir: 180, width: 14 }], safe: Object.fromEntries(FULL_PARTY.map((p,i) => [p.id, outer[i]!])), captions: ['Prismatic Deception: find the outermost copy', 'Stand beyond it, outside all three lines'], alt: 'Find an outermost hidden copy at the edge and stand beyond it to avoid all three lines.', note: 'Copy positions and line widths are illustrative.' }),
});
