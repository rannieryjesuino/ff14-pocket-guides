import { polar } from '../../diagram/geometry';
import {
  FULL_PARTY,
  cluster,
  inOrOut,
  players,
  ring,
  sharedBuster,
  sideCleave,
  staging,
} from '../../diagram/templates';
import type { ArenaDef, BossEntity, DiagramDef, Effect, Entity, Vec } from '../../diagram/types';
import { aglaiaMoveset as inventory } from '../movesets/aglaia';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const ALLIANCE = 'One 8-player party of the 24-player alliance shown.';
const SCHEMATIC = `${ALLIANCE} Positions and sizes are schematic.`;

const circle: ArenaDef = { shape: 'circle' };
const circleDeadly: ArenaDef = { shape: 'circle', edge: 'deadly' };
const square: ArenaDef = { shape: 'square' };
const squareDeadly: ArenaDef = { shape: 'square', edge: 'deadly' };
const squareGridDeadly: ArenaDef = { shape: 'square', edge: 'deadly', grid: true };

const start = FULL_PARTY.map(({ id }) => staging(FULL_PARTY)[id]!);
const group = (center: Vec, r = 8) => ring(8, r, 22, center);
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

const visuals: Record<string, DiagramDef> = {
  // ── Byregot ──
  'byregot/byregots-strike': scene({
    arena: squareDeadly,
    captions: [
      "Builder's Build adds 4 cones to Byregot's Strike",
      'Angle knockback between cones, short of the edge',
    ],
    alt: "Byregot leaps into a lethal blue center knockback and, after Builder's Build, adds four thin lightning cones from the landing point. Stand outside the blue circle on an intercardinal angle so the knockback leaves you between the cones and clear of the electrified border.",
    frames: [
      [
        polar(45, 15),
        polar(135, 15),
        polar(225, 15),
        polar(315, 15),
        polar(45, 19),
        polar(135, 19),
        polar(225, 19),
        polar(315, 19),
      ],
      [
        polar(45, 30),
        polar(135, 30),
        polar(225, 30),
        polar(315, 30),
        polar(45, 35),
        polar(135, 35),
        polar(225, 35),
        polar(315, 35),
      ],
    ],
    effects: [
      { kind: 'circle', at: [0, 0], r: 10, tone: 'fire', resolve: 1 },
      { kind: 'knockback', at: [0, 0], r: 22, tone: 'warn', resolve: 1 },
      { kind: 'cone', at: [0, 0], dir: 0, angle: 22, r: 55, resolve: 1 },
      { kind: 'cone', at: [0, 0], dir: 90, angle: 22, r: 55, resolve: 1 },
      { kind: 'cone', at: [0, 0], dir: 180, angle: 22, r: 55, resolve: 1 },
      { kind: 'cone', at: [0, 0], dir: 270, angle: 22, r: 55, resolve: 1 },
      { kind: 'arrow', from: polar(45, 17), to: polar(45, 30), steps: [0, 1], tone: 'warn' },
      { kind: 'arrow', from: polar(225, 17), to: polar(225, 30), steps: [0, 1], tone: 'warn' },
    ],
    keyStep: 1,
  }),
  'byregot/builders-forge-hammers': scene({
    arena: squareGridDeadly,
    captions: [
      "The Builder's Forge splits the floor into tiles",
      'Hammers slide rows; purple hammer shifts too',
      'Levinforge fires down the shifted column',
    ],
    alt: "During The Builder's Forge, side hammers slide rows of floor tiles 1 space while players stay in place, dropping anyone left without a tile underneath. A purple Levinforge hammer shifts with its row before firing a column line AoE.",
    frames: [start, group([-22, 26], 6), group([-22, 26], 6)],
    entities: [
      boss([0, -44], 180),
      add('hm', [-44, 0], 'Hammer'),
      add('lev', [[-16, 0], [-16, 0], [16, 0]], 'Levin'),
    ],
    effects: [
      { kind: 'cell', cell: [0, 1], tone: 'warn', steps: [1, 1], resolve: 1 },
      { kind: 'arrow', from: [-16, 0], to: [16, 0], steps: [1, 2], tone: 'warn' },
      { kind: 'line', from: [16, -50], dir: 180, width: 22, length: 100, steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
    note: `${ALLIANCE} Floor grid and tile shift are schematic (actual arena has 5 columns).`,
  }),
  'byregot/byregots-spire': scene({
    arena: squareGridDeadly,
    captions: [
      "Byregot's Spire targets the center columns",
      'Hammers push center tiles into the safe side',
    ],
    alt: "Byregot jumps north and charges Byregot's Spire across the center three columns as outer hammers push tiles sideways. Stand on an outer safe column or on a center row that shifts out into a freshly created safe column.",
    frames: [group([12, 16], 7), group([37, 26], 6)],
    entities: [boss([0, -44], 180), add('hm', [-44, 26], 'Hammer')],
    effects: [
      { kind: 'line', from: [0, -50], dir: 180, width: 52, length: 100, resolve: 1 },
      { kind: 'cell', cell: [2, 2], tone: 'safe', steps: [1, 1] },
      { kind: 'arrow', from: [14, 26], to: [32, 26], steps: [0, 1], tone: 'safe' },
    ],
    keyStep: 1,
    note: `${ALLIANCE} Center line and side tile push are schematic.`,
  }),
  'byregot/reproduce': scene({
    arena: square,
    captions: [
      'Reproduce lines 5 clones along one wall',
      'Wait in a slow lane as fast AoEs pass',
      'Cross into the cleared fast lane',
    ],
    alt: "Reproduce spawns five Byregot's Avatar clones along a wall that send traveling Cloud to Ground circle AoEs across the arena; lightning-aura clones travel faster. Wait in line with a normal slow clone, then cross into a glowing fast clone's lane once its AoE passes.",
    frames: [group([-18, 8], 5), group([-18, 8], 5), group([0, 6], 5)],
    entities: [
      add('c1', [-36, -44], 'Fast'),
      add('c2', [-18, -44], 'Slow'),
      add('c3', [0, -44], 'Fast'),
      add('c4', [18, -44], 'Slow'),
      add('c5', [36, -44], 'Fast'),
    ],
    effects: [
      { kind: 'circle', at: [-36, 0], r: 8, steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: [0, 0], r: 8, steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: [36, 0], r: 8, steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: [-18, -18], r: 8, steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: [18, -18], r: 8, steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: [-36, 36], r: 8, steps: [1, 2], resolve: 2 },
      { kind: 'circle', at: [0, 36], r: 8, steps: [1, 2], resolve: 2 },
      { kind: 'circle', at: [36, 36], r: 8, steps: [1, 2], resolve: 2 },
      { kind: 'circle', at: [-18, 8], r: 8, steps: [1, 2], resolve: 2 },
      { kind: 'circle', at: [18, 8], r: 8, steps: [1, 2], resolve: 2 },
      { kind: 'arrow', from: [-16, 8], to: [-2, 6], steps: [1, 2], tone: 'safe' },
    ],
    keyStep: 2,
    note: `${ALLIANCE} Five clone lanes shown schematically (glowing = fast, normal = slow).`,
  }),

  // ── Rhalgr's Emissary ──
  'rhalgrs-emissary/destructive-static': sideCleave({
    dangerDir: 0,
    captions: [
      'Destructive Static cleaves half the arena',
      'Move to the safe half',
    ],
    alt: "Rhalgr's Emissary raises its axe and cleaves half of the arena with Destructive Static. Move out of the cleaved half; later casts resolve immediately after Destructive Charge.",
    note: `${ALLIANCE} Safe side shown behind the boss; verify axe shoulder tell in-game.`,
  }),
  'rhalgrs-emissary/destructive-charge': scene({
    arena: square,
    captions: [
      'Destructive Charge traces two quadrants',
      'Wait in a clear quadrant',
      'Move out of the 3 Lightning Bolt puddle waves',
    ],
    alt: 'Two lightning charges travel from the boss to the wall, turn 90 degrees, and return, hitting the enclosed quadrants before three waves of targeted Lightning Bolt puddles land on random players.',
    frames: [start, group([24, 24], 7), group([-16, -6], 7)],
    effects: [
      { kind: 'cone', at: [0, 0], dir: 45, angle: 90, r: 72, steps: [0, 1], resolve: 1 },
      { kind: 'cone', at: [0, 0], dir: 225, angle: 90, r: 72, steps: [0, 1], resolve: 1 },
      { kind: 'puddle', at: [24, 24], r: 8, steps: [1, 2], resolve: 2 },
      { kind: 'puddle', at: [-32, -32], r: 8, steps: [1, 2], resolve: 2 },
      { kind: 'puddle', at: [14, 34], r: 8, steps: [1, 2], resolve: 2 },
    ],
    keyStep: 1,
  }),
  'rhalgrs-emissary/boltloop': scene({
    arena: circle,
    captions: [
      'Boltloop marks two opposite circles',
      'Wait outside the initial circles',
      'Step inside where the circles resolved',
    ],
    alt: 'Boltloop spawns two circle AoEs on opposite sides of the arena that expand into outer rings across three hits. Stand clear of the circles, then step into a cleared circle to avoid the expanding rings.',
    frames: [start, group([0, 26], 6), group([-26, 0], 5)],
    effects: [
      { kind: 'circle', at: [-26, 0], r: 12, steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: [26, 0], r: 12, steps: [0, 1], resolve: 1 },
      { kind: 'donut', at: [-26, 0], inner: 12, outer: 24, steps: [1, 2], resolve: 2 },
      { kind: 'donut', at: [26, 0], inner: 12, outer: 24, steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
  }),

  // ── Rhalgr ──
  'rhalgr/advent-and-broken-world': scene({
    arena: squareDeadly,
    captions: [
      'Rhalgr opens portals and summons a comet',
      'Blue punch: safe red half, away from comet',
      'Red punch on comet: stack directly under it',
    ],
    alt: 'Advent of the Eighth opens colored portals that route Hand of the Destroyer. Normally move to the half opposite the punched portal and away from any Broken World comet; when Rhalgr punches the red portal beside the comet, shelter directly under the comet.',
    frames: [start, group([20, -24], 6), group([24, 10], 5)],
    entities: [
      boss([0, -44], 180),
      add('pBlue', [-36, 0], 'Blue'),
      add('pRed', [36, 0], 'Red'),
      add('comet', [24, 10], 'Comet'),
    ],
    effects: [
      { kind: 'half', at: [0, 0], dir: 270, steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: 'comet', r: 14, tone: 'fire', steps: [0, 1], resolve: 1 },
      { kind: 'marker', marker: 'proximity', on: 'comet', steps: [0, 1], resolve: 1 },
      { kind: 'donut', at: 'comet', inner: 12, outer: 95, steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
    note: `${ALLIANCE} Shows both standard portal punch (step 1) and comet-shatter exception (step 2); platform shape is schematic.`,
  }),
  'rhalgr/rhalgrs-beacon': scene({
    arena: circleDeadly,
    captions: [
      'Hell of Lightning places orbs on fingers',
      "Line up Rhalgr's Beacon toward an orb-free finger",
      'Lightning Orbs detonate with Shock',
    ],
    alt: "Rhalgr's Beacon triggers a central knockback along five green directional lines. Align with a statue finger without a purple Lightning Orb so the finger stops your knockback without landing in Shock.",
    frames: [group([0, 9], 4), group([0, 32], 5), group([0, 32], 5)],
    entities: [
      boss([0, -40], 180),
      add('orb1', [-28, 22], 'Orb'),
      add('orb2', [28, 22], 'Orb'),
      add('fSafe', [0, 36], 'Finger'),
    ],
    effects: [
      { kind: 'knockback', at: [0, 0], r: 22, tone: 'warn', steps: [0, 1], resolve: 1 },
      { kind: 'arrow', from: [0, 12], to: [0, 28], steps: [0, 1], tone: 'warn' },
      { kind: 'circle', at: 'orb1', r: 16, steps: [1, 2], resolve: 2 },
      { kind: 'circle', at: 'orb2', r: 16, steps: [1, 2], resolve: 2 },
    ],
    keyStep: 1,
  }),
  'rhalgr/bronze-work': scene({
    arena: circleDeadly,
    captions: [
      'Bronze Work telegraphs two sets of cones',
      'Wait in the second set as the first fires',
      'Step into the cleared first-set lanes',
    ],
    alt: 'Rhalgr jumps to the center and casts Bronze Work, telegraphing two alternating sets of thin Bronze Lightning cones. Stand in the second set, then move into the first set as soon as it resolves.',
    frames: [
      start,
      [
        polar(30, 22),
        polar(30, 30),
        polar(150, 22),
        polar(150, 30),
        polar(210, 22),
        polar(210, 30),
        polar(330, 22),
        polar(330, 30),
      ],
      [
        polar(0, 22),
        polar(0, 30),
        polar(120, 22),
        polar(120, 30),
        polar(180, 22),
        polar(180, 30),
        polar(300, 22),
        polar(300, 30),
      ],
    ],
    effects: [
      { kind: 'cone', at: 'boss', dir: 0, angle: 24, r: 50, steps: [0, 1], resolve: 1 },
      { kind: 'cone', at: 'boss', dir: 60, angle: 24, r: 50, steps: [0, 1], resolve: 1 },
      { kind: 'cone', at: 'boss', dir: 120, angle: 24, r: 50, steps: [0, 1], resolve: 1 },
      { kind: 'cone', at: 'boss', dir: 180, angle: 24, r: 50, steps: [0, 1], resolve: 1 },
      { kind: 'cone', at: 'boss', dir: 240, angle: 24, r: 50, steps: [0, 1], resolve: 1 },
      { kind: 'cone', at: 'boss', dir: 300, angle: 24, r: 50, steps: [0, 1], resolve: 1 },
      { kind: 'cone', at: 'boss', dir: 30, angle: 24, r: 50, steps: [1, 2], resolve: 2 },
      { kind: 'cone', at: 'boss', dir: 90, angle: 24, r: 50, steps: [1, 2], resolve: 2 },
      { kind: 'cone', at: 'boss', dir: 150, angle: 24, r: 50, steps: [1, 2], resolve: 2 },
      { kind: 'cone', at: 'boss', dir: 210, angle: 24, r: 50, steps: [1, 2], resolve: 2 },
      { kind: 'cone', at: 'boss', dir: 270, angle: 24, r: 50, steps: [1, 2], resolve: 2 },
      { kind: 'cone', at: 'boss', dir: 330, angle: 24, r: 50, steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
  }),

  // ── Lions of Aglaia ──
  'lions-of-aglaia/slash-and-burn': scene({
    arena: square,
    captions: [
      'Overhead dots show Lion vs. Lioness order',
      'Lioness first: tuck inside her donut',
      'Then move outside the Lion point-blank circle',
    ],
    alt: 'Slash and Burn pairs a donut AoE on Lioness of Aglaia with a point-blank circle on Lion of Aglaia in overhead-dot order. Stand under the Lioness for her donut and away from the Lion for his circle.',
    frames: [start, group([-8, 0], 6), group([-30, 0], 6)],
    entities: [add('lioness', [-8, 0], 'Lioness'), add('lion', [8, 0], 'Lion')],
    effects: [
      { kind: 'donut', at: 'lioness', inner: 13, outer: 65, steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: 'lion', r: 24, steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
    note: `${ALLIANCE} Illustrates Lioness-first (in then out); reverse order when Lion has the first dot.`,
  }),
  'lions-of-aglaia/roaring-blaze': scene({
    arena: square,
    captions: [
      'Dots above each lion order two half-arena cleaves',
      'Dodge the first frontal cleave',
      'Cross immediately to avoid the second cleave',
    ],
    alt: 'Roaring Blaze causes both lions to cleave half of the arena in front of them in overhead-dot order. Stand behind the first lion, then cross into the cleared half before the second lion cleaves.',
    frames: [start, group([0, 24], 7), group([0, -24], 7)],
    entities: [add('lioness', [-12, 0], 'Lioness'), add('lion', [12, 0], 'Lion')],
    effects: [
      { kind: 'half', at: [0, 0], dir: 0, steps: [0, 1], resolve: 1 },
      { kind: 'half', at: [0, 0], dir: 180, steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
  }),
  'lions-of-aglaia/solo-lion-phase': inOrOut({
    shape: 'donut',
    r: 15,
    captions: [
      'Solo lion alternates Roaring Blaze with in/out',
      'Lioness solo: tuck in for Spinning Slash',
    ],
    alt: 'Once one lion is defeated, the survivor alternates half-arena Roaring Blaze cleaves with a single AoE: Spinning Slash (donut) for Lioness of Aglaia or Trial by Fire (point-blank circle) for Lion of Aglaia.',
    note: `${ALLIANCE} Shows Lioness solo Spinning Slash (donut); Lion solo Trial by Fire is a point-blank circle.`,
  }),

  // ── Azeyma ──
  'azeyma/solar-wings-and-orbs': scene({
    arena: circle,
    captions: [
      'Solar Wings cleaves flanks and drops 6 orbs',
      'Stand front/back; track clones knocking orbs',
      'Dodge orb paths before Solar Flair pops',
    ],
    alt: "Solar Wings cleaves Azeyma's flanks and spawns six Sunstorm orbs. Stand front or back, then read where Azeyma's Heat clones kick selected orbs forward with Haute Air before Solar Flair detonates.",
    frames: [start, group([0, -24], 5), group([-18, 28], 5)],
    entities: [
      boss([0, 0], 0),
      add('heat', [-36, 14], 'Heat', [1, 2]),
      add('o1', [-26, -12], 'Orb', [1, 2]),
      add('o2', [[-24, 14], [-24, 14], [10, 14]], 'Orb', [1, 2]),
      add('o3', [26, -12], 'Orb', [1, 2]),
    ],
    effects: [
      { kind: 'cone', at: 'boss', dir: 90, angle: 120, r: 52, steps: [0, 1], resolve: 1 },
      { kind: 'cone', at: 'boss', dir: 270, angle: 120, r: 52, steps: [0, 1], resolve: 1 },
      { kind: 'arrow', from: [-24, 14], to: [10, 14], steps: [1, 2], tone: 'fire' },
      { kind: 'circle', at: 'o1', r: 14, steps: [1, 2], resolve: 2 },
      { kind: 'circle', at: 'o2', r: 14, steps: [1, 2], resolve: 2 },
      { kind: 'circle', at: 'o3', r: 14, steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
  }),
  'azeyma/solar-fans': scene({
    arena: circle,
    captions: [
      'Solar Fans trail lines to opposite walls',
      'Fans hop 90 degrees around the rim',
      'Wait at fan-free cardinals for Radiant Finish',
    ],
    alt: 'Solar Fans send two fiery fans to opposite walls with trailing line AoEs, then Radiant Rhythm shifts them 90 degrees around the edge several times before Radiant Finish detonates two large circles. Move to the cardinals without fans.',
    frames: [group([0, -22], 6), group([-32, 0], 6), group([-32, 0], 6)],
    entities: [
      boss([0, 0], 0),
      add('f1', [[-38, 0], [0, -38], [0, -38]], 'Fan'),
      add('f2', [[38, 0], [0, 38], [0, 38]], 'Fan'),
    ],
    effects: [
      { kind: 'line', from: [-45, 0], dir: 90, width: 16, length: 90, steps: [0, 0], resolve: 0 },
      { kind: 'arrow', from: [-38, -4], to: [-4, -38], steps: [0, 1], tone: 'warn' },
      { kind: 'arrow', from: [38, 4], to: [4, 38], steps: [0, 1], tone: 'warn' },
      { kind: 'circle', at: 'f1', r: 28, steps: [1, 2], resolve: 2 },
      { kind: 'circle', at: 'f2', r: 28, steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
  }),
  'azeyma/fleeting-spark': scene({
    arena: circle,
    captions: [
      'Flames at feet + voiceline warn Fleeting Spark',
      'Get directly behind Azeyma immediately',
    ],
    alt: "Fleeting Spark is a fast, untelegraphed 270-degree cleave across Azeyma's front and flanks, signaled by the message 'Celestial flames converge at Azeyma's feet!' and her voiceline 'I've quite warmed to you!'. Move behind her immediately.",
    frames: [start, group([0, 26], 6)],
    entities: [boss([0, 0], 0)],
    effects: [{ kind: 'cone', at: 'boss', dir: 0, angle: 270, r: 52, steps: [0, 1], resolve: 1 }],
    keyStep: 1,
  }),
  'azeyma/solar-fold-and-dancing-flame': scene({
    arena: circle,
    captions: [
      'Solar Fold splits the arena into 4 quadrants',
      'Clones blow fire into the OPPOSITE quadrant',
      'Hold the quadrant not across from any clone',
    ],
    alt: "Solar Fold divides the arena with cross bars of flame, then Azeyma's Heat clones blow fire into the quadrant directly across from each clone (not the one directly in front of them). Later three clones spawn, leaving only one safe quadrant.",
    frames: [start, group([22, -22], 6), group([22, -22], 6)],
    entities: [
      boss([0, 0], 0),
      add('heat-west', [-32, -32], 'Heat', [1, 2]),
      add('heat-east', [32, -32], 'Heat', [1, 2]),
      add('h3', [32, 32], 'Heat', [1, 2]),
    ],
    effects: [
      { kind: 'line', from: [0, -50], dir: 180, width: 10, length: 100, steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [-50, 0], dir: 90, width: 10, length: 100, steps: [0, 1], resolve: 1 },
      { kind: 'cone', at: [0, 0], dir: 135, angle: 90, r: 55, tone: 'fire', steps: [1, 2], resolve: 2 },
      { kind: 'cone', at: [0, 0], dir: 225, angle: 90, r: 55, tone: 'fire', steps: [1, 2], resolve: 2 },
      { kind: 'cone', at: [0, 0], dir: 315, angle: 90, r: 55, tone: 'fire', steps: [1, 2], resolve: 2 },
      { kind: 'arrow', from: [-28, -28], to: [20, 20], steps: [1, 2], tone: 'fire' },
      { kind: 'arrow', from: [28, -28], to: [-20, 20], steps: [1, 2], tone: 'fire' },
      { kind: 'arrow', from: [28, 28], to: [-20, -20], steps: [1, 2], tone: 'fire' },
    ],
    keyStep: 2,
  }),
  'azeyma/wildfire-ward': scene({
    arena: circle,
    captions: [
      'Wildfire Ward leaves a central safe triangle',
      'Memorize 3 knockbacks to stay inside the triangle',
      'Avoid the surrounding Burns perimeter fire',
    ],
    alt: 'Wildfire Ward surrounds a small central triangle with Burns fire while three sequential Illuminating Glimpse knockbacks cross the triangle. Position toward each incoming knockback in order (or use knockback immunity for two of the three) to stay inside the safe triangle.',
    frames: [group([-10, -4], 4), group([10, 6], 4), group([-10, 6], 4)],
    entities: [boss([0, -42], 180)],
    effects: [
      { kind: 'donut', at: [0, 0], inner: 24, outer: 52, tone: 'fire', steps: [0, 2], resolve: 2 },
      { kind: 'knockback', at: [-20, -10], r: 16, tone: 'warn', steps: [0, 1], resolve: 1 },
      { kind: 'arrow', from: [-10, -4], to: [10, 6], steps: [0, 1], tone: 'warn' },
      { kind: 'knockback', at: [20, 10], r: 16, tone: 'warn', steps: [1, 2], resolve: 2 },
      { kind: 'arrow', from: [10, 6], to: [-10, 6], steps: [1, 2], tone: 'warn' },
    ],
    keyStep: 2,
    note: `${ALLIANCE} Central safe triangle shown schematically as an inner safe zone.`,
  }),
  'azeyma/noble-dawn-and-sublime-sunset': scene({
    arena: circle,
    captions: [
      'Noble Dawn expands 3 waves of Sunbeam puddles',
      'Dodge the expanding fireball explosions',
      'Sublime Sunset: sprint opposite the kicked orb',
    ],
    alt: 'Prodigal Sun marks three waves of expanding Sunbeam circle explosions, then Azeyma kicks the orb to one side for Sublime Sunset. Dodge the puddles, then run to the opposite edge away from where the orb lands.',
    frames: [start, group([0, -14], 6), group([0, -34], 6)],
    entities: [boss([0, -42], 180), add('sun', [[0, 0], [0, 0], [0, 38]], 'Sun')],
    effects: [
      { kind: 'circle', at: [-20, 18], r: 12, steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: [20, 18], r: 12, steps: [0, 1], resolve: 1 },
      { kind: 'arrow', from: [0, 0], to: [0, 34], steps: [1, 2], tone: 'fire' },
      { kind: 'circle', at: 'sun', r: 34, tone: 'fire', steps: [1, 2], resolve: 2 },
      { kind: 'marker', marker: 'flare', on: 'sun', steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
  }),

  // ── Nald'thal ──
  'naldthal/tipped-scales': scene({
    arena: square,
    captions: [
      "Soul's Measure tethers 1 Soul Vessel per alliance",
      'Stack per alliance for Magmatic Spell; dodge cones',
      'Read the live north scale to balance before lock',
    ],
    alt: "During Soul's Measure, each alliance burns its tethered Soul Vessel while dodging Twingaze cones and stacking separately for Magmatic Spell. During Tipped Scales, players must balance the actual north scale visual before Petrification locks movement or the raid wipes.",
    frames: [
      group([-24, 6], 6),
      group([-24, 10], 6),
      [
        [-22, -12],
        [-22, 12],
        [-14, -12],
        [-14, 12],
        [22, -12],
        [22, 12],
        [14, -12],
        [14, 12],
      ],
    ],
    entities: [
      boss([0, -44], 180),
      add('vA', [-32, -8], 'Vessel A', [0, 1]),
      add('vB', [0, 24], 'Vessel B', [0, 1]),
      add('vC', [32, -8], 'Vessel C', [0, 1]),
    ],
    effects: [
      { kind: 'tether', from: 't1', to: 'vA', tone: 'danger', steps: [0, 1] },
      { kind: 'marker', marker: 'stack', on: 'd1', r: 7, steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [0, -50], dir: 180, width: 2, length: 100, tone: 'warn', steps: [2, 2] },
    ],
    keyStep: 2,
    note: `${ALLIANCE} Read the actual north scale visual to balance; dead add weights (2 or 3) are schematic.`,
  }),
  'naldthal/heat-above-flames-below': scene({
    arena: circleDeadly,
    captions: [
      'Ewers & floor glow show Nald (orange) or Thal (blue)',
      'Blue active: tuck under boss inside outer ring',
      'Swap to orange active: move out of melee circle',
    ],
    alt: 'Heat Above, Flames Below pairs an orange melee circle (Nald) with a blue outer ring (Thal). Only the active brother resolves, and they can swap mid-cast—watch the ewer glow and floor transition to move in (blue) or out (orange).',
    frames: [start, group([0, 0], 7), group([0, 32], 6)],
    entities: [boss([0, 0], 0)],
    effects: [
      { kind: 'donut', at: 'boss', inner: 16, outer: 52, steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: 'boss', r: 22, tone: 'fire', steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
  }),
  'naldthal/heavens-trial-and-smelting': scene({
    arena: circleDeadly,
    captions: [
      "Smelting marks 3 cones; Heavens' Trial marks 1 stack",
      'Cone targets spread clear; others stack',
    ],
    alt: "Smelting places unavoidable cone markers on three random players while Heavens' Trial places a stack marker on a fourth. Marked cone players spread away from the stack group.",
    frames: [
      start,
      [
        ...cluster(5, [0, 24], 4).slice(0, 4),
        [-26, -14],
        [26, -14],
        [28, 16],
        cluster(5, [0, 24], 4)[4]!,
      ],
    ],
    entities: [boss([0, 0], 0)],
    effects: [
      { kind: 'cone', at: 'boss', dir: 'd1', angle: 28, r: 50, resolve: 1 },
      { kind: 'cone', at: 'boss', dir: 'd2', angle: 28, r: 50, resolve: 1 },
      { kind: 'cone', at: 'boss', dir: 'd3', angle: 28, r: 50, resolve: 1 },
      { kind: 'marker', marker: 'stack', on: 'h1', r: 7, resolve: 1 },
    ],
    keyStep: 1,
  }),
  'naldthal/golden-tenet': sharedBuster({
    arena: circleDeadly,
    captions: [
      'Golden Tenet marks a shared tankbuster',
      'All 3 alliance tanks stack in front (or invuln)',
    ],
    alt: 'Golden Tenet is a shared tankbuster that all three alliance tanks must stack together to soak (or handle with invulnerability) while non-tanks stay clear.',
    note: `${ALLIANCE} All three alliance tanks share the hit.`,
  }),
  'naldthal/far-above-and-hearth-above': scene({
    arena: circleDeadly,
    captions: [
      'Far Above pairs blue chasers with orange line stack',
      'Blue active: kite Deepest Pit away, ignore fake stack',
      'Hearth Above adds in/out: orange = out + line stack',
    ],
    alt: "Far Above, Deep Below pairs three blue Deepest Pit chasers with an orange Far-flung Fire line stack; later Hearth Above, Flight Below combines them with orange-in or blue-out. Follow only the active color's tell and ignore the fake marker.",
    frames: [
      start,
      [
        [0, 10],
        [-5, 13],
        [5, 13],
        [0, 16],
        [-34, 8],
        [34, 8],
        [-6, 8],
        [6, 8],
      ],
      [
        [0, 22],
        [-3, 25],
        [3, 25],
        [0, 28],
        [-3, 31],
        [3, 31],
        [0, 34],
        [0, 38],
      ],
    ],
    entities: [boss([0, 0], 0)],
    effects: [
      { kind: 'circle', at: [-32, -8], r: 8, steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: [32, -8], r: 8, steps: [0, 1], resolve: 1 },
      { kind: 'arrow', from: [-32, -8], to: [-34, 8], steps: [0, 1] },
      { kind: 'arrow', from: [32, -8], to: [34, 8], steps: [0, 1] },
      { kind: 'circle', at: 'boss', r: 18, tone: 'fire', steps: [1, 2], resolve: 2 },
      { kind: 'marker', marker: 'line-stack', on: 'h1', steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
  }),
  'naldthal/once-above-ever-below': scene({
    arena: circleDeadly,
    captions: [
      '4 traveling AoE lanes: 2 orange, 2 blue',
      'Stand in the inactive color lane (watch for swaps)',
    ],
    alt: "Once Above, Ever Below creates four sets of three traveling AoEs—two orange and two blue. Stand in the inactive brother's quadrant/lane and re-check for a mid-cast swap.",
    frames: [start, group([0, 24], 6)],
    entities: [boss([0, -40], 180)],
    effects: [
      { kind: 'line', from: [-48, -22], dir: 90, width: 16, length: 96, tone: 'fire', resolve: 1 },
      { kind: 'line', from: [-48, 0], dir: 90, width: 16, length: 96, tone: 'fire', resolve: 1 },
      { kind: 'arrow', from: [-36, -22], to: [36, -22], steps: [0, 1], tone: 'fire' },
      { kind: 'arrow', from: [36, 0], to: [-36, 0], steps: [0, 1], tone: 'fire' },
    ],
    keyStep: 1,
  }),
  'naldthal/hell-of-fire': scene({
    arena: circleDeadly,
    captions: [
      'Hell of Fire: Thal aims forward, Nald aims back',
      'Watch for a mid-cast brother swap flipping the laser',
      'Cross to the safe half after any swap',
    ],
    alt: "Hell of Fire cleaves half of the arena in the direction Thal faces—forward when Thal leads, backward when Nald leads. Watch the ewers and background for mid-cast swaps that flip the safe half.",
    frames: [start, group([0, 22], 7), group([0, -22], 7)],
    entities: [boss([0, 0], 0)],
    effects: [
      { kind: 'half', at: 'boss', dir: 0, steps: [0, 0] },
      { kind: 'half', at: 'boss', dir: 180, steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
  }),
  'naldthal/wayward-soul-and-fortunes-flux': scene({
    arena: circleDeadly,
    captions: [
      'Fired Up marks numbered circles & knockbacks',
      'Align near mark I knockback away from mark II',
      'Fortune’s Flux releases marks in numbered order',
    ],
    alt: "Wayward Soul drops sky orbs ending in a circular spiral around the boss. For Fired Up and Fortune's Flux, read the numbered diamonds in order: blue dots drop circle AoEs and yellow arrow dots trigger strong knockbacks.",
    frames: [group([-16, 10], 4), group([-4, 28], 5), group([-4, 28], 5)],
    entities: [boss([0, -40], 180), add('m1', [-22, 0], 'I KB'), add('m2', [22, 0], 'II AoE')],
    effects: [
      { kind: 'knockback', at: 'm1', r: 18, tone: 'warn', steps: [0, 1], resolve: 1 },
      { kind: 'arrow', from: [-16, 10], to: [-4, 28], steps: [0, 1], tone: 'warn' },
      { kind: 'circle', at: 'm2', r: 22, steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
    note: `${ALLIANCE} Shows numbered Fired Up I–II knockback + AoE example; Wayward Soul ends with a rotating circle spiral.`,
  }),
};

const guide: Guide = {
  dutyId: inventory.dutyId,
  difficulty: 'normal',
  sources: inventory.sources,
  validation: {
    status: 'approved',
    reviewedBy: 'Ranniery',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: inventory.researchedOn,
    notes:
      'Normal alliance raid draft built from Astri-audited inventory (Cactbot Normal timeline/triggers, Console Games Wiki oldid 1526490, and Lodestone). Prioritizes survival, raid-wipe, and non-obvious mechanics; simple raidwides/tankbusters and single-source/unverified items (e.g., Striking Meteor, Rejuvenating Spark, Fan Flames) remain open coverage gaps. Exact cast timings, HP thresholds, and hard-enrage timers are not verified in live gameplay.',
  },
  encounters: [
    {
      id: 'byregot',
      name: 'Byregot',
      subtitle: "Ingenuity's Foothold",
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        "Angle Byregot's Strike knockbacks between Builder's Build cones without hitting the Electrocution border, track shifting floor tiles during The Builder's Forge (your character does not move with the floor), and dodge slow-then-fast Cloud to Ground clone lanes.",
      mechanics: [
        {
          id: 'byregots-strike',
          name: "Byregot's Strike & Builder's Build",
          tell: 'Blue knockback ring near center; four thin cones sprout around Byregot when Builder’s Build is active.',
          categories: ['knockback', 'cone', 'arena'],
          severity: 'lethal',
          summary: true,
          action:
            'Stand just outside the lethal blue center and angle the knockback into a cone gap without hitting the electrified border.',
          consequence: 'Standing in the blue center kills immediately; the border inflicts heavy Electrocution DoT.',
          roles: {
            healer: 'Top players off if anyone clips the Electrocution perimeter or takes Ordeal of Thunder raidwide damage.',
          },
          details: [
            "Builder's Build translates the four thin lightning cones to originate from the Byregot's Strike landing circle rather than where Byregot stood before leaping.",
          ],
          uncertain: 'Exact cast timing and how consistently Builder’s Build empowers later loop repetitions are unverified in live logs.',
        },
        {
          id: 'builders-forge-hammers',
          name: "The Builder's Forge, Peal of the Hammer & Levinforge",
          tell: 'Arena sides fall away into grid blocks; outer hammers appear beside rows and a purple hammer drops onto one tile.',
          categories: ['arena', 'line'],
          severity: 'lethal',
          summary: true,
          action:
            'Move onto a tile that will still have floor beneath your feet after hammers push rows 1 space sideways, and dodge the purple hammer’s shifted column.',
          consequence: 'Standing where a tile slides out from under you drops you to instant death.',
          details: [
            'Player positions remain stationary when hammers push the blocks underneath them.',
            'If an outer hammer pushes the row holding the purple Levinforge hammer, its column line AoE shifts with the hammer.',
          ],
        },
        {
          id: 'byregots-spire',
          name: "Byregot's Spire",
          tell: 'Byregot leaps to the north edge and telegraphs the center three columns while outer hammers appear on row sides.',
          categories: ['line', 'arena'],
          severity: 'lethal',
          summary: true,
          action:
            'Avoid the center three columns—stand on a surviving outer tile or on a center row that gets pushed into a newly safe outer column.',
          consequence: 'Wrong row prediction leaves you in the massive center laser or over empty air.',
        },
        {
          id: 'reproduce',
          name: 'Reproduce & Cloud to Ground',
          tell: "Five Byregot's Avatar clones line one wall; fast clones glow with surrounding lightning.",
          categories: ['adds', 'line', 'aoe'],
          severity: 'high',
          summary: true,
          action:
            'Start in a normal (unlit) clone’s lane, then cross into an adjacent lightning-lit clone’s lane once its fast AoE passes.',
          details: [
            "Lightning-empowered clones cast Builder's Build so their Cloud to Ground circles advance noticeably faster than unlit clones.",
          ],
        },
      ],
      phases: [
        {
          id: 'opening',
          name: 'Opening & first Builder’s Forge',
          order: 'fixed',
          sequence: [
            { note: 'Ordeal of Thunder (alliance-wide raidwide)' },
            { mechanic: 'byregots-strike', note: 'Plain knockback' },
            { note: "Byregot's Ward (tankbuster on main tank)" },
            { mechanic: 'byregots-strike', note: "Empowered by Builder's Build" },
            { mechanic: 'builders-forge-hammers', note: 'Arena shifts to blocks; Peal of the Hammer & Levinforge' },
            { mechanic: 'byregots-spire', note: 'Before arena reverts' },
          ],
        },
        {
          id: 'reproduce-loop',
          name: 'Reproduce & repeating Forge cycles',
          order: 'variable',
          sequence: [
            { mechanic: 'byregots-strike', note: "May repeat with Builder's Build" },
            { note: 'Ordeal of Thunder' },
            { mechanic: 'reproduce' },
            { note: "Byregot's Ward" },
            { mechanic: 'builders-forge-hammers', note: 'Two Levinforge shifts before Spire' },
            { mechanic: 'byregots-spire' },
            { note: 'Alternates Strike/Reproduce and Forge cycles until defeated' },
          ],
        },
      ],
    },
    {
      id: 'rhalgrs-emissary',
      name: "Rhalgr's Emissary",
      subtitle: 'The Path (Miniboss)',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Dodge half-arena Destructive Static cleaves, stay out of the two turning Destructive Charge quadrants and follow-up puddles, and step into cleared circles during Boltloop.',
      mechanics: [
        {
          id: 'destructive-static',
          name: 'Destructive Static',
          tell: 'Boss holds its axe along one shoulder (or read cast bar and move behind).',
          categories: ['cleave'],
          severity: 'high',
          summary: true,
          action: 'Move to the safe half of the arena away from the cleaved side.',
          details: [
            'Later in the fight, Destructive Static can resolve immediately after Destructive Charge.',
          ],
          uncertain:
            'Console Games Wiki states holding the axe along one shoulder cleaves the opposite half, while Cactbot triggers call getBehind(). Verify the visual tell in-game.',
        },
        {
          id: 'destructive-charge',
          name: 'Destructive Charge & Lightning Bolt',
          tell: 'Alert "Destructive charges are on the move!" as two bolts trace from the boss to the wall, turn 90°, and return.',
          categories: ['arena', 'aoe', 'puddle'],
          severity: 'high',
          summary: true,
          action:
            'Stay out of the two traced quadrants during the charge, then dodge three waves of targeted Lightning Bolt puddles and watch for an immediate Destructive Static.',
          uncertain: 'Exact Destructive Charge quadrant pattern is marked unverified in Cactbot.',
        },
        {
          id: 'boltloop',
          name: 'Boltloop',
          tell: 'Two circle AoEs appear on opposite sides of the arena, followed by expanding ring AoEs.',
          categories: ['aoe', 'donut'],
          severity: 'high',
          summary: true,
          action: 'Wait outside the two circles, then step inside where either circle just resolved as the rings expand.',
        },
      ],
      phases: [
        {
          id: 'main',
          name: 'Miniboss sequence',
          order: 'fixed',
          sequence: [
            { mechanic: 'destructive-static' },
            { mechanic: 'destructive-charge', note: 'Followed by 3 Lightning Bolt puddle waves' },
            { note: 'Bolts from the Blue (raidwide)' },
            { mechanic: 'destructive-charge', note: 'Immediately into Destructive Static' },
            { mechanic: 'destructive-static' },
            { mechanic: 'boltloop', note: 'Three expanding hits' },
            { note: 'Destructive Strike (tankbuster) and Bolts from the Blue before repeating' },
          ],
        },
      ],
    },
    {
      id: 'rhalgr',
      name: 'Rhalgr',
      subtitle: 'The Monument to Destruction',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Fight atop a hand-shaped platform with fall-off edges: read which colored portal Rhalgr punches (sheltering directly under Broken World if he punches its red portal), aim Rhalgr’s Beacon knockbacks down orb-free fingers, and step into cleared Bronze Work cone lanes.',
      mechanics: [
        {
          id: 'advent-and-broken-world',
          name: 'Advent of the Eighth, Hand of the Destroyer & Broken World',
          tell: 'Red/blue portals split the arena and Rhalgr pulls back one fist; Broken World drops a proximity comet on one side.',
          categories: ['cleave', 'proximity', 'spread'],
          severity: 'high',
          summary: true,
          action:
            'Move to the half opposite the punched portal and away from the comet—EXCEPT when Rhalgr punches the red portal next to the comet, where you must stand directly under the comet.',
          details: [
            'Punching the opposite (blue) portal leaves the comet intact as a normal proximity flare, followed by Lightning Storm spread AoEs on random players.',
            'Punching the comet’s red portal shatters it into flare hits across the fingers, leaving only the spot directly beneath the comet safe.',
          ],
          uncertain: 'Cactbot notes uncertainty on whether the fake vs. real Broken World sequence order is always fixed.',
        },
        {
          id: 'rhalgrs-beacon',
          name: "Rhalgr's Beacon & Hell of Lightning",
          tell: 'Central knockback circle with five green directional arrow lines; Hell of Lightning places purple orbs on some fingers.',
          categories: ['knockback', 'arena', 'adds'],
          severity: 'lethal',
          summary: true,
          action:
            'Position on a green knockback line aimed into a statue finger without a purple Lightning Orb so the finger stops your knockback.',
          consequence: 'Misaligned knockbacks push you off the platform to instant death; orb fingers detonate with Shock.',
          details: [
            'You can use knockback immunity to stay in place, while still avoiding any Shock AoE on nearby fingers.',
          ],
        },
        {
          id: 'bronze-work',
          name: 'Bronze Work & Bronze Lightning',
          tell: 'Rhalgr leaps center and telegraphs two sequential sets of thin conal AoEs.',
          categories: ['cone', 'aoe'],
          severity: 'moderate',
          summary: true,
          action: 'Stand in the second set of cones first, then step into the first set’s cleared lanes once it fires.',
          uncertain: 'Cactbot also logs two Striking Meteor hits alternating with Bronze Lightning without Wiki confirmation of their targeting.',
        },
      ],
      phases: [
        {
          id: 'opening',
          name: 'Opening portals & knockback',
          order: 'fixed',
          sequence: [
            { note: 'Lightning Reign (alliance-wide raidwide)' },
            { mechanic: 'advent-and-broken-world', note: 'First portal punch (no comet)' },
            { mechanic: 'advent-and-broken-world', note: 'Single portal + proximity Broken World' },
            { mechanic: 'rhalgrs-beacon', note: 'First knockback (no orbs)' },
            { mechanic: 'advent-and-broken-world', note: 'Hand punch' },
            { note: 'Destructive Bolt (tankbusters on all 3 tanks)' },
            { mechanic: 'advent-and-broken-world', note: 'Two comet-shatter punches (stand under comet)' },
            { mechanic: 'bronze-work' },
            { note: 'Destructive Bolt' },
          ],
        },
        {
          id: 'loop',
          name: 'Repeating portal, orb & cone loop',
          order: 'fixed',
          sequence: [
            { mechanic: 'advent-and-broken-world', note: 'Blue punch + proximity comet + Lightning Storm spread' },
            { mechanic: 'rhalgrs-beacon', note: 'Preceded by Hell of Lightning orbs' },
            { mechanic: 'advent-and-broken-world', note: 'Comet-shatter punch' },
            { note: 'Lightning Reign' },
            { mechanic: 'bronze-work' },
            { note: 'Destructive Bolt, then repeats from blue punch + proximity comet' },
          ],
        },
      ],
    },
    {
      id: 'lions-of-aglaia',
      name: 'Lion & Lioness of Aglaia',
      subtitle: 'The Endless City (Miniboss)',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Read the overhead dots on both lions to order in/out Slash and Burn and half-arena Roaring Blaze cleaves; groups commonly defeat the Lion first so the surviving Lioness only uses melee-friendly donut AoEs.',
      mechanics: [
        {
          id: 'slash-and-burn',
          name: 'Slash and Burn',
          tell: 'Lioness shows a donut AoE and Lion shows a point-blank circle AoE; overhead dots mark 1st and 2nd.',
          categories: ['aoe', 'donut'],
          severity: 'high',
          summary: true,
          action:
            'Follow the overhead-dot order: tuck inside the Lioness’s donut and stay outside the Lion’s point-blank circle.',
        },
        {
          id: 'roaring-blaze',
          name: 'Roaring Blaze',
          tell: 'Both lions telegraph half-arena frontal cleaves with overhead dots indicating resolution order.',
          categories: ['cleave'],
          severity: 'high',
          summary: true,
          action: 'Stand behind the lion resolving first, then cross immediately to dodge the second lion’s cleave.',
        },
        {
          id: 'solo-lion-phase',
          name: 'Single-Lion Phase (Trial by Fire / Spinning Slash)',
          tell: 'One lion is defeated; the survivor switches to solo casts.',
          categories: ['aoe', 'donut', 'cleave'],
          severity: 'moderate',
          summary: true,
          action:
            'Alternately dodge half-arena Roaring Blaze cleaves and tuck in for Lioness’s Spinning Slash (donut) or move out for Lion’s Trial by Fire (circle).',
          details: [
            'Defeating the Lion first leaves the Lioness’s Spinning Slash donut for full melee uptime.',
          ],
        },
      ],
      phases: [
        {
          id: 'paired',
          name: 'Paired lions',
          order: 'fixed',
          sequence: [
            { note: 'Double Immolation (alliance-wide raidwide)' },
            { mechanic: 'slash-and-burn', note: 'Two ordered in/out pairs' },
            { mechanic: 'roaring-blaze', note: 'Two ordered half-arena cleave pairs' },
            { note: 'Rejuvenating Spark (HP rebalance logged in Cactbot), then Slash and Burn' },
          ],
        },
        {
          id: 'solo',
          name: 'Surviving lion',
          trigger: 'When either Lion or Lioness is defeated',
          order: 'fixed',
          sequence: [
            { mechanic: 'solo-lion-phase', note: 'Alternates Spinning Slash (Lioness) or Trial by Fire (Lion) with Roaring Blaze' },
          ],
        },
      ],
    },
    {
      id: 'azeyma',
      name: 'Azeyma',
      subtitle: 'The Circle of Inquiry',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Stand front/back for Solar Wings and track clone-pushed orbs, watch fan hops for Radiant Finish, snap behind Azeyma on Fleeting Spark cues, dodge the quadrant OPPOSITE each clone on Solar Fold, and survive triple knockbacks inside Wildfire Ward.',
      mechanics: [
        {
          id: 'solar-wings-and-orbs',
          name: 'Solar Wings, Sunstorm Orbs & Haute Air',
          tell: "Wide flank cones spawn 6 fiery orbs; on later casts Azeyma's Heat clones slide beside selected orbs.",
          categories: ['cone', 'adds', 'aoe'],
          severity: 'high',
          summary: true,
          action:
            'Stand front or rear of Azeyma to dodge Solar Wings, then step clear of where clones knock Sunstorm orbs forward before Solar Flair explodes.',
        },
        {
          id: 'solar-fans',
          name: 'Solar Fans, Radiant Rhythm & Radiant Finish',
          tell: 'Two fans shoot to opposite walls trailing a line, then repeatedly hop 90° around the edge.',
          categories: ['line', 'aoe'],
          severity: 'high',
          summary: true,
          action:
            'Avoid the initial fan line, follow the fans’ 90° hops around the edge, and stand at a fan-free cardinal when Radiant Finish detonates.',
        },
        {
          id: 'fleeting-spark',
          name: 'Fleeting Spark',
          tell: 'Fast untelegraphed cast with battle message "Celestial flames converge at Azeyma\'s feet!" and voiceline "I\'ve quite warmed to you!".',
          categories: ['cleave'],
          severity: 'high',
          summary: true,
          action: 'Move behind Azeyma immediately to avoid the fast 270° front-and-flanks cleave.',
        },
        {
          id: 'solar-fold-and-dancing-flame',
          name: 'Solar Fold & Dancing Flame',
          tell: "Cross bars of fire divide the arena into four quadrants while Azeyma's Heat clones appear on outer edges.",
          categories: ['arena', 'adds', 'aoe'],
          severity: 'high',
          summary: true,
          action:
            'Avoid the cross bars, then avoid every quadrant directly ACROSS from a clone (the quadrant in front of a clone stays safe unless another clone blows into it).',
          details: [
            'The first Solar Fold spawns 2 clones (2 safe quadrants); later casts spawn 3 clones leaving only 1 safe quadrant.',
          ],
        },
        {
          id: 'wildfire-ward',
          name: 'Wildfire Ward & Illuminating Glimpse',
          tell: 'Fire fills the outer arena leaving a central safe triangle while three knockback lines telegraph in sequence.',
          categories: ['arena', 'knockback', 'debuff'],
          severity: 'high',
          summary: true,
          action:
            'Memorize the three knockback directions and position inside the triangle toward each incoming push (knockback immunity covers two of the three).',
          consequence: 'Being knocked into the surrounding flames inflicts high-damage Burns DoT.',
        },
        {
          id: 'noble-dawn-and-sublime-sunset',
          name: 'Noble Dawn, Sunbeam & Sublime Sunset',
          tell: 'Central Prodigal Sun marks 3 waves of puddles, then Azeyma winds up to kick the orb toward one edge.',
          categories: ['adds', 'puddle', 'proximity'],
          severity: 'high',
          summary: true,
          action:
            'Dodge the three expanding Sunbeam explosions (initial ground flashes are harmless until the burst), then run opposite the side Azeyma kicks the orb to.',
        },
      ],
      phases: [
        {
          id: 'opening',
          name: 'Opening fans, wings, fold & Wildfire Ward',
          order: 'fixed',
          sequence: [
            { note: "Warden's Prominence (raidwide)" },
            { mechanic: 'solar-wings-and-orbs', note: 'First cast without clone pushes' },
            { note: "Warden's Warmth (tankbusters on all 3 tanks)" },
            { mechanic: 'solar-wings-and-orbs', note: "With Azeyma's Heat Haute Air orb pushes" },
            { mechanic: 'solar-fans', note: 'Followed by Warden’s Warmth' },
            { mechanic: 'fleeting-spark' },
            { mechanic: 'solar-fold-and-dancing-flame', note: 'Followed by Warden’s Prominence' },
            { mechanic: 'wildfire-ward' },
            { mechanic: 'noble-dawn-and-sublime-sunset' },
          ],
        },
        {
          id: 'second-cycle',
          name: 'Repeating fans, wings, fold & sunset loop',
          order: 'fixed',
          sequence: [
            { mechanic: 'solar-fans', note: 'Followed by Fleeting Spark' },
            { mechanic: 'solar-wings-and-orbs', note: "Followed by Warden's Warmth" },
            { mechanic: 'solar-fold-and-dancing-flame', note: "Followed by Warden's Prominence" },
            { mechanic: 'noble-dawn-and-sublime-sunset', note: 'Interrupted by Fleeting Spark before Sublime Sunset, then Warden’s Warmth and repeats' },
          ],
        },
      ],
    },
    {
      id: 'naldthal',
      name: "The Traders: Nald'thal",
      subtitle: 'The Twin Halls',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Only the active brother’s color resolves (orange = Nald, blue = Thal)—watch the surrounding ewers and arena glow for mid-cast swaps. During Tipped Scales, burn your tethered Soul Vessel and read the actual north scale visual to balance before Petrification.',
      mechanics: [
        {
          id: 'tipped-scales',
          name: "Soul's Measure, Soul Vessels & Tipped Scales",
          tell: 'Nald’thal leaves; 3 Soul Vessels tether to alliances, then Tipped Scales splits the arena beneath a north scale.',
          categories: ['adds', 'stack', 'debuff', 'arena'],
          severity: 'lethal',
          summary: true,
          action:
            'Defeat your tethered Soul Vessel (dodge Twingaze cones, stack per alliance for Magmatic Spell), then balance the actual north scale visual before Petrification locks movement.',
          consequence: 'An unbalanced scale wipes the alliance; balancing deals moderate damage, grants permanent Damage Up, and refills Limit Break.',
          details: [
            'Players each carry 1 weight (On Balance) while dead Soul Vessels carry weight 2 or 3.',
            'Standing opposite your tethered add is a common starting heuristic, but it does not guarantee equilibrium—always read the live north scale and adjust for uneven add weights or KOs.',
            'High item-level groups frequently defeat Nald’thal before Tipped Scales.',
          ],
          roles: {
            healer: 'Heal the moderate raidwide hit after Tipped Scales resolves.',
          },
        },
        {
          id: 'heat-above-flames-below',
          name: 'Active Aspect Swap & Heat Above, Flames Below',
          tell: 'Glowing ewers and background shift orange (Nald) or blue (Thal) during the orange-inner / blue-outer cast.',
          categories: ['aoe', 'donut', 'arena'],
          severity: 'high',
          summary: true,
          action:
            'Watch for a mid-cast swap: move out of melee range if orange/Nald is active, or tuck under the boss if blue/Thal is active, staying clear of the burning border.',
        },
        {
          id: 'heavens-trial-and-smelting',
          name: "Heavens' Trial & Smelting",
          tell: 'Three players get cone markers (Smelting) while a fourth gets a stack marker (Heavens’ Trial).',
          categories: ['stack', 'cone', 'spread'],
          severity: 'high',
          summary: true,
          action: 'Spread away from the party if marked with a Smelting cone; everyone else stacks on the Heavens’ Trial marker.',
        },
        {
          id: 'golden-tenet',
          name: 'Golden Tenet',
          tell: 'Shared tankbuster indicator on the main tank.',
          categories: ['tankbuster', 'stack'],
          severity: 'high',
          summary: true,
          action: 'All three alliance tanks stack together to share Golden Tenet (or use invulnerability); non-tanks stay clear.',
          roles: {
            tank: 'Coordinate with the other two alliance tanks to share the hit or invuln.',
          },
        },
        {
          id: 'far-above-and-hearth-above',
          name: 'Far Above, Deep Below & Hearth Above, Flight Below',
          tell: 'Blue chasing arrow markers (Deepest Pit) appear alongside an orange line stack (Far-flung Fire); Hearth Above adds in/out rings.',
          categories: ['stack', 'aoe', 'donut'],
          severity: 'high',
          summary: true,
          action:
            'Resolve only the active brother’s mechanic—kite blue chasers outside when Thal is active or join the orange line stack when Nald is active—and dodge the active Hearth in/out ring.',
        },
        {
          id: 'once-above-ever-below',
          name: 'Once Above, Ever Below',
          tell: 'Four sets of three traveling arrow lanes (two orange, two blue) appear across the arena.',
          categories: ['line', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Stand in the inactive brother’s colored lane/quadrant and adjust if the brothers swap mid-cast.',
        },
        {
          id: 'hell-of-fire',
          name: 'Hell of Fire',
          tell: 'Thal prepares a half-arena laser in the direction he faces while brothers may swap mid-cast.',
          categories: ['cleave'],
          severity: 'high',
          summary: true,
          action:
            'Stand behind Thal if Thal (blue) leads, or in front if Nald (orange) leads, and cross immediately if a mid-cast swap flips the active brother.',
        },
        {
          id: 'wayward-soul-and-fortunes-flux',
          name: "Wayward Soul, Fired Up & Fortune's Flux",
          tell: 'Sky orbs spiral during Wayward Soul; Fired Up places numbered diamonds with blue (AoE) or yellow-arrow (knockback) markers.',
          categories: ['aoe', 'knockback'],
          severity: 'high',
          summary: true,
          action:
            'Rotate around the boss for Wayward Soul’s final spiral; for Fired Up, resolve numbered marks in order when Fortune’s Flux triggers, angling consecutive knockbacks toward the next safe spot.',
          uncertain: 'Exact Fired Up I/II/III knockback vs. circle order permutations are flagged unverified in Cactbot.',
        },
      ],
      phases: [
        {
          id: 'phase-1',
          name: 'Phase 1: Aspect trials & Fired Up',
          order: 'fixed',
          sequence: [
            { note: 'As Above, So Below (raidwide & aspect shift)' },
            { mechanic: 'heat-above-flames-below', note: 'Twice, separated by As Above, So Below' },
            { mechanic: 'heavens-trial-and-smelting' },
            { mechanic: 'golden-tenet' },
            { mechanic: 'far-above-and-hearth-above', note: 'Far Above, Deep Below' },
            { mechanic: 'once-above-ever-below' },
            { mechanic: 'hell-of-fire' },
            { mechanic: 'wayward-soul-and-fortunes-flux', note: 'Two Wayward Soul waves, Hell of Fire, then Fired Up I–II and I–III' },
          ],
        },
        {
          id: 'intermission',
          name: "Intermission: Soul's Measure & Tipped Scales",
          trigger: 'After second Fortune’s Flux',
          order: 'fixed',
          sequence: [
            { mechanic: 'tipped-scales', note: 'Soul Vessels (Twingaze + Magmatic Spell), then Balance / Tipped Scales' },
          ],
        },
        {
          id: 'phase-2',
          name: 'Phase 2: Hearth Above combos & branching loop',
          trigger: 'After surviving Tipped Scales (often skipped at high item level)',
          order: 'variable',
          sequence: [
            { mechanic: 'once-above-ever-below' },
            { note: 'Stygian Tenet (3 individual tankbusters) + Heavens’ Trial & Smelting' },
            { mechanic: 'far-above-and-hearth-above', note: 'Hearth Above, Flight Below' },
            { note: 'Golden Tenet or Hells’ Trial (heavy raidwide)' },
            { mechanic: 'hell-of-fire' },
            { mechanic: 'wayward-soul-and-fortunes-flux', note: 'Branches randomly between Wayward Soul and Fired Up I–III before looping' },
          ],
        },
      ],
    },
  ],
};

export const aglaia: Guide = withVisuals(guide, visuals);
