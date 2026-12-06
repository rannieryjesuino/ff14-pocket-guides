import { angleTo, polar } from '../../diagram/geometry';
import {
  FULL_PARTY,
  cluster,
  linesPattern,
  lookAwayFrom,
  players,
  raidwide,
  ring,
  staging,
  tankbuster,
} from '../../diagram/templates';
import type { DiagramDef, Effect, Vec } from '../../diagram/types';
import type { Guide } from '../types';
import { sigmascapeV4Moveset } from '../movesets/sigmascape-v4';
import { withVisuals } from './shared';

const arena = { shape: 'circle' as const, edge: 'deadly' as const };

const guide: Guide = {
  dutyId: 'sigmascape-v4',
  difficulty: 'normal',
  encounters: [
    {
      id: 'kefka',
      name: 'Kefka',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Watch the open platform edge, read question-mark (?) Trickery telegraphs for inversions or stacks, and handle the three Statue of the Gods tiers.',
      mechanics: [
        {
          id: 'aero-assault',
          name: 'Aero Assault',
          tell: 'Kefka teleports to the arena edge via Timely Teleport and winds up a knockback.',
          categories: ['knockback', 'arena'],
          severity: 'lethal',
          summary: true,
          action: 'Stand directly in front of Kefka aligned to be knocked toward the center of the platform, or use knockback immunity.',
          consequence: 'The open platform edge is deadly; misaligned players are thrown off for an instant KO.',
          details: [
            'Unlike the frontal cone follow-up, Aero Assault requires standing in front of Kefka rather than beside him.',
            'Players knocked off the edge can be resurrected after a short delay.',
          ],
        },
        {
          id: 'shockwave',
          name: 'Shockwave',
          tell: 'The Statue of the Gods charges a blue orb in its hand on the west side; it may stay or flash east.',
          categories: ['knockback', 'arena'],
          severity: 'lethal',
          summary: true,
          action: 'Watch the blue orb’s final side, then stand close to that side so the knockback pushes you across the platform instead of off.',
          consequence: 'Standing on the far side or misreading the flash throws players off the deadly arena edge.',
          details: [
            'During Graven Image, the statue ascends across Bottom, Middle, and Top tiers as Kefka’s HP drops.',
            'Bottom Tier pairs Shockwave with Wave Cannon line AoEs from the center blue orb.',
          ],
        },
        {
          id: 'blizzard-blitz',
          name: 'Blizzard Blitz',
          tell: 'Kefka casts a donut or point-blank circle telegraph, sometimes covered in question marks (?).',
          categories: ['aoe', 'donut', 'debuff'],
          severity: 'high',
          summary: true,
          action: 'Move in for a donut or out for a circle normally; when question marks (?) appear, invert and stand inside the marked AoE.',
          consequence: 'Standing in the active danger zone deals damage and applies failure penalties.',
          details: [
            'Trickery (?) reverses Blizzard Blitz safe and danger zones.',
          ],
        },
        {
          id: 'flagrant-fire',
          name: 'Flagrant Fire',
          tell: 'Orange spread markers appear on players, or a single stack marker with question marks (?) appears.',
          categories: ['spread', 'stack', 'debuff'],
          severity: 'high',
          summary: true,
          action: 'Spread apart when orange markers appear; gather on the single stack marker for the fake (?) version.',
          consequence: 'Overlapping spreads or failing to share the stack hit causes heavy damage and potential deaths.',
          details: [
            'The fake (?) version is a single party stack, not a generic inversion of every marker.',
          ],
        },
        {
          id: 'thrumming-thunder',
          name: 'Thrumming Thunder',
          tell: 'Intersecting straight-line AoEs span the arena, sometimes marked with question marks (?).',
          categories: ['line', 'debuff'],
          severity: 'high',
          summary: true,
          action: 'Step out of the lines normally; if question marks (?) appear, stand inside the marked lines or intersections.',
          consequence: 'Being hit deals avoidable damage and applies failure penalties.',
          uncertain: 'Exact Normal-mode line count and real/fake pattern frequency are not verified from footage.',
        },
        {
          id: 'timely-teleport',
          name: 'Timely Teleport',
          tell: 'Two black-and-white circles appear; Kefka teleports to the second circle and immediately cleaves in front.',
          categories: ['cone', 'cleave'],
          severity: 'high',
          summary: true,
          action: 'Move promptly to the near sides of Kefka’s destination circle unless he follows with Aero Assault.',
          consequence: 'Standing in front of his destination circle eats a wide frontal cone cleave.',
          details: [
            'Check whether the follow-up is the immediate cone (move to the near sides) or Aero Assault (stand in front toward center).',
          ],
          uncertain: 'Exact Normal-mode cast name for the frontal cone follow-up is unconfirmed.',
        },
        {
          id: 'wave-cannon',
          name: 'Wave Cannon',
          tell: 'Bottom-tier Statue of the Gods charges a center blue orb and projects telegraphed line AoEs.',
          categories: ['line', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Move out of the telegraphed line AoEs while positioning for the paired Shockwave knockback.',
          consequence: 'Getting clipped by the lines deals avoidable damage and risks knockback misalignment.',
        },
        {
          id: 'middle-tier',
          name: 'Graven Image — Middle Tier',
          tell: 'The middle tier of the statue charges a purple orb on the west or a yellow orb on the east.',
          categories: ['cleave', 'arena'],
          severity: 'high',
          summary: true,
          action: 'Move to the half of the arena opposite the glowing orb before it blasts that side.',
          consequence: 'Staying on the orb’s half hits for heavy damage.',
          uncertain: 'Exact Normal-mode cast name for the Middle Tier orb blast is unconfirmed.',
        },
        {
          id: 'indolent-will',
          name: 'Indolent Will',
          tell: 'A purple eye gaze icon appears on the top tier of the Statue of the Gods.',
          categories: ['gaze', 'debuff'],
          severity: 'high',
          summary: true,
          action: 'Turn your character away from the statue before the cast resolves.',
          consequence: 'Facing the statue inflicts gaze damage and failure penalties.',
        },
        {
          id: 'ave-maria',
          name: 'Ave Maria',
          tell: 'A yellow eye icon with a question mark (?) appears on the top tier of the statue.',
          categories: ['gaze', 'debuff'],
          severity: 'high',
          summary: true,
          action: 'Face directly toward the statue before the cast finishes.',
          consequence: 'Looking away fails the Trickery gaze and applies damage and penalties.',
        },
        {
          id: 'hyperdrive',
          name: 'Hyperdrive',
          tell: 'Cast bar on the main tank accompanied by falling weights (also written Hyper Drive on the wiki).',
          categories: ['tankbuster'],
          severity: 'moderate',
          summary: true,
          action: 'Main tank uses defensive cooldowns; healers spot-heal the target.',
          roles: {
            tank: 'Use mitigation for the heavy magic hit.',
            healer: 'Spot-heal the main tank after the impact.',
          },
        },
        {
          id: 'ultima-upsurge',
          name: 'Ultima Upsurge',
          tell: 'Kefka casts Ultima Upsurge; in the upper loop it casts twice back-to-back.',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: true,
          action: 'Mitigate and heal through party-wide magic damage, especially during the double cast in the upper loop.',
          roles: {
            healer: 'Top the party between back-to-back Ultima Upsurge casts in the upper loop.',
          },
        },
      ],
      phases: [
        {
          id: 'opening',
          name: 'Opening & Trickery rotation',
          order: 'variable',
          sequence: [
            { note: 'Exact cast order and HP thresholds vary and are not fully verified from footage.' },
            { mechanic: 'hyperdrive' },
            { mechanic: 'ultima-upsurge' },
            { mechanic: 'blizzard-blitz' },
            { mechanic: 'flagrant-fire' },
            { mechanic: 'thrumming-thunder' },
            { mechanic: 'timely-teleport' },
            { mechanic: 'aero-assault' },
          ],
        },
        {
          id: 'statue-tiers',
          name: 'Statue of the Gods tiers & upper loop',
          trigger: 'As Kefka’s HP drops through Bottom, Middle, and Top tiers',
          order: 'variable',
          sequence: [
            { note: 'Upper loop confirmed after statue tiers with double Ultima Upsurge; full late cast order remains unverified.' },
            { mechanic: 'wave-cannon' },
            { mechanic: 'shockwave' },
            { mechanic: 'middle-tier' },
            { mechanic: 'indolent-will' },
            { mechanic: 'ave-maria' },
            { mechanic: 'ultima-upsurge', note: 'Casts twice back-to-back in the upper loop.' },
          ],
        },
      ],
    },
  ],
  sources: sigmascapeV4Moveset.sources,
  validation: {
    status: 'approved', reviewedBy: 'Ranniery',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: '2026-12-05',
    notes:
      'Astri independently audited the Normal moveset inventory before cards using Console Games Wiki, cactbot o8n.txt, and FFXIV Pocket Guide. No in-game or current-patch verification; exact failure debuff names, Timely Teleport cone and Middle Tier cast names, HP thresholds, and full upper-loop ordering remain unverified.',
  },
};

// All positions, radii, and timings are schematic, not measured from footage.
const moveMap = (start: Vec[], end: Vec[]) =>
  Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [start[i]!, end[i]!]]));

