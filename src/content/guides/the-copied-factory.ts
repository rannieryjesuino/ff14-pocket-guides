import {
  FULL_PARTY, addsAppear, frontalCone, inOrOut, players, raidwide, ring, spreadOut, staging, tankbuster,
} from '../../diagram/templates';
import type { ArenaDef, BossEntity, DiagramDef, Effect, Entity, Vec } from '../../diagram/types';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const CB_TL = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/05-shb/alliance/the_copied_factory.txt';
const CB_TR = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/05-shb/alliance/the_copied_factory.ts';
const CW = 'https://ffxiv.consolegameswiki.com/wiki/The_Copied_Factory';
const JP = 'https://ff14a.net/raids-the-copied-factory';
const AR = 'https://arutora.com/20542';
const EDB = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/ed86e5291b2/';
const researchedOn = '2026-12-06';

const alliance = 'One 8-player party of the 24-player alliance shown.';
const schematic = `${alliance} Positions and sizes are schematic.`;
const square: ArenaDef = { shape: 'square' };
const deadlySquare: ArenaDef = { shape: 'square', edge: 'deadly' };
const start = FULL_PARTY.map(({ id }) => staging(FULL_PARTY)[id]!);
const group = (center: Vec, r = 10) => ring(8, r, 22, center);
const boss = (pos: Vec | Vec[] = [0, 0], facing?: number | number[]): BossEntity => ({ kind: 'boss', id: 'boss', pos, facing });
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
    note: opts.note ?? schematic,
  };
}

const single = (caption: string, alt: string) => tankbuster({ caption, alt, arena: square, note: alliance });
const wide = (caption: string, alt?: string) => raidwide({ caption, alt, arena: square, note: alliance });

