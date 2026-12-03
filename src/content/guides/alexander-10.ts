import {
  FULL_PARTY,
  addsAppear,
  enrage,
  lineAt,
  players,
  raidwide,
  ring,
  spreadOut,
  stackOn,
  staging,
  tankbuster,
} from '../../diagram/templates';
import type { DiagramDef, Effect } from '../../diagram/types';
import type { Guide, Mechanic } from '../types';
import { withTips, withVisuals } from './shared';

const ACCESSED = '2026-12-03';

const CW_SRC = {
  title: 'Console Games Wiki — Alexander - The Breath of the Creator',
  url: 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Breath_of_the_Creator',
  supports:
    'Normal-mode (iLvl 230, Patch 3.4) duty objectives, electric side tiles (un-Esunable Paralysis), three floor trap buttons (spikes, spike balls, side spikes), Gobpress R-VI steamroller intermission, Buzzsaw lanes, Single Charge in/out, Prey tether/line intercept, and boss dialogue.',
  accessed: ACCESSED,
};

const AK_SRC = {
  title: 'Akurōsia — Alexander - The Breath of the Creator combat data',
  url: 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-breath-of-the-creator.html',
  supports:
    'Normal-mode pre-boss trash and boss/add roster (Lamebrix Strikebocks, Gobpress R-VI, Weight of the World, Blizzard Arrow, Buzzsaw), Normal action IDs (0x1A17, 0x1A97, 0x1A9C, 0x1AA2, 0x1AB0–0x1AB1, 0x1AB4, 0x1AB8–0x1AB9, 0x1AC6–0x1AD2, 0x1DCD), and status IDs/durations.',
  accessed: ACCESSED,
};

const CB_TL_SRC = {
  title: 'Cactbot — A10 Normal timeline (a10n.txt)',
  url: 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/03-hw/raid/a10n.txt',
  supports:
    'Normal-mode rotation, Gobpress R-VI intermission (~105s) and Damage Up / Steam Roller enrage loop, Buzzsaw 3-hit Laceration waves, and late-fight Goblin of Fortune (Gobbieboom, 0x1AD3 at ~465s).',
  accessed: ACCESSED,
};

const CB_TR_SRC = {
  title: 'Cactbot — A10 Normal triggers (a10n.ts)',
  url: 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/03-hw/raid/a10n.ts',
  supports:
    'Normal-mode headmarkers (0017 Gobslash Slicetops Prey laser, 0019 Critical Wrath spread, 003E Bomb Toss stack), Single Charge In/Out (0x1AB8/0x1AB9), and Trap IDs (0x1AB0 Ceiling Weight, 0x1AB1 Frost Lasers).',
  accessed: ACCESSED,
};

const FF_SRC = {
  title: 'FF14 Online Wiki JP — 機工城アレキサンダー：天動編',
  url: 'https://ff14wiki.info/?%E6%A9%9F%E5%B7%A5%E5%9F%8E%E3%82%A2%E3%83%AC%E3%82%AD%E3%82%B5%E3%83%B3%E3%83%80%E3%83%BC%EF%BC%9A%E5%A4%A9%E5%8B%95%E7%B7%A8',
  supports:
    'Cross-check of Normal-mode 3 floor traps (Spikes, Iron Ball, Ice), Buzzsaw trigger dialogue, Gobpress R-VI pushback/invulnerable phase, and Single Charge quote tells.',
  accessed: ACCESSED,
};

const XIV_ACT_SRC = {
  title: 'XIVAPI v2 — Action sheet (Creator A10 Normal)',
  url: 'https://v2.xivapi.com/api/sheet/Action?rows=870,1920,4046,4049,4908,6679,6807,6812,6818,6832,6833,6834,6836,6840,6841,6854,6855,6856,6857,6858,6859,6860,6861,6862,6863,6864,6865,6866,6867,7126,7629&fields=Name,Cast100ms,Range,EffectRange,XAxisModifier,CastType',
  supports:
    'Verified English action spellings, cast times, ranges, effect radii, and line widths for Normal-mode actions (excluding Savage-only Double/Triple Charge, Brighteyes, Discharge, Gobsnick Leghops, Gobslice Mooncrops, Gobspin Zoomdrops, and Lameprix Strikedocks).',
  accessed: ACCESSED,
};

const XIV_STS_SRC = {
  title: 'XIVAPI v2 — Status sheet (Creator A10 Normal)',
  url: 'https://v2.xivapi.com/api/sheet/Status?rows=149,202,216,268,280,288,562,714,929,1117&fields=Name,Description,CanDispel,MaxStacks',
  supports:
    'Verified status names, max stacks, and Esuna-ability (Frostbite 0x10C CanDispel=true; Paralysis 0xD8, Stun 0x95, Electrocution 0x120, Bind 0x118, Stab Wound 0x45D, Prey 0x232, Vulnerability Up 0xCA/0x2CA, and Vulnerability Down 0x3A1 CanDispel=false).',
  accessed: ACCESSED,
};

