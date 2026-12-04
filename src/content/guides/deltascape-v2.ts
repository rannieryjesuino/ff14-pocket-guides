import { FULL_PARTY, frontalCone, lookAway, players, raidwide, ring, stackOn, tankbuster } from '../../diagram/templates';
import type { DiagramDef, Vec } from '../../diagram/types';
import type { Guide } from '../types';
import { deltascapeV2Moveset } from '../movesets/deltascape-v2';
import { withVisuals } from './shared';

const arena = { shape: 'square' as const };
const guide: Guide = {
  dutyId: 'deltascape-v2', difficulty: 'normal',
  encounters: [{ id: 'catastrophe', name: 'Catastrophe', coverage: { summary: 'partial', detailed: 'partial' },
    overview: 'Use Anti-gravity Gimbal to rise above ground hazards. Watch the orb layout and eye markers; the boss returns you to the ground.',
    mechanics: [
      { id: 'rift', name: 'Aetherial Rift', tell: 'The floor pulls players downward.', categories: ['arena'], severity: 'lethal', summary: true, action: 'Use the duty action to levitate before you sink. If upper orbs are present, wait for them to explode first.', consequence: 'Remaining in the floor can kill you.' },
      { id: 'earthquake', name: 'Earthquake', tell: 'Earthquake threatens the ground level.', categories: ['arena', 'aoe'], severity: 'high', summary: true, action: 'Use the duty action to levitate before the cast resolves. If upper orbs are present, wait for their explosions first.', consequence: 'Grounded players take damage.' },
      { id: 'orbs', name: 'Antilight — single elevation', tell: 'Dark orbs cover the floor, or gold orbs appear above it.', categories: ['arena', 'aoe'], severity: 'high', summary: true, action: 'Levitate over dark ground orbs; stay grounded for gold upper orbs.', details: ['Dark orbs can overlap Demon Eye: levitate and look away.', 'After gold orbs explode, levitate for Aetherial Rift or Earthquake.', 'The duty action raises you; do not assume you can cancel it to descend.'] },
      { id: 'center', name: 'Antilight — mixed spread', tell: 'Both ground and upper orbs appear in a spread pattern.', categories: ['arena', 'aoe'], severity: 'high', summary: true, action: 'Move to the small center safe spot. The boss uses 100 Gs to bring levitating players down.', details: ['This is a different layout from the mixed line during -100 Gs.'] },
      { id: 'line', name: '-100 Gs — mixed line', tell: 'Paired ground and upper orbs form a line across the arena.', categories: ['arena', 'knockback', 'aoe'], severity: 'high', summary: true, action: 'Move away from the orb line to a safe side before the launch.', roles: { healer: 'Heal after the launch and prepare for follow-up damage.' }, details: ['The illustrated line and safe side are representative; read the actual layout.'] },
      { id: 'probe', name: 'Maniacal Probe / Epicenter', tell: 'Four tentacles appear and eye markers remain on some of them.', categories: ['adds', 'aoe'], severity: 'high', summary: true, action: 'Go against the wall behind a tentacle whose eye marker disappears.', details: ['Marked tentacles fire large circles. Fewer tentacles may be safe on later repetitions; read the markers each time.'] },
      { id: 'gaze', name: 'Demon Eye', tell: 'The boss uses a gaze, sometimes alongside dark ground orbs.', categories: ['gaze'], severity: 'high', summary: true, action: 'Turn away from the boss. If dark orbs appear, levitate as well.' },
      { id: 'stack', name: 'Gravitational Explosion', tell: 'One player receives a stack marker, often while lifted.', categories: ['stack'], severity: 'high', summary: true, action: 'Gather on the marked player at the same elevation. Levitate if the target is airborne.', consequence: 'Players at different elevations do not share the hit.' },
      { id: 'wave', name: 'Paranormal Wave', tell: 'The boss uses a wide frontal cleave.', categories: ['cleave', 'cone'], severity: 'high', summary: true, action: 'Tank faces the boss away; everyone else avoids the front.', roles: { tank: 'Keep the boss facing away from the party.' } },
      { id: 'buster', name: 'Evilsphere', tell: 'A tankbuster strikes the main tank.', categories: ['tankbuster'], severity: 'moderate', summary: true, action: 'Mitigate and heal the tank.', roles: { tank: 'Use mitigation.', healer: 'Restore the tank.' }, uncertain: 'One source calls the tankbuster Evil Eye.' },
      { id: 'tremblor', name: 'Tremblor', tell: 'Unavoidable party-wide damage.', categories: ['raidwide'], severity: 'moderate', summary: true, action: 'Heal the party after the hit.', roles: { healer: 'Restore the party.' } },
      { id: 'gravity-wave', name: 'Gravitational Wave', tell: 'Party-wide damage follows the gravity sequence.', categories: ['raidwide'], severity: 'high', summary: true, action: 'Heal the party through the raidwide.', roles: { healer: 'Prepare for damage after the launch.' } },
    ],
    phases: [{ id: 'fight', name: 'Encounter', order: 'variable', sequence: [{ note: 'Patterns combine and repeat; late order is not independently verified.' }, { mechanic: 'earthquake' }, { mechanic: 'rift' }, { mechanic: 'stack' }, { mechanic: 'probe' }, { mechanic: 'orbs' }, { mechanic: 'line' }] }],
  }],
  sources: deltascapeV2Moveset.sources,
  validation: { status: 'approved', reviewedBy: 'Astri', aiAssisted: true, patchVerified: null, researchedOn: '2026-12-04', notes: 'Astri independently audited the Normal inventory before cards. No footage or current-patch play verified; unconfirmed statuses, later rotation and enrage remain gaps.' },
};

