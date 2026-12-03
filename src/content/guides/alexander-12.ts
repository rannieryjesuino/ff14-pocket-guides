import { polar } from '../../diagram/geometry';
import {
  FULL_PARTY,
  enrage,
  frontalCone,
  linesPattern,
  players,
  raidwide,
  ring,
  stackOn,
  staging,
  tankbuster,
} from '../../diagram/templates';
import type { DiagramDef, Effect, Vec } from '../../diagram/types';
import type { Guide, Mechanic } from '../types';
import { withTips, withVisuals } from './shared';

const ACCESSED = '2026-12-03';

const CW_SRC = {
  title: 'Console Games Wiki — Alexander - The Soul of the Creator',
  url: 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Soul_of_the_Creator',
  supports:
    'Normal-mode (iLvl 230, Patch 3.4) Phase 1–3 structure, three-wave add phase, Divine Judgment Tank LB check, Temporal Stasis + Plaint of Solidarity/Severity, Timegate portals, Gravitational Anomaly, Incinerating Heat, Summon Alexander, and Communion.',
  accessed: ACCESSED,
};

const AK_SRC = {
  title: 'Akurōsia — Alexander - The Soul of the Creator combat data',
  url: 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-soul-of-the-creator.html',
  supports:
    'Normal-mode boss/add roster (Alexander Prime, Alexander, Arrhidaeus’s Lanner, The General’s Might, The General’s Wing), action IDs (0x1AE2–0x1AFC, 0x19FA, 0x1A03, 0x1A0A, 0x1A18), and status IDs/durations.',
  accessed: ACCESSED,
};

const CB_TL_SRC = {
  title: 'Cactbot — A12 Normal timeline (a12n.txt)',
  url: 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/03-hw/raid/a12n.txt',
  supports:
    'Exact Phase 2 (~75%), Timegate (~50%), and Summon Alexander (~30%) push structure, Communion x4 count, and loop-4 enrage note.',
  accessed: ACCESSED,
};

const CB_TR_SRC = {
  title: 'Cactbot — A12 Normal triggers (a12n.ts)',
  url: 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/03-hw/raid/a12n.ts',
  supports:
    'Headmarker IDs (001E Blazing Scourge, 0010 Aggravated Assault, 003E Shared Sentence / Incinerating Heat), 0036 Communion tether, and Divine Judgment Tank Limit Break cue.',
  accessed: ACCESSED,
};

const XIV_ACT_SRC = {
  title: 'XIVAPI v2 — Action sheet (Creator A12 Normal)',
  url: 'https://v2.xivapi.com/api/sheet/Action?rows=872,6650,6659,6666,6680,6882,6883,6884,6885,6886,6887,6888,6889,6890,6891,6892,6893,6894,6895,6896,6897,6898,6899,6908&fields=Name,Cast100ms,Range,EffectRange,XAxisModifier,CastType',
  supports:
    'Verified English action spellings, cast times, ranges, effect radii, line widths, and Smash single-target CastType for Normal-mode actions.',
  accessed: ACCESSED,
};

const XIV_STS_SRC = {
  title: 'XIVAPI v2 — Status sheet (Creator A12 Normal)',
  url: 'https://v2.xivapi.com/api/sheet/Status?rows=202,562,1016,1019,1074,1119,1121,1122,1138&fields=Name,Description,CanDispel,MaxStacks',
  supports:
    'Verified status names, descriptions, max stacks, and Esuna-ability (Bleeding CanDispel=true; Temporal Displacement, Aggravated Assault, Shared Sentence, Vulnerability Up, Magic Vulnerability Up, Damage Down, Magic Damage Up, and Prey CanDispel=false).',
  accessed: ACCESSED,
};

// ─────────────────────────── Diagrams ───────────────────────────

const divineJudgmentStack = ring(8, 9, 0, [0, 10]);

const divineJudgment: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Divine Judgment: 10s countdown; party stacks for shields', duration: 1900 },
    { caption: 'Tank uses LB3 at ~4–5s left to survive the raidwide', duration: 2400 },
  ],
  entities: [
    { kind: 'add', id: 'alex', pos: [0, -34], label: 'Alexander', size: 5.5 },
    ...players(FULL_PARTY, {
      t1: [[0, -4], divineJudgmentStack[0]!],
      t2: [[12, 0], divineJudgmentStack[1]!],
      h1: [[-14, 12], divineJudgmentStack[6]!],
      h2: [[14, 12], divineJudgmentStack[2]!],
      d1: [[-8, 20], divineJudgmentStack[5]!],
      d2: [[8, 20], divineJudgmentStack[3]!],
      d3: [[-18, 22], divineJudgmentStack[7]!],
      d4: [[0, 26], divineJudgmentStack[4]!],
    }),
  ],
  effects: [
    { kind: 'circle', at: [0, 10], r: 15, tone: 'safe', steps: [1, 1] },
    { kind: 'raidwide', tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [-18, 22], to: [-9, 10], steps: [0, 1] },
    { kind: 'arrow', from: [14, 12], to: [10, 10], steps: [0, 1] },
  ],
  alt: 'After Phase 2 adds fall, giant Alexander counts down 10 seconds to Divine Judgment. Everyone stacks for shields and a tank casts Limit Break 3 with 4 to 5 seconds left to survive the raidwide.',
  keyStep: 1,
};