const ARENA: DiagramDef['arena'] = { shape: 'square', hazardSides: ['e', 'w'], wallSides: ['n', 's'] };

const TRAP_BUTTON_MARKERS: Effect[] = [
  { kind: 'circle', at: [0, -28], r: 3.6, tone: 'neutral' },
  { kind: 'circle', at: [0, 0], r: 3.6, tone: 'neutral' },
  { kind: 'circle', at: [0, 28], r: 3.6, tone: 'neutral' },
];

// ─────────────────────────── Diagrams ───────────────────────────

const electrifiedPerimeter: DiagramDef = {
  arena: ARENA,
  steps: [
    { caption: 'Electric side tiles stun & paralyze; stay on central floor' },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -12], facing: 0 },
    ...players(FULL_PARTY, staging(FULL_PARTY, [0, -12])),
  ],
  effects: [
    ...TRAP_BUTTON_MARKERS,
    { kind: 'line', from: [-46, -50], dir: 180, width: 8, length: 100, tone: 'danger', resolve: 0 },
    { kind: 'line', from: [46, -50], dir: 180, width: 8, length: 100, tone: 'danger', resolve: 0 },
  ],
  alt: 'The east and west edges of Lamebrix’s arena are lined with electrified tiles that inflict Stun, Electrocution, and un-Esunable 15s Paralysis. Fight on the central floor and avoid stepping or getting pushed onto the sides.',
};

const gobpressSteamRoller: DiagramDef = {
  arena: ARENA,
  steps: [
    { caption: 'Gobpress R-VI spawns north and charges Steam Roller', duration: 1900 },
    { caption: 'Dodge pushback & burn Gobpress before it reaches Lamebrix', duration: 2400 },
  ],
  entities: [
    { kind: 'add', id: 'gobpress', pos: [0, -32], label: 'Gobpress', size: 5.5 },
    ...players(FULL_PARTY, {
      t1: [[-8, -10], [-24, -14]],
      t2: [[8, -10], [24, -14]],
      h1: [[-10, 4], [-26, 2]],
      h2: [[10, 4], [26, 2]],
      d1: [[-6, 12], [-22, 18]],
      d2: [[6, 12], [22, 18]],
      d3: [[-10, 20], [-12, 28]],
      d4: [[10, 20], [12, 28]],
    }),
  ],
  effects: [
    ...TRAP_BUTTON_MARKERS,
    { kind: 'line', from: [0, -28], dir: 180, width: 30, length: 40, tone: 'danger', steps: [0, 1], resolve: 1 },
    { kind: 'arrow', from: [-8, -10], to: [-21, -13], steps: [0, 1] },
    { kind: 'arrow', from: [8, -10], to: [21, -13], steps: [0, 1] },
  ],
  alt: 'During the ~105s intermission, Lamebrix leaps away and deploys Gobpress R-VI at one end of the platform. Move clear of Steam Roller’s pushback lane (so you are not knocked onto trap buttons) and burst Gobpress down before it reaches Lamebrix.',
  keyStep: 1,
  note: 'Gobpress R-VI size and Steam Roller pushback lane illustrative.',
};

const steamRollerEnrage = enrage({
  arena: ARENA,
  caption: 'Gobpress gains Damage Up & loops Steam Roller until wipe',
  alt: 'If Gobpress R-VI is not destroyed before reaching the end of the platform, it gains Damage Up and loops Steam Roller and Gobsway Rumblerocks to wipe the party.',
});

const singleChargeIn = ring(8, 9.5, 0);
const singleChargeOut = ring(8, 26, 0);

