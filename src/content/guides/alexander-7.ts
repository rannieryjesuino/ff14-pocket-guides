import {
  FULL_PARTY,
  players,
  raidwide,
  tankbuster,
} from '../../diagram/templates';
import type { DiagramDef } from '../../diagram/types';
import type { Guide, Mechanic } from '../types';
import { withTips, withVisuals } from './shared';

const ACCESSED = '2026-12-03';

const CW_SRC = {
  title: 'Console Games Wiki — Alexander - The Arm of the Son',
  url: 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Arm_of_the_Son',
  supports:
    'Normal-mode (iLvl 200, Patch 3.2) objectives, floor spikes, Quickthinx Allthoughts casts, four sequential corner cages, Panzer/Sturm Dolls, Shanoa & True Heart, Weight of the World, and low-DPS tethered Bomb.',
  accessed: ACCESSED,
};

const AK_SRC = {
  title: 'Akurōsia — Alexander - The Arm of the Son combat data',
  url: 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-arm-of-the-son.html',
  supports:
    'Normal-mode action IDs (15BD–15C2, 15EC–15F0, EED, 16B4–16B8, 16D3–16D4), boss add roster (Lumbertype Magitek Vangob G-III, Padlock, Panzer Doll, Sturm Doll, Shanoa, True Heart, Weight of the World), and status IDs/durations.',
  accessed: ACCESSED,
};

const FF_SRC = {
  title: 'FF14 Online Wiki JP — 機工城アレキサンダー：律動編 (3層)',
  url: 'https://ff14wiki.info/?%E6%A9%9F%E5%B7%A5%E5%9F%8E%E3%82%A2%E3%83%AC%E3%82%AD%E3%82%B5%E3%83%B3%E3%83%80%E3%83%BC%EF%BC%9A%E5%BE%8B%E5%8B%95%E7%B7%A8',
  supports:
    'Cross-check of Normal-mode sequential Red/Purple/White/Green cage order, Lumbertype Magitek Vangob G-III in the white cage, Panzer Doll priority over Sturm Doll, True Heart stun vulnerability, and late-phase tethered Bombs.',
  accessed: ACCESSED,
};

const XIV_SRC = {
  title: 'XIVAPI v2 — Action sheet (Midas A7 Normal)',
  url: 'https://v2.xivapi.com/api/sheet/Action?rows=3821,5566,5567,5568,5569,5570,5612,5613,5614,5615,5616,5811,5812,5813,5814,5815,5816,5843,5844&fields=Name,Cast100ms,EffectRange,XAxisModifier,CastType,Unknown15',
  supports:
    'Exact English action spellings, cast times, effect ranges, and line widths for Normal-mode actions (Zoomdoom through Perfect Landing, Undying Affection, Corporal Punishment, Sizzlebeam, Sizzlespark, Uplander Doom, Explosion, Cermet Drill, Panzerfaust, Kugelblitz, and Self-detonate).',
  accessed: ACCESSED,
};

const XIV_STATUS_SRC = {
  title: 'XIVAPI v2 — Status sheet (Midas A7 Normal debuffs)',
  url: 'https://v2.xivapi.com/api/sheet/Status?rows=149,285,482,487,624,643,657,666,677,938,1010,1012,1042,1049,1051,1054&fields=Name,CanDispel,MaxStacks,Description',
  supports:
    'Exact debuff descriptions, stack caps, and CanDispel (Esuna) flags for Flesh Wound, Vulnerability Up, Physical Vulnerability Up, Electrocution, Bleeding, Fetters, Prey, Direct Attack, Pyretic, Throttle, Frostbite, Deep Freeze, Concentrated Poison, Paralysis, and High Wire.',
  accessed: ACCESSED,
};

const SQUARE = { shape: 'square' as const };

// ─────────────────────────── Diagrams ───────────────────────────

const uplanderDoom = tankbuster({
  arena: SQUARE,
  caption: 'Uplander Doom: multi-hit tankbuster; swap on high stacks',
  alt: 'Uplander Doom strikes the main tank with multiple physical hits and stacks Physical Vulnerability Up. Mitigate heavily or have the off-tank provoke at high stacks.',
});

