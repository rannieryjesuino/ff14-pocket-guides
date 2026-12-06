import { angleTo, polar } from '../../diagram/geometry';
import {
  FULL_PARTY,
  addsAppear,
  linesPattern,
  players,
  raidwide,
  ring,
  sideCleave,
  spreadOut,
  staging,
  tankbuster,
} from '../../diagram/templates';
import type { ArenaDef, BossEntity, DiagramDef, Effect, Entity, Vec } from '../../diagram/types';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const researchedOn = '2026-12-06';

const CT = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/05-shb/alliance/the_tower_at_paradigms_breach.txt';
const CG = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/05-shb/alliance/the_tower_at_paradigms_breach.ts';
const JP = 'https://ff14a.net/raids-the-tower-at-paradigms-breach';
const CW = 'https://ffxiv.consolegameswiki.com/wiki/The_Tower_at_Paradigm%27s_Breach';
const LOD = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/f1a29897772/';

const ALLIANCE = 'One 8-player party of the 24-player alliance shown.';
const SCHEMATIC = `${ALLIANCE} Positions and sizes are schematic.`;

const square: ArenaDef = { shape: 'square' };
const squareDeadly: ArenaDef = { shape: 'square', edge: 'deadly' };
const circle: ArenaDef = { shape: 'circle' };

const start = FULL_PARTY.map(({ id }) => staging(FULL_PARTY)[id]!);
const group = (center: Vec, r = 10) => ring(8, r, 22, center);
const boss = (pos: Vec | Vec[] = [0, 0], facing?: number | number[]): BossEntity => ({
  kind: 'boss',
  id: 'boss',
  pos,
  facing,
});
const add = (id: string, pos: Vec | Vec[], label: string, steps?: [number, number]): Entity => ({
  kind: 'add',
  id,
  pos,
  label,
  steps,
  size: 3.2,
});

function scene(opts: {
  captions: string[];
  alt: string;
  frames: Vec[][];
  effects: Effect[];
  entities?: Entity[];
  arena?: ArenaDef;
  keyStep?: number;
  note?: string;
}): DiagramDef {
  return {
    arena: opts.arena ?? square,
    steps: opts.captions.map((caption, i) => ({ caption, duration: i === 0 ? 1900 : 2300 })),
    entities: [
      ...(opts.entities ?? [boss()]),
      ...players(
        FULL_PARTY,
        Object.fromEntries(FULL_PARTY.map(({ id }, i) => [id, opts.frames.map((frame) => frame[i]!)])),
      ),
    ],
    effects: opts.effects,
    alt: opts.alt,
    keyStep: opts.keyStep ?? opts.captions.length - 1,
    note: opts.note ?? SCHEMATIC,
  };
}

const wide = (caption: string, arena: ArenaDef = square, note = ALLIANCE) => raidwide({ caption, arena, note });
const buster = (caption: string, alt: string, arena: ArenaDef = square, note = ALLIANCE) =>
  tankbuster({ caption, alt, arena, note });

const songRing = group([0, 0], 28);
const lighterDrops: Vec[] = [[28, 22], [28, 4], [28, -14]];
const lighterNoteDef = scene({
  captions: [
    'Lighter Note locks on 3 players',
    'Step out of the traveling line',
    'Others hold clear of the arrow trail',
  ],
  alt: 'Three marked players lock in traveling AoEs that fire consecutively along their arrow direction. Bait trails away from allies and sidestep the lane.',
  frames: [
    [...group([-20, 10], 8).slice(0, 7), lighterDrops[0]!],
    [...group([-20, 10], 8).slice(0, 7), [8, 18]],
    [...group([-20, 10], 8).slice(0, 7), [8, 18]],
  ],
  entities: [boss([0, -44], 180)],
  effects: [
    { kind: 'circle', at: lighterDrops[0]!, r: 9, steps: [0, 0], resolve: 0 },
    { kind: 'circle', at: lighterDrops[1]!, r: 9, steps: [0, 1], resolve: 1 },
    { kind: 'circle', at: lighterDrops[2]!, r: 9, steps: [1, 2], resolve: 2 },
    { kind: 'arrow', from: [28, 22], to: [28, -14], steps: [0, 2] },
  ],
  keyStep: 1,
  note: `${ALLIANCE} One marked player's trail is illustrated.`,
});