const visuals: Record<string, DiagramDef> = {
  // ── 1. Serial-jointed Command Model ──
  'serial-jointed-command-model/clanging-blow': single(
    'Clanging Blow: tankbuster on main tank',
    'Clanging Blow hits the main tank with a heavy single-target strike. Mitigate the tankbuster and heal the tank.',
  ),
  'serial-jointed-command-model/forceful-impact': wide(
    'Forceful Impact: unavoidable raidwide',
    'Forceful Impact deals high unavoidable damage to the whole alliance. Mitigate and heal afterward.',
  ),
  'serial-jointed-command-model/energy-assault': frontalCone({
    arena: square,
    angle: 120,
    r: 44,
    captions: ['Energy Assault: boss turns to a player', 'Move behind out of the lingering cone'],
    alt: 'The boss turns toward a random player and fires a large lingering frontal cone. Move behind the boss until it finishes.',
    note: alliance,
  }),
  'serial-jointed-command-model/spins': scene({
    captions: [
      'Read Spin name: center vs flanks',
      'Centrifugal Spin: dodge to the flanks',
      'Sidestriking Spin: go front or back',
    ],
    alt: 'Centrifugal Spin hits a rectangle straight through the front and back; dodge to the sides. Sidestriking Spin hits both sides; stand directly in front of or behind the boss.',
    frames: [
      start,
      [[-30, -16], [-30, -4], [-30, 6], [-30, 16], [30, -16], [30, -4], [30, 6], [30, 16]],
      [[0, -24], [-5, -34], [5, -34], [-5, 22], [5, 22], [0, 32], [-6, 14], [6, 14]],
    ],
    effects: [
      { kind: 'line', from: [0, -50], dir: 180, width: 24, length: 100, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [-31, -50], dir: 180, width: 38, length: 100, resolve: 2, steps: [1, 2] },
      { kind: 'line', from: [31, -50], dir: 180, width: 38, length: 100, resolve: 2, steps: [1, 2] },
    ],
    keyStep: 1,
  }),
  'serial-jointed-command-model/systematic-lasers': scene({
    captions: ['Edge adds lock crosshairs or half-room', 'Clear the swept half and tracked lines'],
    alt: 'Edge Service Models lock onto random players for High-Powered Laser lines or sweep half the arena twice with High-Caliber Laser. Stay on the safe half and out of tracked line paths.',
    frames: [start, group([28, 22], 10)],
    entities: [
      boss(),
      add('s1', [-46, -24], 'Service'),
      add('s2', [-46, 0], 'Service'),
      add('s3', [-46, 24], 'Service'),
      add('s4', [46, -26], 'Service'),
    ],
    effects: [
      { kind: 'half', at: [0, 0], dir: 270, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: 's4', dir: 225, width: 6, length: 95, resolve: 1, steps: [0, 1] },
    ],
  }),
  'serial-jointed-command-model/systematic-orbs': scene({
    captions: ['Edge orbs, aerial rings, and ground AoEs', 'Weave into open floor clear of orbs'],
    alt: 'Perimeter adds fire slow energy orbs (Systematic Siege), aerial adds drop rings of orbs (Systematic Airstrike), and Energy Bombardment places small circles under players. Move into open spaces.',
    frames: [start, group([0, 24], 10)],
    entities: [
      boss(),
      add('e1', [-46, -16], 'Service'),
      add('e2', [46, 16], 'Service'),
      add('a1', [-20, -20], 'Aerial'),
      add('a2', [20, -20], 'Aerial'),
    ],
    effects: [
      { kind: 'circle', at: [-20, -20], r: 12, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [20, -20], r: 12, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [-28, 10], r: 8, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [28, 16], r: 8, resolve: 1, steps: [0, 1] },
    ],
  }),
  'serial-jointed-command-model/shockwave-ring': scene({
    captions: [
      'Shockwave pushes; point-blank ring starts',
      'Avoid point-blank hit; outer ring shows',
      'Step inward as concentric rings expand',
    ],
    alt: 'Shockwave knocks players back across the arena. Energy Ring fires a point-blank circle around the boss followed by three expanding concentric rings; wait outside the center hit, then step inward.',
    frames: [ring(8, 9, 0), ring(8, 26, 0), ring(8, 10, 0)],
    effects: [
      { kind: 'knockback', at: 'boss', r: 20, tone: 'warn', resolve: 0, steps: [0, 0] },
      { kind: 'circle', at: 'boss', r: 16, resolve: 1, steps: [0, 1] },
      { kind: 'donut', at: 'boss', inner: 17, outer: 46, resolve: 2, steps: [1, 2] },
    ],
  }),

  // ── 2. Hobbes ──
  'hobbes/laser-resistance-test': wide(
    'Laser-Resistance Test: escalating pulses',
    'Laser-Resistance Test hits the entire alliance with multiple consecutive laser pulses, scaling from 3 hits early in the fight up to 6 hits later. Mitigate and heal through every pulse.',
  ),
  'hobbes/ring-laser': scene({
    captions: [
      'Ring Laser contracts from platform edge',
      'Outer ring hits; inner blast telegraphs',
      'Hold exact center or step into fired ring',
    ],
    alt: 'Ring Laser fires contracting rings starting at the platform outer edge. Stand in the exact center or step outward into a ring that just finished exploding.',
    frames: [group([0, 4], 12), group([0, 4], 12), ring(8, 28, 15, [0, 4])],
    entities: [boss([0, -44], 180)],
    effects: [
      { kind: 'donut', at: [0, 4], inner: 20, outer: 48, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [0, 4], r: 19, resolve: 2, steps: [1, 2] },
    ],
  }),
  'hobbes/laser-sight': scene({
    captions: ['Laser Sight marks one player per alliance', 'Line up with your target to share damage'],
    alt: 'Laser Sight targets one player per alliance with a line-up stack marker. Line up between Hobbes and the marked player in your alliance to split the beam.',
    frames: [
      start,
      [[0, -18], [0, -12], [0, -6], [0, 0], [0, 6], [0, 12], [0, 18], [0, 24]],
    ],
    entities: [boss([0, -44], 180)],
    effects: [
      { kind: 'marker', marker: 'line-stack', on: 'd1', resolve: 1, steps: [0, 1] },
      { kind: 'line', from: 'boss', dir: 180, width: 10, length: 90, tone: 'safe', resolve: 1, steps: [1, 1] },
    ],
  }),
  'hobbes/short-range-missile': spreadOut({
    arena: square,
    targets: ['t1', 'h1', 'd1', 'd2'],
    captions: ['Short-Range Missile marks players', 'Spread while watching floor hazards'],
    alt: 'Short-Range Missile marks players with large circle AoEs while each alliance platform hazard fires. Spread out without stepping into your floor hazard.',
    note: `${alliance} Marked count illustrative.`,
  }),
  'hobbes/left-arm-crate': scene({
    captions: [
      'Left Arm drops a proximity crate',
      'Dodge lethal falling cross walls',
      'Split Exploder tethers; no double hits',
    ],
    alt: 'The wall-mounted Left Arm drops a proximity crate whose four walls fall open in a cross pattern and kill anyone underneath. Four Small Exploders then tether to players; avoid taking multiple tethers.',
    frames: [
      start,
      [[-30, -24], [-22, -30], [30, -24], [22, -30], [-30, 30], [-22, 36], [30, 30], [22, 36]],
      [[-30, -24], [-22, -30], [30, -24], [22, -30], [-30, 30], [-22, 36], [30, 30], [22, 36]],
    ],
    entities: [
      boss([0, -44], 180),
      add('crate', [0, 4], 'Crate', [0, 1]),
      add('ex1', [-12, -8], 'Exploder', [2, 2]),
      add('ex2', [12, -8], 'Exploder', [2, 2]),
      add('ex3', [-12, 16], 'Exploder', [2, 2]),
      add('ex4', [12, 16], 'Exploder', [2, 2]),
    ],
    effects: [
      { kind: 'circle', at: [0, 4], r: 22, tone: 'warn', resolve: 0, steps: [0, 0] },
      { kind: 'marker', marker: 'proximity', on: 'crate', steps: [0, 0] },
      { kind: 'line', from: [0, -46], dir: 180, width: 22, length: 96, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [-46, 4], dir: 90, width: 22, length: 96, resolve: 1, steps: [0, 1] },
      { kind: 'tether', from: 'ex1', to: 't1', tone: 'danger', steps: [2, 2] },
      { kind: 'tether', from: 'ex2', to: 'd1', tone: 'danger', steps: [2, 2] },
      { kind: 'tether', from: 'ex3', to: 'd2', tone: 'danger', steps: [2, 2] },
      { kind: 'tether', from: 'ex4', to: 'd3', tone: 'danger', steps: [2, 2] },
    ],
    keyStep: 1,
  }),
  'hobbes/right-arm-and-flamethrowers': scene({
    captions: [
      'Overhead arms rotate across platforms',
      'Right Arm: dodge rotating cones & syringe',
      'Flamethrowers: check rear wall for lanes',
    ],
    alt: 'The Right Arm hovers overhead firing two blade cones and a syringe circle-and-ring AoE before rotating. Wall-mounted flamethrowers ignite behind the platform and fire lingering fire columns across lanes.',
    frames: [
      start,
      group([-24, 24], 10),
      [[-17, -14], [-17, -4], [-17, 6], [-17, 16], [17, -14], [17, -4], [17, 6], [17, 16]],
    ],
    entities: [boss([0, -44], 180)],
    effects: [
      { kind: 'cone', at: [0, 4], dir: 315, angle: 40, r: 42, resolve: 1, steps: [0, 1] },
      { kind: 'cone', at: [0, 4], dir: 135, angle: 40, r: 42, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [20, -14], r: 9, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [-34, 48], dir: 0, width: 14, length: 96, tone: 'fire', resolve: 2, steps: [1, 2] },
      { kind: 'line', from: [0, 48], dir: 0, width: 14, length: 96, tone: 'fire', resolve: 2, steps: [1, 2] },
      { kind: 'line', from: [34, 48], dir: 0, width: 14, length: 96, tone: 'fire', resolve: 2, steps: [1, 2] },
    ],
    keyStep: 1,
  }),
  'hobbes/platform-floors': scene({
    arena: deadlySquare,
    captions: [
      'Each platform has a fixed floor hazard',
      'Dodge first tiles & lethal conveyor edge',
      'Move onto cleared tiles as set alternates',
    ],
    alt: 'Alliance A dodges glowing red grating heads; Alliance B moves against conveyor belts away from lethal platform edges; Alliance C dodges alternating oil vents and non-vent tiles.',
    frames: [
      start,
      [[-4, -16], [4, -16], [-4, 4], [4, 4], [-34, 4], [34, 4], [-4, 24], [4, 24]],
      [[-22, -16], [-18, -8], [22, -16], [18, -8], [-22, 16], [-18, 24], [22, 16], [18, 24]],
    ],
    entities: [boss([0, -44], 180)],
    effects: [
      { kind: 'circle', at: [-20, -12], r: 11, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [20, -12], r: 11, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [-20, 20], r: 11, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [20, 20], r: 11, resolve: 1, steps: [0, 1] },
      { kind: 'arrow', from: [0, 16], to: [0, 32], steps: [0, 1] },
      { kind: 'circle', at: [0, 4], r: 12, resolve: 2, steps: [1, 2] },
    ],
    keyStep: 1,
    note: `${alliance} Illustrates alternating floor tiles and Alliance B's lethal edge; A/B/C hazards differ.`,
  }),

  // ── 3. Warehouse C ──
  'warehouse-c/goliath-exploders': addsAppear({
    arena: square,
    bossAt: [0, -16],
    adds: [
      { id: 'ex1', pos: [-22, 8], label: 'Exploder' },
      { id: 'ex2', pos: [22, 8], label: 'Exploder' },
    ],
    tethers: [['ex1', 'd1'], ['ex2', 'd2']],
    moves: { d1: [-34, 26], d2: [34, 26] },
    captions: ['Medium Exploders tether to players', 'Take tethers away before detonation'],
    alt: 'Medium Exploders tether to players during the Goliath Tank wave and cast Convenient Self-Destruction. Tethered players move away from allies before they detonate.',
    note: `${alliance} Add count and positions illustrative.`,
  }),
  'warehouse-c/flight-unit-bombing': spreadOut({
    arena: square,
    targets: ['t1', 'h1', 'd1', 'd2'],
    captions: ['360-Degree AoE & Ballistic Impact marks', 'Heal raidwide and spread marked circles'],
    alt: 'After the Goliath Tank falls, a hacked Flight Unit uses 360-Degree Bombing Maneuver raidwide damage and Area Bombing Maneuver with Ballistic Impact spread markers.',
    note: `${alliance} Spread targets illustrative.`,
  }),
  'warehouse-c/lightfast-blade': inOrOut({
    shape: 'donut',
    r: 16,
    arena: square,
    captions: ['Flight Unit jumps for Lightfast Blade', 'Stay close to the boss to dodge'],
    alt: 'The Flight Unit repositions via jumps and casts Lightfast Blade. Stay near the boss to avoid being clipped.',
    note: `${alliance} Exact cleave arc unverified; shows closing in near the boss.`,
  }),

  // ── 4. Engels ──
  'engels/marx-smash': scene({
    captions: [
      'One raised arm: move to opposite half',
      'Both arms high: go front and center',
      'Both arms low: go rear then outer sides',
    ],
    alt: 'Marx Smash telegraphs from Engels arms: one raised arm hits that side half; both arms high hit the south half then outer side quarters; both arms low hit the north half then the center strip.',
    frames: [
      group([-24, 6], 11),
      group([0, -20], 9),
      [[-36, 16], [-36, 26], [-32, 34], [-40, 20], [36, 16], [36, 26], [32, 34], [40, 20]],
    ],
    entities: [boss([0, -44], 180)],
    effects: [
      { kind: 'half', at: [0, 0], dir: 90, resolve: 0, steps: [0, 0] },
      { kind: 'half', at: [0, 0], dir: 180, resolve: 1, steps: [1, 1] },
      { kind: 'line', from: [-37, -50], dir: 180, width: 26, length: 100, resolve: 1, steps: [1, 1] },
      { kind: 'line', from: [37, -50], dir: 180, width: 26, length: 100, resolve: 1, steps: [1, 1] },
      { kind: 'half', at: [0, 0], dir: 0, resolve: 2, steps: [2, 2] },
      { kind: 'line', from: [0, -50], dir: 180, width: 46, length: 100, resolve: 2, steps: [2, 2] },
    ],
    keyStep: 1,
  }),
  'engels/precision-guided-missile': scene({
    captions: ['Precision Guided Missile marks all 3 tanks', 'Tanks spread apart and away from raid'],
    alt: 'Precision Guided Missile places red tankbuster AoE markers on all three alliance tanks. Tanks spread away from one another and the alliance.',
    frames: [
      start,
      [[-26, -24], ...group([16, 6], 11).slice(0, 7)],
    ],
    entities: [boss([0, -44], 180)],
    effects: [
      { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: 't1', r: 13, resolve: 1, steps: [0, 1] },
    ],
    note: `${alliance} All three alliance tanks receive AoE markers.`,
  }),
  'engels/diffuse-laser': wide(
    'Diffuse Laser: unavoidable raidwide',
    'Diffuse Laser (and Wide-Angle Diffuse Laser after the adds phase) deals unavoidable damage to the alliance. Mitigate and heal.',
  ),
  'engels/incendiary-and-guided-missile': scene({
    captions: [
      'Drop fire puddles & kite yellow arrows',
      'Leave Burns puddle; keep kiting chase',
      'Keep chasing AoEs clear of the group',
    ],
    alt: 'Incendiary Bombing drops persistent Burns napalm puddles on red-marked players. Guided Missile marks players with yellow trailing arrows to kite chasing AoEs away from the group.',
    frames: [
      [start[0]!, start[1]!, start[2]!, start[3]!, [-34, 18], [34, 18], start[6]!, start[7]!],
      [start[0]!, start[1]!, start[2]!, start[3]!, start[4]!, [36, 0], start[6]!, start[7]!],
      [start[0]!, start[1]!, start[2]!, start[3]!, start[4]!, [36, -18], start[6]!, start[7]!],
    ],
    entities: [boss([0, -44], 180)],
    effects: [
      { kind: 'marker', marker: 'spread', on: 'd1', resolve: 0, steps: [0, 0] },
      { kind: 'marker', marker: 'target', on: 'd2', steps: [0, 2] },
      { kind: 'puddle', at: [-34, 18], r: 11, tone: 'fire', resolve: 1, steps: [1, 2] },
      { kind: 'circle', at: [34, 18], r: 8, resolve: 1, steps: [1, 1] },
      { kind: 'circle', at: [36, 0], r: 8, resolve: 2, steps: [2, 2] },
      { kind: 'arrow', from: [34, 18], to: [36, -14], steps: [1, 2] },
    ],
    keyStep: 1,
  }),
  'engels/energy-barrage-towers': scene({
    captions: [
      'Towers appear as Laser Sight charges',
      'Dodge central Laser Sight to front sides',
      'Soak every visible tower circle',
    ],
    alt: 'Energy Barrage spawns tower circles near Engels front while Laser Sight blasts straight down the middle. Wait on the front sides until Laser Sight fires, then place at least one player in each visible tower circle.',
    frames: [
      start,
      [[-30, -18], [-24, -10], [-30, 0], [-22, 8], [30, -18], [24, -10], [30, 0], [22, 8]],
      [[-28, -22], [-10, -22], [10, -22], [28, -22], [-20, -8], [20, -8], [-2, -8], [2, -8]],
    ],
    entities: [boss([0, -44], 180)],
    effects: [
      { kind: 'line', from: [0, -44], dir: 180, width: 24, length: 100, resolve: 1, steps: [0, 1] },
      { kind: 'tower', at: [-28, -22], r: 6, resolve: 2, steps: [0, 2] },
      { kind: 'tower', at: [-10, -22], r: 6, resolve: 2, steps: [0, 2] },
      { kind: 'tower', at: [10, -22], r: 6, resolve: 2, steps: [0, 2] },
      { kind: 'tower', at: [28, -22], r: 6, resolve: 2, steps: [0, 2] },
      { kind: 'tower', at: [-20, -8], r: 6, resolve: 2, steps: [0, 2] },
      { kind: 'tower', at: [20, -8], r: 6, resolve: 2, steps: [0, 2] },
    ],
    note: `${alliance} Tower count and layout are illustrative.`,
  }),
  'engels/goliath-adds-demolish': scene({
    captions: [
      'Three Goliaths spawn; Engels charges',
      'Kill Goliaths apart; dodge Arm Laser',
      'Demolish Structure: run to south edge',
    ],
    alt: 'Engels becomes untargetable and spawns three Reverse-jointed Goliaths (one per alliance) that must be killed before Charge reaches 100. Afterward, run to the south edge for Demolish Structure.',
    frames: [
      start,
      [[-14, -4], ...group([0, 18], 9).slice(0, 7)],
      [[-28, 40], [-20, 40], [-12, 40], [-4, 40], [4, 40], [12, 40], [20, 40], [28, 40]],
    ],
    entities: [boss([0, -44], 180), add('gol', [0, 0], 'Goliath', [0, 1])],
    effects: [
      { kind: 'cone', at: 'gol', dir: 0, angle: 70, r: 24, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [0, -10], r: 36, tone: 'fire', resolve: 2, steps: [2, 2] },
    ],
  }),
  'engels/marx-activation': scene({
    captions: [
      'Watch east and west walls for Marx saws',
      'Dodge outer quarter sweeps into safe lane',
      'Shift into cleared lane as next saw sweeps',
    ],
    alt: 'Marx Activation summons sawblade units on the east and west walls that sweep across quarters of the platform in three passes from front-to-back or back-to-front. Stay out of their line of sight.',
    frames: [start, group([0, 0], 8), group([0, -24], 8)],
    entities: [
      boss([0, -44], 180),
      add('m1', [-46, -24], 'Marx'),
      add('m2', [46, 24], 'Marx'),
      add('m3', [-46, 0], 'Marx'),
    ],
    effects: [
      { kind: 'line', from: [-50, -24], dir: 90, width: 24, length: 100, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [50, 24], dir: 270, width: 24, length: 100, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [-50, 0], dir: 90, width: 24, length: 100, resolve: 2, steps: [1, 2] },
    ],
  }),
  'engels/marx-crush': scene({
    captions: ['South half burns; move to front center', 'Burn Marx L and R before they meet'],
    alt: 'Incendiary Saturation Bombing covers the entire south half in napalm, forcing players to the front center. Destroy Marx L and Marx R sawblade arms before they crush the center and wipe the raid.',
    frames: [start, group([0, -18], 9)],
    entities: [
      boss([0, -44], 180),
      add('marxL', [[-42, -18], [-24, -18]], 'Marx L'),
      add('marxR', [[42, -18], [24, -18]], 'Marx R'),
    ],
    effects: [{ kind: 'half', at: [0, 4], dir: 180, tone: 'fire', resolve: 0, steps: [0, 1] }],
  }),

  // ── 5. 9S-operated Walking Fortress ──
  '9s-operated-walking-fortress/neutralization': single(
    'Neutralization: tankbuster on main tank',
    'Neutralization strikes the main tank with a heavy single-target tankbuster. Use mitigation and heal afterward.',
  ),
  '9s-operated-walking-fortress/laser-saturation': wide(
    'Laser Saturation: unavoidable raidwide',
    'Laser Saturation deals high unavoidable damage across the alliance. Mitigate and heal.',
  ),
  '9s-operated-walking-fortress/cannons-and-laser-turret': scene({
    captions: [
      'Read Cannons name; dodge frontal laser',
      'Fore-hind Cannons: move to the flanks',
      'Dual-flank Cannons: go front or back',
    ],
    alt: 'Fore-hind Cannons cleave front and back; stand on the sides. Dual-flank Cannons cleave both sides; stand in front or behind. Also watch 9S turn toward a random player for Laser Turret.',
    frames: [
      start,
      [[-28, -6], [-28, 6], [-20, 0], [-36, 0], [28, -6], [28, 6], [20, 0], [36, 0]],
      [[-6, -24], [6, -24], [0, -32], [0, -16], [-6, 24], [6, 24], [0, 32], [0, 16]],
    ],
    entities: [boss([0, 0], 0)],
    effects: [
      { kind: 'cone', at: 'boss', dir: 0, angle: 90, r: 52, resolve: 1, steps: [0, 1] },
      { kind: 'cone', at: 'boss', dir: 180, angle: 90, r: 52, resolve: 1, steps: [0, 1] },
      { kind: 'cone', at: 'boss', dir: 90, angle: 90, r: 52, resolve: 2, steps: [1, 2] },
      { kind: 'cone', at: 'boss', dir: 270, angle: 90, r: 52, resolve: 2, steps: [1, 2] },
    ],
    keyStep: 1,
  }),
  '9s-operated-walking-fortress/ground-to-ground-missile': spreadOut({
    arena: square,
    targets: ['d1', 'd2', 'd3', 'h1'],
    captions: ['Six players marked with spread circles', 'Spread apart and clear ground AoEs'],
    alt: 'Ballistic Impact marks six random players with spread AoEs alongside Ground-To-Ground Missile ground circles. Spread out away from allies and ground telegraphs.',
    note: `${alliance} Marked targets illustrative.`,
  }),
  '9s-operated-walking-fortress/engage-marx-support': scene({
    captions: ['Overhead Marx arms appear (2, later 3)', 'Move into an open quadrant'],
    alt: 'Engage Marx Support summons two (later three) overhead Marx arms that slam down in large circles covering roughly a quarter of the platform each. Move to an uncovered quadrant.',
    frames: [start, group([26, 26], 10)],
    entities: [
      boss([0, 0], 0),
      add('mx1', [-22, -22], 'Marx'),
      add('mx2', [22, -22], 'Marx'),
      add('mx3', [-22, 22], 'Marx'),
    ],
    effects: [
      { kind: 'circle', at: 'mx1', r: 25, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: 'mx2', r: 25, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: 'mx3', r: 25, resolve: 1, steps: [0, 1] },
    ],
  }),
  '9s-operated-walking-fortress/undock-and-anti-personnel': scene({
    captions: [
      '9S undocks; watch edges and 2P',
      'Dodge sweeping third-of-deck bombing lanes',
      'Cross into cleared lane; dodge floor grid',
    ],
    alt: 'Undock sends 9S flying across third-of-the-arena divebomb lanes; watch 2P and the edge, then cross into a cleared lane. Anti-Personnel Missile ignites sequential floor-grid squares.',
    frames: [
      start,
      [[34, -14], [34, -6], [34, 2], [34, 10], [34, 18], [34, 26], [26, 4], [42, 4]],
      [[-34, -14], [-34, -6], [-34, 2], [-34, 10], [-34, 18], [-34, 26], [-26, 4], [-42, 4]],
    ],
    entities: [
      add('fu', [[-16, -46], [-16, -46], [16, -46]], '9S Flight'),
      add('p2', [34, 8], '2P'),
    ],
    effects: [
      { kind: 'line', from: [-33, -50], dir: 180, width: 33, length: 100, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [0, -50], dir: 180, width: 33, length: 100, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [0, -50], dir: 180, width: 33, length: 100, resolve: 2, steps: [1, 2] },
      { kind: 'line', from: [33, -50], dir: 180, width: 33, length: 100, resolve: 2, steps: [1, 2] },
    ],
    keyStep: 1,
  }),
  '9s-operated-walking-fortress/goliath-tank-support': scene({
    captions: [
      'Kill both Goliath Tanks; aim lasers out',
      'Hide behind untethered tank for blast 1',
      'Leave second tank before smaller blast 2',
    ],
    alt: 'Two tethered Goliath Tanks grant 9S Invulnerability; tanks aim tracking Laser Turret markers away from the raid until both fall. 9S then hacks one to detonate roomwide—hide behind the untethered tank, then move clear before the second tank explodes.',
    frames: [start, group([38, -38], 5), group([-6, -6], 10)],
    entities: [
      boss([0, 0], 0),
      add('tankSW', [-28, 28], 'Hacked Tank'),
      add('tankNE', [28, -28], 'Safe Tank'),
    ],
    effects: [
      { kind: 'tether', from: 'tankSW', to: 'boss', steps: [0, 0] },
      { kind: 'tether', from: 'tankNE', to: 'boss', steps: [0, 0] },
      { kind: 'tether', from: 'boss', to: 'tankSW', tone: 'danger', steps: [1, 1] },
      { kind: 'circle', at: 'tankSW', r: 76, tone: 'fire', resolve: 1, steps: [1, 1] },
      { kind: 'circle', at: [38, -38], r: 10, tone: 'safe', steps: [1, 1] },
      { kind: 'circle', at: 'tankNE', r: 22, tone: 'danger', resolve: 2, steps: [2, 2] },
    ],
    keyStep: 1,
  }),
  '9s-operated-walking-fortress/total-annihilation-maneuver': scene({
    captions: [
      'Kill 3 Service Models before Hacking ends',
      'Stack for Shrapnel Impact; dodge Spins',
      'Enter 2P barrier for Total Annihilation',
    ],
    alt: 'While 9S charges Hacking, defeat three Serial-jointed Service Models while stacking for Shrapnel Impact and dodging Spins. Once they fall, enter 2P’s protective barrier bubble to survive Total Annihilation Maneuver.',
    frames: [start, group([0, 6], 5), group([0, 12], 8)],
    entities: [
      add('sm1', [-26, -14], 'Service', [0, 1]),
      add('sm2', [0, -24], 'Service', [0, 1]),
      add('sm3', [26, -14], 'Service', [0, 1]),
      add('p2', [0, 12], '2P', [2, 2]),
    ],
    effects: [
      { kind: 'marker', marker: 'stack', on: 'h1', r: 8, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [0, 12], r: 15, tone: 'safe', steps: [2, 2] },
      { kind: 'donut', at: [0, 12], inner: 16, outer: 85, tone: 'fire', resolve: 2, steps: [2, 2] },
    ],
  }),
};

