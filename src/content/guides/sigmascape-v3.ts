import {
  FULL_PARTY,
  addsAppear,
  cluster,
  inOrOut,
  lineAt,
  linesPattern,
  players,
  raidwide,
  ring,
  soakTowers,
  staging,
  tankbuster,
} from '../../diagram/templates';
import type { DiagramDef, Effect, Vec } from '../../diagram/types';
import type { Guide } from '../types';
import { sigmascapeV3Moveset } from '../movesets/sigmascape-v3';
import { withVisuals } from './shared';

const arena = { shape: 'square' as const, edge: 'wall' as const };

const guide: Guide = {
  dutyId: 'sigmascape-v3',
  difficulty: 'normal',
  encounters: [{
    id: 'guardian',
    name: 'Guardian',
    coverage: { summary: 'partial', detailed: 'partial' },
    overview: 'Watch the monitors outside the arena to preview the next FFVI program, stay away from the electrified edges, and pick up and defeat the summoned add.',
    mechanics: [
      {
        id: 'programs',
        name: 'Load / Run Program & monitors',
        tell: 'Monitors outside the arena show an FFVI sprite during Load, then Run Program summons the add.',
        categories: ['arena', 'adds'],
        severity: 'high',
        summary: true,
        action: 'Check the outer monitors on Load to prepare for Dadaluma, Air Force, Ultros, or Bibliotaph mechanics, then pick up and defeat the add from Run Program.',
        roles: {
          tank: 'Off-tank picks up the summoned add when Run Program resolves.',
          dps: 'Switch to and burn down the summoned add.',
        },
        details: [
          'Load previews the program on the background monitors; Run Program summons the matching add.',
          'Late Air Force programs can interleave Chain Cannon and Main Cannon or Ultros mechanics, and Dadaluma can interleave Magitek Ray.',
        ],
      },
      {
        id: 'electric-wall',
        name: 'Electrified outer wall / Shocked',
        tell: 'The square arena is ringed by an electric barrier.',
        categories: ['arena', 'debuff'],
        severity: 'high',
        summary: true,
        action: 'Stay away from the outer edges so you do not touch the barrier.',
        consequence: 'Touching the wall deals moderate damage and inflicts Shocked (damage-over-time and paralysis-like interruption).',
        uncertain: 'Whether Esuna can cleanse Shocked in Normal is unconfirmed.',
      },
      {
        id: 'dadaluma-shockwave',
        name: 'Shockwave',
        tell: 'Guardian casts Shockwave at the start of the Dadaluma program.',
        categories: ['knockback', 'arena'],
        severity: 'high',
        summary: true,
        action: 'Stand close to Guardian with your back toward the safe interior, or use knockback immunity.',
        consequence: 'Knocks players back; hitting the outer wall deals damage and inflicts Shocked.',
      },
      {
        id: 'chakra-burst',
        name: 'Chakra Burst',
        tell: 'Eight green circular towers appear on the floor during the Dadaluma program.',
        categories: ['tower'],
        severity: 'high',
        summary: true,
        action: 'Split up so one player stands inside each of the eight circles.',
        consequence: 'Unsoaked circles deal raid-wide damage and apply Vulnerability Up.',
      },
      {
        id: 'dadaluma-add',
        name: 'Dadaluma / Aura Cannon',
        tell: 'Dadaluma spawns via Run Program and targets a player with Aura Cannon.',
        categories: ['adds', 'line'],
        severity: 'high',
        summary: true,
        action: 'Off-tank picks up Dadaluma while DPS defeat it; sidestep out of Aura Cannon line AoEs.',
        roles: {
          tank: 'Off-tank picks up Dadaluma and keeps it away from the party.',
          dps: 'Defeat Dadaluma while dodging Aura Cannon.',
        },
      },
      {
        id: 'diffractive-laser',
        name: 'Diffractive Laser',
        tell: 'Guardian opens the Air Force program with a point-blank cast around itself.',
        categories: ['aoe'],
        severity: 'high',
        summary: true,
        action: 'Move out of melee range around Guardian before Diffractive Laser resolves.',
      },
      {
        id: 'missile-simulation',
        name: 'Missile Simulation',
        tell: 'Rows of slow-moving missiles spawn along the arena edges.',
        categories: ['line', 'aoe'],
        severity: 'high',
        summary: true,
        action: 'Weave through the open lanes between travelling missiles.',
        consequence: 'Colliding with a missile deals heavy damage.',
      },
      {
        id: 'bomb-deployment',
        name: 'Bomb Deployment / Interdimensional Bombs',
        tell: 'Two bombs appear with red and blue wire loops; one wire per bomb glows brighter.',
        categories: ['arena', 'tower'],
        severity: 'high',
        summary: true,
        action: 'Have one player step into the brighter glowing wire circle on each bomb to defuse it.',
        consequence: 'Stepping on the wrong wire causes a local impact; leaving a bomb undefused triggers an explosion.',
      },
      {
        id: 'air-force-add',
        name: 'Air Force add',
        tell: 'Air Force spawns via Run Program and fires a conal laser.',
        categories: ['adds', 'cone'],
        severity: 'high',
        summary: true,
        action: 'Off-tank picks up Air Force and turns its cone away; everyone else stays behind or sidesteps the cone while defeating it.',
        roles: {
          tank: 'Off-tank picks up Air Force and faces its cone away from the party.',
          dps: 'Burn down Air Force while avoiding its conal attack.',
        },
        uncertain: 'Cactbot labels the Air Force add attack Plane Laser; its exact official English cast name is not independently verified.',
      },
      {
        id: 'ultros-tentacles',
        name: 'Ink / Tentacle Simulation / Wallop',
        tell: 'Ink puddles form under players, followed by Tentacle Simulation spawns along the arena.',
        categories: ['aoe', 'line'],
        severity: 'high',
        summary: true,
        action: 'Move out of the initial Ink puddles, then dodge clear of the Wallop line attacks from spawned tentacles.',
      },
      {
        id: 'ultros-cannons',
        name: 'Ultros / Chain Cannon & Main Cannon',
        tell: 'Ultros spawns in a corner while airborne Guardian tethers a player for Chain Cannon, then marks the spot for Main Cannon.',
        categories: ['adds', 'aoe', 'proximity'],
        severity: 'high',
        summary: true,
        action: 'Off-tank picks up Ultros; the tethered player kites Chain Cannon away, then everyone runs far from Main Cannon’s proximity marker.',
        roles: {
          tank: 'Off-tank tanks Ultros away from Main Cannon’s drop point.',
          dps: 'Defeat Ultros and run away from Main Cannon when it drops.',
        },
        details: [
          'Keep moving while Chain Cannon fires repeated circles under you so you do not get trapped.',
          'Main Cannon strikes the final Chain Cannon target spot with proximity-based damage.',
        ],
      },
      {
        id: 'demon-simulation',
        name: 'Demon Simulation / Bibliognost',
        tell: 'Six glowing summoning circles appear during the Bibliotaph program.',
        categories: ['tower', 'adds'],
        severity: 'high',
        summary: true,
        action: 'Group up in threes to stand on each active summoning circle until it is sealed.',
        consequence: 'Unsealed circles spawn extra Bibliognost demonic adds.',
      },
      {
        id: 'bibliotaph-add',
        name: 'Bibliotaph / Burst & Darkness',
        tell: 'Bibliotaph spawns after Demon Simulation and casts a point-blank AoE around itself.',
        categories: ['adds', 'aoe'],
        severity: 'high',
        summary: true,
        action: 'Off-tank picks up Bibliotaph while DPS defeat it; move out of melee range for Burst / Darkness.',
        roles: {
          tank: 'Off-tank picks up Bibliotaph and steps out of its point-blank cast if needed.',
          dps: 'Defeat Bibliotaph and step out of melee range for Burst / Darkness.',
        },
      },
      {
        id: 'magitek-ray',
        name: 'Magitek Ray',
        tell: 'Guardian turns toward a random player and casts Magitek Ray with no floor telegraph.',
        categories: ['line', 'debuff'],
        severity: 'high',
        summary: true,
        action: 'Watch where Guardian faces and sidestep out of its front line.',
        consequence: 'Applies stackable Vulnerability Up on hit.',
      },
      {
        id: 'prey-missile',
        name: 'Prey / Missile',
        tell: 'A red Prey marker appears over one player.',
        categories: ['debuff', 'aoe'],
        severity: 'moderate',
        summary: true,
        action: 'Expect missile damage and a fire damage-over-time debuff on the marked player.',
        roles: {
          healer: 'Heal the marked player through the missile hit and fire DoT.',
        },
        uncertain: 'Exact fire DoT debuff name in Normal is unconfirmed.',
      },
      {
        id: 'arm-and-hammer',
        name: 'Arm and Hammer',
        tell: 'Tankbuster cast on the main tank.',
        categories: ['tankbuster'],
        severity: 'moderate',
        summary: true,
        action: 'Mitigate and heal the main tank.',
        roles: {
          tank: 'Use personal mitigation.',
          healer: 'Heal the main tank after the hit.',
        },
        uncertain: 'Whether Arm and Hammer applies a secondary debuff or stun in Normal is unconfirmed.',
      },
      {
        id: 'diffractive-plasma',
        name: 'Diffractive Plasma',
        tell: 'Unavoidable raid-wide magic cast.',
        categories: ['raidwide'],
        severity: 'moderate',
        summary: true,
        action: 'Mitigate and heal the party.',
        roles: {
          healer: 'Restore the party after the hit.',
        },
      },
    ],
    phases: [{
      id: 'fight',
      name: 'Encounter',
      order: 'variable',
      sequence: [
        { note: 'Full Normal program ordering, late loop repetitions, and whether a separate hard enrage exists are not fully verified. Late Air Force may interleave Chain/Main Cannon or Ultros mechanics, and Dadaluma may interleave Magitek Ray.' },
        { mechanic: 'magitek-ray' },
        { mechanic: 'arm-and-hammer' },
        { mechanic: 'diffractive-plasma' },
        { mechanic: 'prey-missile' },
        { mechanic: 'electric-wall' },
        { mechanic: 'programs' },
        { mechanic: 'dadaluma-shockwave' },
        { mechanic: 'chakra-burst' },
        { mechanic: 'dadaluma-add' },
        { mechanic: 'diffractive-laser' },
        { mechanic: 'missile-simulation' },
        { mechanic: 'bomb-deployment' },
        { mechanic: 'air-force-add' },
        { mechanic: 'ultros-tentacles' },
        { mechanic: 'ultros-cannons' },
        { mechanic: 'demon-simulation' },
        { mechanic: 'bibliotaph-add' },
      ],
    }],
  }],
  sources: sigmascapeV3Moveset.sources,
  validation: {
    status: 'approved', reviewedBy: 'Ranniery',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: '2026-12-05',
    notes: 'Astri independently audited the Normal moveset inventory before cards using Console Games Wiki, cactbot o7n.txt, and FFXIV Pocket Guide. No in-game or current-patch verification; Stoneskin, official Air Force add cast name (cactbot label Plane Laser), full program order/late repeats, and enrage remain unverified.',
  },
};