const timegate: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Timegate (~50% HP): 4 adds walk into outer portals', duration: 1900 },
    { caption: '4 DPS enter one portal each; others fight boss outside', duration: 2300 },
    { caption: 'Kill all 4 adds before timer ends, then return outside', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'g1', pos: [[-14, -14], [-30, -30]], label: 'Add', size: 3.3, steps: [0, 1] },
    { kind: 'add', id: 'g2', pos: [[14, -14], [30, -30]], label: 'Add', size: 3.3, steps: [0, 1] },
    { kind: 'add', id: 'g3', pos: [[14, 14], [30, 30]], label: 'Add', size: 3.3, steps: [0, 1] },
    { kind: 'add', id: 'g4', pos: [[-14, 14], [-30, 30]], label: 'Add', size: 3.3, steps: [0, 1] },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -14], [0, -14]],
      t2: [[12, -8], [12, -8], [12, -8]],
      h1: [[-12, 10], [-12, 10], [-12, 10]],
      h2: [[12, 10], [12, 10], [12, 10]],
      d1: [[-10, -22], [-30, -30], [-10, -14]],
      d2: [[18, -20], [30, -30], [10, -14]],
      d3: [[18, 20], [30, 30], [10, 18]],
      d4: [[-18, 20], [-30, 30], [-10, 18]],
    }),
  ],
  effects: [
    { kind: 'tower', at: [-30, -30], r: 7, tone: 'warn' },
    { kind: 'tower', at: [30, -30], r: 7, tone: 'warn' },
    { kind: 'tower', at: [30, 30], r: 7, tone: 'warn' },
    { kind: 'tower', at: [-30, 30], r: 7, tone: 'warn' },
    { kind: 'arrow', from: [-10, -22], to: [-24, -28], steps: [0, 1] },
    { kind: 'arrow', from: [18, -20], to: [25, -26], steps: [0, 1] },
    { kind: 'arrow', from: [18, 20], to: [25, 26], steps: [0, 1] },
    { kind: 'arrow', from: [-18, 20], to: [-25, 26], steps: [0, 1] },
  ],
  alt: 'At roughly 50% HP, Timegate opens four outer portals and sends an add into each. Four players (typically DPS) follow one add per portal to defeat it and assist allies before returning outside while tanks and healers hold the boss.',
  keyStep: 1,
};

const temporalStasis: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Temporal Stasis: pre-position Solidarity stack & 2 spreads', duration: 1900 },
    { caption: 'Frozen 9s: 6 stack on Solidarity; 2 Severity stay clear', duration: 2300 },
    { caption: 'Unfreeze: sidestep edge Sacrament cross within ~2s', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [[0, 0], [0, -36], [0, -36]], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [-6, 11], [-16, 4]],
      t2: [[14, -8], [6, 11], [16, 4]],
      h1: [[0, 14], [0, 16], [18, 16]],
      h2: [[-14, 14], [-7, 21], [-18, 16]],
      d1: [[-22, 2], [-30, 0], [-30, 0]],
      d2: [[22, 2], [30, 0], [30, 0]],
      d3: [[-10, 24], [0, 24], [-18, 28]],
      d4: [[10, 24], [7, 21], [18, 28]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'stack', on: 'h1', r: 9, steps: [0, 1], resolve: 1 },
    { kind: 'marker', marker: 'spread', on: 'd1', r: 8, steps: [0, 1], resolve: 1 },
    { kind: 'marker', marker: 'spread', on: 'd2', r: 8, steps: [0, 1], resolve: 1 },
    { kind: 'line', from: 'boss', dir: 180, width: 16, length: 90, steps: [1, 2], resolve: 2 },
    { kind: 'line', from: 'boss', dir: 90, width: 16, length: 50, steps: [1, 2], resolve: 2 },
    { kind: 'line', from: 'boss', dir: 270, width: 16, length: 50, steps: [1, 2], resolve: 2 },
    { kind: 'arrow', from: [-6, 11], to: [-15, 5], steps: [2, 2] },
    { kind: 'arrow', from: [6, 11], to: [15, 5], steps: [2, 2] },
  ],
  alt: 'Temporal Stasis freezes all players for 9 seconds while resolving Plaint of Solidarity (orange stack) and two Plaint of Severity markers (green spreads). Stack the six non-spread players together, keep both green markers isolated, then immediately sidestep the edge Sacrament cross lasers when time resumes.',
  keyStep: 1,
  note: 'Boss jumps to an edge during the freeze and aims Sacrament toward a random player.',
};