const panzerSturmDolls: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Panzer & Sturm Dolls spawn on the central platform', duration: 1900 },
    { caption: 'OT grabs Dolls; DPS burn Panzer first before Self-detonate', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -18], facing: 0 },
    { kind: 'add', id: 'panzer', pos: [[-12, 0], [16, -2]], label: 'Panzer', size: 3.8 },
    { kind: 'add', id: 'sturm', pos: [[12, 0], [26, 8]], label: 'Sturm', size: 3.4 },
    ...players(FULL_PARTY, {
      t1: [[0, -32], [0, -32]],
      t2: [[-18, -10], [22, -12]],
      h1: [[-16, 16], [-14, 16]],
      h2: [[0, 24], [-4, 22]],
      d1: [[-6, 10], [6, -2]],
      d2: [[6, 10], [8, 6]],
      d3: [[-10, 22], [2, 10]],
      d4: [[14, 20], [-2, 18]],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'panzer', r: 5, tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: 'sturm', r: 5, tone: 'warn', steps: [0, 0] },
    { kind: 'marker', marker: 'target', on: 'panzer', steps: [1, 1] },
    { kind: 'arrow', from: [-16, -8], to: [18, -10], steps: [0, 1] },
  ],
  alt: 'Panzer Doll and Sturm Doll spawn on the central platform during cage phases. The off-tank picks them up while DPS focus the Panzer Doll first and kill both before Self-detonate wipes the party.',
  keyStep: 1,
};

const redCage: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Red Cage: prisoner gets Pyretic; Padlock spawns outside', duration: 1900 },
    { caption: 'Prisoner stands completely still while allies kill Padlock', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [12, 0], facing: 90 },
    { kind: 'add', id: 'padlock', pos: [-16, -24], label: 'Padlock', size: 3.8 },
    ...players(FULL_PARTY, {
      t1: [[26, 0], [26, 0]],
      t2: [[4, 14], [-26, -14]],
      h1: [[-4, 18], [-4, 14]],
      h2: [[14, 18], [10, 14]],
      d1: [[-4, 6], [-14, -12]],
      d2: [[4, -10], [-6, -24]],
      d3: [[-32, -32], [-32, -32]],
      d4: [[14, -14], [-12, -34]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [-32, -32], r: 11, tone: 'fire' },
    { kind: 'marker', marker: 'target', on: 'padlock', steps: [1, 1] },
  ],
  alt: 'In the Red Cage, the trapped player receives Pyretic and must stop all movement and actions while teammates outside destroy the Padlock add to open the cage.',
  keyStep: 1,
  note: 'Corner cage position illustrative; prisoner cannot be healed from outside.',
};

const purpleCage: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Purple Cage: prisoner gets Throttle; Alarum spawns inside', duration: 1900 },
    { caption: 'Prisoner burns Alarum alone before Throttle expires', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [-12, 0], facing: -90 },
    { kind: 'add', id: 'alarum', pos: [35, -27], label: 'Alarum', size: 3.4 },
    ...players(FULL_PARTY, {
      t1: [[-26, 0], [-26, 0]],
      t2: [[-4, 14], [-4, 14]],
      h1: [[-16, 20], [-16, 20]],
      h2: [[8, 18], [8, 18]],
      d1: [[-2, -12], [-2, -12]],
      d2: [[4, 0], [4, 0]],
      d3: [[-6, 28], [-6, 28]],
      d4: [[26, -34], [28, -32]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [31, -31], r: 13, tone: 'poison' },
    { kind: 'marker', marker: 'doom', on: 'd4', steps: [0, 1] },
    { kind: 'marker', marker: 'target', on: 'alarum', steps: [1, 1] },
  ],
  alt: 'In the Purple Cage, the trapped player receives a Throttle Doom timer and must defeat the Alarum add inside the cage before the debuff expires, while the rest of the party continues fighting Quickthinx.',
  keyStep: 1,
  note: 'Often skipped by high party DPS. Corner cage position illustrative.',
};

const whiteCage: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'White Cage: OT faces Vangob; cage walls inflict Deep Freeze', duration: 1900 },
    { caption: 'Dodge Cermet Drill & knockback without touching cage walls', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [12, -10], facing: 45 },
    { kind: 'add', id: 'vangob', pos: [-35, 33], label: 'Vangob', size: 3.6 },
    ...players(FULL_PARTY, {
      t1: [[22, -20], [22, -20]],
      t2: [[-24, 28], [-28, 20]],
      h1: [[-2, -22], [-2, -22]],
      h2: [[24, 4], [24, 4]],
      d1: [[0, -6], [0, -6]],
      d2: [[10, 6], [10, 6]],
      d3: [[-6, 6], [-6, 6]],
      d4: [[18, -4], [18, -4]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [-30, 30], r: 14, tone: 'ice' },
    { kind: 'line', from: 'vangob', dir: 66, width: 5, length: 14, resolve: 1 },
    { kind: 'arrow', from: [-24, 28], to: [-28, 21], steps: [0, 1] },
  ],
  alt: 'In the White Cage, the off-tank takes Frostbite damage while fighting a Lumbertype Magitek Vangob G-III. Dodge Cermet Drill and position away from the walls so its knockback does not push you into a Deep Freeze wall.',
  keyStep: 1,
  note: 'Corner cage position illustrative; keep room behind you for knockback.',
};