const aeroAssault: DiagramDef = {
  arena,
  steps: [
    { caption: 'Aero Assault: line up in front toward center' },
    { caption: 'Knockback pushes the party safely inward' },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -34], facing: 180 },
    ...players(
      FULL_PARTY,
      moveMap(
        [[-15, -20], [-5, -20], [5, -20], [15, -20], [-15, -12], [-5, -12], [5, -12], [15, -12]],
        [[-15, 4], [-5, 4], [5, 4], [15, 4], [-15, 12], [-5, 12], [5, 12], [15, 12]],
      ),
    ),
  ],
  effects: [
    { kind: 'knockback', at: 'boss', r: 12, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [0, -18], to: [0, 8], steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'After Timely Teleport to the edge, stand directly in front of Kefka so Aero Assault knocks everyone toward the arena center.',
  note: 'Positions and push distance illustrative.',
};

const shockwave: DiagramDef = {
  arena,
  steps: [
    { caption: 'Shockwave: stand near the orb’s final side' },
    { caption: 'Knockback pushes the party across the arena' },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'orb', label: 'Orb', pos: [-38, 0], size: 4 },
    ...players(
      FULL_PARTY,
      moveMap(
        [[-24, -15], [-24, -5], [-24, 5], [-24, 15], [-16, -15], [-16, -5], [-16, 5], [-16, 15]],
        [[8, -15], [8, -5], [8, 5], [8, 15], [16, -15], [16, -5], [16, 5], [16, 15]],
      ),
    ),
  ],
  effects: [
    { kind: 'knockback', at: 'orb', r: 12, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [-20, 0], to: [12, 0], steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'Watch whether the west blue orb flashes to the east, then stand near its final side so Shockwave knocks you across the platform.',
  note: 'West orb placement shown as example; push distance illustrative.',
};

const blizzardMid = ring(8, 9, 0);
const blizzardEnd = ring(8, 28, 0);
const blizzardStart = ring(8, 22, 0);
const blizzardBlitz: DiagramDef = {
  arena,
  steps: [
    { caption: 'Blizzard Blitz: check donut vs. ? Trickery' },
    { caption: 'Normal donut: stack inside Kefka’s hitbox' },
    { caption: 'With ? Trickery: stand inside the marked AoE' },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    ...players(
      FULL_PARTY,
      Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [blizzardStart[i]!, blizzardMid[i]!, blizzardEnd[i]!]])),
    ),
  ],
  effects: [
    { kind: 'donut', at: 'boss', inner: 15, outer: 50, tone: 'ice', resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: 'boss', r: 16, tone: 'danger', resolve: 2, steps: [2, 2] },
    { kind: 'donut', at: 'boss', inner: 16, outer: 50, tone: 'safe', steps: [2, 2] },
  ],
  keyStep: 1,
  alt: 'Blizzard Blitz hits either a donut or point-blank circle; step into the safe spot normally, or stand inside the marked AoE when question marks appear.',
  note: 'Shows normal donut (step 1) and ? Trickery inversion (step 2). Radii illustrative.',
};