const divineJudgmentEnrage = enrage({
  caption: 'Hard enrage (~13m): Divine Judgment wipes the raid',
  alt: 'If Alexander Prime is not defeated within roughly 13 minutes (or stalls for 4 loops before Summon Alexander), Divine Judgment executes an un-survivable raid wipe.',
});

const sacrament = linesPattern({
  lines: [
    { from: [0, 0], dir: 0, width: 16, length: 55 },
    { from: [0, 0], dir: 90, width: 16, length: 55 },
    { from: [0, 0], dir: 180, width: 16, length: 55 },
    { from: [0, 0], dir: 270, width: 16, length: 55 },
  ],
  captions: [
    'Sacrament: 4 cross lasers from boss front, back, and flanks',
    'Move into diagonal quadrants relative to boss facing',
  ],
  safe: {
    t1: [18, -18],
    t2: [-18, -18],
    h1: [-20, 20],
    h2: [20, 20],
    d1: [-30, 16],
    d2: [30, 16],
    d3: [-16, 30],
    d4: [16, 30],
  },
  alt: 'Sacrament fires four wide cross-shaped laser lines from Alexander Prime’s front, back, and sides. Stand in any diagonal quadrant relative to the boss’s facing to stay safe.',
});

// 4 inner cardinal circles + 4 outer intercardinal circles leave clear inner diagonal & outer cardinal gaps.
const gravityCircles: Vec[] = [
  polar(0, 18),
  polar(90, 18),
  polar(180, 18),
  polar(270, 18),
  polar(45, 38),
  polar(135, 38),
  polar(225, 38),
  polar(315, 38),
];

const gravitationalAnomaly: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Gravitational Anomaly: dark-red gravity circles telegraph', duration: 1900 },
    { caption: 'Stand in inner triangular gaps or outer edge safe pockets', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [14, -14]],
      t2: [[14, -6], [0, -38]],
      h1: [[-18, 8], [-38, 0]],
      h2: [[18, 8], [38, 0]],
      d1: [[-8, 14], [-14, 14]],
      d2: [[8, 14], [14, 14]],
      d3: [[-10, 24], [-6, 38]],
      d4: [[10, 24], [6, 38]],
    }),
  ],
  effects: gravityCircles.map(
    (at): Effect => ({ kind: 'circle', at, r: 10, tone: 'danger', resolve: 1 }),
  ),
  alt: 'Gravitational Anomaly spawns overlapping 8y dark-red gravity circles in a fixed geometric pattern at varying rotations. Stand inside the small triangular safe gaps near the boss or the larger safe pockets along the outer edge.',
  keyStep: 1,
  note: 'Circle count, size, and rotation illustrative.',
};