const greenCage: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Green Cage: gas vent opens inside the trapped healer’s cage', duration: 1900 },
    { caption: 'Healer plugs the vent & self-heals to spare the raid outside', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [-10, -10], facing: -45 },
    ...players(FULL_PARTY, {
      t1: [[-20, -20], [-20, -20]],
      t2: [[-2, -24], [-2, -24]],
      h1: [[-22, 4], [-22, 4]],
      h2: [[26, 26], [34, 34]],
      d1: [[2, -8], [2, -8]],
      d2: [[-8, 6], [-8, 6]],
      d3: [[-20, 16], [-20, 16]],
      d4: [[4, 8], [4, 8]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [32, 32], r: 12, tone: 'safe' },
    { kind: 'puddle', at: [34, 34], r: 4.5, tone: 'poison' },
    { kind: 'arrow', from: [26, 26], to: [33, 33], steps: [0, 1] },
  ],
  alt: 'In the Green Cage, a gas vent emits Concentrated Poison. The trapped healer stands directly on the vent and self-heals until freed; leaving the vent uncovered inflicts Concentrated Poison on the whole party outside.',
  keyStep: 1,
  note: 'Corner cage position illustrative; vent looks like a floor grate.',
};

const weightOfTheWorld: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Weight of the World: steel ball drops and rolls across room', duration: 1900 },
    { caption: 'Steer clear of the rolling ball’s path to avoid knockback', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -16], facing: 0 },
    { kind: 'add', id: 'ball', pos: [[-36, 6], [36, 6]], label: 'Steel Ball', size: 4.5 },
    ...players(FULL_PARTY, {
      t1: [[0, -32], [0, -32]],
      t2: [[14, -18], [14, -18]],
      h1: [[-16, 4], [-16, -12]],
      h2: [[16, 10], [16, 26]],
      d1: [[-8, 12], [-8, 26]],
      d2: [[6, 2], [12, -6]],
      d3: [[-20, 22], [-20, 24]],
      d4: [[24, 2], [24, 24]],
    }),
  ],
  effects: [
    { kind: 'line', from: [-44, 6], dir: 90, width: 14, length: 88, resolve: 1 },
    { kind: 'arrow', from: [-30, 6], to: [30, 6], steps: [0, 1] },
  ],
  alt: 'During retracted-spike phases, an untargetable Weight of the World steel ball drops and rolls across the arena. Step out of its path to avoid 9,999 damage and a knockback.',
  keyStep: 1,
  note: 'Ball drop location and rolling direction illustrative.',
};

const zoomdoom: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Zoomdoom: Prey marks a player; boss rushes to grab them', duration: 1900 },
    { caption: 'Allies stay >6y clear so only the Prey target is jailed', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [[0, -10], [0, 22]], facing: [180, 180] },
    ...players(FULL_PARTY, {
      t1: [[0, -26], [0, -26]],
      t2: [[14, -18], [14, -18]],
      h1: [[-16, 10], [-26, 2]],
      h2: [[16, 10], [26, 2]],
      d1: [[0, 22], [0, 24]],
      d2: [[-8, 18], [-22, 18]],
      d3: [[8, 18], [22, 18]],
      d4: [[0, 10], [-14, -4]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'target', on: 'd1', steps: [0, 1], resolve: 1 },
    { kind: 'circle', at: 'd1', r: 10, tone: 'warn', steps: [0, 1] },
    { kind: 'arrow', from: [0, -10], to: [0, 14], steps: [0, 1] },
  ],
  alt: 'Zoomdoom marks one player with Prey. Quickthinx rushes to stun and grab anyone within 6y (Flashthoom and Gobbie Grab) before throwing them into a corner cage (Gobbie Lob). Allies must stay clear of the marked player.',
  keyStep: 1,
};

const shanoaTrueHeart: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Undying Affection: Shanoa spawns True Heart toward boss', duration: 1900 },
    { caption: 'MT pulls Quickthinx away; DPS stun and kill True Heart', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [[0, 0], [0, -24]], facing: 0 },
    { kind: 'add', id: 'shanoa', pos: [[24, 24], [24, 24]], label: 'Shanoa', size: 3.2 },
    { kind: 'add', id: 'heart', pos: [[14, 18], [10, 12]], label: 'True Heart', size: 3.8 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -38]],
      t2: [[-14, -8], [-14, -22]],
      h1: [[-22, 10], [-22, 6]],
      h2: [[-10, 22], [-10, 20]],
      d1: [[-4, 12], [2, 12]],
      d2: [[6, 8], [10, 2]],
      d3: [[4, 24], [14, 22]],
      d4: [[20, 4], [20, 12]],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'heart', to: 'boss', tone: 'danger', steps: [0, 1] },
    { kind: 'marker', marker: 'target', on: 'heart', steps: [1, 1] },
    { kind: 'arrow', from: [0, -14], to: [0, -34], steps: [0, 1] },
  ],
  alt: 'When floor spikes retract, Shanoa casts Undying Affection to spawn a True Heart that moves toward Quickthinx. The main tank pulls Quickthinx away while DPS stun and burst True Heart before it heals the boss and stacks High Wire.',
  keyStep: 1,
};