const singleCharge: DiagramDef = {
  arena: ARENA,
  steps: [
    { caption: 'Green ring (Gobswipe): move inside Lamebrix’s hitbox', duration: 1800 },
    { caption: 'Gobswipe Conklops hits outside; hitbox stays safe', duration: 2200 },
    { caption: 'Red arrow (Gobspin): step outside 8y point-blank circle', duration: 1800 },
    { caption: 'Gobspin Whooshdrops hits close range; outer floor safe', duration: 2200 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(
      FULL_PARTY,
      Object.fromEntries(
        FULL_PARTY.map((m, i) => [
          m.id,
          [singleChargeOut[i]!, singleChargeIn[i]!, singleChargeIn[i]!, singleChargeOut[i]!],
        ]),
      ),
    ),
  ],
  effects: [
    { kind: 'donut', at: 'boss', inner: 13.5, outer: 72, tone: 'danger', steps: [0, 1], resolve: 1 },
    { kind: 'circle', at: 'boss', r: 17, tone: 'danger', steps: [2, 3], resolve: 3 },
  ],
  alt: 'Single Charge gives an overhead sign and dialogue tell before resolving. For the green ring (Gobswipe Conklops), stand inside Lamebrix’s hitbox; for the red arrow (Gobspin Whooshdrops), move outside the 8y circle around the boss.',
  keyStep: 1,
  note: 'Shows both Single Charge tells in sequence; each cast picks one.',
};

const gobslashSlicetops: DiagramDef = {
  arena: ARENA,
  steps: [
    { caption: 'Gobslash Slicetops: Prey marker & tether on a player', duration: 1900 },
    { caption: 'Target backs away; OT steps in line; allies clear out', duration: 2200 },
    { caption: 'OT mitigates intercepted hit; everyone else stays safe', duration: 2200 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -10], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [[0, -24], [0, -24], [0, -24]],
      t2: [[14, -4], [0, 12], [0, 12]],
      h1: [[-14, 4], [-22, 6], [-22, 6]],
      h2: [[14, 8], [22, 6], [22, 6]],
      d1: [[-8, -2], [-16, -2], [-16, -2]],
      d2: [[8, 16], [16, 18], [16, 18]],
      d3: [[2, 22], [0, 34], [0, 34]],
      d4: [[-10, 18], [-18, 22], [-18, 22]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'target', on: 'd3', steps: [0, 0] },
    { kind: 'tether', from: 'boss', to: 'd3', tone: 'danger', steps: [0, 0] },
    { kind: 'tether', from: 'boss', to: 't2', tone: 'safe', steps: [1, 2] },
    { kind: 'marker', marker: 'tankbuster', on: 't2', steps: [1, 2], resolve: 2 },
    { kind: 'line', from: 'boss', dir: 180, width: 7, length: 18, tone: 'danger', steps: [1, 2], resolve: 2 },
    { kind: 'arrow', from: [14, -4], to: [2, 10], steps: [0, 1] },
  ],
  alt: 'Gobslash Slicetops marks a random player with Prey (0017) and a spiky tether before firing a proximity line laser. The marked player backs away, non-tanks step out of the line, and the off-tank stands between Lamebrix and the target to intercept the laser.',
  keyStep: 1,
};

const buzzsawLaceration: DiagramDef = {
  arena: ARENA,
  steps: [
    { caption: 'Buzzsaw blades spawn on the sides along button lanes', duration: 1900 },
    { caption: 'Stand between the three center buttons to dodge', duration: 2200 },
    { caption: 'Hold between buttons through all 3 Laceration slashes', duration: 2200 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -14], facing: 180 },
    { kind: 'add', id: 'saw1', pos: [-38, -28], label: 'Buzzsaw', size: 3.4 },
    { kind: 'add', id: 'saw2', pos: [-38, 0], label: 'Buzzsaw', size: 3.4 },
    { kind: 'add', id: 'saw3', pos: [-38, 28], label: 'Buzzsaw', size: 3.4 },
    ...players(FULL_PARTY, {
      t1: [[0, -24], [12, -14], [12, -14]],
      t2: [[-12, -20], [-12, -14], [-12, -14]],
      h1: [[-18, 4], [-22, 14], [-22, 14]],
      h2: [[18, 4], [22, 14], [22, 14]],
      d1: [[-10, 0], [-10, 14], [-10, 14]],
      d2: [[10, 0], [10, 14], [10, 14]],
      d3: [[-16, 26], [-26, -14], [-26, -14]],
      d4: [[16, 26], [26, -14], [26, -14]],
    }),
  ],
  effects: [
    ...TRAP_BUTTON_MARKERS,
    { kind: 'line', from: [-38, -28], dir: 90, width: 10, length: 76, tone: 'danger', steps: [0, 1], resolve: 1 },
    { kind: 'line', from: [-38, 0], dir: 90, width: 10, length: 76, tone: 'danger', steps: [1, 2], resolve: 2 },
    { kind: 'line', from: [-38, 28], dir: 90, width: 10, length: 76, tone: 'danger', steps: [1, 2], resolve: 2 },
  ],
  alt: 'Later in the fight, Buzzsaw blades appear on the sides and fire three consecutive Laceration line slashes across the three floor-button lanes. Stand in the spaces between the buttons until all three slashes finish.',
  keyStep: 1,
  note: 'Buzzsaw blade positions and slash order illustrative; stay between buttons.',
};