const communion: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Communion: giant Alexander tethers players with red beams', duration: 1900 },
    { caption: 'Tethered players sprint to outer edge away from party', duration: 2300 },
    { caption: 'Bait 4 sequential puddles along the rim; Esuna Bleeding', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -10], facing: 0 },
    { kind: 'add', id: 'alex', pos: [0, -38], label: 'Alexander', size: 5.5 },
    ...players(FULL_PARTY, {
      t1: [[0, -23], [0, -23], [0, -23]],
      t2: [[12, -16], [12, -16], [12, -16]],
      h1: [[-14, 6], [-12, 4], [-12, 4]],
      h2: [[14, 6], [12, 4], [12, 4]],
      d3: [[-6, 14], [-6, 12], [-6, 12]],
      d4: [[6, 14], [6, 12], [6, 12]],
      d1: [[-14, 18], [-36, 10], [-36, -14]],
      d2: [[14, 18], [36, 10], [36, -14]],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'alex', to: 'd1', tone: 'danger' },
    { kind: 'tether', from: 'alex', to: 'd2', tone: 'danger' },
    { kind: 'puddle', at: [-30, 22], r: 5.5, tone: 'ice', steps: [1, 2], resolve: 1 },
    { kind: 'puddle', at: [30, 22], r: 5.5, tone: 'ice', steps: [1, 2], resolve: 1 },
    { kind: 'puddle', at: [-36, 10], r: 5.5, tone: 'ice', steps: [2, 2], resolve: 2 },
    { kind: 'puddle', at: [36, 10], r: 5.5, tone: 'ice', steps: [2, 2], resolve: 2 },
    { kind: 'puddle', at: [-38, -2], r: 5.5, tone: 'ice', steps: [2, 2], resolve: 2 },
    { kind: 'puddle', at: [38, -2], r: 5.5, tone: 'ice', steps: [2, 2], resolve: 2 },
    { kind: 'arrow', from: [-14, 18], to: [-34, 12], steps: [0, 1] },
    { kind: 'arrow', from: [14, 18], to: [34, 12], steps: [0, 1] },
    { kind: 'arrow', from: [-36, 10], to: [-36, -10], steps: [1, 2] },
    { kind: 'arrow', from: [36, 10], to: [36, -10], steps: [1, 2] },
  ],
  alt: 'After Summon Alexander brings giant Alexander to the north edge, Communion tethers players with red beams and drops four sequential white AoE puddles under each tethered player. Tethered players run along the outer perimeter away from the group while healers Esuna Bleeding.',
  keyStep: 2,
  note: 'Summon Alexander (~30% HP) places Alexander north; tether and puddle counts illustrative.',
};

const wingSpots: Vec[] = [polar(45, 22), polar(135, 22), polar(225, 22), polar(315, 22)];

const generalsWing: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Wave 3: 4 General’s Wing adds spawn at intercardinals', duration: 1900 },
    { caption: 'Focus 1–2 adds down at a time as Almost Holy scales', duration: 2400 },
  ],
  entities: [
    { kind: 'add', id: 'w1', pos: wingSpots[0]!, label: 'Wing', size: 3.8 },
    { kind: 'add', id: 'w2', pos: wingSpots[1]!, label: 'Wing', size: 3.8 },
    { kind: 'add', id: 'w3', pos: wingSpots[2]!, label: 'Wing', size: 3.8 },
    { kind: 'add', id: 'w4', pos: wingSpots[3]!, label: 'Wing', size: 3.8 },
    ...players(FULL_PARTY, {
      t1: [[0, -13], [16, -24]],
      t2: [[12, -6], [24, -14]],
      h1: [[-12, 8], [4, -10]],
      h2: [[12, 8], [12, -2]],
      d1: [[-6, 14], [10, -18]],
      d2: [[6, 14], [24, -22]],
      d3: [[-10, 22], [18, -10]],
      d4: [[10, 22], [26, -6]],
    }),
  ],
  effects: [
    ...['w1', 'w2', 'w3', 'w4'].map(
      (id): Effect => ({ kind: 'circle', at: id, r: 6, tone: 'warn', steps: [0, 0] }),
    ),
    { kind: 'marker', marker: 'target', on: 'w1', steps: [0, 1] },
    { kind: 'raidwide', tone: 'danger', resolve: 1, steps: [1, 1] },
  ],
  alt: 'Wave 3 spawns four General’s Wing adds at the intercardinals that repeatedly cast Almost Holy while stacking Magic Damage Up with Will of the Creator. Focus down one or two adds at a time so raidwide damage stops scaling.',
  keyStep: 1,
};

const lannerSpots: Vec[] = [
  [-8, -6],
  [0, -9],
  [8, -6],
  [-6, 3],
  [6, 3],
  [0, 7],
];