const floorSpikes: DiagramDef = {
  arena: { shape: 'square', grid: true },
  steps: [
    { caption: 'Floor spikes stay raised, inflicting Flesh Wound & Vuln. Up', duration: 2000 },
    { caption: 'Spikes retract briefly during Shanoa & Weight of the World', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -14]],
      t2: [[14, -6], [14, -6]],
      h1: [[-12, 10], [-14, 12]],
      h2: [[12, 10], [14, 12]],
      d1: [[-26, 0], [-28, -22]],
      d2: [[26, 0], [28, -22]],
      d3: [[-8, 24], [-10, 26]],
      d4: [[8, 24], [10, 26]],
    }),
  ],
  effects: [
    { kind: 'cell', cell: [0, 0], tone: 'danger', steps: [0, 0], resolve: 0 },
    { kind: 'cell', cell: [2, 0], tone: 'danger', steps: [0, 0], resolve: 0 },
    { kind: 'cell', cell: [0, 2], tone: 'danger', steps: [0, 0], resolve: 0 },
    { kind: 'cell', cell: [2, 2], tone: 'danger', steps: [0, 0], resolve: 0 },
  ],
  alt: 'Electrocution gallery floor spikes stay raised for most of the fight, inflicting Flesh Wound and Vulnerability Up on anyone standing on them. Fight on the safe non-spiked panels until the spikes retract temporarily for Shanoa and Weight of the World.',
  keyStep: 0,
  note: 'Spike panel layout illustrative of raised vs safe floor zones.',
};

const kugelblitz: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Kugelblitz: Sturm Doll begins 4.0s stunnable cast', duration: 1900 },
    { caption: 'Tank or melee stuns Sturm Doll immediately to cancel cast', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -18], facing: 0 },
    { kind: 'add', id: 'sturm', pos: [20, 4], label: 'Sturm Doll', size: 3.6 },
    ...players(FULL_PARTY, {
      t1: [[0, -32], [0, -32]],
      t2: [[26, -6], [22, -4]],
      h1: [[-16, 12], [-16, 12]],
      h2: [[0, 22], [0, 22]],
      d1: [[8, 6], [12, 4]],
      d2: [[-8, 6], [-8, 6]],
      d3: [[-12, 22], [-12, 22]],
      d4: [[14, 22], [14, 22]],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'sturm', r: 10, tone: 'warn', steps: [0, 0] },
    { kind: 'marker', marker: 'target', on: 'sturm', steps: [0, 1] },
    { kind: 'tether', from: 't2', to: 'sturm', tone: 'safe', steps: [1, 1] },
    { kind: 'arrow', from: [26, -6], to: [22, -2], steps: [0, 1] },
  ],
  alt: 'Sturm Doll casts Kugelblitz (4.0s, stunnable), which would deal raidwide damage and inflict Paralysis and Bleeding. A tank or melee DPS interrupts it immediately with Stun.',
  keyStep: 1,
};

const sizzlebeam: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Sizzlebeam: purple headmarker aims 60y × 6y line at player', duration: 1900 },
    { caption: 'Marked player moves aside and allies stay out of the beam', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -14]],
      t2: [[14, -8], [14, -8]],
      h1: [[-20, 8], [-20, 8]],
      h2: [[20, 8], [20, 8]],
      d1: [[-12, 16], [-14, 16]],
      d2: [[12, 16], [14, 16]],
      d3: [[0, 24], [14, 28]],
      d4: [[-14, 28], [-14, 28]],
    }),
  ],
  effects: [
    { kind: 'line', from: 'boss', dir: 180, width: 7, length: 50, resolve: 1 },
    { kind: 'marker', marker: 'target', on: 'd3', steps: [0, 0] },
    { kind: 'arrow', from: [0, 24], to: [12, 27], steps: [0, 1] },
  ],
  alt: 'Quickthinx marks a random player with a purple headmarker and turns to fire Sizzlebeam, a 60y by 6y line AoE inflicting Electrocution. The marked player moves clear and teammates step out of the beam.',
  keyStep: 1,
};