const trapButtons: DiagramDef = {
  arena: ARENA,
  steps: [
    { caption: 'Three floor buttons trigger traps when stepped on', duration: 1900 },
    { caption: 'Tank boss between switches; keep off the buttons', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -10], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -20], [0, -19]],
      t2: [[14, -12], [14, -12]],
      h1: [[-20, 12], [-20, 12]],
      h2: [[20, 12], [20, 12]],
      d1: [[-4, 2], [-10, 12]],
      d2: [[10, 12], [10, 12]],
      d3: [[-14, 20], [-14, 20]],
      d4: [[4, 24], [14, 20]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [0, -28], r: 4.5, tone: 'warn', resolve: 1 },
    { kind: 'circle', at: [0, 0], r: 4.5, tone: 'warn', resolve: 1 },
    { kind: 'circle', at: [0, 28], r: 4.5, tone: 'warn', resolve: 1 },
    { kind: 'arrow', from: [-4, 2], to: [-9, 10], steps: [0, 1] },
    { kind: 'arrow', from: [4, 24], to: [12, 21], steps: [0, 1] },
  ],
  alt: 'Three circular trap buttons sit along the center line of the arena. Avoid stepping on them unnecessarily and tank Lamebrix between switches; Lamebrix also leaps onto switches during the fight to trigger specific traps.',
  keyStep: 1,
};

const trapCeilingWeight: DiagramDef = {
  arena: ARENA,
  steps: [
    { caption: 'Middle button: 3 Weight of the World balls drop center', duration: 1900 },
    { caption: 'Step off the center line to dodge Impact (Vuln Up)', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [15, -14], facing: 90 },
    { kind: 'add', id: 'w1', pos: [0, -28], label: 'Weight', size: 3.4 },
    { kind: 'add', id: 'w2', pos: [0, 0], label: 'Weight', size: 3.4 },
    { kind: 'add', id: 'w3', pos: [0, 28], label: 'Weight', size: 3.4 },
    ...players(FULL_PARTY, {
      t1: [[26, -14], [26, -14]],
      t2: [[6, -24], [22, -26]],
      h1: [[-8, 12], [-22, 12]],
      h2: [[22, 12], [22, 12]],
      d1: [[-4, -12], [-18, -14]],
      d2: [[6, 20], [18, 22]],
      d3: [[-6, 26], [-20, 26]],
      d4: [[-8, -2], [-26, -2]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [0, -28], r: 11, tone: 'danger', resolve: 1 },
    { kind: 'circle', at: [0, 0], r: 11, tone: 'danger', resolve: 1 },
    { kind: 'circle', at: [0, 28], r: 11, tone: 'danger', resolve: 1 },
  ],
  alt: 'Triggering the middle button drops three Weight of the World spiked balls onto the center button row, each exploding in a 4y Impact circle that applies stacking Vulnerability Up. Move off the center line to the sides or between buttons.',
  keyStep: 1,
};

const trapFrostLasers: DiagramDef = {
  arena: ARENA,
  steps: [
    { caption: 'North button: Blizzard Arrows target both outer lanes', duration: 1900 },
    { caption: 'Move into the center row to dodge Frostbite lines', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -14], facing: 0 },
    { kind: 'add', id: 'turretW', pos: [-28, -40], label: 'Blizzard', size: 3.4 },
    { kind: 'add', id: 'turretE', pos: [28, -40], label: 'Blizzard', size: 3.4 },
    ...players(FULL_PARTY, {
      t1: [[-4, -24], [-5, -24]],
      t2: [[22, -22], [6, -24]],
      h1: [[-24, 12], [-8, 12]],
      h2: [[24, 12], [8, 12]],
      d1: [[-22, 0], [-7, 0]],
      d2: [[22, 0], [7, 0]],
      d3: [[-24, 24], [-8, 24]],
      d4: [[24, 24], [8, 24]],
    }),
  ],
  effects: [
    ...TRAP_BUTTON_MARKERS,
    { kind: 'line', from: [-28, -44], dir: 180, width: 22, length: 90, tone: 'ice', resolve: 1 },
    { kind: 'line', from: [28, -44], dir: 180, width: 22, length: 90, tone: 'ice', resolve: 1 },
  ],
  alt: 'Triggering the furthest north button activates Blizzard Arrow turrets along the sides, firing Frostbite line AoEs down the outer lanes. Move in line with the center buttons until the lasers pass; healers can Esuna Frostbite if anyone is clipped.',
  keyStep: 1,
  note: 'Turret count and outer lane widths illustrative; center row stays safe.',
};

const trapFloorSpikes: DiagramDef = {
  arena: ARENA,
  steps: [
    { caption: 'South button: stepping on it triggers floor spikes', duration: 1900 },
    { caption: 'Stay off the south switch to avoid Bind & Stab Wound', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -10], facing: 0 },
    ...players(FULL_PARTY, {
      ...Object.fromEntries(
        Object.entries(staging(FULL_PARTY, [0, -10])).map(([id, p]) => [
          id,
          id === 'd1' ? [[2, 26], [10, 14]] : [p, p],
        ]),
      ),
    }),
  ],
  effects: [
    { kind: 'circle', at: [0, -28], r: 3.6, tone: 'neutral' },
    { kind: 'circle', at: [0, 0], r: 3.6, tone: 'neutral' },
    { kind: 'circle', at: [0, 28], r: 5.5, tone: 'warn', resolve: 1 },
    { kind: 'arrow', from: [2, 26], to: [9, 16], steps: [0, 1] },
  ],
  alt: 'In Normal mode, players can still trigger the closest south button by stepping on it, raising floor spikes that inflict Bind and Stab Wound bleed. Keep clear of the south switch.',
  keyStep: 1,
  note: 'In Normal, only players trigger the south button (0x1AB2 boss cast is Savage-only).',
};

