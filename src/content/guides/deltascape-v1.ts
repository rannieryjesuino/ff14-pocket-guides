import { FULL_PARTY, lineAt, players, raidwide, ring, spreadOut, stackOn, tankbuster } from '../../diagram/templates';
import type { Guide } from '../types';
import type { DiagramDef, Vec } from '../../diagram/types';
import { deltascapeV1Moveset } from '../movesets/deltascape-v1';
import { withVisuals } from './shared';

const arena = { shape: 'circle' as const, edge: 'deadly' as const };
const guide: Guide = {
  dutyId: 'deltascape-v1', difficulty: 'normal',
  encounters: [{
    id: 'alte-roite', name: 'Alte Roite',
    coverage: { summary: 'partial', detailed: 'partial' },
    overview: 'Watch the open edge and the fire orbs. Knockbacks and ice change where it is safe to stand.',
    mechanics: [
      { id: 'elements', name: 'The Classical Elements / Downburst', tell: 'The boss combines fire orbs, ice and a central tornado.', categories: ['arena', 'knockback', 'aoe'], severity: 'lethal', summary: true,
        action: 'Stand near but outside the tornado; aim the knockback to land on the platform clear of orbs.',
        consequence: 'The tornado kills on resolution; displacement can throw players off the platform.',
        details: ['In the first pattern, return to the center after the knockback to avoid the orbs, then spread when marked.', 'In the alternate pattern, the outer orbs explode first; align between the inner orbs before Downburst moves them outward.', 'Patterns differ: read the orbs rather than assuming a single safe route.'],
 },
      { id: 'charybdis', name: 'Charybdis', tell: 'Charybdis reduces the party to 1 HP.', categories: ['raidwide'], severity: 'lethal', summary: true,
        action: 'Healers restore the party immediately before the following Roar.', consequence: 'The follow-up raidwide can kill players left at 1 HP.', roles: { healer: 'Heal the party immediately after the HP drop.' } },
      { id: 'breathwing', name: 'Breathwing', tell: 'Alte Roite moves to the edge and casts a knockback.', categories: ['knockback', 'arena'], severity: 'lethal', summary: true,
        action: 'Move close to the boss before the knockback; check where the displaced orbs land.', consequence: 'The push can send players off the platform or toward exploding orbs.',
 },
      { id: 'orbs', name: 'Flame / Fire Orbs', tell: 'Flame damages the party and fire orbs appear, then grow.', categories: ['raidwide', 'aoe', 'debuff'], severity: 'high', summary: true,
        action: 'Avoid the exploding orbs and recheck their positions after knockbacks.', consequence: 'Explosions apply stacking Vulnerability Up, increasing later damage.', roles: { healer: 'Heal after Flame and watch players with vulnerability stacks.' },
 },
      { id: 'ice', name: 'Thin Ice', tell: 'Mist appears around the arena edge before the floor freezes.', categories: ['arena'], severity: 'high', summary: true,
        action: 'Stop moving as the floor freezes; plan each slide around the edge and hazards.', consequence: 'Moving on ice causes a slide that can carry you into danger.',
 },
      { id: 'levinbolt', name: 'Levinbolt', tell: 'Purple markers appear on players.', categories: ['spread', 'aoe'], severity: 'high', summary: true,
        action: 'Spread apart so the lightning circles do not overlap.', consequence: 'Overlapping circles hit nearby players.' },
      { id: 'blaze', name: 'Blaze', tell: 'An orange stack marker appears on one player.', categories: ['stack'], severity: 'high', summary: true,
        action: 'Gather on the marked player to share the hit.', consequence: 'Too few players sharing the hit risk deaths.' },
      { id: 'clamp', name: 'Clamp', tell: 'A frontal column attack from Alte Roite.', categories: ['line'], severity: 'high', summary: true,
        action: 'Move out of the line in front of the boss.', consequence: 'Players caught in the column take damage.', uncertain: 'The Normal wiki reports knockback; its distance is not verified.' },
      { id: 'twin-bolt', name: 'Twin Bolt', tell: 'The main tank and the closest player are targeted; the wiki reports a tether.', categories: ['tankbuster', 'tether'], severity: 'high', summary: true,
        action: 'The off-tank stands closest to the main tank; both prepare for damage.', roles: { tank: 'Off-tank stays closest to the main tank for the hit.', healer: 'Watch both tanks for damage.' },
        uncertain: 'Whether damage is split or applied separately is unverified.' },
      { id: 'wyrm-tail', name: 'Wyrm Tail', tell: 'An attack on the primary threat target.', categories: ['tankbuster'], severity: 'moderate', summary: true,
        action: 'The main tank mitigates; heal the tank afterward.', roles: { tank: 'Mitigate the hit.', healer: 'Restore the tank after the hit.' } },
      { id: 'roar', name: 'Roar', tell: 'Raidwide damage, including after Charybdis.', categories: ['raidwide'], severity: 'moderate', summary: true,
        action: 'Heal the party through the raidwide.', roles: { healer: 'Top the party, especially after Charybdis.' } },
    ],
    phases: [{ id: 'fight', name: 'Encounter', order: 'variable', sequence: [
      { note: 'Attacks combine and repeat; the exact late rotation is not verified.' },
      { mechanic: 'orbs' }, { mechanic: 'breathwing' }, { mechanic: 'ice' }, { mechanic: 'elements' }, { mechanic: 'charybdis' },
    ] }],
  }],
  sources: deltascapeV1Moveset.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: '2026-12-04', notes: 'Astri independently audited the inventory before cards. Video playback and current patch were not verified. Later Classical Elements variation and distinct Thunderbolt remain inventory gaps; enrage and exact late sequence unverified.' },
};