const placements = (start: Vec[], end: Vec[]) =>
  Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [start[i]!, end[i]!]]));

const boss = (pos: Vec | Vec[] = [0, 0], facing?: number | number[]) => ({
  kind: 'boss' as const,
  id: 'boss',
  pos,
  facing,
});

const wallLines = (): Effect[] => [
  { kind: 'line', from: [-50, -48], dir: 90, width: 4, length: 100, tone: 'warn' },
  { kind: 'line', from: [-50, 48], dir: 90, width: 4, length: 100, tone: 'warn' },
  { kind: 'line', from: [-48, -50], dir: 180, width: 4, length: 100, tone: 'warn' },
  { kind: 'line', from: [48, -50], dir: 180, width: 4, length: 100, tone: 'warn' },
];

const electricWall: DiagramDef = {
  arena,
  steps: [{ caption: 'Avoid the electrified outer walls' }],
  entities: [boss([0, 0], 0), ...players(FULL_PARTY, staging(FULL_PARTY))],
  effects: wallLines(),
  alt: 'Guardian fights inside a square arena bordered by an electrified wall. Stay away from the edges to avoid damage and Shocked.',
  note: 'Highlighted rim represents the electrified wall (damage and Shocked, not instant KO).',
};

const swStart = ring(8, 10, 0, [0, -8]);
const swEnd = ring(8, 26, 0, [0, -8]);
const swArrowsFrom = ring(8, 13, 0, [0, -8]);
const swArrowsTo = ring(8, 23, 0, [0, -8]);
const dadalumaShockwave: DiagramDef = {
  arena,
  steps: [
    { caption: 'Shockwave: stand close to the boss', duration: 1900 },
    { caption: 'Take the knockback inside safe space', duration: 2400 },
  ],
  entities: [boss([0, -8], 180), ...players(FULL_PARTY, placements(swStart, swEnd))],
  effects: [
    ...wallLines(),
    { kind: 'knockback', at: 'boss', r: 20, tone: 'warn', resolve: 1 },
    ...swArrowsFrom.map((from, i): Effect => ({ kind: 'arrow', from, to: swArrowsTo[i]!, steps: [1, 1] })),
  ],
  keyStep: 1,
  alt: 'Shockwave knocks players away from Guardian during the Dadaluma program. Stand close to the boss with your back toward the safe interior or use knockback immunity.',
  note: 'Boss position and push distance schematic.',
};