const corporalPunishment: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Corporal Punishment: yellow 8y circles appear (no castbar)', duration: 1900 },
    { caption: 'Step out of yellow circles to avoid MP drain & Bleeding', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -14]],
      t2: [[14, -8], [14, -8]],
      h1: [[-20, 12], [-34, 12]],
      h2: [[12, 24], [12, 24]],
      d1: [[0, 22], [0, 36]],
      d2: [[-12, 24], [-12, 24]],
      d3: [[20, 12], [34, 12]],
      d4: [[-14, -8], [-14, -8]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [-20, 12], r: 8, tone: 'warn', resolve: 1 },
    { kind: 'circle', at: [0, 22], r: 8, tone: 'warn', resolve: 1 },
    { kind: 'circle', at: [20, 12], r: 8, tone: 'warn', resolve: 1 },
    { kind: 'arrow', from: [-20, 12], to: [-31, 12], steps: [0, 1] },
    { kind: 'arrow', from: [0, 22], to: [0, 33], steps: [0, 1] },
    { kind: 'arrow', from: [20, 12], to: [31, 12], steps: [0, 1] },
  ],
  alt: 'Corporal Punishment places yellow 8y ground circles without a visible boss castbar. Step out of every yellow telegraph immediately to avoid losing 1,500 MP and gaining stacking Bleeding.',
  keyStep: 1,
  note: 'Circle count and placements illustrative; watch floor telegraphs.',
};

const tetheredBomb: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Bomb drops and tethers to a player during low-DPS phase', duration: 1900 },
    { caption: 'Tethered player kites the Bomb into an empty corner', duration: 2200 },
    { caption: 'Kiter steps clear as Explosion (12y) detonates safely', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -14], facing: 0 },
    { kind: 'add', id: 'bomb', pos: [[0, 12], [32, 32], [32, 32]], label: 'Bomb', size: 3.6 },
    ...players(FULL_PARTY, {
      t1: [[0, -28], [0, -28], [0, -28]],
      t2: [[14, -18], [14, -18], [14, -18]],
      h1: [[-18, 0], [-18, 0], [-18, 0]],
      h2: [[-6, 8], [-6, 8], [-6, 8]],
      d1: [[-18, 16], [-18, 16], [-18, 16]],
      d2: [[10, 16], [36, 36], [16, 24]],
      d3: [[-26, -8], [-26, -8], [-26, -8]],
      d4: [[16, -4], [16, -4], [16, -4]],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'bomb', to: 'd2', tone: 'danger', steps: [0, 1] },
    { kind: 'arrow', from: [10, 16], to: [32, 32], steps: [0, 1] },
    { kind: 'circle', at: [32, 32], r: 12, tone: 'danger', steps: [1, 2], resolve: 2 },
  ],
  alt: 'If party DPS is low, a Bomb drops and tethers to a player, chasing them before detonating with a 12y Explosion. The tethered player drags the Bomb into an empty corner and steps clear before it explodes.',
  keyStep: 2,
  note: 'Often skipped by high DPS; some JP guides report up to 5 tethered Bombs late.',
};

const sizzlespark = raidwide({
  arena: SQUARE,
  caption: 'Sizzlespark: 4.0s unavoidable raidwide magic AoE; heal up',
  alt: 'Sizzlespark is an unavoidable raidwide magic attack from Quickthinx. Mitigate and heal the party through it.',
});

// ─────────────────────────── Mechanics ───────────────────────────