const phase2Adds: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Wave 1: tanks group 6 Arrhidaeus’s Lanners for AoE', duration: 1900 },
    { caption: 'Wave 2: each tank grabs 1 General’s Might (Smash)', duration: 2400 },
  ],
  entities: [
    ...lannerSpots.map((pos, i) => ({
      kind: 'add' as const,
      id: `l${i + 1}`,
      pos,
      label: i === 1 ? 'Lanner' : undefined,
      size: 2.8,
      steps: [0, 0] as [number, number],
    })),
    { kind: 'add', id: 'm1', pos: [-22, -10], label: 'Might', size: 4.2, steps: [1, 1] },
    { kind: 'add', id: 'm2', pos: [22, -10], label: 'Might', size: 4.2, steps: [1, 1] },
    ...players(FULL_PARTY, {
      t1: [[0, -18], [-22, -22]],
      t2: [[12, -12], [22, -22]],
      h1: [[-16, 12], [-10, 12]],
      h2: [[16, 12], [10, 12]],
      d1: [[-8, 16], [-16, 2]],
      d2: [[8, 16], [16, 2]],
      d3: [[-14, 24], [-6, 22]],
      d4: [[14, 24], [6, 22]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'tankbuster', on: 't1', steps: [1, 1], resolve: 1 },
    { kind: 'marker', marker: 'tankbuster', on: 't2', steps: [1, 1], resolve: 1 },
  ],
  alt: 'Around 75% HP, Wave 1 spawns six Arrhidaeus’s Lanners that tanks group in the center for AoE damage. Wave 2 spawns two General’s Might adds; each tank picks up one and mitigates single-target Smash hits.',
  keyStep: 1,
  note: 'Wave 1 spawns two packs of 3 Lanners; Wave 2 Smash is a single-target tank hit.',
};

const incineratingHeat = stackOn({
  target: 'h1',
  captions: [
    'Incinerating Heat: orange stack marker (003E) on a player',
    'Stack on the marked player to split the 5y damage',
  ],
  alt: 'Incinerating Heat places an orange stack marker on one party member. Gather tightly on the marked player to share the 5y damage.',
});

const blazeSpots = staging(FULL_PARTY);
const blazingScourge: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Blazing Scourge: red spread markers (001E) on 2 players', duration: 1900 },
    { caption: 'Marked players move away from allies before detonation', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      ...Object.fromEntries(Object.entries(blazeSpots).map(([id, p]) => [id, [p, p]])),
      h1: [blazeSpots.h1!, [34, 18]],
      d3: [blazeSpots.d3!, [-34, 18]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'spread', on: 'h1', r: 9, resolve: 1 },
    { kind: 'marker', marker: 'spread', on: 'd3', r: 9, resolve: 1 },
    { kind: 'arrow', from: blazeSpots.h1!, to: [30, 18], steps: [0, 1] },
    { kind: 'arrow', from: blazeSpots.d3!, to: [-30, 18], steps: [0, 1] },
  ],
  alt: 'Blazing Scourge places red spread markers and Prey on two players. Marked players move away from teammates before the 4y circle AoEs detonate.',
  keyStep: 1,
};

const punishingHeat = tankbuster({
  caption: 'Punishing Heat: 4.0s tankbuster on MT with 5y splash',
  alt: 'Punishing Heat is a 4.0s cast tankbuster hitting the main tank and anyone within 5y. Mitigate the hit and keep teammates clear of the tank.',
});

const divineSpear = frontalCone({
  angle: 90,
  r: 28,
  captions: [
    'Divine Spear: instant 17y frontal cleave on the tank',
    'Keep boss faced north; party stays behind',
  ],
  alt: 'Divine Spear is an instant 17y frontal cone cleave on the main tank. Keep Alexander Prime faced away from the party.',
});

const megaHoly = raidwide({
  caption: 'Mega Holy: unavoidable 80y raidwide; heal through',
  alt: 'Mega Holy deals unavoidable arena-wide damage. Stay within healing range and mitigate or heal through.',
});

// ─────────────────────────── Mechanics ───────────────────────────