const dadalumaAdd: DiagramDef = {
  arena,
  steps: [
    { caption: 'Dadaluma aims Aura Cannon at a player', duration: 1900 },
    { caption: 'Off-tank holds add; party sidesteps line', duration: 2400 },
  ],
  entities: [
    boss([0, -18], 0),
    { kind: 'add', id: 'dada', label: 'Dadaluma', pos: [24, 12] },
    ...players(FULL_PARTY, {
      t1: [[0, -30], [0, -30]],
      t2: [[34, 12], [34, 12]],
      h1: [[-10, 26], [-10, 26]],
      h2: [[4, 26], [4, 26]],
      d1: [[-12, 12], [-12, 24]],
      d2: [[2, 12], [2, 24]],
      d3: [[-20, 26], [-20, 26]],
      d4: [[16, 26], [16, 26]],
    }),
  ],
  effects: [
    { kind: 'line', from: 'dada', dir: 270, width: 10, length: 70, resolve: 1 },
    { kind: 'arrow', from: [-12, 12], to: [-12, 22], steps: [1, 1] },
    { kind: 'arrow', from: [2, 12], to: [2, 22], steps: [1, 1] },
  ],
  keyStep: 1,
  alt: 'The off-tank picks up Dadaluma while DPS defeat it. Players in Aura Cannon’s straight-line path sidestep out.',
  note: 'Add position and line width illustrative.',
};