// Geometry, distances and positions are schematic, not measured from footage.
const radial = (radii: number[]) => Object.fromEntries(FULL_PARTY.map((member, i) => [member.id, radii.map((r) => ring(8, r, 0)[i]!)]));
const elements: DiagramDef = {
  arena,
  steps: [
    { caption: 'Downburst: stay outside the central tornado' },
    { caption: 'Knockback pushes the party outward' },
    { caption: 'First pattern: return inward after the push' },
  ],
  entities: [{ kind: 'boss', id: 'boss', pos: [0, 0] }, ...players(FULL_PARTY, radial([17, 34, 17]))],
  effects: [
    { kind: 'circle', at: [0, 0], r: 10, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'knockback', at: [0, 0], r: 13, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [0, -18], to: [0, -34], steps: [0, 1] },
    { kind: 'arrow', from: [0, -34], to: [0, -18], steps: [2, 2] },
  ],
  keyStep: 2,
  alt: 'Downburst is dangerous in the center and pushes players outward. In the first pattern, return toward the center after the knockback, then spread for Levinbolt.',
  note: 'First pattern only; orbs omitted. Radius and distances schematic.',
};
const breathwing: DiagramDef = {
  arena,
  steps: [{ caption: 'Breathwing: move close to the boss at the edge' }, { caption: 'The knockback pushes away from the boss' }],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -39], facing: 180 },
    ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((member, i) => {
      const near: Vec = [((i % 4) - 1.5) * 10, -26 + Math.floor(i / 4) * 10];
      return [member.id, [near, [near[0], near[1] + 17]]];
    }))),
  ],
  effects: [{ kind: 'knockback', at: 'boss', r: 10, tone: 'warn', resolve: 1 }, { kind: 'arrow', from: [14, -24], to: [14, -8], steps: [0, 1] }],
  keyStep: 1,
  alt: 'Alte Roite moves to the edge for Breathwing. Stand close to the boss before the push away, then watch for displaced orbs.',
  note: 'Edge, party positions and push distance illustrative; orbs omitted.',
};
const orbs: DiagramDef = {
  arena,
  steps: [{ caption: 'Fire Orb grows before its circular explosion' }, { caption: 'Move clear of the orb explosion' }],
  entities: [{ kind: 'boss', id: 'boss', pos: [0, -30] }, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((member, i) => {
    const near: Vec = [3 + (i % 4) * 10, -8 + Math.floor(i / 4) * 10];
    return [member.id, [near, [near[0] + 4, near[1] + 10]]];
  })))],
  effects: [{ kind: 'circle', at: [-18, 0], r: 4, tone: 'fire', steps: [0, 1] }, { kind: 'circle', at: [-18, 0], r: 15, tone: 'danger', resolve: 1 }, { kind: 'arrow', from: [4, 0], to: [14, 10], steps: [0, 1] }],
  keyStep: 1,
  alt: 'A fire orb grows and explodes in a circle. Move clear, and recheck its location after knockbacks.',
  note: 'One representative orb; location and blast radius illustrative.',
};
const ice: DiagramDef = {
  arena,
  steps: [{ caption: 'Thin Ice: mist warns that the floor will freeze' }, { caption: 'Stop as the floor freezes; movement causes slides' }],
  entities: [{ kind: 'boss', id: 'boss', pos: [0, 0] }, ...players(FULL_PARTY, radial([25, 25]))],
  effects: [{ kind: 'circle', at: [0, 0], r: 48, tone: 'ice', steps: [1, 1] }],
  keyStep: 1,
  alt: 'Mist warns that the floor will freeze. Stop moving as Thin Ice appears; movement while it lasts causes a slide.',
  note: 'Frozen floor schematic; slide distance is not shown.',
};
const twinBolt: DiagramDef = {
  arena,
  steps: [{ caption: 'Twin Bolt: off-tank stands closest to main tank' }],
  entities: [{ kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 }, ...players(FULL_PARTY, {
    t1: [0, -17], t2: [6, -18], h1: [-20, 16], h2: [20, 16], d1: [-12, 20], d2: [12, 20], d3: [-18, 28], d4: [18, 28],
  })],
  effects: [{ kind: 'tether', from: 't1', to: 't2', tone: 'warn' }],
  alt: 'Twin Bolt targets the main tank and the closest player. The off-tank stays closest to the main tank while others keep away.',
  note: 'Positions schematic; damage split is unverified.',
};