const mechanics: Mechanic[] = [
  {
    id: 'uplander-doom',
    name: 'Uplander Doom',
    tell: 'Multi-hit physical tankbuster (instant / 2.0s variation) on the main tank',
    categories: ['tankbuster', 'debuff'],
    severity: 'lethal',
    action: 'Use strong mitigation on each Uplander Doom and tank-swap when Physical Vulnerability Up stacks climb.',
    consequence: 'Deals escalating multi-hit physical damage (4+ hits, increasing over the fight) and stacks un-Esunable Physical Vulnerability Up (20s).',
    summary: true,
  },
  {
    id: 'panzer-sturm-dolls',
    name: 'Panzer Doll & Sturm Doll (Self-detonate)',
    tell: 'Panzer Doll and Sturm Doll spawn on the central platform during cage phases',
    categories: ['adds', 'raidwide'],
    severity: 'lethal',
    action: 'Off-tank picks up both Dolls while DPS burn Panzer Doll first and finish both quickly.',
    consequence: 'Leaving a Doll alive too long triggers Self-detonate (100y AoE) for massive or lethal raidwide damage.',
    details: [
      'Panzer Doll uses Panzerfaust and is typically prioritized first; Sturm Doll casts stunnable Kugelblitz.',
    ],
    summary: true,
  },
  {
    id: 'red-cage',
    name: 'Red Cage (Pyretic & Padlock)',
    tell: 'Prey target (usually a DPS) is thrown into the red corner cage with Pyretic',
    categories: ['adds', 'debuff'],
    severity: 'lethal',
    action: 'Prisoner stands completely still and stops all actions; outside teammates destroy the Padlock add.',
    consequence: 'Moving or acting under un-Esunable Pyretic deals heavy fire damage per action and quickly kills the prisoner.',
    details: [
      'Outside players cannot target or heal anyone inside a cage due to the cage barrier; Direct Attack only lets the prisoner and cage add damage each other.',
    ],
    summary: true,
  },
  {
    id: 'purple-cage',
    name: 'Purple Cage (Throttle & Alarum)',
    tell: 'Prey target (usually a DPS) is thrown into the purple corner cage with Throttle and an Alarum',
    categories: ['adds', 'debuff'],
    severity: 'lethal',
    action: 'Trapped DPS must kill the Alarum add inside the cage before the Throttle timer expires.',
    consequence: 'Throttle is a Doom-type debuff that causes immediate KO when its timer reaches zero.',
    details: [
      'Frequently skipped in Duty Roulette when party DPS is high.',
    ],
    summary: true,
  },
  {
    id: 'white-cage',
    name: 'White Cage (Frostbite & Deep Freeze)',
    tell: 'Prey target (usually the off-tank) is thrown into the white corner cage with a Lumbertype Magitek Vangob G-III',
    categories: ['adds', 'debuff', 'knockback'],
    severity: 'lethal',
    action: 'Dodge Cermet Drill (6y × 5y line) and keep room behind you for the add’s knockback so you never touch a cage wall while killing it.',
    consequence: 'Touching any cage wall inflicts 8s un-Esunable Deep Freeze (unable to act + DoT) alongside Frostbite, leading to death.',
    details: [
      'Keep the Vangob G-III between yourself and a wall (or fight from away from walls) while burning it down to escape.',
    ],
    summary: true,
  },
  {
    id: 'green-cage',
    name: 'Green Cage (Gas Vent & Concentrated Poison)',
    tell: 'Prey target (usually a healer) is thrown into the green corner cage with a floor gas vent',
    categories: ['arena', 'debuff'],
    severity: 'lethal',
    action: 'Trapped healer stands directly on the gas vent and self-heals until the cage opens.',
    consequence: 'Leaving the vent uncovered applies un-Esunable Concentrated Poison (DoT + reduced healing magic recovery) to the entire party outside.',
    details: [
      'Standing on the vent confines Concentrated Poison to the trapped healer alone; healers outside cannot heal them through the cage barrier.',
    ],
    summary: true,
  },
  {
    id: 'weight-of-the-world',
    name: 'Weight of the World',
    tell: 'During retracted-spike phases, an untargetable giant steel ball drops and rolls across the floor',
    categories: ['arena', 'knockback'],
    severity: 'lethal',
    action: 'Watch where the steel ball lands and steer completely clear of its rolling path.',
    consequence: 'Getting run over deals 9,999 damage and knocks you back.',
    details: [
      'Normal mode spawns one rolling steel ball at a time (unlike Savage’s two balls).',
    ],
    summary: true,
  },
  {
    id: 'zoomdoom',
    name: 'Zoomdoom (Flashthoom & Gobbie Lob)',
    tell: '3.0s cast and Prey marker on one player; Quickthinx rushes in to grab them',
    categories: ['aoe', 'debuff'],
    severity: 'high',
    action: 'Allies move >6y clear of the Prey-marked player so only the intended target is grabbed and jailed.',
    consequence: 'Teammates within 6y are stunned by Flashthoom, bound by Gobbie Grab (Fetters), and thrown into the corner cage alongside the target.',
    details: [
      'Normal mode opens one corner cage at a time sequentially (Red → Purple → White → Green), without Savage’s double-tether jails or Stickyloom.',
      'Jailed players cannot be targeted or healed from outside due to the cage barrier; Direct Attack only enables the prisoner and cage add to damage each other.',
    ],
    summary: true,
  },
  {
    id: 'shanoa-true-heart',
    name: 'Shanoa & True Heart (Undying Affection)',
    tell: 'Floor spikes retract and black cat Shanoa casts 3.0s Undying Affection to spawn a True Heart add',
    categories: ['adds', 'debuff'],
    severity: 'high',
    action: 'Main tank pulls Quickthinx away from True Heart while DPS stun and burst True Heart before it reaches him.',
    consequence: 'If True Heart reaches Quickthinx, it heals him substantially and grants stacking High Wire (60s, max 8 stacks), sharply boosting boss damage.',
    details: [
      'Shanoa itself is untargetable; True Heart is vulnerable to Stun to buy extra burn time.',
    ],
    summary: true,
  },
  {
    id: 'floor-spikes',
    name: 'Floor Spikes (Flesh Wound)',
    tell: 'Raised spiked floor panels across the electrocution gallery',
    categories: ['arena', 'debuff'],
    severity: 'high',
    action: 'Stay on the safe un-spiked floor panels until the spikes temporarily retract during Shanoa phases.',
    consequence: 'Standing on raised spikes inflicts un-Esunable Flesh Wound (DoT) and Vulnerability Up.',
    summary: true,
  },
  {
    id: 'kugelblitz',
    name: 'Kugelblitz (Sturm Doll)',
    tell: '4.0s stunnable cast bar on Sturm Doll',
    categories: ['raidwide', 'debuff', 'cleanse'],
    severity: 'moderate',
    action: 'Interrupt Kugelblitz immediately with Stun (Low Blow or Leg Sweep).',
    consequence: 'Deals 100y raidwide damage and inflicts Esuna-able Paralysis (15s) plus un-Esunable Bleeding (60s).',
    summary: true,
  },
  {
    id: 'sizzlebeam',
    name: 'Sizzlebeam',
    tell: 'Purple headmarker on a random player followed by Quickthinx turning and casting 2.0s Sizzlebeam',
    categories: ['line', 'debuff'],
    severity: 'moderate',
    action: 'Marked player moves aside and allies step out of the 60y × 6y line.',
    consequence: 'Deals magic damage and inflicts un-Esunable Electrocution (15s DoT).',
    summary: true,
  },
  {
    id: 'corporal-punishment',
    name: 'Corporal Punishment',
    tell: 'Telegraphed yellow 8y ground circles (no visible boss castbar)',
    categories: ['aoe', 'debuff'],
    severity: 'moderate',
    action: 'Watch the floor and step out of every yellow circle before the hammer drops.',
    consequence: 'Drains 1,500 MP and inflicts stacking un-Esunable Bleeding (60s, max 8 stacks).',
    details: [
      'Although game data lists a 3.0s cast (0x15ED), Quickthinx shows no visible castbar for Corporal Punishment — rely on the yellow floor telegraphs.',
    ],
    summary: true,
  },
  {
    id: 'tethered-bomb',
    name: 'Bomb & Explosion (Tethered)',
    tell: 'If party DPS is low, a Bomb drops and tethers to a random player',
    categories: ['adds', 'tether', 'aoe'],
    severity: 'moderate',
    action: 'Tethered player kites the Bomb into an empty corner away from teammates and steps clear of its 12y Explosion.',
    consequence: 'Detonating Explosion (12y circle AoE) near the group hits teammates.',
    details: [
      'Often skipped by high-DPS roulette groups; some JP guides report up to 5 tethered Bombs in late phases compared to CGW’s single Bomb.',
    ],
    summary: true,
  },
  {
    id: 'sizzlespark',
    name: 'Sizzlespark',
    tell: '4.0s cast bar from Quickthinx',
    categories: ['raidwide'],
    severity: 'low',
    action: 'Mitigate and heal through the unavoidable 80y raidwide magic AoE.',
    consequence: 'Party-wide magic damage (no Savage Lightning Resistance Down stacks in Normal).',
    summary: true,
  },
];