const criticalWrath = spreadOut({
  arena: ARENA,
  targets: FULL_PARTY.map((m) => m.id),
  r: 8,
  captions: [
    'Critical Wrath: purple spread markers (0019) on players',
    'Spread apart on central floor so 4y blasts do not overlap',
  ],
  alt: 'Critical Wrath places purple spread markers on players during the Gobpress intermission and later phases. Spread apart on the central floor without touching the electric sides so the 4y explosions do not overlap.',
  note: 'Marker count illustrative; keep clear of electric side tiles.',
});

const bombToss = stackOn({
  arena: ARENA,
  target: 'h2',
  at: [0, 14],
  captions: [
    'Bomb Toss: orange stack marker (003E) on a player',
    'Stack together on the marker to split the 6y explosion',
  ],
  alt: 'Bomb Toss places an orange stack marker on one player. Gather tightly on the marked player to split the 6y explosion.',
});

const illuminatiHandCannon = lineAt({
  arena: ARENA,
  target: 'd3',
  width: 9,
  captions: [
    'Illuminati Hand Cannon: 50y x 6y line aimed at a player',
    'Sidestep perpendicular out of the orange line telegraph',
  ],
  alt: 'Lamebrix aims Illuminati Hand Cannon, a 50y by 6y line AoE, at a random player. Sidestep perpendicular out of the orange telegraph during its 3.0s cast.',
});

const gobrushRushgob = tankbuster({
  arena: ARENA,
  caption: 'Gobrush Rushgob: 5.0s heavy tankbuster on main tank',
  alt: 'Gobrush Rushgob is a heavy 5.0s single-target tankbuster on the main tank. Mitigate the hit and keep the tank topped off.',
});

const goblinOfFortune = addsAppear({
  arena: ARENA,
  adds: [{ id: 'fortune', pos: [20, -16], label: 'Goblin' }],
  moves: { d1: [12, -16], d2: [14, -8], d3: [24, -6], d4: [28, -14] },
  captions: [
    'Goblin of Fortune spawns late in long fights (~465s)',
    'Burst it down quickly before 5.0s Gobbieboom raidwide',
  ],
  alt: 'If the fight lasts past ~465 seconds, a Goblin of Fortune spawns and casts Gobbieboom, a 50y raidwide. Focus and defeat it before the cast finishes.',
  note: 'Rarely seen in Duty Roulette; most groups defeat Lamebrix first.',
});

const goblinRush = tankbuster({
  arena: ARENA,
  caption: 'Goblin Rush: frequent instant 3-hit tank mini-buster',
  alt: 'Goblin Rush is a frequent instant three-hit physical attack on the main tank. Maintain steady tank mitigation and healer upkeep.',
});

const gobswayRumblerocks = raidwide({
  arena: ARENA,
  caption: 'Gobsway Rumblerocks: unavoidable raidwide (often 2x)',
  alt: 'Gobsway Rumblerocks deals unavoidable arena-wide damage, frequently cast twice in succession and repeated during the Gobpress R-VI intermission. Stay in healing range.',
});

// ─────────────────────────── Mechanics ───────────────────────────