const bombDeployment: DiagramDef = {
  arena,
  steps: [
    { caption: 'Bomb Deployment: find the brighter glowing wire', duration: 1900 },
    { caption: 'One player steps into each glowing wire circle', duration: 2400 },
  ],
  entities: [
    boss([0, 0], 0),
    { kind: 'add', id: 'b1', label: 'Bomb', pos: [-24, 0] },
    { kind: 'add', id: 'b2', label: 'Bomb', pos: [24, 0] },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -14]],
      t2: [[10, -12], [10, -12]],
      h1: [[-10, 20], [-10, 20]],
      h2: [[10, 20], [10, 20]],
      d1: [[-10, 8], [-24, -12]],
      d2: [[10, 8], [24, 12]],
      d3: [[-16, 28], [-16, 28]],
      d4: [[16, 28], [16, 28]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [-24, 12], r: 6, tone: 'neutral' },
    { kind: 'circle', at: [24, -12], r: 6, tone: 'neutral' },
    { kind: 'tower', at: [-24, -12], r: 6, tone: 'safe', resolve: 1 },
    { kind: 'tower', at: [24, 12], r: 6, tone: 'safe', resolve: 1 },
    { kind: 'arrow', from: [-10, 8], to: [-22, -9], steps: [1, 1] },
    { kind: 'arrow', from: [10, 8], to: [22, 9], steps: [1, 1] },
  ],
  keyStep: 1,
  alt: 'Two Interdimensional Bombs spawn with red and blue wire loops. One player steps into the brighter glowing circle on each bomb to defuse it.',
  note: 'Glowing wires vary; wrong wire triggers a local impact.',
};