// ─────────────────────────── Guide ───────────────────────────

const guide: Guide = {
  dutyId: 'alexander-7',
  difficulty: 'normal',
  encounters: [
    {
      id: 'quickthinx-allthoughts',
      name: 'Quickthinx Allthoughts',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'After clearing the pre-boss pipe trash, stay off raised floor spikes in the electrocution gallery. Swap on high Uplander Doom stacks, dodge Sizzlebeam and castbar-less Corporal Punishment yellow circles, keep clear of Zoomdoom Prey targets, handle sequential corner cages and Doll adds (interrupting Kugelblitz), and pull Quickthinx away from True Heart while dodging Weight of the World.',
      mechanics,
      phases: [
        {
          id: 'recurring-boss-casts',
          name: 'Opening & Recurring Boss Casts',
          trigger: 'Engaging Quickthinx Allthoughts (repeats throughout the fight)',
          order: 'variable',
          sequence: [
            { mechanic: 'floor-spikes', note: 'Stay on safe floor panels while spikes are raised' },
            { mechanic: 'uplander-doom', note: 'Mitigate multi-hit buster; swap on high Physical Vuln. Up' },
            { mechanic: 'sizzlespark', note: 'Heal unavoidable raidwide magic AoE' },
            { mechanic: 'sizzlebeam', note: 'Purple headmarker → step out of 60y × 6y line' },
            { mechanic: 'corporal-punishment', note: 'Watch yellow 8y floor circles (no visible castbar)' },
          ],
        },
        {
          id: 'cages-and-dolls',
          name: 'Corner Cages & Doll Adds',
          trigger: 'Periodically while floor spikes are raised',
          order: 'variable',
          sequence: [
            { mechanic: 'zoomdoom', note: 'Stay >6y clear of Prey target before grab' },
            { mechanic: 'red-cage', note: 'Cage 1 (DPS): stand still with Pyretic; outside kills Padlock' },
            { mechanic: 'panzer-sturm-dolls', note: 'OT grabs Dolls; DPS burn Panzer Doll first' },
            { mechanic: 'kugelblitz', note: 'Stun Sturm Doll’s 4.0s Kugelblitz cast' },
            { mechanic: 'purple-cage', note: 'Cage 2 (DPS, if not skipped): kill Alarum before Throttle' },
            { mechanic: 'white-cage', note: 'Cage 3 (OT): kill Vangob; avoid Deep Freeze walls' },
            { mechanic: 'green-cage', note: 'Cage 4 (Healer): stand on gas vent & self-heal' },
          ],
        },
        {
          id: 'shanoa-and-late-phase',
          name: 'Retracted Spikes — Shanoa, Steel Ball & Late Bombs',
          trigger: 'Floor spikes retract temporarily',
          order: 'variable',
          sequence: [
            { mechanic: 'shanoa-true-heart', note: 'Pull Quickthinx away; stun & kill True Heart' },
            { mechanic: 'weight-of-the-world', note: 'Avoid rolling steel ball path' },
            { mechanic: 'tethered-bomb', note: 'Low-DPS phase: kite tethered Bomb to an empty corner' },
          ],
        },
      ],
    },
  ],
  sources: [CW_SRC, AK_SRC, FF_SRC, XIV_SRC, XIV_STATUS_SRC],
  validation: {
    status: 'approved',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: ACCESSED,
    reviewedBy: 'rannieryjesuino',
    notes:
      'Researched from Console Games Wiki, Akurōsia GitHub mirror, FF14 Online Wiki JP, and XIVAPI v2; independently audited by subagent 94f9ffef-281f-48b1-ab4d-90be044ad9bb. Summary coverage complete (0 inventory gaps); Detailed phase coverage is partial as cage/add/Bomb loops vary by party DPS (high-DPS groups often skip Purple Cage and tethered Bomb). Approved by maintainer.',
  },
};