const mechanics: Mechanic[] = [
  {
    id: 'electrified-perimeter',
    name: 'Electrified Arena Perimeter',
    tell: 'Glowing electric tiles lining the east and west edges of the room',
    categories: ['arena', 'debuff'],
    severity: 'lethal',
    action: 'Fight on the central floor and never step or get knocked onto the electrified side tiles.',
    consequence: 'Inflicts Stun, Electrocution DoT, and un-Esunable 15s Paralysis (often lethal when paired with traps or Steam Roller).',
    summary: true,
  },
  {
    id: 'gobpress-steam-roller',
    name: 'Gobpress R-VI & Steam Roller',
    tell: '~105s intermission: Lamebrix leaps away and deploys Gobpress R-VI at one end',
    categories: ['adds', 'line', 'knockback'],
    severity: 'lethal',
    action: 'Dodge out of Steam Roller’s pushback telegraph and burn Gobpress R-VI down before it reaches Lamebrix.',
    consequence: 'Steam Roller (14.0s) pushes players backward onto trap buttons; failing the DPS check triggers enrage.',
    details: [
      'While Gobpress R-VI advances, Lamebrix is invulnerable and mixes in Gobsway Rumblerocks, Illuminati Hand Cannon, Critical Wrath, and Bomb Toss.',
      'Defeating Gobpress R-VI transitions into the final phase where Buzzsaw blades join the fight.',
    ],
    summary: true,
  },
  {
    id: 'steam-roller-enrage',
    name: 'Steam Roller (Intermission Enrage)',
    tell: 'Gobpress R-VI reaches Lamebrix (~203s) and gains Damage Up',
    categories: ['enrage', 'raidwide'],
    severity: 'lethal',
    action: 'Destroy Gobpress R-VI before it crosses the arena.',
    consequence: 'Gobpress gains Damage Up and loops Steam Roller and Gobsway Rumblerocks until the party wipes.',
    summary: true,
  },
  {
    id: 'single-charge',
    name: 'Single Charge (In / Out)',
    tell: '4.3s cast with overhead marker + quote: green ring ("safe in farplace") = in; red arrow ("comes close") = out',
    categories: ['donut', 'aoe'],
    severity: 'high',
    action: 'Green ring (Gobswipe Conklops): stand inside Lamebrix’s hitbox. Red arrow (Gobspin Whooshdrops): step out past 8y.',
    consequence: 'Hits for heavy damage and applies stacking Vulnerability Up (0xCA).',
    details: [
      'Double and Triple Charge follow-up combos are Savage-only (A10S); Normal mode only executes Single Charge.',
    ],
    summary: true,
  },
  {
    id: 'gobslash-slicetops',
    name: 'Gobslash Slicetops (Prey Laser)',
    tell: 'Prey debuff (0x232), headmarker 0017, and spiky tether on one player',
    categories: ['tether', 'line', 'proximity'],
    severity: 'high',
    action: 'Marked player moves away; allies step out of the line; off-tank stands between Lamebrix and target to intercept.',
    consequence: 'Fires a 50y × 4y proximity-damage laser that hits anyone in its path and can kill unshielded non-tanks close to the boss.',
    summary: true,
  },
  {
    id: 'buzzsaw-laceration',
    name: 'Buzzsaw (Laceration)',
    tell: '"Illuminati give Lamebrix toys..." — spinning blades appear along the sides',
    categories: ['adds', 'line', 'knockback'],
    severity: 'high',
    action: 'Stand in the gaps between the three center floor buttons until all three Laceration slashes pass.',
    consequence: 'Three consecutive 10y × 4y slashes across the button lanes deal heavy damage and knock hit players around.',
    summary: true,
  },
  {
    id: 'trap-buttons',
    name: 'Three Center Trap Buttons',
    tell: 'Three circular floor switches down the center lane (south, middle, north)',
    categories: ['arena'],
    severity: 'high',
    action: 'Avoid stepping on floor switches and tank Lamebrix between buttons.',
    consequence: 'Stepping on a switch (or Lamebrix jumping onto one) triggers its corresponding arena trap shortly afterward.',
    details: [
      'Middle button = Ceiling Weight (spiked balls on center row); North button = Frost Lasers (outer lane beams); South button = Floor Spikes (player-triggered only in Normal).',
    ],
    summary: true,
  },
  {
    id: 'trap-ceiling-weight',
    name: 'Trap: Ceiling Weight (Weight of the World)',
    tell: 'Middle button triggered (Trap 0x1AB0); three spiked balls drop onto the button row',
    categories: ['adds', 'aoe'],
    severity: 'moderate',
    action: 'Move off the center button row to the sides (staying clear of the electric edges) or between balls.',
    consequence: 'Impact (4y) hits anyone under a ball and inflicts 90s stacking Vulnerability Up (max 8 stacks).',
    summary: true,
  },
  {
    id: 'trap-frost-lasers',
    name: 'Trap: Frost Lasers (Blizzard Arrow)',
    tell: 'North button triggered (Trap 0x1AB1); Blizzard Arrow turrets arm on the sides',
    categories: ['adds', 'line', 'cleanse'],
    severity: 'moderate',
    action: 'Move in line with the center trap buttons to avoid the outer-lane beams.',
    consequence: 'Fires 50y × 4y Frostbite line AoEs down the outer lanes and inflicts Esuna-able 15s Frostbite DoT.',
    summary: true,
  },
  {
    id: 'trap-floor-spikes',
    name: 'Trap: Floor Spikes (South Button)',
    tell: 'Player steps on the closest/south floor button',
    categories: ['arena', 'debuff'],
    severity: 'moderate',
    action: 'Do not step on the south switch during positioning or knockbacks.',
    consequence: 'Raises floor spikes that deal damage and inflict Bind and 30s Stab Wound bleed.',
    details: [
      'In Normal mode, Lamebrix only boss-casts Trap 0x1AB0 (Ceiling Weight) and 0x1AB1 (Frost Lasers); the 0x1AB2 boss spike cast is Savage-only, though players can still trip the south button themselves.',
    ],
    summary: true,
  },
  {
    id: 'critical-wrath',
    name: 'Critical Wrath',
    tell: 'Purple spread markers (0019) appear on players',
    categories: ['spread', 'aoe'],
    severity: 'moderate',
    action: 'Spread apart across the central floor so 4y circles do not overlap.',
    consequence: 'Overlapping 4y blasts deal heavy stacked damage.',
    summary: true,
  },
  {
    id: 'bomb-toss',
    name: 'Bomb Toss',
    tell: '5.0s cast placing an orange stack marker (003E) on one player',
    categories: ['stack'],
    severity: 'moderate',
    action: 'Stack tightly on the marked player to split the 6y AoE.',
    consequence: 'Unshared Bomb Toss deals lethal or near-lethal damage to the target.',
    summary: true,
  },
  {
    id: 'illuminati-hand-cannon',
    name: 'Illuminati Hand Cannon',
    tell: '3.0s cast telegraphing a 50y × 6y orange line toward a random player',
    categories: ['line'],
    severity: 'moderate',
    action: 'Sidestep perpendicular out of the line telegraph.',
    consequence: 'Deals moderate line damage.',
    summary: true,
  },
  {
    id: 'gobrush-rushgob',
    name: 'Gobrush Rushgob',
    tell: '5.0s cast on the main tank',
    categories: ['tankbuster'],
    severity: 'moderate',
    action: 'Main tank pops mitigation and healers top the tank off.',
    consequence: 'Heavy single-target hit on an unmitigated tank.',
    summary: true,
  },
  {
    id: 'goblin-of-fortune',
    name: 'Goblin of Fortune (Gobbieboom)',
    tell: 'Rare add spawning around ~465s in slow pulls and casting 5.0s Gobbieboom',
    categories: ['adds', 'raidwide'],
    severity: 'moderate',
    action: 'Burn the Goblin of Fortune down immediately before the 5.0s Gobbieboom cast finishes.',
    consequence: 'Completing Gobbieboom deals heavy 50y raidwide damage.',
    details: [
      'Geared Duty Roulette groups almost always defeat Lamebrix before this spawn.',
    ],
    summary: false,
  },
  {
    id: 'goblin-rush',
    name: 'Goblin Rush',
    tell: 'Frequent instant 3-hit tank combo',
    categories: ['tankbuster'],
    severity: 'low',
    action: 'Maintain steady tank mitigation and healer upkeep.',
    consequence: 'Steady multi-hit physical pressure on the main tank.',
    summary: true,
  },
  {
    id: 'gobsway-rumblerocks',
    name: 'Gobsway Rumblerocks',
    tell: 'Instant unavoidable 50y raidwide (often cast twice back-to-back)',
    categories: ['raidwide'],
    severity: 'low',
    action: 'Stay within healing range and mitigate/heal through repeated pulses.',
    consequence: 'Cumulative raidwide damage.',
    summary: true,
  },
];