// All positions, areas and timings are schematic. Captions identify elevation;
// these top-down diagrams do not depict height as a physical dimension.
const spots = ring(8, 22);
const altitude = (name: string, second: string, alt: string): DiagramDef => ({
  arena, steps: [{ caption: `${name}: ground is dangerous` }, { caption: second }],
  entities: [{ kind: 'boss', id: 'boss', pos: [0, 0] }, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [spots[i]!, spots[i]!]])))],
  effects: [{ kind: 'circle', at: [0, 0], r: 48, tone: 'danger', steps: [0, 0] }], keyStep: 1, alt,
  note: 'Top-down schematic: caption states the party’s elevation.',
});
const orbs: DiagramDef = {
  arena, steps: [{ caption: 'Dark orbs: danger on the ground' }, { caption: 'Levitate above the ground explosions' }, { caption: 'Gold orbs: danger above the ground' }, { caption: 'Stay grounded until the gold orbs explode' }],
  entities: [{ kind: 'boss', id: 'boss', pos: [0, 0] }, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, spots[i]!])) )],
  effects: [{ kind: 'circle', at: [0, 0], r: 48, tone: 'danger', steps: [0, 0] }, { kind: 'circle', at: [0, 0], r: 48, tone: 'warn', steps: [2, 2] }],
  keyStep: 1, alt: 'Dark orbs threaten the ground: levitate. Gold orbs threaten the upper level: stay grounded until they explode.',
  note: 'Separate examples; elevation is stated in each caption, not drawn. Areas schematic.',
};
const centerPositions = Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [ring(8, 30)[i]!, ring(8, 5)[i]!]]));
const center: DiagramDef = {
  arena, steps: [{ caption: 'Mixed spread: both elevations have orbs' }, { caption: 'Move center; 100 Gs brings the party down' }],
  entities: [{ kind: 'boss', id: 'boss', pos: [0, -12] }, ...players(FULL_PARTY, centerPositions)],
  effects: [{ kind: 'circle', at: [0, 0], r: 8, tone: 'safe' }, ...([[-30, -30], [30, -30], [-30, 30], [30, 30]] as Vec[]).map((at) => ({ kind: 'circle' as const, at, r: 17, tone: 'danger' as const, resolve: 1 }))],
  keyStep: 1, alt: 'In the mixed spread orb pattern, move to the center safe spot. 100 Gs brings levitating players down.', note: 'Orb placement and radii representative; elevation stated in caption.',
};
const line: DiagramDef = {
  arena, steps: [{ caption: '-100 Gs: mixed orbs form a line' }, { caption: 'Move to a safe side before the launch' }],
  entities: [{ kind: 'boss', id: 'boss', pos: [0, 0] }, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [[-32 + i * 9, -15], [-32 + i * 9, -36]]])))],
  effects: [{ kind: 'line', from: [-48, 0], dir: 90, width: 22, length: 96, tone: 'danger', resolve: 1 }, { kind: 'knockback', at: 'boss', r: 9, tone: 'warn', steps: [0, 1] }],
  keyStep: 1, alt: 'During -100 Gs, mixed orbs form a line. Move to a safe side before the party is launched.', note: 'Representative east–west line; positions and blast width schematic.',
};
const probe: DiagramDef = {
  arena, steps: [{ caption: 'Maniacal Probe: watch the eye markers' }, { caption: 'Go to the unmarked tentacle at the wall' }],
  entities: [{ kind: 'boss', id: 'boss', pos: [0, 0] }, ...([['n', [0, -42]], ['e', [42, 0]], ['s', [0, 42]], ['w', [-42, 0]]] as [string, Vec][]).map(([id, pos]) => ({ kind: 'add' as const, id, pos, label: id === 'n' ? 'Safe' : 'Eye' })),
    ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [ring(8, 18)[i]!, [-21 + i * 6, -46]]])))],
  effects: [{ kind: 'circle', at: 'e', r: 28, tone: 'danger', resolve: 1 }, { kind: 'circle', at: 's', r: 28, tone: 'danger', resolve: 1 }, { kind: 'circle', at: 'w', r: 28, tone: 'danger', resolve: 1 }],
  keyStep: 1, alt: 'Find a tentacle whose eye marker disappears and stand against the wall behind it. Marked tentacles attack.', note: 'Representative later pattern; the safe tentacle varies.',
};
export const deltascapeV2: Guide = withVisuals(guide, {
  rift: altitude('Aetherial Rift', 'Levitate before sinking', 'Aetherial Rift pulls players into the ground. Levitate before sinking.'),
  earthquake: altitude('Earthquake', 'Levitate before Earthquake resolves', 'Earthquake hits the ground. Use the duty action to levitate before it resolves.'),
  orbs,
  center, line, probe,
  gaze: lookAway({ arena, caption: 'Demon Eye: turn away from the boss', alt: 'Turn away from the boss for Demon Eye. Levitate as well if dark ground orbs are present.', note: 'Orb overlap not shown.' }),
  stack: stackOn({ arena, target: 'h1', captions: ['Gravitational Explosion: a player is marked', 'Stack at the marked player’s elevation'], alt: 'Gather on the marked player at the same elevation. Use the duty action if the target is airborne.', note: 'Top-down view; match the target’s elevation.' }),
  wave: frontalCone({ arena, captions: ['Paranormal Wave: wide frontal cleave', 'Tank faces away; party avoids the front'], alt: 'Keep Catastrophe facing away from the party and avoid its frontal cleave.', note: 'Cone angle and range schematic.' }),
  buster: tankbuster({ arena, caption: 'Evilsphere: mitigate the main tank hit', alt: 'Evilsphere hits the main tank. Mitigate and heal.' }),
  tremblor: raidwide({ arena, caption: 'Tremblor: heal the raidwide', alt: 'Tremblor damages the party. Healers restore the group.' }),
  'gravity-wave': raidwide({ arena, caption: 'Gravitational Wave: heal the raidwide', alt: 'Gravitational Wave damages the party. Healers restore the group.' }),
});