const mechanics: Mechanic[] = [
  {
    id: 'divine-judgment',
    name: 'Divine Judgment (Phase 2 Tank LB3)',
    tell: '10-second countdown after Wave 3 adds die as giant Alexander charges Divine Judgment',
    categories: ['raidwide'],
    severity: 'lethal',
    action: 'Stack for shields and have a tank cast Limit Break (LB3) with ~4–5 seconds left on the countdown.',
    consequence: 'Without Tank LB3 mitigation, Divine Judgment deals lethal raidwide damage and wipes the party.',
    details: [
      'Wait until ~4–5s remain on the countdown before pressing Tank LB3 so the mitigation lasts through the hit.',
      'In Duty Roulette with high item level, 2-bar LB or heavy shields/mitigation may suffice, but Tank LB3 is the reliable standard.',
    ],
    summary: true,
  },
  {
    id: 'timegate',
    name: 'Timegate (Portals & Adds)',
    tell: '4.0s cast (~50% HP) as 4 adds walk into glowing outer-edge portals',
    categories: ['adds', 'aoe'],
    severity: 'lethal',
    action: 'Four players (typically DPS) each enter a separate portal, defeat their add, and return via the exit portal.',
    consequence: 'Failing to defeat all 4 adds inside the Timegate portals before time expires wipes the raid.',
    details: [
      'Once your add dies, you can cross into another portal to help teammates or use the exit portal to return outside.',
      'Meanwhile, Alexander Prime continues fighting the outside group with Gravitational Anomaly, Incinerating Heat, and Mega Holy.',
    ],
    summary: true,
  },
  {
    id: 'temporal-stasis',
    name: 'Temporal Stasis (Solidarity & Severity)',
    tell: '5.0s cast freezing all players for 9s while 1 orange stack (003E) and 2 green spreads (0010) appear',
    categories: ['debuff', 'stack', 'spread', 'line'],
    severity: 'lethal',
    action: 'Before the freeze hits, stack unmarked players on Plaint of Solidarity (orange), isolate both Plaint of Severity targets (green), then dodge edge Sacrament on unfreeze.',
    consequence: 'Clipping the Solidarity stack with a green Severity AoE (or overlapping two Severity targets) kills players; failing to dodge Sacrament inflicts Vulnerability Up and 30s Damage Down.',
    details: [
      'During the 9s Temporal Displacement freeze, Alexander Prime jumps to an outer edge and prepares a cross Sacrament toward a random player, leaving ~2s after unfreezing to sidestep.',
    ],
    summary: true,
  },
  {
    id: 'divine-judgment-enrage',
    name: 'Divine Judgment (Hard Enrage)',
    tell: 'Fight exceeds ~13 minutes (or stalls 4 loops before Summon Alexander)',
    categories: ['enrage'],
    severity: 'lethal',
    action: 'Defeat Alexander Prime before the hard enrage triggers.',
    consequence: 'Alexander executes an un-survivable Divine Judgment raid wipe.',
    summary: true,
  },
  {
    id: 'sacrament',
    name: 'Sacrament',
    tell: '5.0s cast firing four 60y × 16y cross lasers from boss’s front, back, and flanks',
    categories: ['line', 'debuff'],
    severity: 'high',
    action: 'Stand in the diagonal intercardinal quadrants relative to Alexander Prime’s facing.',
    consequence: 'Hit players take heavy damage, Vulnerability Up, and 30s Damage Down.',
    details: [
      'Watch the boss’s facing arrow; during Temporal Stasis, Alexander Prime jumps to an edge and aims toward a random player, giving ~2s after unfreezing to dodge.',
    ],
    summary: true,
  },
  {
    id: 'gravitational-anomaly',
    name: 'Gravitational Anomaly',
    tell: '3.0s setup + 5.0s cast spawning overlapping 8y dark-red AoE circles',
    categories: ['aoe'],
    severity: 'high',
    action: 'Move into the small triangular safe gaps near the boss or the larger safe pockets along the arena edge.',
    consequence: 'Standing in the dark-red gravity pools deals heavy damage.',
    details: [
      'The fixed geometric puddle layout rotates between casts; during Timegate, outside players still dodge this pattern.',
    ],
    summary: true,
  },
  {
    id: 'communion',
    name: 'Communion',
    tell: 'After Summon Alexander (~30% HP), giant Alexander tethers players with red beams (0036)',
    categories: ['tether', 'puddle', 'cleanse'],
    severity: 'high',
    action: 'Tethered players sprint along the outer edge to drop 4 sequential puddles away from allies; healers Esuna Bleeding.',
    consequence: 'Dropping puddles in the middle traps teammates and inflicts heavy damage plus Esuna-able Bleeding DoT.',
    details: [
      'Summon Alexander (~30% HP) brings giant Alexander to the north edge for the final phase; Communion can overlap with Temporal Stasis.',
    ],
    summary: true,
  },
  {
    id: 'generals-wing',
    name: "The General's Wing (Almost Holy)",
    tell: 'Wave 3 spawns 4 adds at the intercardinals casting Almost Holy & Will of the Creator',
    categories: ['adds', 'raidwide', 'debuff'],
    severity: 'high',
    action: 'Focus down 1–2 General’s Wing adds at a time before Magic Damage Up stacks scale Almost Holy.',
    consequence: 'Repeated 80y Almost Holy raidwides amplified by stacking Will of the Creator can overwhelm healers.',
    summary: true,
  },
  {
    id: 'phase-2-adds',
    name: 'Phase 2 Add Waves (Lanner & Might)',
    tell: '~75% HP: Alexander Prime leaves; Wave 1 spawns 6 birds, Wave 2 spawns 2 heavy adds',
    categories: ['adds', 'tankbuster'],
    severity: 'moderate',
    action: 'Tanks group Wave 1 Arrhidaeus’s Lanners center for AoE, then each tank grabs one General’s Might in Wave 2.',
    consequence: 'Unclaimed General’s Might adds hit non-tanks hard with single-target Smash.',
    details: [
      'Wave 1 spawns two packs of 3 Arrhidaeus’s Lanners (6 total). Wave 2 spawns 2 General’s Might adds whose Smash (0x1AEC) is a heavy single-target tank hit.',
    ],
    summary: true,
  },
  {
    id: 'incinerating-heat',
    name: 'Incinerating Heat',
    tell: '5.0s cast placing an orange stack marker (003E) on a player',
    categories: ['stack'],
    severity: 'moderate',
    action: 'Stack together on the marked player to split the 5y shared damage.',
    consequence: 'Solo or under-stacked targets take heavy burst damage.',
    summary: true,
  },
  {
    id: 'blazing-scourge',
    name: 'Blazing Scourge',
    tell: '3.0s cast placing round red spread markers (001E / Prey) on 2 players',
    categories: ['spread', 'aoe'],
    severity: 'moderate',
    action: 'Marked players spread away from teammates before the 4y explosions detonate.',
    consequence: 'Deals heavy 4y AoE damage to anyone caught near the marked targets.',
    summary: true,
  },
  {
    id: 'punishing-heat',
    name: 'Punishing Heat',
    tell: '4.0s cast targeting the main tank',
    categories: ['tankbuster', 'aoe'],
    severity: 'moderate',
    action: 'Main tank mitigates the heavy hit; teammates stay more than 5y away from the tank.',
    consequence: 'Hits the main tank and anyone within 5y for heavy tankbuster damage.',
    summary: true,
  },
  {
    id: 'divine-spear',
    name: 'Divine Spear',
    tell: 'Instant 17y frontal cone cleave on the main tank',
    categories: ['cone', 'cleave'],
    severity: 'moderate',
    action: 'Main tank keeps Alexander Prime faced north away from the party.',
    consequence: 'Cleaves anyone standing in front of Alexander Prime.',
    summary: true,
  },
  {
    id: 'mega-holy',
    name: 'Mega Holy',
    tell: '4.0s cast dealing unavoidable 80y raidwide damage',
    categories: ['raidwide'],
    severity: 'low',
    action: 'Stay within healing range and mitigate/heal through the raidwide.',
    consequence: 'Deals moderate party-wide damage.',
    summary: true,
  },
];

