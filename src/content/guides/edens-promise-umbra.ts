import { FULL_PARTY, players, raidwide, staging } from '../../diagram/templates';
import type { DiagramDef, Effect, Entity, Vec } from '../../diagram/types';
import { edensPromiseUmbraMoveset } from '../movesets/edens-promise-umbra';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const arena = { shape: 'square' as const, edge: 'deadly' as const };

const tile = (
  cx: number,
  cy: number,
  tone: Effect['tone'],
  steps: [number, number],
  resolve?: number,
): Effect => ({ kind: 'line', from: [cx, cy - 10], dir: 180, width: 20, length: 20, tone, steps, resolve });

const guide: Guide = {
  dutyId: 'edens-promise-umbra',
  difficulty: 'normal',
  encounters: [
    {
      id: 'cloud-of-darkness',
      name: 'Cloud of Darkness',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Square arena with Empty Plane 5×5 tile drops (no Savage tile ownership in Normal), simultaneous center and corner hazards, four 1-person towers, cloud and ghost waves, and Obscure Woods knockback, two-stage tethers, and wall cues.',
      mechanics: [
        {
          id: 'empty-plane-tiles',
          name: 'Empty Plane — 5×5 Warning Tiles',
          tell: 'Platform shifts to a 5×5 tile grid; standing on a tile turns its warning yellow then red before it drops.',
          categories: ['arena'],
          severity: 'lethal',
          summary: true,
          action: 'Move off any warning tile onto an intact tile; occupied tiles do not reset until everyone leaves them.',
          consequence: 'Staying on a tile when it drops causes a lethal fall.',
          details: [
            'Normal uses shared 5×5 warning tiles without the Savage per-player tile-ownership break system.',
          ],
        },
        {
          id: 'flood-of-emptiness',
          name: 'Flood of Emptiness (Center & Corners)',
          tell: 'Flood of Emptiness pairs a central Mire of Despair death zone with Earth-Shattering Particle Beam on all four corners.',
          categories: ['arena', 'aoe'],
          severity: 'lethal',
          summary: true,
          action: 'Leave both the center tile and all four corner tiles simultaneously; stand on intact non-central tiles and keep moving off warnings.',
          consequence: 'Remaining in the center Mire of Despair or on the four vanishing corners is lethal.',
          details: [
            'Mire of Despair makes the center unsafe at the exact same time Earth-Shattering Particle Beam (5225) destroys the four corner tiles.',
          ],
        },
        {
          id: 'obscure-woods-knockback',
          name: 'Obscure Woods / Flood of Obscurity & Waste Away',
          tell: 'Arena shifts to Obscure Woods with eight edge hazard seeds and a center-origin Waste Away knockback.',
          categories: ['knockback', 'arena'],
          severity: 'lethal',
          summary: true,
          action: 'Stand close to the center facing a clean gap between the eight edge hazard seeds so Waste Away lands you safely on the platform.',
          consequence: 'Bad angle or distance knocks you into an edge seed area or off the arena.',
          details: [
            'Flood of Obscurity places eight edge hazard seeds while Waste Away (55DE) knocks players outward from the center.',
          ],
        },
        {
          id: 'particle-concentration',
          name: 'Particle Concentration / Particle Beam',
          tell: 'Four soak towers appear across the arena during Particle Concentration.',
          categories: ['tower', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Assign at least one player to each of the four towers and remain inside until Particle Beam impacts.',
          consequence: 'Unsoaked towers increase raid damage from Particle Beam.',
          uncertain: 'Exact secondary status or damage penalty from an unsoaked Normal tower is unverified.',
        },
        {
          id: 'hypercharged-condensation',
          name: 'Hypercharged Condensation (Cloud Adds)',
          tell: 'Hypercharged Condensation spawns two cloud adds that drift inward toward Cloud of Darkness.',
          categories: ['adds'],
          severity: 'high',
          summary: true,
          action: 'Focus down both cloud adds before they reach the boss; stand directly in a cloud’s path to block and slow its movement.',
          consequence: 'Allowing clouds to reach Cloud of Darkness empowers or damages the raid.',
          roles: {
            tank: 'Step into a cloud’s path to slow its advance while the party burns it.',
            dps: 'Switch to both cloud adds immediately and kill them before arrival.',
          },
          uncertain: 'Exact failure status or damage when a cloud reaches the boss in Normal is unverified.',
        },
        {
          id: 'summon-anti-air',
          name: 'Summon & Anti-Air Particle Beam',
          tell: 'Two ghosts spawn on the arena edges showing facing line telegraphs while the boss casts ringless Anti-Air Particle Beam.',
          categories: ['adds', 'line', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Move outside the boss’s point-blank blast and out of both ghosts’ facing lanes onto a safe intact tile.',
          consequence: 'Taking the boss point-blank or a ghost line deals heavy avoidable damage.',
          details: [
            'Follows the Empty Plane cloud wave; read both ghosts’ facing lines early because Anti-Air Particle Beam (55DC) has no ground ring.',
          ],
          uncertain: 'Exact in-game add names of the two summoned ghosts are unverified.',
        },
        {
          id: 'art-of-darkness',
          name: 'Art of Darkness (Orbed Hand Cleave)',
          tell: 'A glowing orb appears in Cloud of Darkness’s left or right hand.',
          categories: ['cleave'],
          severity: 'high',
          summary: true,
          action: 'Move to the half of the arena opposite the hand holding the glowing orb.',
          consequence: 'Standing on the orbed side takes heavy half-arena cleave damage.',
        },
        {
          id: 'wide-angle-particle-beam',
          name: 'Wide-Angle Particle Beam',
          tell: 'Wide-Angle Particle Beam cast without wall tethers.',
          categories: ['cone'],
          severity: 'high',
          summary: true,
          action: 'Move behind Cloud of Darkness to avoid the large frontal cone.',
          consequence: 'Standing in front takes heavy frontal cone damage.',
          details: [
            'Distinct from the gold-tethered Wide-Angle Phaser mechanic in Obscure Woods.',
          ],
        },
        {
          id: 'evil-seed',
          name: 'Evil Seed (Puddles & Death Zone Tethers)',
          tell: 'Eight puddles appear beneath players and become tethered Death Zone hazards.',
          categories: ['puddle', 'tether', 'debuff'],
          severity: 'high',
          summary: true,
          action: 'Drop puddles cleanly, stay close to your tethered Death Zone until the tether changes, then run away to break it.',
          consequence: 'Breaking early or standing inside active Death Zones deals heavy hazard damage.',
          details: [
            'Two-stage tether: hold close to the spawned Death Zone first, then sprint away once the tether state changes.',
          ],
        },
        {
          id: 'wide-angle-phaser',
          name: 'Wide-Angle Phaser (Gold Side Tethers)',
          tell: 'Gold tethers connect Cloud of Darkness to one side wall.',
          categories: ['tether', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Move close toward the gold-tethered side safely to avoid the wide sweep.',
          consequence: 'Standing away from the gold-tethered side gets hit by Wide-Angle Phaser.',
          uncertain: 'Precise safe-pocket width along the gold-tethered side is unverified.',
        },
        {
          id: 'rejuvenating-balm',
          name: 'Rejuvenating Balm (Purple Opposite Wall Tethers)',
          tell: 'Purple tethers link Cloud of Darkness to two opposite walls.',
          categories: ['tether', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Move away from both purple-tethered walls into the narrow safe gap between the large blasts without crossing any center death zone.',
          consequence: 'Standing near either purple-tethered wall gets clipped by massive wall blasts.',
          uncertain: 'Exact safe-gap width between the two wall blasts is unverified.',
        },
        {
          id: 'bad-vibrations',
          name: 'Bad Vibrations (Stygian Arbor)',
          tell: 'Stygian Arbor hazards in Obscure Woods cast Bad Vibrations around their footprints.',
          categories: ['adds', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Step out of every Stygian Arbor hazard circle while keeping track of the boss and wall tethers.',
          consequence: 'Standing inside a Stygian Arbor circle deals heavy AoE damage.',
        },
        {
          id: 'zero-form-particle-beam',
          name: 'Zero-Form Particle Beam',
          tell: 'Tankbuster marker on the main tank for Zero-Form Particle Beam (55EB).',
          categories: ['tankbuster', 'line'],
          severity: 'moderate',
          summary: true,
          action: 'Main tank mitigates and aims the line tankbuster away; everyone else stays out of the line.',
          consequence: 'Unmitigated hit or clipping teammates deals heavy line damage.',
          roles: {
            tank: 'Use defensive mitigation and keep the beam angled away from the party.',
            healer: 'Shield or heal the targeted tank.',
          },
        },
        {
          id: 'ground-razing-particle-beam',
          name: 'Ground-Razing Particle Beam',
          tell: 'Cast bar for Ground-Razing Particle Beam (55ED).',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: true,
          action: 'Group for mitigation and AoE healing through the unavoidable raidwide.',
          roles: {
            healer: 'Top off the party after the raidwide lands.',
          },
        },
      ],
      phases: [
        {
          id: 'phase-1',
          name: 'Phase 1 — Opening Mechanics',
          order: 'variable',
          sequence: [
            { mechanic: 'ground-razing-particle-beam' },
            { mechanic: 'art-of-darkness' },
            { mechanic: 'wide-angle-particle-beam' },
            { mechanic: 'zero-form-particle-beam' },
            { note: 'Exact cast timestamps omitted; timeline offsets are not treated as verified timings.' },
          ],
        },
        {
          id: 'phase-2',
          name: 'Phase 2 — Empty Plane (5×5 Tiles)',
          order: 'variable',
          sequence: [
            { mechanic: 'empty-plane-tiles' },
            { mechanic: 'flood-of-emptiness' },
            { mechanic: 'particle-concentration' },
            { mechanic: 'hypercharged-condensation' },
            { mechanic: 'summon-anti-air' },
          ],
        },
        {
          id: 'phase-3',
          name: 'Phase 3 — Obscure Woods & Loop',
          order: 'variable',
          sequence: [
            { mechanic: 'obscure-woods-knockback' },
            { mechanic: 'evil-seed' },
            { mechanic: 'wide-angle-phaser' },
            { mechanic: 'rejuvenating-balm' },
            { mechanic: 'bad-vibrations' },
            { note: 'Deluge of Darkness transition/loop details and whether any Normal hard boss enrage exists remain unverified.' },
          ],
        },
      ],
    },
  ],
  sources: edensPromiseUmbraMoveset.sources,
  validation: {
    status: 'approved', reviewedBy: 'Ranniery',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: '2026-12-06',
    notes:
      'Moveset inventory independently audited by Astri before cards (2026-12-06). Pending review. No synced current-patch footage or direct combat logs checked; Deluge of Darkness transition/loop details, exact summoned ghost names, missed tower/cloud secondary statuses, exact safe-zone dimensions, and Normal hard boss enrage status remain unverified.',
  },
};

const baseStart = staging(FULL_PARTY);

const emptyPlaneTiles: DiagramDef = {
  arena,
  steps: [
    { caption: 'Empty Plane: standing on 5×5 tiles triggers yellow warnings', duration: 1900 },
    { caption: 'Step off red warning tiles so occupied tiles can reset', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -40], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [[-3, -20], [-20, -20]],
      t2: [[4, -20], [20, -20]],
      h1: [[-20, -3], [-20, 20]],
      h2: [[-20, 4], [20, 20]],
      d1: [[20, -3], [-20, -36]],
      d2: [[20, 4], [20, -36]],
      d3: [[-3, 20], [-20, 36]],
      d4: [[4, 20], [20, 36]],
    }),
  ],
  effects: [
    tile(0, -20, 'warn', [0, 0]),
    tile(-20, 0, 'warn', [0, 0]),
    tile(20, 0, 'warn', [0, 0]),
    tile(0, 20, 'warn', [0, 0]),
    tile(0, -20, 'danger', [1, 1], 1),
    tile(-20, 0, 'danger', [1, 1], 1),
    tile(20, 0, 'danger', [1, 1], 1),
    tile(0, 20, 'danger', [1, 1], 1),
  ],
  keyStep: 1,
  alt: 'On the 5×5 Empty Plane grid, standing on a tile turns its warning from yellow to red before it drops. Move off warned tiles onto intact floor; occupied tiles do not reset until everyone leaves.',
  note: '5×5 tile pattern illustrative; Normal has no Savage tile ownership.',
};

const floodOfEmptiness: DiagramDef = {
  arena,
  steps: [
    { caption: 'Flood of Emptiness: center death zone and 4 corners warn', duration: 1900 },
    { caption: 'Stand on intact non-center, non-corner tiles', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -40], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [[0, -4], [0, -22]],
      t2: [[4, 3], [20, -20]],
      h1: [[-38, -38], [-20, 20]],
      h2: [[38, -38], [20, 20]],
      d1: [[-38, 38], [-20, -20]],
      d2: [[38, 38], [0, 22]],
      d3: [[-4, 3], [-22, 0]],
      d4: [[0, 5], [22, 0]],
    }),
  ],
  effects: [
    tile(0, 0, 'poison', [0, 1], 1),
    tile(-40, -40, 'danger', [0, 1], 1),
    tile(40, -40, 'danger', [0, 1], 1),
    tile(-40, 40, 'danger', [0, 1], 1),
    tile(40, 40, 'danger', [0, 1], 1),
  ],
  keyStep: 1,
  alt: 'Flood of Emptiness activates the central Mire of Despair death zone simultaneously as Earth-Shattering Particle Beam removes all four corner tiles. Move onto intact non-central tiles.',
  note: '5×5 grid layout shown; keep moving off any warned tile.',
};

const obscureWoodsKnockback: DiagramDef = {
  arena,
  steps: [
    { caption: 'Flood of Obscurity spawns 8 edge seeds; Waste Away charges', duration: 1900 },
    { caption: 'Angle close to center to land cleanly between edge seeds', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[-6, -12], [-18, -34]],
      t2: [[6, -12], [18, -34]],
      h1: [[-12, -6], [-34, -18]],
      h2: [[12, -6], [34, -18]],
      d1: [[-12, 6], [-34, 18]],
      d2: [[12, 6], [34, 18]],
      d3: [[-6, 12], [-18, 34]],
      d4: [[6, 12], [18, 34]],
    }),
  ],
  effects: [
    ...[
      [-42, -42], [42, -42], [-42, 42], [42, 42],
      [0, -43], [43, 0], [0, 43], [-43, 0],
    ].map((at): Effect => ({ kind: 'circle', at: at as Vec, r: 7, tone: 'poison', steps: [0, 1] })),
    { kind: 'knockback', at: 'boss', r: 22, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [-6, -12], to: [-17, -32], steps: [0, 1] },
    { kind: 'arrow', from: [6, -12], to: [17, -32], steps: [0, 1] },
    { kind: 'arrow', from: [-6, 12], to: [-17, 32], steps: [0, 1] },
    { kind: 'arrow', from: [6, 12], to: [17, 32], steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'Flood of Obscurity places eight edge hazard seeds while Waste Away knocks players outward from the center. Position close to center facing an open lane between seeds to land safely on the platform.',
  note: 'Seed radius and knockback distance illustrative.',
};

const particleConcentration: DiagramDef = {
  arena,
  steps: [
    { caption: 'Particle Concentration: four 1-person towers spawn', duration: 1900 },
    { caption: 'Put at least one player in each tower until impact', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -40], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [baseStart.t1!, [0, -20]],
      t2: [baseStart.t2!, [20, -20]],
      h1: [baseStart.h1!, [-20, 20]],
      h2: [baseStart.h2!, [20, 20]],
      d1: [baseStart.d1!, [-20, -20]],
      d2: [baseStart.d2!, [-20, 0]],
      d3: [baseStart.d3!, [20, 0]],
      d4: [baseStart.d4!, [0, 22]],
    }),
  ],
  effects: [
    { kind: 'tower', at: [-20, -20], r: 7, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'tower', at: [20, -20], r: 7, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'tower', at: [-20, 20], r: 7, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'tower', at: [20, 20], r: 7, tone: 'warn', resolve: 1, steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'Particle Concentration spawns four soak towers. Assign at least one player to each tower and remain inside until Particle Beam resolves.',
  note: 'Tower positions illustrative.',
};

const hyperchargedCondensation: DiagramDef = {
  arena,
  steps: [
    { caption: 'Hypercharged Condensation: two clouds drift toward boss', duration: 1900 },
    { caption: 'Block clouds in front to slow them and burn them down', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'c1', pos: [[-38, 0], [-24, 0]], label: 'Cloud', size: 3.8 },
    { kind: 'add', id: 'c2', pos: [[38, 0], [24, 0]], label: 'Cloud', size: 3.8 },
    ...players(FULL_PARTY, {
      t1: [baseStart.t1!, [-15, 0]],
      t2: [baseStart.t2!, [15, 0]],
      h1: [baseStart.h1!, [-10, 16]],
      h2: [baseStart.h2!, [10, 16]],
      d1: [baseStart.d1!, [-24, -10]],
      d2: [baseStart.d2!, [24, -10]],
      d3: [baseStart.d3!, [-24, 10]],
      d4: [baseStart.d4!, [24, 10]],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'c1', r: 6, tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: 'c2', r: 6, tone: 'warn', steps: [0, 0] },
    { kind: 'arrow', from: [-34, 0], to: [-20, 0], steps: [0, 1] },
    { kind: 'arrow', from: [34, 0], to: [20, 0], steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'Hypercharged Condensation summons two cloud adds that move toward Cloud of Darkness. Players can stand in their path to block and slow them while DPS burn both clouds before arrival.',
  note: 'Cloud spawn positions illustrative.',
};

const summonAntiAir: DiagramDef = {
  arena,
  steps: [
    { caption: 'Summon + Anti-Air: read two ghost lines and boss blast', duration: 1900 },
    { caption: 'Step out of ringless boss blast and both ghost lanes', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'g1', pos: [-44, -20], label: 'Ghost', size: 3.6 },
    { kind: 'add', id: 'g2', pos: [20, -44], label: 'Ghost', size: 3.6 },
    ...players(FULL_PARTY, {
      t1: [baseStart.t1!, [-22, 16]],
      t2: [baseStart.t2!, [0, 26]],
      h1: [baseStart.h1!, [-34, 18]],
      h2: [baseStart.h2!, [38, 16]],
      d1: [baseStart.d1!, [-24, 28]],
      d2: [baseStart.d2!, [38, 28]],
      d3: [baseStart.d3!, [-36, 32]],
      d4: [baseStart.d4!, [-12, 26]],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'boss', r: 17, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'line', from: 'g1', dir: 90, width: 18, length: 94, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'line', from: 'g2', dir: 180, width: 18, length: 94, tone: 'danger', resolve: 1, steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'Two summoned ghosts project facing line AoEs across the platform while Cloud of Darkness casts ringless point-blank Anti-Air Particle Beam. Move out of the center blast and both ghost lanes onto safe intact tiles.',
  note: 'Ghost positions and line widths illustrative; Anti-Air has no floor ring.',
};

const artOfDarkness: DiagramDef = {
  arena,
  steps: [
    { caption: 'Art of Darkness: glowing orb marks the cleave side', duration: 1800 },
    { caption: 'Move to the half opposite the orbed hand', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'orb', pos: [11, -3], label: 'Orb', size: 2.6, steps: [0, 0] },
    ...players(FULL_PARTY, {
      t1: [baseStart.t1!, [-18, -14]],
      t2: [baseStart.t2!, [-28, -14]],
      h1: [baseStart.h1!, [-20, 8]],
      h2: [baseStart.h2!, [-30, 12]],
      d1: [baseStart.d1!, [-18, 22]],
      d2: [baseStart.d2!, [-28, 24]],
      d3: [baseStart.d3!, [-36, -4]],
      d4: [baseStart.d4!, [-36, 18]],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'orb', r: 5, tone: 'warn', steps: [0, 0] },
    { kind: 'half', at: 'boss', dir: 90, tone: 'danger', resolve: 1, steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'Cloud of Darkness holds a glowing orb in one hand to telegraph which half of the arena Art of Darkness will cleave. Move to the opposite half before it resolves.',
  note: 'East cleave shown; either hand can hold the orb.',
};

const wideAngleParticleBeam: DiagramDef = {
  arena,
  steps: [
    { caption: 'Wide-Angle Particle Beam: large frontal cone telegraphs', duration: 1800 },
    { caption: 'Move behind Cloud of Darkness out of the front', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [baseStart.t1!, [-12, 18]],
      t2: [baseStart.t2!, [12, 18]],
      h1: [baseStart.h1!, [-18, 28]],
      h2: [baseStart.h2!, [18, 28]],
      d1: [baseStart.d1!, [-28, 16]],
      d2: [baseStart.d2!, [28, 16]],
      d3: [baseStart.d3!, [-8, 34]],
      d4: [baseStart.d4!, [8, 34]],
    }),
  ],
  effects: [{ kind: 'cone', at: 'boss', dir: 0, angle: 120, r: 65, tone: 'danger', resolve: 1, steps: [0, 1] }],
  keyStep: 1,
  alt: 'Wide-Angle Particle Beam targets a large frontal cone in front of Cloud of Darkness. Move behind the boss to stay safe.',
  note: 'Cone angle illustrative.',
};

const seedSpots: Vec[] = [
  [-34, -34], [34, -34], [-34, 34], [34, 34],
  [0, -34], [34, 0], [0, 34], [-34, 0],
];
const seedHold: Vec[] = [
  [-25, -25], [25, -25], [-25, 25], [25, 25],
  [0, -24], [24, 0], [0, 24], [-24, 0],
];
const seedBreak: Vec[] = [
  [-12, -12], [12, -12], [-12, 12], [12, 12],
  [0, -16], [16, 0], [0, 16], [-16, 0],
];
const seedEntities: Entity[] = seedSpots.map((pos, i) => ({
  kind: 'add',
  id: `s${i + 1}`,
  pos,
  label: 'Seed',
  size: 2.2,
  steps: [0, 2],
}));
const evilSeed: DiagramDef = {
  arena,
  steps: [
    { caption: 'Evil Seed: eight puddles drop beneath the party', duration: 1900 },
    { caption: 'Stay close to your tethered Death Zone first', duration: 2200 },
    { caption: 'Tether changes: run away to break the tether', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...seedEntities,
    ...players(
      FULL_PARTY,
      Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [seedSpots[i]!, seedHold[i]!, seedBreak[i]!]])),
    ),
  ],
  effects: [
    ...seedSpots.map((at): Effect => ({ kind: 'puddle', at, r: 6.5, tone: 'warn', steps: [0, 0] })),
    ...seedSpots.map((at): Effect => ({ kind: 'puddle', at, r: 6.5, tone: 'poison', steps: [1, 2] })),
    ...FULL_PARTY.map(
      (m, i): Effect => ({ kind: 'tether', from: `s${i + 1}`, to: m.id, tone: 'warn', steps: [1, 1] }),
    ),
    { kind: 'arrow', from: seedHold[0]!, to: seedBreak[0]!, steps: [2, 2] },
    { kind: 'arrow', from: seedHold[1]!, to: seedBreak[1]!, steps: [2, 2] },
  ],
  keyStep: 2,
  alt: 'Evil Seed drops eight puddles that turn into individual Death Zone hazards tethered to each player. Stay close to your Death Zone until the tether state changes, then run away to break it.',
  note: 'Puddle positions and tether-break distance illustrative.',
};

const wideAnglePhaser: DiagramDef = {
  arena,
  steps: [
    { caption: 'Wide-Angle Phaser: gold tethers mark one side wall', duration: 1900 },
    { caption: 'Approach the gold-tethered side safely', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 270 },
    { kind: 'add', id: 'w1', pos: [-48, -18], label: 'Gold', size: 2.5 },
    { kind: 'add', id: 'w2', pos: [-48, 18], label: 'Gold', size: 2.5 },
    ...players(FULL_PARTY, {
      t1: [baseStart.t1!, [-30, -16]],
      t2: [baseStart.t2!, [-30, 16]],
      h1: [baseStart.h1!, [-38, -8]],
      h2: [baseStart.h2!, [-38, 8]],
      d1: [baseStart.d1!, [-28, -28]],
      d2: [baseStart.d2!, [-28, 28]],
      d3: [baseStart.d3!, [-40, -22]],
      d4: [baseStart.d4!, [-40, 22]],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'boss', to: 'w1', tone: 'warn', steps: [0, 1] },
    { kind: 'tether', from: 'boss', to: 'w2', tone: 'warn', steps: [0, 1] },
    { kind: 'half', at: [-18, 0], dir: 90, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [0, 12], to: [-32, 0], steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'Gold side tethers signal Wide-Angle Phaser. Move close to the gold-tethered side safely to stay clear of the sweep.',
  note: 'West gold tether shown; exact safe-zone width illustrative.',
};

const rejuvenatingBalm: DiagramDef = {
  arena,
  steps: [
    { caption: 'Rejuvenating Balm: purple tethers link two opposite walls', duration: 1900 },
    { caption: 'Shelter in the narrow middle gap away from both walls', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'pw', pos: [-48, 0], label: 'Purple', size: 2.5 },
    { kind: 'add', id: 'pe', pos: [48, 0], label: 'Purple', size: 2.5 },
    ...players(FULL_PARTY, {
      t1: [[-24, -18], [-7, -22]],
      t2: [[24, -18], [7, -22]],
      h1: [[-26, -30], [-7, -34]],
      h2: [[26, -30], [7, -34]],
      d1: [[-24, 18], [-7, 22]],
      d2: [[24, 18], [7, 22]],
      d3: [[-26, 30], [-7, 34]],
      d4: [[26, 30], [7, 34]],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'boss', to: 'pw', tone: 'poison', steps: [0, 1] },
    { kind: 'tether', from: 'boss', to: 'pe', tone: 'poison', steps: [0, 1] },
    { kind: 'line', from: [-50, 0], dir: 90, width: 100, length: 36, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'line', from: [50, 0], dir: 270, width: 100, length: 36, tone: 'danger', resolve: 1, steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'Two opposite purple wall tethers signal Rejuvenating Balm. Move away from both linked walls into the narrow safe gap between the large blasts, without crossing any center death zone.',
  note: 'W/E wall pair shown (can also be N/S); safe-gap width illustrative.',
};

const arborSpots: Vec[] = [[-30, -24], [30, -24], [-30, 24], [30, 24]];
const badVibrations: DiagramDef = {
  arena,
  steps: [
    { caption: 'Bad Vibrations: Stygian Arbor circles telegraph', duration: 1900 },
    { caption: 'Step clear of arbor circles while watching boss tethers', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...arborSpots.map((pos, i): Entity => ({ kind: 'add', id: `a${i + 1}`, pos, label: 'Arbor', size: 3.4 })),
    ...players(FULL_PARTY, {
      t1: [[-24, -14], [0, -14]],
      t2: [[24, -14], [0, -28]],
      h1: [[-24, 14], [-10, 10]],
      h2: [[24, 14], [10, 10]],
      d1: [[-18, -22], [-10, -4]],
      d2: [[18, -22], [10, -4]],
      d3: [[-18, 22], [0, 24]],
      d4: [[18, 22], [0, 36]],
    }),
  ],
  effects: arborSpots.map(
    (at): Effect => ({ kind: 'circle', at, r: 16, tone: 'danger', resolve: 1, steps: [0, 1] }),
  ),
  keyStep: 1,
  alt: 'Stygian Arbor hazards cast circular Bad Vibrations AoEs around themselves. Step out of every Stygian Arbor footprint while watching boss mechanics and wall tethers.',
  note: 'Arbor count, placement, and radius illustrative.',
};

const zeroFormParticleBeam: DiagramDef = {
  arena,
  steps: [
    { caption: 'Zero-Form Particle Beam: line tankbuster targets tank', duration: 1800 },
    { caption: 'Mitigate and aim away; party stays out of the line', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -22], [0, -22]],
      t2: [[10, -14], [22, -6]],
      h1: [baseStart.h1!, [-16, 20]],
      h2: [baseStart.h2!, [16, 20]],
      d1: [baseStart.d1!, [-26, 16]],
      d2: [baseStart.d2!, [26, 16]],
      d3: [baseStart.d3!, [-10, 30]],
      d4: [baseStart.d4!, [10, 30]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 1, steps: [0, 1] },
    { kind: 'line', from: 'boss', dir: 't1', width: 12, length: 55, tone: 'danger', resolve: 1, steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'Zero-Form Particle Beam aims a line tankbuster at the marked tank. Mitigate and aim away from the raid while everyone else stays out of the line.',
};

const groundRazingParticleBeam = raidwide({
  arena,
  caption: 'Ground-Razing Particle Beam: group for raidwide heals',
  alt: 'Ground-Razing Particle Beam deals unavoidable raidwide damage. Stay grouped for mitigation and AoE healing.',
});

export const edensPromiseUmbra: Guide = withVisuals(guide, {
  'empty-plane-tiles': emptyPlaneTiles,
  'flood-of-emptiness': floodOfEmptiness,
  'obscure-woods-knockback': obscureWoodsKnockback,
  'particle-concentration': particleConcentration,
  'hypercharged-condensation': hyperchargedCondensation,
  'summon-anti-air': summonAntiAir,
  'art-of-darkness': artOfDarkness,
  'wide-angle-particle-beam': wideAngleParticleBeam,
  'evil-seed': evilSeed,
  'wide-angle-phaser': wideAnglePhaser,
  'rejuvenating-balm': rejuvenatingBalm,
  'bad-vibrations': badVibrations,
  'zero-form-particle-beam': zeroFormParticleBeam,
  'ground-razing-particle-beam': groundRazingParticleBeam,
});