const airForceAdd: DiagramDef = {
  arena,
  steps: [
    { caption: 'Air Force add aims a conal laser', duration: 1900 },
    { caption: 'Off-tank keeps cone away; party steps clear', duration: 2400 },
  ],
  entities: [
    boss([0, -18], 0),
    { kind: 'add', id: 'af', label: 'Air Force', pos: [20, 12] },
    ...players(FULL_PARTY, {
      t1: [[0, -30], [0, -30]],
      t2: [[20, 0], [20, 0]],
      h1: [[-14, 12], [-14, 12]],
      h2: [[-4, 12], [-4, 12]],
      d1: [[-18, 22], [-18, 22]],
      d2: [[14, 26], [-8, 22]],
      d3: [[-14, 30], [-14, 30]],
      d4: [[26, 26], [-4, 30]],
    }),
  ],
  effects: [
    { kind: 'cone', at: 'af', dir: 180, angle: 60, r: 32, resolve: 1 },
    { kind: 'arrow', from: [14, 26], to: [-6, 22], steps: [1, 1] },
    { kind: 'arrow', from: [26, 26], to: [-2, 30], steps: [1, 1] },
  ],
  keyStep: 1,
  alt: 'The off-tank holds the Air Force add and faces its conal laser away while the party dodges out of the cone and defeats it.',
  note: 'Cone angle and add placement illustrative.',
};

const inkSpots: Vec[] = [
  [0, -28], [12, -26], [-14, 16], [14, 16], [-6, 20], [6, 20], [-14, 28], [14, 28],
];
const ultrosTentacles: DiagramDef = {
  arena,
  steps: [
    { caption: 'Ink: circular puddles spawn under players', duration: 1900 },
    { caption: 'Move out of Ink; tentacles telegraph Wallop', duration: 2300 },
    { caption: 'Dodge clear of Wallop line attacks', duration: 2300 },
  ],
  entities: [
    boss([0, -14], 180),
    { kind: 'add', id: 'tent1', label: 'Tentacle', pos: [-42, 16], steps: [1, 2] },
    { kind: 'add', id: 'tent2', label: 'Tentacle', pos: [42, 30], steps: [1, 2] },
    ...players(FULL_PARTY, {
      t1: [[0, -28], [-14, -38], [-14, -38]],
      t2: [[12, -26], [26, -36], [26, -36]],
      h1: [[-14, 16], [-30, 14], [-32, -4]],
      h2: [[14, 16], [30, 14], [32, -4]],
      d1: [[-6, 20], [-20, 2], [-20, 2]],
      d2: [[6, 20], [20, 2], [20, 2]],
      d3: [[-14, 28], [-28, 32], [-28, 43]],
      d4: [[14, 28], [28, 32], [28, 43]],
    }),
  ],
  effects: [
    ...inkSpots.map((at): Effect => ({ kind: 'circle', at, r: 5, resolve: 1, steps: [0, 1] })),
    { kind: 'line', from: 'tent1', dir: 90, width: 10, length: 84, resolve: 2, steps: [1, 2] },
    { kind: 'line', from: 'tent2', dir: 270, width: 10, length: 84, resolve: 2, steps: [1, 2] },
  ],
  keyStep: 2,
  alt: 'Move out of initial Ink puddles under players, then step clear of the Wallop line AoEs slammed by Tentacle Simulation tentacles.',
  note: 'Tentacle positions and line paths illustrative.',
};