// ─────────────────────────── Guide ───────────────────────────

const guide: Guide = {
  dutyId: 'alexander-12',
  difficulty: 'normal',
  encounters: [
    {
      id: 'alexander-prime',
      name: 'Alexander Prime',
      coverage: { summary: 'complete', detailed: 'complete' },
      overview:
        'Dodge cross Sacrament lasers in the diagonals, clear three add waves at ~75% HP, and use Tank LB3 for Divine Judgment. In Phase 3, pre-position Solidarity stacks and Severity spreads before Temporal Stasis freezes the party, send 4 DPS into Timegate portals at ~50% HP, stand in Gravitational Anomaly safe pockets, and bait Communion puddles along the rim after ~30% HP.',
      mechanics,
      phases: [
        {
          id: 'p1-opening',
          name: 'Phase 1 — Opening (100% to ~75% HP)',
          trigger: 'Pull to ~75% HP',
          order: 'variable',
          sequence: [
            { mechanic: 'divine-spear', note: 'MT keeps Alexander Prime faced away' },
            { mechanic: 'punishing-heat', note: 'Tankbuster with 5y splash' },
            { mechanic: 'blazing-scourge', note: '2 red spread markers move clear' },
            { mechanic: 'sacrament', note: 'Stand in diagonal quadrants' },
            { mechanic: 'mega-holy' },
          ],
        },
        {
          id: 'p2-adds',
          name: 'Phase 2 — Add Waves & Divine Judgment (~75% HP)',
          trigger: '~75% HP (boss becomes untargetable)',
          order: 'fixed',
          sequence: [
            {
              mechanic: 'phase-2-adds',
              note: 'Wave 1: AoE 6 Lanners center; Wave 2: Tanks split 2 General’s Might',
            },
            {
              mechanic: 'generals-wing',
              note: 'Wave 3: Focus 4 General’s Wing adds 1–2 at a time',
            },
            {
              mechanic: 'divine-judgment',
              note: '10s countdown — Tank LB3 at ~4–5s remaining',
            },
          ],
        },
        {
          id: 'p3-time-manipulation',
          name: 'Phase 3 — Temporal Stasis & Timegate (Post-LB3 to ~30% HP)',
          trigger: 'After Divine Judgment (~50% HP triggers Timegate)',
          order: 'variable',
          sequence: [
            {
              mechanic: 'temporal-stasis',
              note: 'Pre-position stack & spreads before freeze; dodge edge Sacrament on unfreeze',
            },
            {
              mechanic: 'gravitational-anomaly',
              note: 'Use inner triangular gaps or outer edge pockets',
            },
            { mechanic: 'incinerating-heat', note: 'Stack on orange marker' },
            {
              mechanic: 'timegate',
              note: '~50% HP: 4 DPS clear portal adds while outside group holds boss',
            },
            { mechanic: 'mega-holy' },
          ],
        },
        {
          id: 'p4-summon-alexander',
          name: 'Phase 4 — Summon Alexander & Final Phase (~30% HP to 0%)',
          trigger: 'Summon Alexander (~30% HP)',
          order: 'variable',
          sequence: [
            {
              mechanic: 'communion',
              note: 'Giant Alexander returns north; bait 4 tethered puddles along the rim',
            },
            {
              mechanic: 'temporal-stasis',
              note: 'Can overlap with Communion puddles',
            },
            { mechanic: 'gravitational-anomaly' },
            { mechanic: 'sacrament' },
            { mechanic: 'incinerating-heat' },
            { mechanic: 'punishing-heat' },
            {
              mechanic: 'divine-judgment-enrage',
              note: 'Hard enrage if fight drags past ~13m (or 4 pre-Summon loops)',
            },
          ],
        },
      ],
    },
  ],
  sources: [CW_SRC, AK_SRC, CB_TL_SRC, CB_TR_SRC, XIV_ACT_SRC, XIV_STS_SRC],
  validation: {
    status: 'approved',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: ACCESSED,
    reviewedBy: 'rannieryjesuino',
    notes:
      'Researched from Console Games Wiki, Akurōsia GitHub mirror, Cactbot a12n.txt/a12n.ts, and XIVAPI v2 Action/Status sheets; independently audited by subagent 0a5d7cc9-a835-4000-aa8a-91c31d8bbf06. Summary and Detailed phase coverage complete (0 inventory gaps); exact phase push percentages (~75%, ~50%, ~30%) and cast repeats vary with party DPS. Approved by maintainer.',
  },
};