const withRoleTips = withTips(guide, {
  'uplander-doom': {
    tank: 'Mitigate each multi-hit Uplander Doom and swap at high Physical Vulnerability Up stacks.',
    healer: 'Keep the main tank topped through consecutive Uplander Doom hits.',
  },
  'panzer-sturm-dolls': {
    tank: 'Off-tank picks up Panzer Doll and Sturm Doll immediately on spawn.',
    dps: 'Focus Panzer Doll first, then finish Sturm Doll before Self-detonate.',
  },
  'red-cage': {
    dps: 'If jailed in Red Cage, stop moving and casting completely until Pyretic ends; outside DPS burn Padlock immediately.',
  },
  'purple-cage': {
    dps: 'If jailed in Purple Cage, burn down the Alarum inside before Throttle expires.',
  },
  'white-cage': {
    tank: 'Off-tank is usually jailed in White Cage; dodge Cermet Drill and keep room behind you so knockback does not hit a Deep Freeze wall.',
  },
  'green-cage': {
    healer: 'If jailed in Green Cage, stand directly on the gas vent and self-heal until freed; outside healer keeps the party topped.',
  },
  zoomdoom: {
    dps: 'Stay more than 6y away from the Prey-marked teammate so multiple players are not grabbed.',
  },
  'shanoa-true-heart': {
    tank: 'Main tank pulls Quickthinx away as soon as Shanoa spawns True Heart.',
    dps: 'Stun and burst True Heart before it reaches Quickthinx and stacks High Wire.',
  },
  kugelblitz: {
    tank: 'Use Low Blow on Sturm Doll if Kugelblitz starts casting.',
    dps: 'Melee DPS use Leg Sweep to stun Kugelblitz immediately.',
    healer: 'Esuna Paralysis (15s) if Kugelblitz slips through.',
  },
  sizzlebeam: {
    healer: 'Spot-heal anyone clipped by Electrocution (15s DoT, cannot be Esuna’d).',
  },
  'corporal-punishment': {
    healer: 'Watch anyone hit by yellow circles for stacking un-Esunable Bleeding.',
  },
});

export const alexander7: Guide = withVisuals(withRoleTips, {
  'uplander-doom': uplanderDoom,
  'panzer-sturm-dolls': panzerSturmDolls,
  'red-cage': redCage,
  'purple-cage': purpleCage,
  'white-cage': whiteCage,
  'green-cage': greenCage,
  'weight-of-the-world': weightOfTheWorld,
  zoomdoom,
  'shanoa-true-heart': shanoaTrueHeart,
  'floor-spikes': floorSpikes,
  kugelblitz,
  sizzlebeam,
  'corporal-punishment': corporalPunishment,
  'tethered-bomb': tetheredBomb,
  sizzlespark,
});
