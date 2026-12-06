import { FULL_PARTY, players, ring, sideCleave, soakTowers } from '../../diagram/templates';
import type { DiagramDef, Vec } from '../../diagram/types';
import { edensPromiseLitanyMoveset } from '../movesets/edens-promise-litany';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const arena = { shape: 'circle' as const, edge: 'deadly' as const };
const start = ring(8, 16);
const safe: Vec[] = [[-18,-28],[-6,-28],[6,-28],[18,-28],[-18,-39],[-6,-39],[6,-39],[18,-39]];
// Clone path and attack width are schematic; the tether identifies the clone.
const shadowWarrior: DiagramDef = {
  arena,
  steps: [{ caption: 'Spawn Shadow: remember the tethered clone' }, { caption: 'Track it as the shadows move' }, { caption: 'Stand behind the tethered clone' }],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    { kind: 'add', id: 'tracked', label: 'Tethered', pos: [[-20, -25], [0, -14], [0, -14]] },
    { kind: 'add', id: 'other1', label: 'Shadow', pos: [[20, -25], [25, 20], [25, 20]] },
    { kind: 'add', id: 'other2', label: 'Shadow', pos: [[25, 20], [-20, -25], [-20, -25]] },
    ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((p, i) => [p.id, [start[i]!, start[i]!, safe[i]!] as Vec[]]))),
  ],
  effects: [{ kind: 'tether', from: 'boss', to: 'tracked', tone: 'warn', steps: [0, 0] }, { kind: 'cone', at: 'tracked', dir: 180, angle: 120, r: 65, resolve: 2, steps: [1, 2] }],
  keyStep: 2,
  alt: 'Track the tethered shadow as the clones move, then stand behind that shadow to avoid its attack.',
  note: 'Clone path and attack shape are illustrative; follow the tethered clone in game.',
};
const tail = { kind: 'add' as const, id: 'tail', label: 'Tail', pos: [0, 17] as Vec };
const guide: Guide = {
  dutyId: 'edens-promise-litany', difficulty: 'normal',
  encounters: [{ id: 'shadowkeeper', name: 'Shadowkeeper', coverage: { summary: 'partial', detailed: 'partial' },
    overview: 'Read the boss and shadow facing. The platform edge is dangerous; this draft covers selected mechanics.',
    mechanics: [
      { id: 'warrior', name: 'Spawn Shadow / Shadow Warrior', tell: 'Three shadows appear; one is tethered before they move.', categories: ['tether', 'cleave'], severity: 'high', summary: true, action: 'Track the tethered shadow through the swaps and stand behind it.', details: ['Later Shadowy Eruption follows: keep dodging the ground attacks.'] },
      { id: 'implosion', name: 'Forward / Backward Shadow Implosion', tell: 'A shadow tail indicates the boss’s eventual rear.', categories: ['cleave'], severity: 'high', summary: true, action: 'Read the shadow facing; avoid the named front or back half.', details: ['Later two shadow implosions resolve in sequence; read both tells.'] },
      { id: 'slash', name: 'Left / Right Shadow Slash', tell: 'The shadow tail shows the eventual facing during a named slash.', categories: ['cleave'], severity: 'high', summary: true, action: 'Move to the opposite side of the named slash relative to that facing.', details: ['Later two shadow slashes resolve sequentially.'] },
      { id: 'voidgate', name: 'Voidgate', tell: 'Three towers appear with beams indicating the needed players.', categories: ['tower'], severity: 'high', summary: true, action: 'Place at least two players in each tower until it resolves.', details: ['Later towers overlap a Giga Slash; account for the named side.'] },
    ], phases: [{ id: 'selected', name: 'Selected mechanics', order: 'variable', sequence: [{ mechanic: 'warrior' }, { mechanic: 'implosion' }, { mechanic: 'slash' }, { mechanic: 'voidgate' }, { note: 'Other attacks and combinations remain uncharted in this draft.' }] }],
  }], sources: edensPromiseLitanyMoveset.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: '2026-12-06', notes: 'Partial Normal draft; inventory records unresolved actions and no current-patch gameplay check.' },
};
export const edensPromiseLitany = withVisuals(guide, {
  warrior: shadowWarrior,
  implosion: { ...sideCleave({ arena, dangerDir: 0, captions: ['Forward Shadow Implosion: read the tail', 'Move behind the predicted facing'], alt: 'For the forward version, stand behind the shadow facing; for the backward version, stand in front.', note: 'Example shows the forward version; shadow orientation varies.' }), entities: [{ kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 }, tail, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((p, i) => [p.id, [start[i]!, ring(8, 6, 0, [0, 28])[i]!]])))] },
  slash: { ...sideCleave({ arena, dangerDir: 90, captions: ['Right Shadow Slash: read the tail', 'Move to the predicted left side'], alt: 'For a right shadow slash, stand to the left of the predicted facing; reverse for a left slash.', note: 'Example shows the right version; shadow orientation varies.' }), entities: [{ kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 }, tail, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((p, i) => [p.id, [start[i]!, ring(8, 8, 0, [-27, 0])[i]!]])))] },
  voidgate: { ...soakTowers({ arena, towers: [{ at: [-25, -15], r: 10 }, { at: [25, -15], r: 10 }, { at: [0, 25], r: 10 }], assign: {}, captions: ['Voidgate: three towers appear', 'At least two players soak each tower'], alt: 'Divide the eight players so at least two stand in each of the three towers.', note: 'Tower positions and assignments are illustrative.' }), entities: [{ kind: 'boss', id: 'boss', pos: [0, -40] }, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((p, i) => [p.id, [start[i]!, ([[-28,-15],[22,-15],[-21,-15],[29,-15],[-4,22],[4,22],[-4,28],[4,28]] as Vec[])[i]!]])))] },
});