const visuals: Record<string, DiagramDef> = {
  // ── Knave of Hearts ──
  'knave-of-hearts/colossal-impact': scene({
    captions: [
      'Stacking the Deck links Knave and clone',
      'Red center tell: move to the sides',
      'Yellow side tell: move to the center',
    ],
    alt: 'Knave of Hearts glows red for a center-lane line or yellow for outer side lines. During Replicate and Stacking the Deck, dodge the boss first and then the Copied Knave from the perpendicular edge.',
    frames: [start, group([28, 12], 8), group([14, 0], 8)],
    entities: [boss([0, -42], 180), add('clone', [-42, 0], 'Clone')],
    effects: [
      { kind: 'tether', from: 'boss', to: 'clone', tone: 'warn', steps: [0, 0] },
      { kind: 'line', from: [0, -50], dir: 180, width: 28, length: 100, steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [-50, -34], dir: 90, width: 26, length: 100, steps: [1, 2], resolve: 2 },
      { kind: 'line', from: [-50, 34], dir: 90, width: 26, length: 100, steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
  }),
  'knave-of-hearts/lunge': scene({
    arena: squareDeadly,
    captions: [
      'Light Leap spawns white blocks',
      'Lunge 1: back against the south block',
      'Lunge 2: back against the east block',
    ],
    alt: 'Light Leap places white blocks on the arena. Stand in front of a block so the knockbacks from Knave of Hearts and its Copied Knave push you into the block instead of off the edge.',
    frames: [group([0, -10], 7), group([0, 22], 6), group([22, 0], 6)],
    entities: [
      boss([0, -42], 180),
      add('clone', [-42, 0], 'Clone'),
      add('blk1', [0, 32], 'Block'),
      add('blk2', [32, 0], 'Block'),
    ],
    effects: [
      { kind: 'knockback', at: 'boss', r: 22, tone: 'warn', steps: [0, 1], resolve: 1 },
      { kind: 'arrow', from: [0, -6], to: [0, 18], steps: [0, 1] },
      { kind: 'knockback', at: 'clone', r: 22, tone: 'warn', steps: [1, 2], resolve: 2 },
      { kind: 'arrow', from: [2, 18], to: [20, 2], steps: [1, 2] },
    ],
    keyStep: 2,
  }),
  'knave-of-hearts/spheroids-and-barrage': scene({
    captions: [
      'Spheroids fire outer Magic Barrage lanes',
      'Hold center, then dodge into cleared lane',
      'Second barrage cuts the middle',
    ],
    alt: 'Spheroids along the edge fire slow-moving Knavish Bullets orbs or two alternating sets of Magic Barrage line AoEs. Dodge the first wave, then step into where it resolved.',
    frames: [start, group([0, 10], 7), group([25, 10], 7)],
    entities: [
      boss([0, -44], 180),
      add('s1', [-25, -42], 'Orb'),
      add('s2', [25, -42], 'Orb'),
      add('s3', [0, -42], 'Orb'),
    ],
    effects: [
      { kind: 'line', from: [-25, -50], dir: 180, width: 22, length: 100, steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [25, -50], dir: 180, width: 22, length: 100, steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [0, -50], dir: 180, width: 24, length: 100, steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
  }),
  'knave-of-hearts/magic-artillery-alpha': spreadOut({
    arena: square,
    targets: ['t1', 'h1', 'd1', 'd3'],
    r: 9,
    captions: ['Magic Artillery Alpha marks players', 'Spread clear of allies and orb shots'],
    alt: 'Selected players receive targeted spread circles. Spread out while dodging Spheroid orbs or barrage lines.',
    note: `${ALLIANCE} Marked target count is illustrative.`,
  }),
  'knave-of-hearts/magic-artillery-beta': buster(
    'Magic Artillery Beta hits each alliance tank',
    'All three alliance tanks receive splashing tankbuster markers. Non-tanks stay clear.',
    square,
    `${ALLIANCE} Each alliance tank receives a splashing marker.`,
  ),
  'knave-of-hearts/roar': wide('Roar deals alliance-wide damage', square),

  // ── Hansel & Gretel ──
  'hansel-and-gretel/upgraded-shield-lance': scene({
    arena: circle,
    captions: [
      'Keep Hansel and Gretel separated',
      'Hit the shielded boss only from the front',
    ],
    alt: 'The lower-HP boss raises Upgraded Shield on its rear and flanks, reflecting attacks from those sides. Keep both bosses apart so Stronger Together does not grant both buffs to both bosses.',
    frames: [
      start,
      [[-10, -6], [14, -6], [-8, 3], [12, 3], [-10, -14], [14, -14], [18, 4], [18, -14]],
    ],
    entities: [boss([-26, -6], 90), add('gretel', [26, -6], 'Gretel')],
    effects: [
      { kind: 'cone', at: 'boss', dir: 270, angle: 240, r: 16, tone: 'warn', resolve: 1 },
    ],
    keyStep: 1,
  }),
  'hansel-and-gretel/bloody-sweep': scene({
    arena: circle,
    captions: [
      'Tandem tethers mark a position swap',
      'Transference swaps them; check halberds',
      'Inward halberds: run to the far opposite side',
    ],
    alt: 'Hansel and Gretel move to one edge for Bloody Sweep. If Tandem swaps them via Transference, re-check their halberd sides: inward halberds hit the near half, outward halberds leave the gap between them safe.',
    frames: [start, group([0, 22], 8), group([0, 26], 8)],
    entities: [
      boss([[-12, -38], [12, -38], [12, -38]], 180),
      add('gretel', [[12, -38], [-12, -38], [-12, -38]], 'Gretel'),
    ],
    effects: [
      { kind: 'tether', from: 'boss', to: 'gretel', tone: 'warn', steps: [0, 0] },
      { kind: 'half', at: [0, -4], dir: 0, steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
    note: `${ALLIANCE} Inward-halberd pattern with swap is shown.`,
  }),
  'hansel-and-gretel/passing-lance': scene({
    arena: circle,
    captions: [
      'Passing Lance spawns orbs down the middle',
      'Stand at the edge gap with no orb',
    ],
    alt: 'The bosses charge down the center through a row of red orbs that fire perpendicular lines. Move to the arena edge aligned with the missing orb gap.',
    frames: [start, group([28, 14], 5)],
    entities: [
      boss([0, -40], 180),
      add('o1', [0, -24], 'Orb'),
      add('o2', [0, 0], 'Orb'),
      add('o3', [0, 28], 'Orb'),
    ],
    effects: [
      { kind: 'line', from: [0, -50], dir: 180, width: 16, length: 100, resolve: 1 },
      { kind: 'line', from: [-50, -24], dir: 90, width: 14, length: 100, resolve: 1 },
      { kind: 'line', from: [-50, 0], dir: 90, width: 14, length: 100, resolve: 1 },
      { kind: 'line', from: [-50, 28], dir: 90, width: 14, length: 100, resolve: 1 },
    ],
    keyStep: 1,
  }),
  'hansel-and-gretel/breakthrough': scene({
    arena: circle,
    captions: [
      'Bosses aim halberds across half the floor',
      'Run to the far shield side, dodging discs',
    ],
    alt: 'Hansel and Gretel dash to opposite edges and clash in the center while Wandering Trail discs roam. Move to the far edge on the shield side away from their halberds and central impact.',
    frames: [start, group([-34, 0], 6)],
    entities: [boss([0, -42], 180), add('gretel', [0, 42], 'Gretel')],
    effects: [
      { kind: 'half', at: [0, 0], dir: 90, resolve: 1 },
      { kind: 'circle', at: [0, 0], r: 22, tone: 'fire', resolve: 1 },
      { kind: 'circle', at: [-20, -26], r: 8, tone: 'warn', resolve: 1 },
      { kind: 'circle', at: [-20, 26], r: 8, tone: 'warn', resolve: 1 },
    ],
    keyStep: 1,
  }),
  'hansel-and-gretel/seed-and-riot': scene({
    arena: circle,
    captions: [
      'Seed of Magic Alpha & Riot of Magic appear',
      'Spread targets move out; others stack',
    ],
    alt: 'Four random players receive spread circles while a fifth gets a stack marker. Spread players move clear while unmarked allies stack on the Riot of Magic target.',
    frames: [
      start,
      [
        [0, 19],
        [5, 22],
        [0, 24],
        [3, 28],
        [-3, 28],
        [-5, 22],
        [-32, -14],
        [32, -14],
      ],
    ],
    effects: [
      { kind: 'marker', marker: 'stack', on: 'h1', r: 8, resolve: 1 },
      { kind: 'marker', marker: 'spread', on: 'd3', r: 10, resolve: 1 },
      { kind: 'marker', marker: 'spread', on: 'd4', r: 10, resolve: 1 },
    ],
    keyStep: 1,
    note: `${ALLIANCE} Subset of spread markers shown.`,
  }),
  'hansel-and-gretel/hungry-lance': scene({
    arena: circle,
    captions: [
      'Bosses face opposite ways at center',
      'Move to the flanks clear of Wandering Trail',
    ],
    alt: 'Hansel and Gretel move to the center facing opposite directions and fire wide cones in front of them. Move to the open side flanks while avoiding Wandering Trail discs.',
    frames: [start, group([28, 0], 7)],
    entities: [boss([0, -6], 0), add('gretel', [0, 6], 'Gretel')],
    effects: [
      { kind: 'cone', at: [0, -6], dir: 0, angle: 110, r: 48, resolve: 1 },
      { kind: 'cone', at: [0, 6], dir: 180, angle: 110, r: 48, resolve: 1 },
    ],
    keyStep: 1,
  }),
  'hansel-and-gretel/lamentation': wide(
    'Lamentation loops when one boss falls',
    circle,
    `${ALLIANCE} Soft enrage: survivor drops buffs and spams Lamentation with Seed of Magic Beta.`,
  ),
  'hansel-and-gretel/wail-and-crippling-blow': buster(
    'Crippling Blow hits each boss tank; Wail hits raid',
    'Each boss hits its tank with Crippling Blow and hits the alliance with Wail.',
    circle,
  ),

  // ── 2P-Operated Flight Units (Staging Node C) ──
  '2p-flight-units/staging-node-c-waves': addsAppear({
    arena: square,
    bossAt: null,
    adds: [
      { id: 'fu1', pos: [-22, -16], label: 'Flight Unit' },
      { id: 'fu2', pos: [22, -16], label: 'Flight Unit' },
      { id: 'fu3', pos: [-22, 16], label: 'Flight Unit' },
      { id: 'fu4', pos: [22, 16], label: 'Flight Unit' },
    ],
    moves: {
      t1: [-22, -8],
      t2: [22, -8],
      d1: [-16, -16],
      d2: [-16, 16],
      d3: [16, -16],
      d4: [16, 16],
    },
    captions: [
      '2P waves precede Flight Unit spawns',
      'Pick up adds and burn them in waves',
    ],
    alt: 'Staging Node C progresses from an opening wave of 2P adds to four staggered 2P-Operated Flight Units and a closing wave of 2P adds.',
    note: `${ALLIANCE} Spawn positions and add layout are schematic (transit not mapped in walkthroughs).`,
  }),
  '2p-flight-units/flight-unit-casts': scene({
    captions: [
      'Flight Units cast Lightfast Blade & Lasers',
      'Watch telegraphs and step to clear lanes',
    ],
    alt: 'Flight Units cast sequential Lightfast Blade and Maneuver: Standard Laser attacks. Exact AoE shapes are unverified in local walkthroughs; dodge visible telegraphs.',
    frames: [start, group([0, 14], 7)],
    entities: [add('fu1', [-24, -22], 'Flight Unit'), add('fu2', [24, -22], 'Flight Unit')],
    effects: [
      { kind: 'line', from: [-24, -22], dir: 180, width: 14, length: 72, tone: 'warn', resolve: 1 },
      { kind: 'line', from: [24, -22], dir: 180, width: 14, length: 72, tone: 'warn', resolve: 1 },
    ],
    keyStep: 1,
    note: `${ALLIANCE} Laser geometry is illustrative; exact shapes unverified in local sources.`,
  }),

  // ── Red Girl ──
  'red-girl/generate-barrier-and-point': scene({
    captions: [
      'Generate: Barrier places white/black walls',
      'White Lance: shelter behind White block',
      'Black Lance: shift behind Black block',
    ],
    alt: 'White and black barriers block attacks of the matching color. In Phase 1, aim opposite-color Shockwave circles to break needed barriers; in both phases, shelter behind a barrier matching each Point lance.',
    frames: [start, group([6, 0], 5), group([0, 32], 6)],
    entities: [
      boss([0, -44], 180),
      add('w1', [0, -18], 'W Block'),
      add('w2', [-18, 0], 'W Block'),
      add('b1', [0, 18], 'B Block'),
      add('b2', [18, 0], 'B Block'),
      add('wl', [-44, 0], 'W Lance', [0, 1]),
      add('bl', [0, -44], 'B Lance', [1, 2]),
    ],
    effects: [
      { kind: 'line', from: [-44, 0], dir: 90, width: 16, length: 26, steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [0, -44], dir: 180, width: 16, length: 62, steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
  }),
  'red-girl/recreate-meteor': scene({
    captions: [
      'Recreate Meteor drops colored meteor(s)',
      'Hide behind a same-color barrier shadow',
    ],
    alt: 'Recreate Meteor creates a lethal roomwide Wipe blast of white or black (both in Phase 3). Stand on the far side of a barrier matching each meteor color.',
    frames: [start, group([0, 34], 6)],
    entities: [
      boss([0, -44], 180),
      add('meteor', [0, 0], 'W Meteor'),
      add('wb', [0, 20], 'W Block'),
    ],
    effects: [{ kind: 'cone', at: [0, 0], dir: 0, angle: 280, r: 66, resolve: 1 }],
    keyStep: 1,
    note: `${ALLIANCE} Phase 1 single-meteor shadow shown; Phase 3 requires matching both colors.`,
  }),
  'red-girl/diffuse-energy': scene({
    captions: [
      'Replicate spawns spinning Red Girl copies',
      'Stay behind a copy as cones rotate',
      'Keep rotating with your copy until done',
    ],
    alt: 'Multiple Red Girl copies telegraph cones and rotation arrows for Diffuse Energy. Stand behind a copy near the outer edge and rotate with it.',
    frames: [group([-32, -26], 5), group([-24, -32], 5), group([-10, -32], 5)],
    entities: [boss([0, -44], 180), add('rg1', [-24, -10], 'Copy'), add('rg2', [24, 10], 'Copy')],
    effects: [
      { kind: 'cone', at: 'rg1', dir: [90, 150, 210], angle: 90, r: 34, resolve: 2 },
      { kind: 'cone', at: 'rg2', dir: [270, 330, 30], angle: 90, r: 34, resolve: 2 },
    ],
    keyStep: 1,
  }),
  'red-girl/hacking-intermission': scene({
    captions: [
      'Sublime Transcendence starts hacking',
      'Use opposite color to break Pylons',
      'Match Red Sphere wave color when it pulses',
    ],
    alt: 'Heal up before Sublime Transcendence because healers cannot heal in the Phase 2 hacking minigame. Use opposite-color attacks to destroy barriers and Pylons, then match Red Sphere Wave: White or Wave: Black to avoid damage.',
    frames: [
      start,
      [[-24, 2], [-16, 2], [-24, 10], [-16, 10], [16, 2], [24, 2], [16, 10], [24, 10]],
      group([0, 22], 7),
    ],
    entities: [
      boss([0, 0]),
      add('wp', [-24, -14], 'W Pylon', [0, 1]),
      add('bp', [24, -14], 'B Pylon', [0, 1]),
    ],
    effects: [
      { kind: 'circle', at: 'boss', r: 44, tone: 'warn', steps: [1, 1] },
      { kind: 'circle', at: [0, 22], r: 12, tone: 'safe', steps: [2, 2], resolve: 2 },
    ],
    keyStep: 2,
  }),
  'red-girl/childs-play': scene({
    arena: squareDeadly,
    captions: [
      "Child's Play chains set Forced March",
      'March clear of center and edge kill zones',
      'Finish clear of Explosions and Shockwaves',
    ],
    alt: "Child's Play tethers players with Forced March across roughly two-thirds of the arena while Black Pylon Explosions and Shockwave spreads resolve after marching ends. Pre-position so your forced path lands in safe floor.",
    frames: [group([-28, 22], 5), group([26, 22], 6), group([26, 22], 6)],
    entities: [boss([0, -44], 180)],
    effects: [
      { kind: 'circle', at: [0, 0], r: 12, tone: 'fire', resolve: 2 },
      { kind: 'circle', at: [-28, 22], r: 10, resolve: 2 },
      { kind: 'circle', at: [26, -20], r: 10, resolve: 2 },
      { kind: 'arrow', from: [-20, 22], to: [20, 22], steps: [0, 1] },
    ],
    keyStep: 2,
  }),
  'red-girl/cruelty': wide('Cruelty hits the alliance heavily', square),
  'red-girl/manipulate-energy': buster(
    'Manipulate Energy hits all 3 alliance tanks',
    'Splashing tankbusters target all three alliance tanks. Non-tanks stay clear.',
    square,
    `${ALLIANCE} Each alliance tank receives a splashing marker.`,
  ),

  // ── Xun-Zi & Meng-Zi (The Ascension Platform) ──
  'xun-zi-and-meng-zi/deploy-armaments': scene({
    captions: [
      'Both bosses telegraph Deploy Armaments',
      'Dual red centers: dodge to a corner',
      'Mixed yellow sides + red center: go near north boss',
    ],
    alt: 'Xun-Zi (north) and Meng-Zi (west) glow red for a center-lane line or yellow for outer side lines. Read both overlapping patterns: go to corners for two centers, center for two sides, or near the side-firing boss for mixed combos.',
    frames: [start, group([30, 30], 7), group([0, -28], 7)],
    entities: [boss([0, -44], 180), add('meng', [-44, 0], 'Meng-Zi')],
    effects: [
      { kind: 'line', from: [0, -50], dir: 180, width: 28, length: 100, steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [-50, 0], dir: 90, width: 28, length: 100, steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [-34, -50], dir: 180, width: 24, length: 100, steps: [1, 2], resolve: 2 },
      { kind: 'line', from: [34, -50], dir: 180, width: 24, length: 100, steps: [1, 2], resolve: 2 },
      { kind: 'line', from: [-50, 0], dir: 90, width: 28, length: 100, steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
  }),
  'xun-zi-and-meng-zi/universal-assault': wide('Universal Assault hits the whole alliance', square),
  'xun-zi-and-meng-zi/high-powered-laser': linesPattern({
    arena: square,
    bossAt: null,
    extraEntities: [add('sjm', [-44, -18], 'Model')],
    lines: [{ from: [-44, -18], dir: 90, width: 14, length: 92 }],
    safe: Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, group([0, 16], 10)[i]!])),
    captions: [
      'Serial-Jointed Model charges High-Powered Laser',
      'Dodge clear of the laser telegraph',
    ],
    alt: 'Serial-Jointed Model adds fire High-Powered Laser during the two-boss phase. Exact targeting and line width are unverified in local walkthroughs; dodge visible telegraphs.',
    note: `${ALLIANCE} Laser path is illustrative; exact targeting/width unverified in local walkthroughs.`,
  }),

  // ── False Idol ──
  'false-idol/made-magic': sideCleave({
    arena: square,
    dangerDir: 270,
    captions: [
      'Red wheel rolls toward one side of arena',
      'Move to the opposite half from the wheel',
    ],
    alt: 'False Idol creates a spinning red wheel that rolls toward one side of the arena and sweeps that half. Move to the opposite side.',
    note: `${ALLIANCE} Leftward wheel sweep shown; right-rolling sweep mirrors it.`,
  }),
  'false-idol/lighter-note': lighterNoteDef,
  'false-idol/rhythm-rings-and-seed': scene({
    captions: [
      'Rhythm Rings & Seed puddles telegraph',
      'Hold open lane between outer beams',
      'Step into cleared lane for center beam',
    ],
    alt: 'Purple orbs descend into Rhythm Rings and fire full-arena line beams down those lanes while Seed of Magic puddles drop. Dodge puddles and active ring lanes.',
    frames: [start, group([0, 11], 5), group([26, 12], 6)],
    entities: [
      boss([0, -44], 180),
      add('r1', [-26, -42], 'Ring'),
      add('r2', [0, -42], 'Ring'),
      add('r3', [26, -42], 'Ring'),
    ],
    effects: [
      { kind: 'line', from: [-26, -50], dir: 180, width: 18, length: 100, steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [26, -50], dir: 180, width: 18, length: 100, steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: [-6, -6], r: 7, steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: [6, 28], r: 7, steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [0, -50], dir: 180, width: 18, length: 100, steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
  }),
  'false-idol/darker-note': buster(
    'Darker Note hits all 3 alliance tanks',
    'Pink tankbuster markers target all three alliance tanks. Non-tanks stay clear.',
    square,
    `${ALLIANCE} Each alliance tank receives a splashing marker.`,
  ),
  'false-idol/screaming-score': wide('Screaming Score deals alliance-wide damage', square),
  'false-idol/eminence': wide(
    'Eminence stuns and transitions to Phase 2',
    square,
    `${ALLIANCE} Console Games Wiki notes a checkpoint here; Cactbot marks checkpoint status unconfirmed.`,
  ),

  // ── Her Inflorescence ──
  'her-inflorescence/recreate-structure': scene({
    arena: squareDeadly,
    captions: [
      'Pervasion reveals rising building below',
      'Move onto clear floor outside its footprint',
    ],
    alt: 'Pervasion turns the floor transparent before Recreate Structure raises a building from below after a 5-circle countdown. Step clear of its footprint or Uneven Footing knocks you off the arena.',
    frames: [start, group([30, 8], 7)],
    entities: [boss([0, -44], 180)],
    effects: [{ kind: 'line', from: [-14, -46], dir: 180, width: 52, length: 92, resolve: 1 }],
    keyStep: 1,
  }),
  'her-inflorescence/recreate-signal': scene({
    captions: [
      'Mixed Signals lights tracks green and red',
      'Stand on the red-signal track to dodge trains',
    ],
    alt: 'Recreate Signal places train tracks across the arena and Mixed Signals lights them red or green. Stand on a red-signal lane. In Part 2, a single side train drops Red Girls who fire slow purple orbs across the platform.',
    frames: [start, group([0, 12], 6)],
    entities: [boss([0, -44], 180), add('sig', [0, -42], 'Red')],
    effects: [
      { kind: 'line', from: [-30, -50], dir: 180, width: 24, length: 100, resolve: 1 },
      { kind: 'line', from: [30, -50], dir: 180, width: 24, length: 100, resolve: 1 },
    ],
    keyStep: 1,
  }),
  'her-inflorescence/heavy-arms': scene({
    captions: [
      'Boss hugs central pillar: move to sides',
      'Boss spreads arms to sides: move to center',
      'Center stays safe from dual side arms',
    ],
    alt: 'Heavy Arms cleaves the center lane when Her Inflorescence hugs a central pillar, or both outer lanes when it spreads its arms into side pillars.',
    frames: [start, group([30, 10], 7), group([0, 10], 7)],
    entities: [boss([0, -44], 180)],
    effects: [
      { kind: 'line', from: [0, -50], dir: 180, width: 32, length: 100, steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [-34, -50], dir: 180, width: 26, length: 100, steps: [1, 2], resolve: 2 },
      { kind: 'line', from: [34, -50], dir: 180, width: 26, length: 100, steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
  }),
  'her-inflorescence/the-final-song': scene({
    captions: [
      'Distortion gives a half-white/black ring',
      'Point the matching half toward the center ring',
    ],
    alt: 'Distortion places a half-white, half-black ring around each player. Rotate so the half matching each descending The Final Song ring faces the center, and avoid auto-turning with attacks.',
    frames: [songRing, songRing],
    entities: [boss([0, -44], 180)],
    effects: [
      { kind: 'circle', at: [0, 0], r: 10, tone: 'warn', steps: [0, 1] },
      ...songRing.map((p): Effect => {
        const out = angleTo([0, 0], p);
        return { kind: 'arrow', from: polar(out, 4, p), to: polar(out, 11, p), steps: [0, 0] };
      }),
      ...songRing.map((p): Effect => {
        const inward = angleTo(p, [0, 0]);
        return { kind: 'arrow', from: polar(inward, 4, p), to: polar(inward, 11, p), steps: [1, 1] };
      }),
    ],
    keyStep: 1,
  }),
  'her-inflorescence/pillar-impact-and-towerfall': scene({
    arena: squareDeadly,
    captions: [
      'Stack inside the tethered first pillar',
      'Knockback sends you to the second pillar',
      'Second push clears; dodge Towerfall lean',
    ],
    alt: 'Two stone pillars drop in opposite corners with heavy Shockwave knockbacks (red tether marks the first). Stand just inside the first pillar to be knocked toward the second, or use knockback immunity, then step clear of each leaning Towerfall path.',
    frames: [group([-18, -18], 5), group([16, 16], 5), group([0, 0], 6)],
    entities: [
      boss([0, -46], 180),
      add('p1', [-32, -32], 'Pillar 1'),
      add('p2', [32, 32], 'Pillar 2'),
    ],
    effects: [
      { kind: 'tether', from: 'boss', to: 'p1', tone: 'danger', steps: [0, 0] },
      { kind: 'knockback', at: 'p1', r: 22, tone: 'warn', steps: [0, 1], resolve: 1 },
      { kind: 'arrow', from: [-16, -16], to: [14, 14], steps: [0, 1] },
      { kind: 'knockback', at: 'p2', r: 22, tone: 'warn', steps: [1, 2], resolve: 2 },
      { kind: 'line', from: [-32, -32], dir: 90, width: 18, length: 76, steps: [1, 2], resolve: 2 },
      { kind: 'line', from: [32, 32], dir: 270, width: 18, length: 76, steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
  }),
  'her-inflorescence/rhythm-rings': linesPattern({
    arena: square,
    bossAt: [0, -44],
    extraEntities: [add('r1', [-44, -24], 'Ring'), add('r2', [-44, 24], 'Ring')],
    lines: [
      { from: [-44, -24], dir: 90, width: 18, length: 92 },
      { from: [-44, 24], dir: 90, width: 18, length: 92 },
    ],
    safe: Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, group([0, 0], 7)[i]!])),
    captions: [
      'Edge Rhythm Rings spawn during combos',
      'Watch ring lanes beneath trains or buildings',
    ],
    alt: 'Rhythm Rings spawn at the arena edge and fire full-arena line beams across their lanes while Recreate Structure or Mixed Signals trains occur.',
    note: `${ALLIANCE} Ring lane placement is illustrative.`,
  }),
  'her-inflorescence/lighter-note': lighterNoteDef,
  'her-inflorescence/screaming-score-and-darker-note': buster(
    'Darker Note hits tanks; Screaming Score hits raid',
    'Darker Note places splashing tankbusters on all three alliance tanks, while Screaming Score deals alliance-wide damage.',
    square,
    `${ALLIANCE} Each alliance tank receives a splashing marker.`,
  ),
};

const guide: Guide = {
  dutyId: 'the-tower-at-paradigms-breach',
  difficulty: 'normal',
  sources: [
    {
      title: "Cactbot — The Tower at Paradigm's Breach timeline",
      url: CT,
      supports: 'Caster/action chronology, enemy names, action IDs, and phase transitions (timeline offsets not used as exact timings).',
      accessed: researchedOn,
    },
    {
      title: "Cactbot — The Tower at Paradigm's Breach triggers",
      url: CG,
      supports: 'Action shapes, cast/headmarker/tether IDs, safe-spot logic, and multilingual action names.',
      accessed: researchedOn,
    },
    {
      title: '攻略:ark — 希望ノ砲台：「塔」',
      url: JP,
      supports: 'Independent firsthand boss mechanics, visual tells, and player responses for the four main boss encounters.',
      accessed: researchedOn,
    },
    {
      title: "FFXIV Online Community Wiki — The Tower at Paradigm's Breach",
      url: CW,
      supports: 'Encounter walkthroughs, arena hazards, debuffs, markers, and transition/checkpoint notes (local capture oldid 1498804).',
      accessed: researchedOn,
    },
    {
      title: "Square Enix Eorzea Database — The Tower at Paradigm's Breach",
      url: LOD,
      supports: 'Official duty metadata reference (not cited for individual mechanic effects).',
      accessed: researchedOn,
    },
  ],
  validation: {
    status: 'approved',
    reviewedBy: 'Ranniery',
    aiAssisted: true,
    patchVerified: null,
    researchedOn,
    notes:
      "Covers all seven audited encounters of The Tower at Paradigm's Breach. Staging Node C (2P-Operated Flight Units) and Ascension Platform (Xun-Zi & Meng-Zi) remain partial because transit AoE geometries (Lightfast Blade, Maneuver: Standard Laser, 2P add abilities, and High-Powered Laser) are not verified in local walkthroughs. Her Inflorescence remains partial because log-only Place of Power (5C0D) lacks an independently confirmed effect. Hard-enrage timers are undocumented in local sources, and Eminence checkpoint status differs between Console Games Wiki and Cactbot. Awaiting independent review and npm run check.",
  },
  encounters: [
    {
      id: 'knave-of-hearts',
      name: 'Knave of Hearts',
      subtitle: 'Closed Area A',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Read Knave of Hearts and its Copied Knave clones in numbered cube order: open red hands hit the middle, yellow fists hit both sides. Line up behind Light Leap white blocks for Lunge knockbacks.',
      mechanics: [
        {
          id: 'lunge',
          name: 'Light Leap & Lunge',
          tell: 'Boss leaps to two proximity markers leaving square white blocks, then casts Lunge from an edge.',
          categories: ['knockback', 'arena', 'proximity'],
          severity: 'lethal',
          summary: true,
          action: 'Run onto the boss after Light Leap, then align behind a white block before each Lunge knockback.',
          consequence: 'Unblocked knockbacks push players off the open arena edge to instant death.',
          details: [
            'Knave of Hearts and its Copied Knave clone use Lunge sequentially from perpendicular edges; reposition in front of a second white block after the first knockback.',
            'On later casts, the real boss immediately follows the clone Lunge with Colossal Impact—pick a block side clear of that follow-up line.',
          ],
        },
        {
          id: 'colossal-impact',
          name: 'Colossal Impact, Replicate & Stacking the Deck',
          tell: 'Open hands with red glow = center line; tucked yellow fists = outer sides. Numbered blue/white cubes show clone order.',
          categories: ['line', 'aoe', 'adds'],
          severity: 'high',
          summary: true,
          action: 'Dodge center on red hands and sides on yellow fists, resolving the real boss first and clones in cube order.',
          details: [
            'The opening pair always uses one variant then the other.',
            'Replicate spawns one (later two) untargetable Copied Knave clones on perpendicular edges tethered during Stacking the Deck.',
          ],
        },
        {
          id: 'spheroids-and-barrage',
          name: 'Spheroids: Knavish Bullets & Magic Barrage',
          tell: 'Spheroids appear along the arena rim and either launch slow red orbs or charge alternating lane beams.',
          categories: ['adds', 'line', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Weave around slow Knavish Bullets orbs, or dodge the first Magic Barrage lanes and step into them before the second.',
          consequence: 'Orb contact causes splash damage and applies Vulnerability Up.',
        },
        {
          id: 'magic-artillery-alpha',
          name: 'Magic Artillery Alpha',
          tell: 'Circle spread markers appear on several players alongside Spheroids.',
          categories: ['spread', 'aoe'],
          severity: 'moderate',
          summary: true,
          action: 'Spread marked circles apart while avoiding Knavish Bullets or Magic Barrage lines.',
        },
        {
          id: 'magic-artillery-beta',
          name: 'Magic Artillery Beta',
          tell: 'Pink tankbuster markers appear on all three alliance tanks.',
          categories: ['tankbuster', 'aoe'],
          severity: 'high',
          summary: false,
          action: 'Tanks mitigate; non-tanks stay clear of the splashing impact around each tank.',
          roles: {
            tank: 'Mitigate and hold space away from party stacks.',
            healer: 'Top all three alliance tanks after impact.',
          },
        },
        {
          id: 'roar',
          name: 'Roar',
          tell: 'Knave of Hearts casts Roar (opens the fight and repeats).',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: false,
          action: 'Mitigate and heal unavoidable alliance-wide damage.',
        },
      ],
      phases: [
        {
          id: 'opening',
          name: 'Opening mechanics',
          order: 'fixed',
          sequence: [
            { mechanic: 'roar' },
            { mechanic: 'colossal-impact', note: 'Dual opening casts (middle then sides)' },
            { mechanic: 'magic-artillery-beta' },
            { mechanic: 'colossal-impact', note: 'First Replicate + Stacking the Deck' },
            { mechanic: 'spheroids-and-barrage' },
            { mechanic: 'magic-artillery-alpha' },
            { mechanic: 'lunge', note: 'Followed by clone Stacking the Deck Lunge' },
          ],
        },
        {
          id: 'clones-and-loops',
          name: 'Two-clone combinations & loops',
          order: 'variable',
          sequence: [
            { mechanic: 'roar' },
            { mechanic: 'colossal-impact', note: 'Up to two Copied Knaves in sequence' },
            { mechanic: 'spheroids-and-barrage', note: 'Magic Barrage alternating lines with Alpha' },
            { mechanic: 'magic-artillery-alpha' },
            { mechanic: 'lunge', note: 'Clone Lunge overlaps immediate Colossal Impact' },
            { mechanic: 'magic-artillery-beta' },
          ],
        },
      ],
    },
    {
      id: 'hansel-and-gretel',
      name: 'Hansel & Gretel',
      subtitle: 'Staging Node B',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Keep Hansel and Gretel separated so they do not share Upgraded Shield and Lance. Read which side holds their halberds for Bloody Sweep and Breakthrough, and defeat both near the same time to minimize Lamentation.',
      mechanics: [
        {
          id: 'breakthrough',
          name: 'Breakthrough & Wandering Trail',
          tell: 'Spinning yellow discs spawn (Wandering Trail), then bosses move to opposite edges with halberds aimed toward one half.',
          categories: ['proximity', 'cleave', 'arena'],
          severity: 'lethal',
          summary: true,
          action: 'Run to the far edge on the shield side away from their halberds while dodging Wandering Trail discs.',
          consequence: 'Standing near center or on the halberd half causes extreme or lethal damage.',
          details: [
            'Later Wandering Trail casts send spinning discs inward toward the center and back out.',
          ],
        },
        {
          id: 'lamentation',
          name: 'Lamentation',
          tell: 'Triggered as soon as either Hansel or Gretel is defeated.',
          categories: ['enrage', 'raidwide'],
          severity: 'lethal',
          summary: true,
          action: 'Keep their HP roughly balanced and burn the survivor immediately through heavy Lamentation casts.',
          consequence: 'The surviving boss drops its buff, cancels its current cast, and loops heavy alliance-wide damage with Seed of Magic Beta until defeated.',
          roles: {
            healer: 'Prepare heavy sustained raid healing once the first boss falls.',
          },
        },
        {
          id: 'upgraded-shield-lance',
          name: 'Upgraded Shield, Upgraded Lance & Tether',
          tell: 'Lower-HP boss raises a rear/flank barrier (Upgraded Shield); higher-HP boss gains Upgraded Lance. Proximity creates a Stronger Together tether.',
          categories: ['debuff', 'tether'],
          severity: 'high',
          summary: true,
          action: 'Keep the bosses apart, attack the shielded boss only from its front, or focus the unshielded boss.',
          consequence: 'Hitting a shielded flank or rear reflects heavy damage; letting them tether grants both buffs to both bosses.',
          roles: {
            tank: 'Hold Hansel and Gretel well apart and face the shielded boss front toward allies if cleaves are inactive.',
          },
        },
        {
          id: 'bloody-sweep',
          name: 'Bloody Sweep & Transference',
          tell: 'Both bosses move to one edge; a red-and-blue helix tether (Tandem) signals a Transference swap before impact.',
          categories: ['cleave', 'aoe', 'tether'],
          severity: 'high',
          summary: true,
          action: 'Hold on the far opposite side if halberds point inward, or stand between the bosses if halberds point outward—re-check after any swap.',
        },
        {
          id: 'passing-lance',
          name: 'Passing Lance',
          tell: 'Bosses lock halberds at an edge behind a row of red orbs across the arena.',
          categories: ['line', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Stand on the arena side edge aligned with the gap that has no red orb.',
          details: [
            'Later casts overlap Seed of Magic Alpha spread circles and Riot of Magic stack markers without cast bars.',
          ],
        },
        {
          id: 'seed-and-riot',
          name: 'Seed of Magic Alpha / Beta & Riot of Magic',
          tell: 'Four spread markers (Alpha) pair with one stack marker (Riot); Beta drops circles beneath six random players.',
          categories: ['spread', 'stack'],
          severity: 'high',
          summary: true,
          action: 'Move spread circles clear of the party while unmarked players stack on Riot of Magic; step out of Beta ground circles.',
        },
        {
          id: 'hungry-lance',
          name: 'Hungry Lance',
          tell: 'Bosses move to the center facing opposite directions while Wandering Trail discs circle.',
          categories: ['cone', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Move to the open side flanks clear of both bosses’ wide frontal cones and moving discs.',
        },
        {
          id: 'wail-and-crippling-blow',
          name: 'Wail & Crippling Blow',
          tell: 'Cast bars from both Hansel and Gretel.',
          categories: ['raidwide', 'tankbuster'],
          severity: 'moderate',
          summary: false,
          action: 'Mitigate single-target Crippling Blow tankbusters and heal dual Wail raidwides.',
          roles: {
            tank: 'Mitigate Crippling Blow on your assigned boss.',
            healer: 'Heal consecutive Wail raidwides alongside tankbuster hits.',
          },
        },
      ],
      phases: [
        {
          id: 'dual-phase',
          name: 'Dual-boss rotation',
          order: 'variable',
          sequence: [
            { mechanic: 'upgraded-shield-lance' },
            { mechanic: 'wail-and-crippling-blow' },
            { mechanic: 'bloody-sweep', note: 'First sweep has no swap; later sweeps add Tandem + Transference' },
            { mechanic: 'seed-and-riot', note: 'Seed of Magic Alpha + Riot of Magic' },
            { mechanic: 'passing-lance', note: 'Later overlaps Alpha + Riot' },
            { mechanic: 'breakthrough', note: 'Paired with Wandering Trail discs' },
            { mechanic: 'hungry-lance' },
            { mechanic: 'seed-and-riot', note: 'Seed of Magic Beta + Wandering Trail' },
          ],
        },
        {
          id: 'single-survivor',
          name: 'Single survivor',
          trigger: 'When either Hansel or Gretel is defeated',
          order: 'fixed',
          sequence: [{ mechanic: 'lamentation', note: 'Alternates with Seed of Magic Beta until defeat' }],
        },
      ],
    },
    {
      id: '2p-flight-units',
      name: '2P-Operated Flight Units',
      subtitle: 'Staging Node C',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Sealed transit encounter progressing through an opening 2P wave, four staggered 2P-Operated Flight Units, and a closing 2P wave. Exact AoE geometries for transit casts are unverified in local walkthroughs.',
      mechanics: [
        {
          id: 'staging-node-c-waves',
          name: '2P Add Waves & Flight Unit Spawns',
          tell: 'Staging Node C seals off with 2P units (Blade Flurry), then four staggered Flight Units, then more 2P units (Balanced Edge, Whirling Assault).',
          categories: ['adds'],
          severity: 'moderate',
          summary: true,
          action: 'Pick up each wave, group adds where safe, and defeat the staggered Flight Units and closing 2P adds.',
          uncertain: 'Exact wave splits and whether Blade Flurry, Balanced Edge, or Whirling Assault cleave or hit around adds are not documented in local walkthroughs.',
        },
        {
          id: 'flight-unit-casts',
          name: 'Lightfast Blade & Maneuver: Standard Laser',
          tell: 'Flight Units cast sequential Lightfast Blade attacks followed by repeated Maneuver: Standard Laser casts.',
          categories: ['aoe', 'line'],
          severity: 'moderate',
          summary: true,
          action: 'Watch each Flight Unit’s visible telegraphs and move out of laser and blade paths.',
          uncertain: 'Exact AoE shapes, line widths, and targeting rules are unverified beyond Cactbot combat logs.',
        },
      ],
    },
    {
      id: 'red-girl',
      name: 'Red Girl',
      subtitle: 'Staging Node D',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Match barrier colors to shield Point lances and Recreate Meteor blasts, top the raid before the Phase 2 hacking minigame, and pre-position for Child’s Play Forced March chains in Phase 3.',
      mechanics: [
        {
          id: 'recreate-meteor',
          name: 'Vortex & Recreate Meteor (Wipe: White / Black)',
          tell: 'Vortex pulls players near a central barrier box (P1), or two colored meteors drop simultaneously (P3).',
          categories: ['arena', 'aoe'],
          severity: 'lethal',
          summary: true,
          action: 'Shelter behind a barrier block matching the meteor color; in Phase 3, stand on the single tile shielded from both meteors.',
          consequence: 'Uncovered Wipe: White or Wipe: Black blasts kill players.',
        },
        {
          id: 'childs-play',
          name: "Child's Play, Explosions & Kill Zones",
          tell: 'Chains tether players with left, right, or inward arrows around Red Girl’s hand while Explosion AoEs and lethal edge/center zones spawn.',
          categories: ['debuff', 'arena', 'aoe'],
          severity: 'lethal',
          summary: true,
          action: 'Aim your Forced March path (~2/3 arena width) to land clear of Explosion circles, Shockwave spreads, and orange/red edge/center kill zones.',
          consequence: 'Ending inside a kill zone or overlapping AoEs kills players.',
          details: [
            'Ground Explosion AoEs detonate after Forced March ends—start inside an AoE if needed so the march carries you out.',
            'Edge and center kill zones are briefly safe to step out of right when they materialize.',
          ],
        },
        {
          id: 'generate-barrier-and-point',
          name: 'Generate: Barrier, Shock & Point (White / Black)',
          tell: 'White and black blocks spawn in a cross or box; Shockwave rings count down on players; lances/arrows appear at the arena edges.',
          categories: ['arena', 'line', 'spread'],
          severity: 'high',
          summary: true,
          action: 'In Phase 1, aim Shockwave circles at opposite-color blocks to break openings; stand behind a block matching each Point lance color.',
          details: [
            'Barriers do not block healing or ranged attacks.',
            'In Phase 3, Point lances fire in both colors across two perpendicular waves, and Shockwave spreads are not used to break blocks—just avoid stacking them.',
          ],
        },
        {
          id: 'diffuse-energy',
          name: 'Replicate & Diffuse Energy',
          tell: 'Red Girl copies spawn around the floor displaying cone telegraphs and rotation arrows (tethered by Child’s Play in Phase 3).',
          categories: ['cone', 'adds'],
          severity: 'high',
          summary: true,
          action: 'Stand directly behind a nearby copy near the edge and rotate with it; adjust if a copy is pulled away in Phase 3.',
        },
        {
          id: 'hacking-intermission',
          name: 'Sublime Transcendence & Hacking Minigame',
          tell: 'Sublime Transcendence transitions the alliance into white/black icons facing Pylons and Red Sphere.',
          categories: ['adds', 'debuff', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Heal before transition, attack barriers and Pylons with the opposite color, and match your color to Wave: White or Wave: Black pulses.',
          roles: {
            healer: 'Top your party before Sublime Transcendence; healing is unavailable inside hacking and Phase 3 opens immediately with Cruelty.',
          },
        },
        {
          id: 'cruelty',
          name: 'Cruelty',
          tell: 'Red Girl casts Cruelty (opens Phases 1 and 3 and repeats back-to-back late).',
          categories: ['raidwide'],
          severity: 'high',
          summary: false,
          action: 'Mitigate and heal heavy alliance-wide raidwide damage, especially on Phase 3 entry.',
        },
        {
          id: 'manipulate-energy',
          name: 'Manipulate Energy',
          tell: 'Pink tankbuster markers target all three alliance tanks.',
          categories: ['tankbuster', 'aoe'],
          severity: 'high',
          summary: false,
          action: 'Tanks mitigate; non-tanks stay clear of splashing hits.',
        },
      ],
      phases: [
        {
          id: 'phase-1',
          name: 'Phase 1',
          order: 'variable',
          sequence: [
            { mechanic: 'cruelty' },
            { mechanic: 'generate-barrier-and-point', note: 'Shockwave breaks blocks for Point: White / Black' },
            { mechanic: 'recreate-meteor', note: 'Vortex pulls into box before single Wipe meteor' },
            { mechanic: 'manipulate-energy' },
            { mechanic: 'diffuse-energy' },
          ],
        },
        {
          id: 'phase-2-hacking',
          name: 'Phase 2: Hacking intermission',
          trigger: 'Sublime Transcendence',
          order: 'fixed',
          sequence: [{ mechanic: 'hacking-intermission', note: 'Destroy Pylons, then Red Sphere while matching Waves' }],
        },
        {
          id: 'phase-3',
          name: 'Phase 3',
          order: 'variable',
          sequence: [
            { mechanic: 'cruelty', note: 'Opens immediately after hacking; repeats back-to-back' },
            { mechanic: 'childs-play', note: 'Forced March with Black Pylon Explosions and Shockwave' },
            { mechanic: 'generate-barrier-and-point', note: 'Two perpendicular Point waves' },
            { mechanic: 'recreate-meteor', note: 'Simultaneous white + black meteors with final Point' },
            { mechanic: 'diffuse-energy', note: 'Copies tethered and pulled by Child’s Play' },
            { mechanic: 'manipulate-energy' },
          ],
        },
      ],
    },
    {
      id: 'xun-zi-and-meng-zi',
      name: 'Xun-Zi & Meng-Zi',
      subtitle: 'The Ascension Platform',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Xun-Zi begins alone, then repositions north while Meng-Zi joins on the west. Read both bosses’ red/yellow Deploy Armaments tells together; Serial-Jointed Model add lasers are logged without walkthrough geometry.',
      mechanics: [
        {
          id: 'deploy-armaments',
          name: 'Deploy Armaments (Paired Lines)',
          tell: 'Red glow = center lane along that boss’s axis; yellow glow = both outer lanes along that boss’s axis.',
          categories: ['line', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Combine both bosses’ tells: go to corners for two reds, center for two yellows, or near the yellow-glowing boss for mixed combos.',
        },
        {
          id: 'universal-assault',
          name: 'Universal Assault',
          tell: 'Xun-Zi and Meng-Zi cast Universal Assault (paired in the two-boss phase).',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: true,
          action: 'Mitigate and heal alliance-wide damage.',
        },
        {
          id: 'high-powered-laser',
          name: 'Serial-Jointed Model: High-Powered Laser',
          tell: 'Serial-Jointed Model add casts High-Powered Laser after paired Deploy Armaments.',
          categories: ['adds', 'line'],
          severity: 'moderate',
          summary: true,
          action: 'Watch the Serial-Jointed Model add and dodge out of its laser telegraph.',
          uncertain: 'Exact targeting and laser width are unverified beyond Cactbot combat logs.',
        },
      ],
    },
    {
      id: 'false-idol',
      name: '41626572726174696F6E: False Idol',
      subtitle: 'Beyond — Part 1',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Dodge away from the rolling red wheel of Made Magic, bait Lighter Note arrow trails clear of allies, and weave between Rhythm Rings lanes and Seed of Magic puddles before Eminence transitions to Phase 2.',
      mechanics: [
        {
          id: 'made-magic',
          name: 'Made Magic',
          tell: 'A spinning red wheel rolls toward the left or right half of the arena.',
          categories: ['cleave', 'line', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Move to the opposite side from the rolling red wheel.',
        },
        {
          id: 'lighter-note',
          name: 'Lighter Note',
          tell: 'Three players are marked with directional arrows that lock in place before pulsing forward.',
          categories: ['aoe', 'puddle'],
          severity: 'high',
          summary: true,
          action: 'Bait your locked arrow away from the group, then sidestep the consecutive traveling AoEs.',
        },
        {
          id: 'rhythm-rings-and-seed',
          name: 'Rhythm Rings & Seed of Magic',
          tell: 'Edge rings drop slow purple orbs that fire full-arena beams on impact alongside targeted Seed of Magic puddles.',
          categories: ['line', 'spread', 'puddle'],
          severity: 'high',
          summary: true,
          action: 'Avoid puddles while standing clear of active ring lanes; step into resolved lanes if another ring activates.',
        },
        {
          id: 'darker-note',
          name: 'Darker Note',
          tell: 'Pink splashing tankbuster markers appear on all three alliance tanks.',
          categories: ['tankbuster', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Tanks mitigate; non-tanks stay clear of the tanks.',
        },
        {
          id: 'screaming-score',
          name: 'Screaming Score',
          tell: 'False Idol casts Screaming Score (opens the fight and repeats back-to-back later).',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: false,
          action: 'Mitigate and heal alliance-wide damage.',
        },
        {
          id: 'eminence',
          name: 'Eminence (Phase Transition)',
          tell: 'False Idol casts Eminence, applying Down for the Count and triggering the transition cutscene.',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: false,
          action: 'Heal through the transition raidwide into Her Inflorescence.',
          uncertain: 'Console Games Wiki reports a wipe checkpoint here, while Cactbot notes checkpoint status as unconfirmed.',
        },
      ],
      phases: [
        {
          id: 'part-1',
          name: 'Opening pattern',
          order: 'fixed',
          sequence: [
            { mechanic: 'screaming-score' },
            { mechanic: 'made-magic', note: 'Two consecutive wheel sweeps' },
            { mechanic: 'lighter-note' },
            { mechanic: 'rhythm-rings-and-seed' },
            { mechanic: 'made-magic' },
            { mechanic: 'screaming-score' },
          ],
        },
        {
          id: 'part-2-transition',
          name: 'Darker Note & transition',
          order: 'variable',
          sequence: [
            { mechanic: 'darker-note' },
            { mechanic: 'lighter-note' },
            { mechanic: 'made-magic' },
            { mechanic: 'rhythm-rings-and-seed', note: 'Double Seed of Magic + Scattered Magic overlap' },
            { mechanic: 'screaming-score', note: 'Consecutive casts late in the phase' },
            { mechanic: 'eminence' },
          ],
        },
      ],
    },
    {
      id: 'her-inflorescence',
      name: 'Her Inflorescence',
      subtitle: 'Beyond — Part 2',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Use the transparent floor to dodge rising buildings, stand on red-signal tracks during trains, point your Distortion half toward The Final Song, and chain Pillar Impact knockbacks before dodging Towerfall.',
      mechanics: [
        {
          id: 'recreate-structure',
          name: 'Pervasion & Recreate Structure',
          tell: 'Floor turns transparent (Pervasion), revealing a rising building beneath with a 5-circle countdown.',
          categories: ['arena', 'aoe', 'knockback'],
          severity: 'lethal',
          summary: true,
          action: 'Move onto clear floor outside the building’s footprint before it erupts upward.',
          consequence: 'Uneven Footing knocks anyone hit off the platform to instant death.',
        },
        {
          id: 'pillar-impact-and-towerfall',
          name: 'Pillar Impact, Shockwave & Towerfall',
          tell: 'Two stone pillars strike opposite corners (red tether marks the first), then topple in sequence.',
          categories: ['knockback', 'line', 'arena'],
          severity: 'lethal',
          summary: true,
          action: 'Stand close inside the tethered first pillar to bounce toward the second (or use knockback immunity), then dodge each pillar’s lean path for Towerfall.',
          consequence: 'Wrong positioning knocks players off the platform or crushes them under a falling pillar.',
        },
        {
          id: 'recreate-signal',
          name: 'Recreate Signal, Mixed Signals & Red Girl Train',
          tell: 'Train tracks span the arena with red/green lights; in Part 2, a single side track brings a train of Red Girls.',
          categories: ['line', 'arena', 'adds'],
          severity: 'high',
          summary: true,
          action: 'Stand on a red-signal track to avoid speeding trains; in Part 2, weave between slow purple orbs from the side-train Red Girls.',
          details: [
            'Later Recreate Signal casts overlap Rhythm Rings, which can obscure the tracks.',
          ],
        },
        {
          id: 'heavy-arms',
          name: 'Heavy Arms',
          tell: 'Boss hugs/sits on a central pillar (center danger) or spreads arms into outer pillars (side danger).',
          categories: ['line', 'cleave'],
          severity: 'high',
          summary: true,
          action: 'Move to the sides when the boss hugs a central pillar; move to the center when it spreads its arms outward.',
        },
        {
          id: 'the-final-song',
          name: 'Distortion & The Final Song',
          tell: 'Half-white/half-black ring wraps each player while three colored rings descend at the center.',
          categories: ['debuff', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Face the center with the color half matching each descending ring and avoid auto-turning via attacks.',
        },
        {
          id: 'rhythm-rings',
          name: 'Rhythm Rings (Overlapping Beams)',
          tell: 'Edge rings spawn alongside Mixed Signals trains or Recreate Structure buildings.',
          categories: ['line', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Check the edge rings early and stay out of their beam lanes while resolving trains or buildings.',
        },
        {
          id: 'lighter-note',
          name: 'Lighter Note',
          tell: 'Three players receive directional arrow markers.',
          categories: ['aoe', 'puddle'],
          severity: 'high',
          summary: false,
          action: 'Bait arrow trails away from allies and sidestep the consecutive bursts.',
        },
        {
          id: 'screaming-score-and-darker-note',
          name: 'Screaming Score & Darker Note',
          tell: 'Screaming Score hits the alliance; Darker Note puts pink tankbusters on all three alliance tanks.',
          categories: ['raidwide', 'tankbuster'],
          severity: 'high',
          summary: false,
          action: 'Heal alliance-wide Screaming Score hits and keep non-tanks away from Darker Note tanks.',
        },
      ],
      phases: [
        {
          id: 'part-1-recreations',
          name: 'Opening recreations & Final Song',
          order: 'fixed',
          sequence: [
            { mechanic: 'recreate-structure', note: 'Pervasion + two Recreate Structure eruptions' },
            { mechanic: 'recreate-signal', note: 'Two full-arena train waves' },
            { mechanic: 'lighter-note' },
            { mechanic: 'screaming-score-and-darker-note' },
            { mechanic: 'heavy-arms', note: 'Two casts' },
            { mechanic: 'the-final-song', note: 'Three White/Black Dissonance pulses' },
            { mechanic: 'pillar-impact-and-towerfall' },
          ],
        },
        {
          id: 'part-2-combos',
          name: 'Side train & overlapping loops',
          order: 'variable',
          sequence: [
            { mechanic: 'recreate-signal', note: 'Single side train spawns Red Girls firing purple orbs' },
            { mechanic: 'the-final-song', note: 'Overlaps Red Girl orbs' },
            { mechanic: 'heavy-arms', note: 'Frames Lighter Note' },
            { mechanic: 'lighter-note' },
            { mechanic: 'recreate-signal', note: 'Full-arena trains overlapped by Rhythm Rings' },
            { mechanic: 'rhythm-rings', note: 'Also overlaps Recreate Structure' },
            { mechanic: 'recreate-structure' },
            { mechanic: 'screaming-score-and-darker-note' },
            { mechanic: 'pillar-impact-and-towerfall' },
          ],
        },
      ],
    },
  ],
};

export const theTowerAtParadigmsBreach: Guide = withVisuals(guide, visuals);