// ─────────────────────────── Guide ───────────────────────────

const guide: Guide = {
  dutyId: 'alexander-10',
  difficulty: 'normal',
  encounters: [
    {
      id: 'lamebrix-strikebocks',
      name: 'Lamebrix Strikebocks',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Stay off the electrified east/west tiles and avoid stepping on the three center trap buttons. Read Single Charge tells (green ring = in, red arrow = out), let the off-tank intercept the Prey laser, destroy Gobpress R-VI before it crosses the room, and stand between buttons when Buzzsaw activates.',
      mechanics,
      phases: [
        {
          id: 'p1-opening',
          name: 'Phase 1 — Opening & Floor Traps',
          trigger: 'Pull until Gobpress R-VI (~105s)',
          order: 'variable',
          sequence: [
            { mechanic: 'electrified-perimeter', note: 'Keep off the electric east/west tiles' },
            { mechanic: 'trap-buttons', note: 'Tank between switches; do not step on buttons' },
            { mechanic: 'gobrush-rushgob' },
            { mechanic: 'single-charge', note: 'Green ring = in hitbox; red arrow = out past 8y' },
            { mechanic: 'trap-ceiling-weight', note: 'Middle button: dodge balls off center' },
            { mechanic: 'trap-frost-lasers', note: 'North button: move to center row' },
            { mechanic: 'gobsway-rumblerocks', note: 'Often cast twice in succession' },
            { mechanic: 'illuminati-hand-cannon' },
            { mechanic: 'gobslash-slicetops', note: 'OT intercepts Prey laser line' },
          ],
        },
        {
          id: 'p2-gobpress',
          name: 'Intermission — Gobpress R-VI',
          trigger: 'Lamebrix leaps away (~105s)',
          order: 'variable',
          sequence: [
            { mechanic: 'gobpress-steam-roller', note: 'Dodge Steam Roller pushback and burn Gobpress' },
            { mechanic: 'gobsway-rumblerocks' },
            { mechanic: 'critical-wrath', note: 'Spread 4y circles apart' },
            { mechanic: 'bomb-toss', note: 'Stack on 003E marker' },
            { mechanic: 'illuminati-hand-cannon' },
            { mechanic: 'steam-roller-enrage', note: 'Wipes if Gobpress reaches Lamebrix' },
          ],
        },
        {
          id: 'p3-buzzsaw',
          name: 'Final Phase — Buzzsaw & Full Loop',
          trigger: 'Gobpress R-VI defeated',
          order: 'variable',
          sequence: [
            { mechanic: 'buzzsaw-laceration', note: 'Stand between buttons for 3 line slashes' },
            { mechanic: 'single-charge' },
            { mechanic: 'trap-ceiling-weight' },
            { mechanic: 'trap-frost-lasers' },
            { mechanic: 'gobslash-slicetops' },
            { mechanic: 'critical-wrath' },
            { mechanic: 'bomb-toss' },
            { mechanic: 'goblin-of-fortune', note: 'Rare ~465s add; kill before Gobbieboom' },
          ],
        },
      ],
    },
  ],
  sources: [CW_SRC, AK_SRC, CB_TL_SRC, CB_TR_SRC, FF_SRC, XIV_ACT_SRC, XIV_STS_SRC],
  validation: {
    status: 'approved',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: ACCESSED,
    reviewedBy: 'rannieryjesuino',
    notes:
      'Researched from Console Games Wiki, Akurōsia GitHub mirror, Cactbot a10n.txt/a10n.ts, FF14 Online Wiki JP, and XIVAPI v2; independently audited by subagent b6c35d1e-eb7f-4c11-a26e-c0dcaf1068ce. Summary coverage complete (0 inventory gaps); Detailed phase coverage partial as post-intermission trap and Buzzsaw loop order varies with DPS. Savage-only mechanics verified absent from Normal. Approved by maintainer.',
  },
};