const guide: Guide = {
  dutyId: 'the-copied-factory',
  difficulty: 'normal',
  sources: [
    {
      title: 'Cactbot — The Copied Factory raidboss timeline',
      url: CB_TL,
      supports: 'Caster and action names, ability IDs, rough phase chronology, alliance platform notes, and add waves (timeline offsets not copied as exact timings).',
      accessed: researchedOn,
    },
    {
      title: 'Cactbot — The Copied Factory raidboss triggers',
      url: CB_TR,
      supports: 'Log triggers verifying action shapes, headmarkers, tethers, SystemLogMessage cues, and official enemy/ability names.',
      accessed: researchedOn,
    },
    {
      title: 'FFXIV Online Community Wiki — The Copied Factory',
      url: CW,
      supports: 'Encounter mechanics, platform-specific hazards, markers, debuffs, add checks, and in-duty dialogue.',
      accessed: researchedOn,
    },
    {
      title: '攻略:ark — The Copied Factory (複製サレタ工場廃墟)',
      url: JP,
      supports: 'Duty metadata (Patch 5.1, Lv80, iLv 435), Hobbes three-platform separation/fixed-floor/rotating-wall overview, and Engels arena/rear-telegraph note.',
      accessed: researchedOn,
    },
    {
      title: 'ARUTORA — The Copied Factory firsthand encounter walkthrough',
      url: AR,
      supports: 'Firsthand screenshots and positioning for Hobbes oil/arms, Engels tower soaks and 9S Hacking.',
      accessed: researchedOn,
    },
    {
      title: 'Eorzea Database — The Copied Factory',
      url: EDB,
      supports: 'Official level, item level, party and alliance metadata.',
      accessed: researchedOn,
    },
  ],
  validation: {
    status: 'approved',
    reviewedBy: 'Ranniery',
    aiAssisted: true,
    patchVerified: null,
    researchedOn,
    notes: 'Draft covering all five audited encounters (4 bosses + Warehouse C interlude). Warehouse C Energy Ring / Laser Turret geometry and Engels timeline-only Radiate Heat remain explicit partial-coverage gaps. Pending independent review.',
  },
  encounters: [
    {
      id: 'serial-jointed-command-model',
      name: 'Serial-jointed Command Model',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview: 'Read Spin cast names for sides vs front/back, dodge edge Service Model lasers and orbs, and prepare for overlapping Shockwave + Energy Ring in late loops.',
      mechanics: [
        {
          id: 'clanging-blow',
          name: 'Clanging Blow',
          tell: 'Boss casts Clanging Blow on the main tank.',
          categories: ['tankbuster'],
          severity: 'moderate',
          summary: false,
          action: 'Mitigate the single-target tankbuster on the main tank.',
          roles: {
            tank: 'Use defensive mitigation for Clanging Blow.',
            healer: 'Heal the main tank after the hit.',
          },
        },
        {
          id: 'forceful-impact',
          name: 'Forceful Impact',
          tell: 'Boss casts Forceful Impact.',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: false,
          action: 'Mitigate and heal the alliance-wide damage.',
        },
        {
          id: 'energy-assault',
          name: 'Energy Assault',
          tell: 'Boss turns toward a random player and winds up Energy Assault.',
          categories: ['cone'],
          severity: 'high',
          summary: true,
          action: 'Move behind the boss to stay out of the lingering frontal cone.',
          consequence: 'Standing in the cone deals sustained heavy damage.',
        },
        {
          id: 'spins',
          name: 'Centrifugal Spin / Sidestriking Spin',
          tell: 'Cast bar names Centrifugal Spin or Sidestriking Spin.',
          categories: ['line', 'cleave'],
          severity: 'high',
          summary: true,
          action: 'Move to the boss sides for Centrifugal Spin, or directly in front or behind for Sidestriking Spin.',
          consequence: 'Getting hit deals heavy damage and knocks you into the air with Stun.',
          details: [
            'Centrifugal Spin fires a rectangle straight through the boss center (front and back).',
            'Sidestriking Spin fires rectangles along both sides parallel to the hitbox.',
          ],
        },
        {
          id: 'systematic-lasers',
          name: 'Systematic Targeting & Suppression',
          tell: 'Untargetable Serial-jointed Service Models spawn on the arena edge with crosshairs or half-arena formations.',
          categories: ['adds', 'line', 'arena'],
          severity: 'high',
          summary: true,
          action: 'Keep moving out of High-Powered Laser crosshairs and stay on the safe half for High-Caliber Laser.',
          details: [
            'Systematic Targeting spawns six edge Service Models that track random players before firing High-Powered Laser lines.',
            'Systematic Suppression spawns edge Service Models that fire two consecutive half-arena High-Caliber Laser sweeps.',
          ],
        },
        {
          id: 'systematic-orbs',
          name: 'Systematic Siege & Airstrike',
          tell: 'Service Models spawn along the edge or grating (Systematic Siege / Airstrike) alongside Energy Bombardment.',
          categories: ['adds', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Weave through open floor away from slow edge orbs, aerial drop rings, and player circles.',
          details: [
            'Systematic Siege sends four edge units firing slow energy balls that dissolve on player impact.',
            'Systematic Airstrike sends eight aerial units along the grating dropping rings of energy balls beneath them.',
            'Energy Bombardment places small ground-targeted circles under eight random players.',
          ],
        },
        {
          id: 'shockwave-ring',
          name: 'Shockwave & Energy Ring',
          tell: 'Shockwave knocks the alliance back; Energy Ring lights a point-blank center circle first.',
          categories: ['knockback', 'donut', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Wait outside the first center blast of Energy Ring, then step inward as the three concentric rings expand.',
          details: [
            'In later phases, Systematic formations overlap with Energy Bombardment, Shockwave, Energy Ring, and boss cleaves.',
          ],
        },
      ],
      phases: [
        {
          id: 'opening',
          name: 'Opening and first formations',
          order: 'variable',
          sequence: [
            { mechanic: 'systematic-orbs' },
            { mechanic: 'clanging-blow' },
            { mechanic: 'forceful-impact' },
            { mechanic: 'energy-assault' },
            { mechanic: 'systematic-lasers' },
            { mechanic: 'spins' },
          ],
        },
        {
          id: 'overlapping',
          name: 'Overlapping formations and Energy Ring',
          order: 'variable',
          sequence: [
            { mechanic: 'systematic-orbs' },
            { mechanic: 'systematic-lasers' },
            { mechanic: 'spins' },
            { mechanic: 'shockwave-ring' },
            { mechanic: 'energy-assault' },
          ],
        },
      ],
    },
    {
      id: 'hobbes',
      name: 'Hobbes',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview: 'Alliances A, B, and C fight on separate platforms with distinct fixed floor hazards while sharing Hobbes core casts and a rotating overhead machine arm.',
      mechanics: [
        {
          id: 'laser-resistance-test',
          name: 'Laser-Resistance Test',
          tell: 'Hobbes casts Laser-Resistance Test.',
          categories: ['raidwide'],
          severity: 'high',
          summary: true,
          action: 'Stay grouped for healing through multiple consecutive raidwide laser pulses.',
          details: [
            'Pulse count escalates over the fight from 3 hits initially to 4, 5, and 6 hits on later casts.',
          ],
          roles: {
            healer: 'Pace heals and mitigation across all 3 to 6 pulses.',
          },
        },
        {
          id: 'ring-laser',
          name: 'Ring Laser',
          tell: 'Contracting ring telegraphs begin at the outer edge of each platform.',
          categories: ['donut', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Stand in the exact center of the platform or step into an outer ring that just exploded.',
        },
        {
          id: 'laser-sight',
          name: 'Laser Sight',
          tell: 'A line-up stack marker targets one random player in each alliance.',
          categories: ['stack', 'line'],
          severity: 'high',
          summary: true,
          action: 'Line up with the marked player in your alliance to share the line stack.',
        },
        {
          id: 'short-range-missile',
          name: 'Short-Range Missile',
          tell: 'Large circle markers appear on players simultaneously with your platform floor hazard.',
          categories: ['spread'],
          severity: 'high',
          summary: true,
          action: 'Spread marked circles apart without stepping into active floor hazards.',
        },
        {
          id: 'left-arm-crate',
          name: 'Left Arm: Crate Drop & Exploders',
          tell: 'System message warns the wall-mounted left arm begins to move; a proximity crate drops.',
          categories: ['proximity', 'arena', 'adds', 'tether'],
          severity: 'lethal',
          summary: true,
          action: 'Move to the corners away from the crate drop and its lethal cross-pattern walls, then avoid taking multiple Small Exploder tethers.',
          consequence: 'Standing under a falling crate side wall is an instant kill; taking multiple Exploder tethers deals extreme damage.',
          details: [
            'Four Small Exploders spawn from the opened crate and tether to nearby players before charging to self-destruct.',
            'Each player should take at most one tether, or a tank can intercept tethers with mitigation (invulnerability optional) while staying clear of the falling walls.',
          ],
          roles: {
            tank: 'Stay clear of the falling crate walls; optionally intercept Small Exploder tethers with mitigation.',
          },
        },
        {
          id: 'right-arm-and-flamethrowers',
          name: 'Right Arm & Wall Flamethrowers',
          tell: 'System message announces the wall-mounted right arm or wall-mounted flamethrowers.',
          categories: ['cone', 'line', 'arena'],
          severity: 'high',
          summary: true,
          action: 'Dodge the Right Arm blade cones and syringe circle-ring as it rotates, or check behind the platform to dodge Flamethrower lanes.',
          details: [
            'The overhead arms rotate clockwise or counter-clockwise between platforms so every alliance sees Right Arm (Variable Combat Test), Flamethrowers (Fire-Resistance Test), and Left Arm.',
            'Wall-mounted flamethrowers ignite nozzles behind your platform and leave lingering fire columns that tick every second.',
          ],
        },
        {
          id: 'platform-floors',
          name: 'Platform Floors (A / B / C)',
          tell: 'System messages warn of frenzied machines beneath (A), conveyor belts (B), or leaking oil (C).',
          categories: ['arena', 'debuff'],
          severity: 'lethal',
          summary: true,
          action: 'Alliance A: dodge red lit heads. Alliance B: move against conveyors away from lethal edges. Alliance C: watch whether vents or non-vents burst first, then swap.',
          consequence: 'Touching Alliance B platform edges during conveyor belts kills instantly; getting hit by Alliance C oil applies a debuff that amplifies subsequent fire damage.',
          details: [
            'Platform floor hazards are fixed per alliance: Electromagnetic Pulse (A), Unwilling Cargo (B), and Oil Well (C).',
            'On Alliance C, starting order between the four orange floor vents and non-vent tiles can vary—read the first set before swapping.',
            'After the initial three wall rotations, floor hazards fire in double pulses overlapping missiles, stacks, Ring Laser, and rotating wall arms.',
          ],
        },
      ],
      phases: [
        {
          id: 'wall-rotations',
          name: 'Initial rotating wall tests',
          order: 'variable',
          sequence: [
            { mechanic: 'laser-resistance-test' },
            { mechanic: 'left-arm-crate' },
            { mechanic: 'right-arm-and-flamethrowers' },
            { mechanic: 'ring-laser' },
            { mechanic: 'laser-sight' },
          ],
        },
        {
          id: 'overlapping-tests',
          name: 'Double floor pulses and escalating lasers',
          order: 'variable',
          sequence: [
            { mechanic: 'platform-floors' },
            { mechanic: 'short-range-missile' },
            { mechanic: 'laser-resistance-test' },
            { mechanic: 'ring-laser' },
            { mechanic: 'laser-sight' },
            { mechanic: 'left-arm-crate' },
            { mechanic: 'right-arm-and-flamethrowers' },
          ],
        },
      ],
    },
    {
      id: 'warehouse-c',
      name: 'Warehouse C (Goliath Tank & Flight Unit)',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview: 'Two-wave sealed interlude before Engels: defeat the Goliath Tank while handling tethered Exploders, then bring down the hacked Flight Unit.',
      mechanics: [
        {
          id: 'goliath-exploders',
          name: 'Goliath Tank & Medium Exploders',
          tell: 'Medium Exploders spawn and tether to players during the Goliath Tank wave.',
          categories: ['adds', 'tether'],
          severity: 'high',
          summary: true,
          action: 'Move tethered Medium Exploders away from allies before Convenient Self-Destruction detonates.',
          details: [
            'Goliath Tank also casts Energy Ring and repeated Laser Turret hits; exact geometry for those two Goliath Tank casts is uncorroborated outside combat logs.',
          ],
        },
        {
          id: 'flight-unit-bombing',
          name: 'Flight Unit: Bombing Maneuvers',
          tell: 'After the Goliath Tank falls, the Flight Unit descends and casts bombing maneuvers with spread headmarkers.',
          categories: ['raidwide', 'spread', 'adds'],
          severity: 'high',
          summary: true,
          action: 'Defeat the Flight Unit to disrupt 9S connection; spread Ballistic Impact circles and heal 360-Degree Bombing Maneuver.',
          uncertain: 'Exact AoE geometry of Area Bombing Maneuver outside the spread headmarkers is not documented in prose guides.',
        },
        {
          id: 'lightfast-blade',
          name: 'Lightfast Blade',
          tell: 'Flight Unit jumps across the room and casts Lightfast Blade.',
          categories: ['cleave', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Stay close to the Flight Unit after its jumps to avoid Lightfast Blade.',
          uncertain: 'Exact cleave arc is inferred from Cactbot proximity cue rather than a prose walkthrough.',
        },
      ],
      phases: [
        {
          id: 'goliath-tank',
          name: 'Goliath Tank wave',
          order: 'variable',
          sequence: [{ mechanic: 'goliath-exploders' }],
        },
        {
          id: 'flight-unit',
          name: 'Hacked Flight Unit wave',
          order: 'variable',
          sequence: [{ mechanic: 'flight-unit-bombing' }, { mechanic: 'lightfast-blade' }],
        },
      ],
    },
    {
      id: 'engels',
      name: 'Engels',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview: 'Watch Engels arms and the deck walls rather than staring only at the floor. Clear both DPS checks (Reverse-jointed Goliaths and Marx L/R) to prevent wipes.',
      mechanics: [
        {
          id: 'marx-smash',
          name: 'Marx Smash',
          tell: 'Engels winds up one arm, raises both arms high, or raises both arms low.',
          categories: ['cleave', 'line'],
          severity: 'high',
          summary: true,
          action: 'One arm: go opposite side. Both high: go front center. Both low: go back, then outer left/right edges.',
          consequence: 'Getting hit deals heavy damage and applies Vulnerability Up.',
          details: [
            'Opening sequence always uses one side arm and then the opposite side.',
            'Both arms high smashes the south half then sweeps the outer east and west quarters.',
            'Both arms low smashes the north half then sweeps down the middle half.',
          ],
        },
        {
          id: 'precision-guided-missile',
          name: 'Precision Guided Missile',
          tell: 'Unique red AoE markers appear on all three alliance tanks.',
          categories: ['tankbuster', 'spread'],
          severity: 'high',
          summary: true,
          action: 'Each alliance tank mitigates and spreads apart from the other tanks and the raid.',
          roles: {
            tank: 'Move away from other tanks and the party while mitigating.',
            healer: 'Top off all three tanks after the triple hit.',
          },
        },
        {
          id: 'diffuse-laser',
          name: 'Diffuse Laser / Wide-Angle Diffuse Laser',
          tell: 'Engels casts Diffuse Laser (or Wide-Angle Diffuse Laser after the adds phase).',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: false,
          action: 'Mitigate and heal the alliance-wide laser damage.',
        },
        {
          id: 'incendiary-and-guided-missile',
          name: 'Incendiary, Guided & Surface Missiles',
          tell: 'Red AoE markers (Incendiary Bombing) or yellow trailing-arrow chase markers (Guided Missile) target one player per alliance.',
          categories: ['puddle', 'aoe', 'spread'],
          severity: 'high',
          summary: true,
          action: 'Drop red fire markers away from the group, kite yellow chasing arrows outward, and dodge Surface Missile ground circles.',
          details: [
            'Incendiary Bombing leaves lingering napalm puddles that inflict Burns.',
            'Guided Missile leaves sequential Vulnerability Up impacts along its chase path.',
            'In Phase 2, Area Bombardment fires these missile mechanics back-to-back near the end of Marx Thrust.',
          ],
        },
        {
          id: 'energy-barrage-towers',
          name: 'Energy Barrage & Laser Sight',
          tell: 'Tower circles appear inside Engels front hitbox as Engels charges a central head beam.',
          categories: ['tower', 'line'],
          severity: 'high',
          summary: true,
          action: 'Wait on the front sides until Laser Sight fires down the center, then put at least one player inside every visible tower circle.',
          consequence: 'Any missed tower triggers Energy Blast damage across the alliance.',
        },
        {
          id: 'goliath-adds-demolish',
          name: 'Reverse-jointed Goliaths & Demolish Structure',
          tell: 'Engels becomes untargetable, starts filling a Charge gauge, and spawns three Reverse-jointed Goliaths.',
          categories: ['adds', 'enrage', 'arena'],
          severity: 'lethal',
          summary: true,
          action: 'Each alliance tanks and burns one Goliath apart from the others (ignore Small Bipeds); after Wide-Angle Diffuse Laser, run to the south edge for Demolish Structure.',
          consequence: 'Failing to defeat the Goliaths before Charge reaches 100 wipes the alliance; staying near the center for Demolish Structure is fatal.',
          details: [
            '2P destroys the Small Bipeds automatically.',
            'After the Goliaths die and Wide-Angle Diffuse Laser resolves, Engels destroys the Forward Deck from beneath and drops the alliance onto the second platform.',
          ],
          roles: {
            tank: 'Pick up one Reverse-jointed Goliath per alliance and point Arm Laser away from others.',
          },
        },
        {
          id: 'marx-activation',
          name: 'Marx Activation (Wall Saws)',
          tell: 'Marx sawblade units appear along the east and west walls.',
          categories: ['line', 'arena'],
          severity: 'high',
          summary: true,
          action: 'Check the east and west walls and stay out of each Marx saw quarter-arena sweep across three passes.',
          details: [
            'Marx units sweep quarters of the platform from front-to-back or back-to-front, inflicting heavy damage and Vulnerability Up.',
            'After Marx Crush, Engels loops Phase 2 mechanics back into Marx Activation.',
          ],
        },
        {
          id: 'marx-crush',
          name: 'Incendiary Saturation & Marx Crush',
          tell: 'Engels blankets the south half in fire and sends Marx L and Marx R sawblades inward from both sides.',
          categories: ['adds', 'enrage', 'puddle'],
          severity: 'lethal',
          summary: true,
          action: 'Move to the front center clear of the burning south half and destroy both Marx L and Marx R before they meet.',
          consequence: 'If Marx L and Marx R reach the center before being destroyed, Crushing Wheel wipes the alliance.',
          details: [
            'Marx L and Marx R do not need tanking—focus all DPS on breaking both arms.',
          ],
        },
      ],
      phases: [
        {
          id: 'phase-1',
          name: 'Phase 1 (Forward Deck)',
          order: 'variable',
          sequence: [
            { mechanic: 'marx-smash' },
            { mechanic: 'precision-guided-missile' },
            { mechanic: 'incendiary-and-guided-missile' },
            { mechanic: 'diffuse-laser' },
            { mechanic: 'energy-barrage-towers' },
          ],
        },
        {
          id: 'adds-and-breach',
          name: 'Adds phase and platform breach',
          order: 'fixed',
          sequence: [
            { mechanic: 'goliath-adds-demolish' },
            { mechanic: 'diffuse-laser' },
          ],
        },
        {
          id: 'phase-2',
          name: 'Phase 2 (Marx saws and Crush)',
          order: 'variable',
          sequence: [
            { mechanic: 'marx-activation' },
            { mechanic: 'incendiary-and-guided-missile' },
            { mechanic: 'diffuse-laser' },
            { mechanic: 'marx-smash' },
            { mechanic: 'marx-crush' },
            { mechanic: 'energy-barrage-towers' },
          ],
        },
      ],
    },
    {
      id: '9s-operated-walking-fortress',
      name: '9S-operated Walking Fortress',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview: 'Read cannon cast names and watch overhead for Marx arms and Flight Unit divebombs. Hide behind the untethered tank wreckage for Hack Goliath Tank, and burn the three Service Models before Hacking finishes to shelter in 2P barrier.',
      mechanics: [
        {
          id: 'neutralization',
          name: 'Neutralization',
          tell: '9S casts Neutralization on the main tank.',
          categories: ['tankbuster'],
          severity: 'moderate',
          summary: false,
          action: 'Mitigate the tankbuster on the main tank.',
        },
        {
          id: 'laser-saturation',
          name: 'Laser Saturation',
          tell: '9S casts Laser Saturation.',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: false,
          action: 'Mitigate and heal the alliance-wide damage.',
        },
        {
          id: 'cannons-and-laser-turret',
          name: 'Cannons & Laser Turret',
          tell: 'Cast bar reads Fore-hind Cannons or Dual-flank Cannons, or 9S turns to fire Laser Turret.',
          categories: ['cone', 'line'],
          severity: 'high',
          summary: true,
          action: 'Go to the sides for Fore-hind Cannons, front or back for Dual-flank Cannons, and out of front line for Laser Turret.',
        },
        {
          id: 'ground-to-ground-missile',
          name: 'Ground-To-Ground Missile / Ballistic Impact',
          tell: 'Six random players receive spread AoE markers alongside ground telegraphs.',
          categories: ['spread', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Spread marked players apart and move out of ground circles.',
        },
        {
          id: 'engage-marx-support',
          name: 'Engage Marx Support',
          tell: '9S casts Engage Marx Support and giant Marx arms hang above quadrants.',
          categories: ['aoe', 'arena'],
          severity: 'high',
          summary: true,
          action: 'Look up for the Marx arms (two early, three in the final phase) and stand in an uncovered quadrant.',
        },
        {
          id: 'undock-and-anti-personnel',
          name: 'Undock (Bombing Run) & Anti-Personnel Missile',
          tell: '9S undocks into his Flight Unit or red floor-grid tiles light up in sequence.',
          categories: ['line', 'arena', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Watch 2P and the arena edge to dodge third-of-deck bombing passes, crossing into cleared lanes; step out of sequential floor-grid tiles.',
          details: [
            'Anti-Personnel Missile lights red grid squares in checkerboard, X-shape, O-shape, outer edge, or inner lane patterns (2 to 3 waves).',
            'In the final phase, the second Undock overlaps with Anti-Personnel Missile and faster Marx Support + Cannons combinations.',
          ],
        },
        {
          id: 'goliath-tank-support',
          name: 'Goliath Tank Support & Hack Self-Destruct',
          tell: 'Two Goliath Tanks spawn in the SW and NE corners tethered to 9S; later 9S hacks one fallen tank.',
          categories: ['adds', 'tankbuster', 'arena'],
          severity: 'lethal',
          summary: true,
          action: 'Kill both Invulnerability-tethered tanks while tanks aim tracking Laser Turret crosshairs out; then hide behind the untethered tank before moving clear of the second blast.',
          consequence: 'Convenient Self-Destruction from the hacked tank is lethal across the room unless line-of-sight is blocked by the other tank.',
          details: [
            'After the first hacked tank explodes roomwide, move away from the second tank before its smaller explosion resolves.',
          ],
          roles: {
            tank: 'Pick up the SW and NE Goliath Tanks and aim the undodgeable red crosshair Laser Turret away from allies.',
          },
        },
        {
          id: 'total-annihilation-maneuver',
          name: 'Hacking Adds & Total Annihilation Maneuver',
          tell: '9S becomes untargetable, starts a Hacking gauge, and spawns three Serial-jointed Service Models.',
          categories: ['adds', 'stack', 'enrage'],
          severity: 'lethal',
          summary: true,
          action: 'Defeat all three Service Models while stacking for Shrapnel Impact and dodging Spins; then enter 2P’s barrier bubble.',
          consequence: 'Allowing Hacking to finish wipes the alliance; standing outside 2P’s bubble during Total Annihilation Maneuver is lethal.',
          details: [
            'The three Service Models use Clanging Blow tankbusters and Centrifugal / Sidestriking Spins.',
          ],
          roles: {
            tank: 'Pick up the Service Models and mitigate Clanging Blow.',
          },
        },
      ],
      phases: [
        {
          id: 'opening',
          name: 'Opening and first Undock',
          order: 'variable',
          sequence: [
            { mechanic: 'neutralization' },
            { mechanic: 'laser-saturation' },
            { mechanic: 'cannons-and-laser-turret' },
            { mechanic: 'ground-to-ground-missile' },
            { mechanic: 'engage-marx-support' },
            { mechanic: 'undock-and-anti-personnel' },
          ],
        },
        {
          id: 'goliath-tanks',
          name: 'Goliath Tank support and hack',
          order: 'fixed',
          sequence: [
            { mechanic: 'goliath-tank-support' },
            { mechanic: 'cannons-and-laser-turret' },
            { mechanic: 'laser-saturation' },
            { mechanic: 'neutralization' },
          ],
        },
        {
          id: 'hacking-adds',
          name: 'Hacking and Total Annihilation Maneuver',
          order: 'fixed',
          sequence: [{ mechanic: 'total-annihilation-maneuver' }],
        },
        {
          id: 'final-loop',
          name: 'Final phase overlaps and loop',
          order: 'variable',
          sequence: [
            { mechanic: 'neutralization' },
            { mechanic: 'ground-to-ground-missile' },
            { mechanic: 'cannons-and-laser-turret' },
            { mechanic: 'undock-and-anti-personnel' },
            { mechanic: 'engage-marx-support' },
            { mechanic: 'laser-saturation' },
          ],
        },
      ],
    },
  ],
};

export const theCopiedFactory = withVisuals(guide, visuals);
