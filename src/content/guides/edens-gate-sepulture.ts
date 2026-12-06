import { FULL_PARTY, players, raidwide, ring, tankbuster, inOrOut } from '../../diagram/templates';
import type { DiagramDef, Vec } from '../../diagram/types';
import { edensGateSepultureMoveset } from '../movesets/edens-gate-sepulture';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const arena = { shape: 'square' as const, edge: 'deadly' as const };
const landing: Vec = [0, 0];
const near = ring(8, 11);
const far = ring(8, 29);
// Landing location and push distance are illustrative; the actual marker varies.
const geocrush: DiagramDef = {
  arena, steps: [{ caption: 'Geocrush: arrows mark the landing point' }, { caption: 'Stand close; aim the push into the arena' }],
  entities: [{ kind: 'boss', id: 'boss', pos: landing }, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((p, i) => [p.id, [near[i]!, far[i]!]])))],
  effects: [{ kind: 'knockback', at: landing, r: 28, tone: 'warn', resolve: 1 }], keyStep: 1,
  alt: 'Geocrush knocks the party away from Titan’s landing marker. Stand close and aim toward the arena, or use knockback immunity.',
  note: 'Landing location and knockback distance are illustrative.',
};
// A representative surviving boulder blocks line of sight; positions vary in game.
const approach: Vec[] = [[-25,-15],[-10,-15],[10,-15],[25,-15],[-25,18],[-15,18],[15,18],[25,18]];
const shelter: Vec[] = [[-9,20],[-3,20],[3,20],[9,20],[-9,28],[-3,28],[3,28],[9,28]];
const seismic: DiagramDef = { arena, steps: [{ caption: 'Seismic Wave: find the surviving boulder' }, { caption: 'Hide behind it from Titan' }], entities: [{ kind: 'boss', id: 'boss', pos: [0, -35] }, { kind: 'add', id: 'rock', label: 'Intact', pos: [0, 5], size: 6 }, { kind: 'add', id: 'glow', label: 'Glowing', pos: [25, 5], size: 6, steps: [0, 0] }, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((p, i) => [p.id, [approach[i]!, shelter[i]!]])))], effects: [{ kind: 'circle', at: 'glow', r: 8, tone: 'warn', steps: [0, 0] }, { kind: 'arrow', from: [0, -27], to: [0, -3], tone: 'warn' }], keyStep: 1, alt: 'For Seismic Wave, put the surviving non-glowing boulder between Titan and the party.', note: 'Boulder positions and blast direction are illustrative.' };
const guide: Guide = {
  dutyId: 'edens-gate-sepulture', difficulty: 'normal',
  encounters: [{ id: 'titan', name: 'Titan', coverage: { summary: 'partial', detailed: 'partial' },
    overview: 'The 16-tile arena has a deadly edge. Titan alternates normal, fist and wheel forms; this draft covers only part of the fight.',
    mechanics: [
      { id: 'seismic', name: 'Seismic Wave', tell: 'After two boulders land, one glows and breaks; Titan prepares Seismic Wave.', categories: ['arena', 'aoe'], severity: 'lethal', summary: true, action: 'Hide behind the surviving non-glowing boulder, keeping it between you and Titan.', consequence: 'Players exposed to the blast can die.' },
      { id: 'geocrush', name: 'Geocrush', tell: 'Outward arrows mark Titan’s landing point.', categories: ['knockback', 'arena'], severity: 'lethal', summary: true, action: 'Stand close to the landing point and aim the push into the arena, or use knockback immunity.', consequence: 'The knockback can throw you off the platform.', roles: { tank: 'Arm’s Length prevents the push.', healer: 'Surecast prevents the push.' } },
      { id: 'stonecrusher', name: 'Stonecrusher', tell: 'Titan casts Stonecrusher on the primary target.', categories: ['tankbuster', 'aoe'], severity: 'high', summary: true, action: 'The main tank mitigates and stands away from everyone else.', consequence: 'The small area hit can kill nearby players.', roles: { tank: 'Mitigate; a routine swap is not required in Normal.', healer: 'Heal the tank after the hit.' }, details: ['Stonecrusher applies Physical Vulnerability Up.'] },
      { id: 'magnitude', name: 'Magnitude 5.0', tell: 'After the later wheel sequence, Titan casts Magnitude 5.0.', categories: ['donut'], severity: 'high', summary: true, action: 'Move close to Titan inside the donut.', consequence: 'The outer area takes heavy damage.' },
      { id: 'voice', name: 'Voice of the Land', tell: 'Titan casts Voice of the Land.', categories: ['raidwide'], severity: 'moderate', summary: true, action: 'Mitigate and heal the party.', roles: { healer: 'Restore party health after the raidwide.' } },
      { id: 'fury', name: 'Earthen Fury', tell: 'Titan casts Earthen Fury.', categories: ['raidwide', 'debuff'], severity: 'high', summary: true, action: 'Mitigate the raidwide and heal through the bleed.', roles: { healer: 'Heal the party through the damage over time.' } },
    ], phases: [{ id: 'core', name: 'Selected mechanics', order: 'variable', sequence: [{ mechanic: 'voice' }, { mechanic: 'seismic' }, { mechanic: 'stonecrusher' }, { mechanic: 'geocrush' }, { mechanic: 'fury' }, { mechanic: 'magnitude' }, { note: 'Additional mechanics and overlaps remain uncharted in this draft.' }] }],
  }], sources: edensGateSepultureMoveset.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: '2026-12-06', notes: 'Partial draft. Inventory audit precedes cards; no current-patch gameplay or combat log inspected.' },
};
export const edensGateSepulture = withVisuals(guide, {
  geocrush, seismic,
  stonecrusher: tankbuster({ arena, caption: 'Stonecrusher: tank mitigates away from the party', alt: 'Stonecrusher hits the main tank and nearby players. The tank mitigates while the rest of the party stays away.', note: 'The marker shows the target; the small splash radius is not to scale.' }),
  magnitude: inOrOut({ arena, shape: 'donut', r: 17, captions: ['Magnitude 5.0: outer arena is unsafe', 'Move close to Titan'], alt: 'Magnitude 5.0 hits the outer arena in a donut. Move close to Titan.', note: 'Donut radius illustrative.' }),
  voice: raidwide({ arena, caption: 'Voice of the Land: raidwide damage', alt: 'Voice of the Land damages the whole party. Mitigate and heal.' }),
  fury: raidwide({ arena, caption: 'Earthen Fury: raidwide damage and bleed', alt: 'Earthen Fury damages the whole party and applies a bleed. Mitigate and heal through it.' }),
});