const withRoleTips = withTips(guide, {
  'electrified-perimeter': {
    tank: 'Keep Lamebrix near the center line between buttons so melee have room without touching the electric sides.',
  },
  'gobpress-steam-roller': {
    dps: 'Save cooldowns or Limit Break if needed to destroy Gobpress R-VI before it reaches Lamebrix.',
    healer: 'Heal through Gobsway Rumblerocks, Critical Wrath, and Bomb Toss while dodging Steam Roller.',
  },
  'gobslash-slicetops': {
    tank: 'Off-tank steps directly between Lamebrix and the Prey target and pops mitigation to intercept the laser.',
    healer: 'Spot-heal the off-tank (or Prey target if unintercepted).',
  },
  'trap-buttons': {
    tank: 'Position Lamebrix between the three floor buttons rather than standing directly on a switch.',
  },
  'trap-frost-lasers': {
    healer: 'Esuna Frostbite (15s DoT) from anyone clipped by the outer-lane Frost Lasers.',
  },
  'gobrush-rushgob': {
    tank: 'Mitigate the 5.0s Gobrush Rushgob cast.',
    healer: 'Top off the main tank around Gobrush Rushgob and frequent Goblin Rush hits.',
  },
  'goblin-rush': {
    tank: 'Keep active mitigation rolling against frequent 3-hit Goblin Rush combos.',
  },
  'gobsway-rumblerocks': {
    healer: 'Expect double Gobsway Rumblerocks casts and steady raidwides during the Gobpress intermission.',
  },
});

export const alexander10: Guide = withVisuals(withRoleTips, {
  'electrified-perimeter': electrifiedPerimeter,
  'gobpress-steam-roller': gobpressSteamRoller,
  'steam-roller-enrage': steamRollerEnrage,
  'single-charge': singleCharge,
  'gobslash-slicetops': gobslashSlicetops,
  'buzzsaw-laceration': buzzsawLaceration,
  'trap-buttons': trapButtons,
  'trap-ceiling-weight': trapCeilingWeight,
  'trap-frost-lasers': trapFrostLasers,
  'trap-floor-spikes': trapFloorSpikes,
  'critical-wrath': criticalWrath,
  'bomb-toss': bombToss,
  'illuminati-hand-cannon': illuminatiHandCannon,
  'gobrush-rushgob': gobrushRushgob,
  'goblin-of-fortune': goblinOfFortune,
  'goblin-rush': goblinRush,
  'gobsway-rumblerocks': gobswayRumblerocks,
});