const fireStart = ring(8, 18, 0);
const fireSpread = ring(8, 36, 0);
const fireStack = cluster(8, [0, 20], 4);
const flagrantFire: DiagramDef = {
  arena,
  steps: [
    { caption: 'Flagrant Fire: check spread vs. ? stack' },
    { caption: 'Orange markers: spread apart cleanly' },
    { caption: 'Fake (?) version: gather on one stack marker' },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -6], facing: 180 },
    ...players(
      FULL_PARTY,
      Object.fromEntries(
        FULL_PARTY.map((m, i) => [
          m.id,
          [fireStart[i]!, fireSpread[i]!, m.id === 'h1' ? [0, 20] : fireStack[i]!],
        ]),
      ),
    ),
  ],
  effects: [
    ...FULL_PARTY.map(
      (m): Effect => ({ kind: 'marker', marker: 'spread', on: m.id, r: 8, resolve: 1, steps: [0, 1] }),
    ),
    { kind: 'marker', marker: 'stack', on: 'h1', r: 9, resolve: 2, steps: [2, 2] },
  ],
  keyStep: 1,
  alt: 'Spread apart for orange Flagrant Fire markers, or gather on the single stack marker when the fake question-mark version appears.',
  note: 'Spread (step 1) and fake ? stack (step 2); stack target illustrative.',
};