export const deltascapeV1: Guide = withVisuals(guide, {
  elements, breathwing, orbs, ice, 'twin-bolt': twinBolt,
  'charybdis': raidwide({ arena, caption: 'Charybdis: heal everyone before the next Roar', alt: 'Charybdis reduces everyone to one HP. Healers restore the party before the following Roar.' }),
  'roar': raidwide({ arena, caption: 'Roar: heal through raidwide damage', alt: 'Roar damages the party. Healers restore everyone.' }),
  'wyrm-tail': tankbuster({ arena, caption: 'Wyrm Tail: mitigate damage to the main tank', alt: 'Wyrm Tail hits the main tank. The tank mitigates and healers restore their health.' }),
  'clamp': lineAt({ arena, target: 't1', captions: ['Clamp: a line extends in front of the boss', 'Move out of the frontal line'], alt: 'Clamp hits a line in front of Alte Roite. Move sideways out of the line.', note: 'Line width illustrative; knockback distance unverified.' }),
  'levinbolt': spreadOut({ arena, captions: ['Levinbolt: purple markers appear', 'Spread so lightning circles do not overlap'], alt: 'Levinbolt marks players for lightning circles. Spread apart so circles do not overlap.', note: 'Circle size and positions illustrative.' }),
  'blaze': stackOn({ arena, target: 'h1', captions: ['Blaze: one player receives a stack marker', 'Gather on the marked player'], alt: 'Blaze marks one player. The party gathers on that player to share damage.', note: 'Target shown is illustrative.' }),
});