const withRoleTips = withTips(guide, {
  'divine-judgment': {
    tank: 'Save Limit Break for Phase 2’s end and cast Tank LB3 when ~4–5 seconds remain on the countdown.',
    healer: 'Shield and top the party before Divine Judgment lands, then heal up entering Phase 3.',
  },
  timegate: {
    tank: 'Stay outside, hold Alexander Prime centered, and use mitigation while healers cover the smaller group.',
    healer: 'Keep the outside group healed through raidwides and Incinerating Heat while 4 DPS handle portals.',
    dps: 'Enter one portal each, kill your add quickly, and cross over to help allies before exiting.',
  },
  'temporal-stasis': {
    healer: 'Top everyone after Plaint of Solidarity/Severity resolve and prepare to move as soon as the 9s freeze ends.',
    dps: 'If marked with green Aggravated Assault, stand clear of both the orange stack and the other green marker.',
  },
  communion: {
    healer: 'Spot-heal tethered players and use Esuna to cleanse Bleeding if anyone gets clipped.',
    dps: 'If tethered with a red Communion beam, sprint along the arena perimeter to drop all 4 puddles outside.',
  },
  'generals-wing': {
    tank: 'Pick up nearby General’s Wing adds and mitigate while the raid burns them down.',
    healer: 'Heal through repeated Almost Holy raidwides until Wave 3 ends.',
    dps: 'Focus one General’s Wing at a time to cut down incoming Magic Damage Up stacks quickly.',
  },
  'phase-2-adds': {
    tank: 'Group the 6 Lanners in Wave 1; in Wave 2, each tank takes one General’s Might and mitigates Smash.',
    dps: 'AoE Wave 1 Lanners together, then burn Wave 2 General’s Might.',
  },
  'punishing-heat': {
    tank: 'Mitigate the 4.0s Punishing Heat cast and hold Alexander Prime still.',
    healer: 'Top and shield the main tank before Punishing Heat hits.',
  },
  'divine-spear': {
    tank: 'Keep Alexander Prime faced away from melee and healers at all times.',
  },
  'mega-holy': {
    healer: 'Top the party after Mega Holy casts, especially during Temporal Stasis or Timegate.',
  },
});

export const alexander12: Guide = withVisuals(withRoleTips, {
  'divine-judgment': divineJudgment,
  timegate,
  'temporal-stasis': temporalStasis,
  'divine-judgment-enrage': divineJudgmentEnrage,
  sacrament,
  'gravitational-anomaly': gravitationalAnomaly,
  communion,
  'generals-wing': generalsWing,
  'phase-2-adds': phase2Adds,
  'incinerating-heat': incineratingHeat,
  'blazing-scourge': blazingScourge,
  'punishing-heat': punishingHeat,
  'divine-spear': divineSpear,
  'mega-holy': megaHoly,
});