const thrummingThunder = linesPattern({
  arena,
  lines: [
    { from: [-16, -48], dir: 180, width: 10, length: 96 },
    { from: [16, -48], dir: 180, width: 10, length: 96 },
    { from: [-48, -16], dir: 90, width: 10, length: 96 },
    { from: [-48, 16], dir: 90, width: 10, length: 96 },
  ],
  captions: [
    'Thrumming Thunder: intersecting line telegraphs',
    'Stay outside lines (or inside if ? appears)',
  ],
  safe: {
    t1: [-4, -30],
    t2: [4, -30],
    h1: [-4, 30],
    h2: [4, 30],
    d1: [-30, -4],
    d2: [-30, 4],
    d3: [30, -4],
    d4: [30, 4],
  },
  alt: 'Thrumming Thunder projects intersecting line AoEs across the arena. Step outside the lines normally, or inside marked lines if question marks appear.',
  note: 'Normal dodge shown; line count and spacing illustrative.',
});

const timelyTeleport: DiagramDef = {
  arena,
  steps: [
    { caption: 'Timely Teleport: Kefka jumps to the edge circle' },
    { caption: 'Frontal cone: stand on near sides of destination' },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [[0, 0], [0, -34]], facing: 180 },
    ...players(
      FULL_PARTY,
      moveMap(
        ring(8, 18, 0),
        [[-18, -32], [-25, -28], [-14, -37], [-21, -34], [18, -32], [25, -28], [14, -37], [21, -34]],
      ),
    ),
  ],
  effects: [
    { kind: 'circle', at: [0, 0], r: 8, tone: 'neutral', steps: [0, 0] },
    { kind: 'circle', at: [0, -34], r: 8, tone: 'warn', steps: [0, 1] },
    { kind: 'cone', at: [0, -34], dir: 180, angle: 120, r: 72, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [-10, -14], to: [-20, -32], steps: [0, 1] },
    { kind: 'arrow', from: [10, -14], to: [20, -32], steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'Kefka teleports to a second circle and fires a wide frontal cone. Move to the near sides of his destination circle.',
  note: 'Cone angle and cast name unconfirmed; positions illustrative.',
};

const waveCannon = linesPattern({
  arena,
  extraEntities: [{ kind: 'add', id: 'statue-orb', label: 'Orb', pos: [0, -45], size: 4 }],
  lines: [
    { from: [-24, -48], dir: 180, width: 10, length: 96 },
    { from: [0, -48], dir: 180, width: 10, length: 96 },
    { from: [24, -48], dir: 180, width: 10, length: 96 },
  ],
  captions: [
    'Wave Cannon: statue fires telegraphed lines',
    'Stand in safe lanes between lines for Shockwave',
  ],
  safe: {
    t1: [-12, -20],
    t2: [12, -20],
    h1: [-12, -6],
    h2: [12, -6],
    d1: [-12, 8],
    d2: [12, 8],
    d3: [-12, 22],
    d4: [12, 22],
  },
  alt: 'Wave Cannon fires telegraphed line AoEs from the center statue orb. Move into the safe gaps while watching Shockwave.',
  note: 'Line count and spacing illustrative.',
});

const middleTier: DiagramDef = {
  arena,
  steps: [
    { caption: 'Middle Tier: orb charges on one half (W purple / E yellow)' },
    { caption: 'Move to the half without the glowing orb' },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'orb', label: 'Orb', pos: [-32, -32], size: 4 },
    ...players(FULL_PARTY, moveMap(ring(8, 16, 0), cluster(8, [22, 0], 10))),
  ],
  effects: [
    { kind: 'half', at: [0, 0], dir: 270, tone: 'poison', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [-8, 0], to: [18, 0], steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'The middle tier of the statue charges a purple orb on the west or yellow orb on the east and blasts that half. Cross to the opposite half.',
  note: 'West purple orb shown as example; cast name unconfirmed.',
};

const aveMariaSpots = staging(FULL_PARTY);
const aveMariaStatue: Vec = [0, -42];
const aveMaria: DiagramDef = {
  arena,
  steps: [{ caption: 'Ave Maria: yellow ? eye — look AT the statue' }],
  entities: [
    { kind: 'add', id: 'statue', label: 'Statue ?', pos: aveMariaStatue, size: 4 },
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, aveMariaSpots),
  ],
  effects: [
    { kind: 'marker', marker: 'gaze', on: 'statue', tone: 'warn' },
    ...Object.values(aveMariaSpots).map((p): Effect => {
      const a = angleTo(p, aveMariaStatue);
      return { kind: 'arrow', from: polar(a, 4, p), to: polar(a, 11, p), tone: 'safe' };
    }),
  ],
  alt: 'Ave Maria shows a yellow eye with a question mark on the statue. Face toward the statue until the cast resolves.',
  note: 'Arrows show character facing toward the statue.',
};

export const sigmascapeV4: Guide = withVisuals(guide, {
  'aero-assault': aeroAssault,
  shockwave,
  'blizzard-blitz': blizzardBlitz,
  'flagrant-fire': flagrantFire,
  'thrumming-thunder': thrummingThunder,
  'timely-teleport': timelyTeleport,
  'wave-cannon': waveCannon,
  'middle-tier': middleTier,
  'indolent-will': lookAwayFrom({
    arena,
    from: [0, -42],
    addGaze: true,
    label: 'Statue',
    caption: 'Indolent Will: purple eye — look away from statue',
    alt: 'Indolent Will shows a purple eye on the statue. Turn your character away from the statue until it resolves.',
    note: 'Arrows show facing away from the statue.',
  }),
  'ave-maria': aveMaria,
  hyperdrive: tankbuster({
    arena,
    caption: 'Hyperdrive: mitigate heavy hit on main tank',
    alt: 'Hyperdrive strikes the main tank for heavy magic damage. Mitigate and spot-heal.',
  }),
  'ultima-upsurge': raidwide({
    arena,
    caption: 'Ultima Upsurge: heal party (double in upper loop)',
    alt: 'Ultima Upsurge deals party-wide magic damage and casts twice back-to-back in the upper loop.',
  }),
});