const ultrosCannons: DiagramDef = {
  arena,
  steps: [
    { caption: 'Chain Cannon tethers a player near Ultros', duration: 1900 },
    { caption: 'Tethered player kites away; Main Cannon targets spot', duration: 2300 },
    { caption: 'Party moves far away from Main Cannon proximity', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [-38, -38], facing: 135, steps: [0, 1] },
    { kind: 'add', id: 'ultros', label: 'Ultros', pos: [24, -24] },
    ...players(FULL_PARTY, {
      t1: [[26, -12], [26, -12], [26, -12]],
      t2: [[18, -18], [18, -18], [18, -18]],
      h1: [[12, -12], [12, -12], [12, -12]],
      h2: [[16, -4], [16, -4], [16, -4]],
      d1: [[0, 8], [-32, 32], [6, -14]],
      d2: [[24, -4], [24, -4], [24, -4]],
      d3: [[10, -24], [10, -24], [10, -24]],
      d4: [[30, -18], [30, -18], [30, -18]],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'boss', to: 'd1', tone: 'danger', steps: [0, 1] },
    { kind: 'circle', at: [0, 8], r: 7, resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [0, 8], to: [-30, 30], steps: [0, 1] },
    { kind: 'circle', at: [-32, 32], r: 28, tone: 'danger', resolve: 2, steps: [1, 2] },
    { kind: 'circle', at: [-32, 32], r: 14, tone: 'fire', resolve: 2, steps: [1, 2] },
    { kind: 'arrow', from: [-28, 28], to: [4, -12], steps: [2, 2] },
  ],
  keyStep: 2,
  alt: 'While off-tank holds Ultros, the player tethered by Chain Cannon kites moving AoEs away, then everyone runs far from the Main Cannon proximity AoE.',
  note: 'Airborne Guardian shown at corner; Main Cannon drop point illustrative.',
};

const padPositions: Vec[] = [
  [-28, -24], [28, -24], [-32, 4], [32, 4], [-28, 28], [28, 28],
];
const padGroupLeft = cluster(3, [-28, -24], 3.5);
const padGroupRight = cluster(3, [28, -24], 3.5);
const demonStart = staging(FULL_PARTY);
const demonSimulation: DiagramDef = {
  arena,
  steps: [
    { caption: 'Demon Simulation: six summoning circles appear', duration: 1900 },
    { caption: 'Three players stand on each active circle to seal it', duration: 2400 },
  ],
  entities: [
    boss([0, 0], 180),
    ...players(FULL_PARTY, {
      t1: [demonStart.t1!, padGroupLeft[0]!],
      h1: [demonStart.h1!, padGroupLeft[1]!],
      d1: [demonStart.d1!, padGroupLeft[2]!],
      t2: [demonStart.t2!, padGroupRight[0]!],
      h2: [demonStart.h2!, padGroupRight[1]!],
      d2: [demonStart.d2!, padGroupRight[2]!],
      d3: [demonStart.d3!, [-32, 4]],
      d4: [demonStart.d4!, [32, 4]],
    }),
  ],
  effects: [
    ...padPositions.map((at): Effect => ({ kind: 'tower', at, r: 9, tone: 'warn', resolve: 1 })),
    { kind: 'arrow', from: [-28, -14], to: [-32, -5], steps: [1, 1] },
    { kind: 'arrow', from: [28, -14], to: [32, -5], steps: [1, 1] },
  ],
  keyStep: 1,
  alt: 'Six summoning circles spawn during Demon Simulation. Groups of three stand on each active circle to seal it before Bibliognost adds spawn.',
  note: 'Groups of three seal active pads and rotate to remaining circles; positions illustrative.',
};

const biblioStart = ring(7, 10, 0, [0, 14]);
const bibliotaphAdd: DiagramDef = {
  arena,
  steps: [
    { caption: 'Bibliotaph casts Burst / Darkness around itself', duration: 1900 },
    { caption: 'Move out of melee range before the hit', duration: 2400 },
  ],
  entities: [
    boss([0, -22], 0),
    { kind: 'add', id: 'biblio', label: 'Bibliotaph', pos: [0, 14] },
    ...players(FULL_PARTY, {
      t1: [[0, -34], [0, -34]],
      t2: [biblioStart[0]!, [-24, 6]],
      h1: [biblioStart[1]!, [24, 6]],
      h2: [biblioStart[2]!, [-26, 20]],
      d1: [biblioStart[3]!, [26, 20]],
      d2: [biblioStart[4]!, [-16, 36]],
      d3: [biblioStart[5]!, [16, 36]],
      d4: [biblioStart[6]!, [0, 38]],
    }),
  ],
  effects: [{ kind: 'circle', at: 'biblio', r: 18, resolve: 1 }],
  keyStep: 1,
  alt: 'After Demon Simulation, the off-tank picks up Bibliotaph while the party defeats it and steps out of melee range for Burst / Darkness.',
  note: 'Add position and point-blank radius illustrative.',
};

const preyMissile: DiagramDef = {
  arena,
  steps: [{ caption: 'Prey / Missile: heal targeted player and fire DoT' }],
  entities: [boss([0, 0], 180), ...players(FULL_PARTY, staging(FULL_PARTY))],
  effects: [{ kind: 'marker', marker: 'target', on: 'd2', r: 7, tone: 'fire', resolve: 0 }],
  alt: 'A random player receives a red Prey marker and takes missile damage with a fire damage-over-time debuff. Healers keep the marked player topped.',
  note: 'Target selection is random.',
};

export const sigmascapeV3: Guide = withVisuals(guide, {
  programs: addsAppear({
    arena,
    adds: [{ id: 'add', pos: [26, 12], label: 'Add' }],
    moves: { t2: [20, 4], d1: [16, 18], d2: [24, 22], d3: [32, 18], d4: [26, 26] },
    bossAt: [0, 0],
    captions: [
      'Load: check monitors for the next FFVI program',
      'Run Program: off-tank picks up add; DPS switch',
    ],
    alt: 'Check outer monitors during Load to anticipate Dadaluma, Air Force, Ultros, or Bibliotaph mechanics, then defeat the add summoned by Run Program.',
    note: 'Add position illustrative.',
  }),
  'electric-wall': electricWall,
  'dadaluma-shockwave': dadalumaShockwave,
  'chakra-burst': soakTowers({
    arena,
    bossAt: [0, 0],
    towers: ring(8, 28, 22.5).map((at) => ({ at, r: 6, tone: 'warn' as const })),
    assign: { t1: 0, t2: 1, h1: 2, h2: 3, d1: 4, d2: 5, d3: 6, d4: 7 },
    captions: ['Chakra Burst: eight circular towers spawn', 'One player stands inside each circle'],
    alt: 'Eight Chakra Burst circles spawn during the Dadaluma program. Spread so one player soaks each circle to prevent raid-wide damage and Vulnerability Up.',
    note: 'Tower positions illustrative.',
  }),
  'dadaluma-add': dadalumaAdd,
  'diffractive-laser': inOrOut({
    arena,
    shape: 'circle',
    r: 22,
    captions: ['Diffractive Laser: point-blank around Guardian', 'Move out of melee range before it hits'],
    alt: 'Guardian opens the Air Force program with Diffractive Laser, a point-blank AoE around itself. Move out of melee range.',
    note: 'Radius illustrative.',
  }),
  'missile-simulation': linesPattern({
    arena,
    bossAt: [0, -16],
    lines: [
      { from: [-48, -30], dir: 90, width: 10, length: 96 },
      { from: [-48, 0], dir: 90, width: 10, length: 96 },
      { from: [-48, 30], dir: 90, width: 10, length: 96 },
    ],
    extraEntities: [-30, 0, 30].map((y, i) => ({
      kind: 'add' as const,
      id: `m${i}`,
      label: 'M',
      size: 2.5,
      pos: [[-46, y] as Vec, [42, y] as Vec],
    })),
    safe: {
      t1: [-12, -16],
      t2: [12, -16],
      h1: [-24, 15],
      h2: [-14, 15],
      d1: [-4, 15],
      d2: [6, 15],
      d3: [16, 15],
      d4: [26, 15],
    },
    captions: ['Missile Simulation: missiles cross the arena', 'Weave into the open lanes between paths'],
    alt: 'Slow-moving missiles cross the arena from the edges during Missile Simulation. Move into the gaps between missile paths.',
    note: 'Missile count and lane spacing illustrative.',
  }),
  'bomb-deployment': bombDeployment,
  'air-force-add': airForceAdd,
  'ultros-tentacles': ultrosTentacles,
  'ultros-cannons': ultrosCannons,
  'demon-simulation': demonSimulation,
  'bibliotaph-add': bibliotaphAdd,
  'magitek-ray': lineAt({
    arena,
    target: 'd1',
    captions: ['Magitek Ray: boss faces a player (no floor AoE)', 'Sidestep out of Guardian’s front path'],
    alt: 'Guardian turns toward a random player and fires Magitek Ray in a straight line without a ground telegraph. Sidestep out of its path.',
    note: 'Line shows the untelegraphed beam path; target and width illustrative.',
  }),
  'prey-missile': preyMissile,
  'arm-and-hammer': tankbuster({
    arena,
    caption: 'Arm and Hammer: mitigate the main tank hit',
    alt: 'Guardian hits the main tank with Arm and Hammer. Use mitigation and heal the main tank.',
  }),
  'diffractive-plasma': raidwide({
    arena,
    caption: 'Diffractive Plasma: heal the raidwide',
    alt: 'Diffractive Plasma deals unavoidable magic damage to the party. Mitigate and heal.',
  }),
});
