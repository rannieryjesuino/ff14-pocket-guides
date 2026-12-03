import { polar } from '../../diagram/geometry';
import {
  FULL_PARTY,
  enrage,
  lineAt,
  players,
  proximityAway,
  raidwide,
  ring,
  tankSwap,
} from '../../diagram/templates';
import type { DiagramDef } from '../../diagram/types';
import type { Guide, Mechanic } from '../types';
import { withTips, withVisuals } from './shared';

const ACCESSED = '2026-12-03';

const CW_SRC = {
  title: 'Console Games Wiki — Alexander - The Burden of the Son',
  url: 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Burden_of_the_Son',
  supports:
    'Normal-mode (iLvl 200, Patch 3.2) phase progression across Onslaughter, Brawler & Vortexer, Swindler & Blaster, and Brute Justice, including Abbreviated Intermission and 10-second enrage countdown.',
  accessed: ACCESSED,
};

const AK_SRC = {
  title: 'Akurōsia — Alexander - The Burden of the Son combat data',
  url: 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-burden-of-the-son.html',
  supports:
    'Normal-mode enemy/add roster (Onslaughter, Steam Regulator A/B, Steam Gasket, Brawler, Vortexer, Swindler, Blaster, Blaster Mirage, Hidden Mine, Steam Bomb, Brute Justice), action IDs, and status durations.',
  accessed: ACCESSED,
};

const CB_TXT_SRC = {
  title: 'Cactbot — A8 Normal timeline (a8n.txt)',
  url: 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/03-hw/raid/a8n.txt',
  supports:
    'Exact Normal-mode timeline sequence, Abbreviated Intermission mechanics, absence of Savage Intermission 2 / Gavel / Winged Justice, and 12-minute auto-clean enrage note.',
  accessed: ACCESSED,
};

const CB_TS_SRC = {
  title: 'Cactbot — A8 Normal triggers (a8n.ts)',
  url: 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/03-hw/raid/a8n.ts',
  supports:
    'Headmarker mappings (Enumeration 0040–0042, Long Needle stack 003E, Mirage 0008, Ice Missile 0043), Low/High Arithmeticks callouts, and Long Needle + Flarethrower active-tank overlap.',
  accessed: ACCESSED,
};

const XIV_SRC = {
  title: 'XIVAPI v2 — Action sheet (Midas A8 Normal)',
  url: 'https://v2.xivapi.com/api/sheet/Action?rows=5679,5682,5686,5692,5712,5736,5934,5935,5936,5937,5938,5939,5940,5941,5942,5943,5944,5945,5946,5947,5948,5949,5950,5951,5952,5953,5954,5955,5956,5957,5958,5959,5960,5961,5962,5963,5964,5965,5966,5967,5968,5969,5970,5971,5972,5973,5974,5975,5976&fields=Name,Cast100ms,EffectRange,XAxisModifier,CastType,Unknown15',
  supports:
    'Exact English action spellings, cast times, effect ranges, line widths, and cast types across 0x162F–0x1668 and 0x172E–0x1758 including Final Sentence (5975).',
  accessed: ACCESSED,
};

const XIV_ST_SRC = {
  title: 'XIVAPI v2 — Status sheet (Midas A8 Normal)',
  url: 'https://v2.xivapi.com/api/sheet/Status?rows=17,67,149,202,285,287,658,1016,1020,1021,1022,1044&fields=Name,CanDispel,MaxStacks,Description',
  supports:
    'Verified status names, Esuna/CanDispel flags (Paralysis curable; Frostbite, Sludge, Leaden, Magic Vulnerability Up, Vulnerability Up, Damage Down, Stun non-curable), and descriptions.',
  accessed: ACCESSED,
};

const CIRCLE = { shape: 'circle' as const };

// ─────────────────────────── Diagrams ───────────────────────────

const finalSentence = enrage({
  arena: CIRCLE,
  caption: 'Final Sentence (10s): hard enrage wipes the raid',
  alt: 'If Brute Justice is not defeated before the ~10–12 minute hard enrage timer, a 10-second auto-clean countdown finishes with Final Sentence and wipes the party.',
});

const steamRegulators: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Execution: 4 Steam Regulators spawn around the edge', duration: 1900 },
    { caption: 'DPS split to burn all 4 before Retribution fires', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'reg1', pos: [-24, -24], label: 'Reg A', size: 3.4 },
    { kind: 'add', id: 'reg2', pos: [24, -24], label: 'Reg A', size: 3.4 },
    { kind: 'add', id: 'reg3', pos: [-24, 24], label: 'Reg B', size: 3.4 },
    { kind: 'add', id: 'reg4', pos: [24, 24], label: 'Reg B', size: 3.4 },
    ...players(FULL_PARTY, {
      t1: [[0, -13], [0, -13]],
      t2: [[12, -8], [12, -8]],
      h1: [[-14, 8], [-12, 0]],
      h2: [[14, 8], [12, 8]],
      d1: [[-10, 17], [-34, -24]],
      d2: [[10, 17], [34, -24]],
      d3: [[-16, 25], [-34, 24]],
      d4: [[16, 25], [34, 24]],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'reg1', r: 6, tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: 'reg2', r: 6, tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: 'reg3', r: 6, tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: 'reg4', r: 6, tone: 'warn', steps: [0, 0] },
    { kind: 'arrow', from: [-10, 17], to: [-30, -20], steps: [0, 1] },
    { kind: 'arrow', from: [10, 17], to: [30, -20], steps: [0, 1] },
    { kind: 'arrow', from: [-16, 25], to: [-30, 24], steps: [0, 1] },
    { kind: 'arrow', from: [16, 25], to: [30, 24], steps: [0, 1] },
  ],
  alt: 'Onslaughter casts Execution to spawn two Steam Regulator A and two Steam Regulator B adds around the arena. DPS split to destroy all four before they cast Retribution.',
  keyStep: 1,
};

const discoid: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Discoid: 4 tethered Steam Gasket orbs drift in', duration: 1900 },
    { caption: 'Tanks intercept orbs away from tethered teammates', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'orb1', pos: [[-34, -18], [-24, -18]], label: 'Gasket', size: 3.2 },
    { kind: 'add', id: 'orb2', pos: [[34, -18], [24, -18]], label: 'Gasket', size: 3.2 },
    { kind: 'add', id: 'orb3', pos: [[-32, 22], [-26, 18]], label: 'Gasket', size: 3.2 },
    { kind: 'add', id: 'orb4', pos: [[32, 22], [26, 18]], label: 'Gasket', size: 3.2 },
    ...players(FULL_PARTY, {
      t1: [[-6, -14], [-18, -24]],
      t2: [[10, -14], [18, -24]],
      h1: [[-14, 14], [-14, 14]],
      h2: [[14, 14], [14, 14]],
      d1: [[-18, 2], [-14, 2]],
      d2: [[18, 2], [14, 2]],
      d3: [[-20, 22], [-10, 26]],
      d4: [[20, 22], [10, 26]],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'orb1', to: 'd1', tone: 'danger', steps: [0, 0] },
    { kind: 'tether', from: 'orb2', to: 'd2', tone: 'danger', steps: [0, 0] },
    { kind: 'tether', from: 'orb3', to: 'd3', tone: 'danger', steps: [0, 1] },
    { kind: 'tether', from: 'orb4', to: 'd4', tone: 'danger', steps: [0, 1] },
    { kind: 'tether', from: 'orb1', to: 't1', tone: 'safe', steps: [1, 1] },
    { kind: 'tether', from: 'orb2', to: 't2', tone: 'safe', steps: [1, 1] },
    { kind: 'arrow', from: [-6, -14], to: [-16, -22], steps: [0, 1] },
    { kind: 'arrow', from: [10, -14], to: [16, -22], steps: [0, 1] },
  ],
  alt: 'Discoid tethers four drifting Steam Gasket orbs to random players. Un-tethered tanks run into each orb’s path to intercept Explosion away from the tethered targets.',
  keyStep: 1,
  note: '4 Steam Gasket orbs spawn; tanks intercept orbs sequentially away from teammates.',
};

const perpetualRay = tankSwap({
  arena: CIRCLE,
  captions: [
    'Perpetual Ray: 4.0s buster puts Magic Vuln. on MT',
    'OT provokes before Hydrothermal Missile hits',
    'OT holds Onslaughter; melee stay out of 3y splash',
  ],
  alt: 'Onslaughter casts Perpetual Ray on the main tank, inflicting Magic Vulnerability Up before follow-up Hydrothermal Missile splashes. Off-tank provokes for a tank swap while melee stay clear of the 3y splash.',
});

const attachment: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Attachment (1 cannon): Single Buster targets MT line', duration: 1900 },
    { caption: '1 cannon: everyone except MT steps out of the front', duration: 2300 },
    { caption: '2 cannons (Double Buster): party stacks in front', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -14], [0, -14]],
      t2: [[14, -8], [16, 4], [0, -25]],
      h1: [[-16, -8], [-22, 6], [-11, -18]],
      h2: [[22, 2], [22, 14], [11, -18]],
      d1: [[-12, 8], [-16, 18], [-10, -29]],
      d2: [[12, 8], [16, 22], [10, -29]],
      d3: [[-6, 20], [-8, 28], [-18, -24]],
      d4: [[6, 20], [8, 28], [18, -24]],
    }),
  ],
  effects: [
    { kind: 'line', from: 'boss', dir: 0, width: 10, length: 50, steps: [0, 1], resolve: 1, tone: 'danger' },
    { kind: 'marker', marker: 'tankbuster', on: 't1', steps: [0, 1], resolve: 1 },
    { kind: 'line', from: 'boss', dir: 0, width: 16, length: 48, steps: [2, 2], resolve: 2, tone: 'warn' },
    { kind: 'marker', marker: 'line-stack', on: 't1', steps: [2, 2], resolve: 2 },
  ],
  alt: 'Brawler equips one arm cannon for Single Buster (MT takes the frontal line alone while allies step aside) or two arm cannons for Double Buster (the party stacks in front of Brawler to split the line).',
  keyStep: 1,
  note: 'Watch Brawler’s arms: 1 cannon = step aside; 2 cannons = stack in front.',
};

const doubleRocketPunch: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Double Rocket Punch: 3y shared buster on main tank', duration: 1900 },
    { caption: 'OT stacks tightly in front of Brute Justice to share', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [-5, -14]],
      t2: [[14, -6], [5, -14]],
      h1: [[-20, 10], [-20, 10]],
      h2: [[20, 10], [20, 10]],
      d1: [[-12, 16], [-12, 16]],
      d2: [[12, 16], [12, 16]],
      d3: [[-6, 26], [-6, 26]],
      d4: [[6, 26], [6, 26]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'stack', on: 't1', r: 9, resolve: 1 },
    { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 1 },
    { kind: 'marker', marker: 'tankbuster', on: 't2', resolve: 1 },
    { kind: 'arrow', from: [14, -6], to: [7, -13], steps: [0, 1] },
  ],
  alt: 'Brute Justice casts Double Rocket Punch on the main tank as a 3y shared tankbuster AoE. The off-tank stacks tightly in front to split the damage (or MT uses an invulnerability cooldown).',
  keyStep: 1,
  note: '3y shared AoE on MT; non-tanks stay behind Brute Justice.',
};

const apocalypticRay: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Apocalyptic Ray: boss turns and aims a 25y frontal cone', duration: 1900 },
    { caption: 'Move behind or beside Brute Justice until beam ends', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -14]],
      t2: [[14, -8], [18, -16]],
      h1: [[-18, 12], [-22, 4]],
      h2: [[18, 12], [24, 6]],
      d1: [[0, 22], [-24, -10]],
      d2: [[-12, 20], [-16, -18]],
      d3: [[12, 20], [22, -4]],
      d4: [[0, 34], [10, -24]],
    }),
  ],
  effects: [
    { kind: 'cone', at: 'boss', dir: 180, angle: 90, r: 42, resolve: 1 },
    { kind: 'arrow', from: [0, 22], to: [-20, -6], steps: [0, 1] },
    { kind: 'arrow', from: [12, 20], to: [20, -4], steps: [0, 1] },
  ],
  alt: 'Brute Justice turns toward a random player and channels Apocalyptic Ray in a 25y frontal cone. Everyone moves behind or beside Brute Justice until the laser barrage finishes.',
  keyStep: 1,
};

const brawlerVortexer: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Brawler & Vortexer drop; keep bosses separated', duration: 1900 },
    { caption: 'Tanks hold them east and west facing outward', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'brawler', pos: [[-8, 0], [-26, 0]], facing: -90, size: 6 },
    { kind: 'boss', id: 'vortexer', pos: [[8, 0], [26, 0]], facing: 90, size: 6 },
    ...players(FULL_PARTY, {
      t1: [[-16, -8], [-38, 0]],
      t2: [[16, -8], [38, 0]],
      h1: [[-12, 14], [-8, 12]],
      h2: [[12, 14], [8, 12]],
      d1: [[-8, 22], [-12, -12]],
      d2: [[8, 22], [12, -12]],
      d3: [[-16, 26], [-10, 24]],
      d4: [[16, 26], [10, 24]],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'brawler', to: 'vortexer', tone: 'warn', steps: [0, 0] },
    { kind: 'arrow', from: [-8, 0], to: [-22, 0], steps: [0, 1] },
    { kind: 'arrow', from: [8, 0], to: [22, 0], steps: [0, 1] },
    { kind: 'marker', marker: 'tankbuster', on: 't1', steps: [1, 1] },
    { kind: 'marker', marker: 'tankbuster', on: 't2', steps: [1, 1] },
  ],
  alt: 'Brawler and Vortexer enter together after Onslaughter falls. Each tank grabs one boss, pulls them to opposite sides faced outward, and mitigates Magicked Mark and Brute Force tankbusters.',
  keyStep: 1,
  note: 'West boss = Brawler; east boss = Vortexer. Face both outward away from the party.',
};

const swindlerBlaster: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Swindler & Blaster drop; Allied Arithmeticks buffs if close', duration: 1900 },
    { caption: 'Tanks pull them north and south; party stays center', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'swindler', pos: [[0, -8], [0, -24]], facing: 0, size: 6 },
    { kind: 'boss', id: 'blaster', pos: [[0, 8], [0, 24]], facing: 180, size: 6 },
    ...players(FULL_PARTY, {
      t1: [[0, -18], [0, -37]],
      t2: [[0, 18], [0, 37]],
      h1: [[-18, 0], [-14, 0]],
      h2: [[18, 0], [14, 0]],
      d1: [[-12, -12], [-10, -10]],
      d2: [[12, -12], [10, -10]],
      d3: [[-12, 12], [-10, 10]],
      d4: [[12, 12], [10, 10]],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'swindler', to: 'blaster', tone: 'danger', steps: [0, 0] },
    { kind: 'arrow', from: [0, -8], to: [0, -20], steps: [0, 1] },
    { kind: 'arrow', from: [0, 8], to: [0, 20], steps: [0, 1] },
    { kind: 'marker', marker: 'tankbuster', on: 't1', steps: [1, 1] },
    { kind: 'marker', marker: 'tankbuster', on: 't2', steps: [1, 1] },
  ],
  alt: 'Swindler and Blaster drop together; Swindler gains Allied Arithmeticks if another boss is nearby. Tanks pull Swindler and Blaster to opposite sides (north and south) and mitigate Magicked Mark and Brute Force.',
  keyStep: 1,
  note: 'North boss = Swindler; south boss = Blaster. Keep them separated to drop Allied Arithmeticks.',
};

const heightDiagram: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Height: half the floor rises; check your Arithmeticks', duration: 1900 },
    { caption: 'Low Arithmeticks (red) -> High; High (blue) -> Low', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -26], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [[-6, -12], [-22, -10]],
      t2: [[6, -12], [22, -10]],
      h1: [[-10, 4], [-26, 4]],
      h2: [[10, 4], [26, 4]],
      d1: [[-6, 16], [-22, 18]],
      d2: [[6, 16], [22, 18]],
      d3: [[-10, 28], [-14, 30]],
      d4: [[10, 28], [14, 30]],
    }),
  ],
  effects: [
    { kind: 'half', at: [0, 0], dir: 270, tone: 'warn', resolve: 1 },
    { kind: 'arrow', from: [-10, 4], to: [-24, 4], steps: [0, 1] },
    { kind: 'arrow', from: [10, 4], to: [24, 4], steps: [0, 1] },
  ],
  alt: 'Swindler casts Height while half the arena floor elevates. Players with red Low Arithmeticks stand on the raised high ground, while players with blue/purple High Arithmeticks stand on the low ground.',
  keyStep: 1,
  note: 'Yellow west half = raised HIGH ground; east half = LOW ground. Red debuff goes high; blue goes low.',
};

const enumeration: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Enumeration: 2, 3, or 4 orbs mark a player’s circle', duration: 1900 },
    { caption: 'Exact matching player count enters; others stay out', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -18], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [[0, -32], [0, -32]],
      t2: [[14, -24], [16, -24]],
      h1: [[-18, 4], [-7, 19]],
      h2: [[22, 4], [28, 12]],
      d1: [[0, 14], [0, 12]],
      d2: [[18, 14], [7, 19]],
      d3: [[-18, 22], [-28, 12]],
      d4: [[0, 34], [0, 36]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'stack', on: 'd1', r: 13, resolve: 1 },
    { kind: 'arrow', from: [-18, 4], to: [-9, 17], steps: [0, 1] },
    { kind: 'arrow', from: [18, 14], to: [9, 18], steps: [0, 1] },
  ],
  alt: 'Enumeration marks a player with a 5y circle and 2, 3, or 4 overhead orbs. Exactly that many players (including the target) stand inside the circle while everyone else stays out.',
  keyStep: 1,
  note: 'Example shows 3 orbs (3 players inside). Match the exact orb count (2, 3, or 4).',
};

const blasterMirage: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Mirage: blue arrows drop Blaster Mirage clones on targets', duration: 1900 },
    { caption: 'Supercharge: clones aim 70y frontal line dashes', duration: 2300 },
    { caption: 'Sidestep out of every Mirage’s front line', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -24], facing: 180 },
    { kind: 'add', id: 'mirage1', pos: [-22, 12], label: 'Mirage', size: 3.4, steps: [1, 2] },
    { kind: 'add', id: 'mirage2', pos: [22, 12], label: 'Mirage', size: 3.4, steps: [1, 2] },
    ...players(FULL_PARTY, {
      t1: [[0, -37], [0, -37], [0, -37]],
      t2: [[-22, -14], [-34, -14], [-34, -14]],
      h1: [[-16, 28], [-16, 30], [-16, 30]],
      h2: [[16, 28], [16, 30], [16, 30]],
      d1: [[-22, 12], [-34, 8], [-34, 8]],
      d2: [[0, 10], [0, 10], [0, 10]],
      d3: [[0, 26], [0, 26], [0, 26]],
      d4: [[22, 12], [34, 8], [34, 8]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'target', on: 'd1', steps: [0, 0] },
    { kind: 'marker', marker: 'target', on: 'd4', steps: [0, 0] },
    { kind: 'line', from: 'mirage1', dir: 45, width: 8, length: 80, steps: [1, 2], resolve: 2 },
    { kind: 'line', from: 'mirage2', dir: 315, width: 8, length: 80, steps: [1, 2], resolve: 2 },
  ],
  alt: 'Blaster marks players with blue Mirage arrows, dropping Blaster Mirage clones that cast 5.0s Supercharge line dashes. Spread Mirage drops and dodge out of every clone’s frontal path.',
  keyStep: 2,
  note: 'Clone count and dash angles illustrative.',
};

const abbreviatedIntermission: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Abbreviated Intermission: Brute Justice splits into robots', duration: 1900 },
    { caption: 'Handle Minefield, missiles, Brawler, Shock, Height, Beam', duration: 2400 },
  ],
  entities: [
    { kind: 'add', id: 'ons', pos: [0, -36], label: 'Onslaughter', size: 3.6 },
    { kind: 'add', id: 'braw', pos: [36, 0], label: 'Brawler', size: 3.6 },
    { kind: 'add', id: 'vort', pos: [-36, 0], label: 'Vortexer', size: 3.6 },
    { kind: 'add', id: 'swin', pos: [0, 34], label: 'Swindler', size: 3.6 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -14]],
      t2: [[14, -8], [14, -8]],
      h1: [[-16, -6], [-16, -6]],
      h2: [[16, 8], [16, 8]],
      d1: [[-12, 10], [-12, 10]],
      d2: [[12, 18], [12, 18]],
      d3: [[-14, 22], [-14, 22]],
      d4: [[0, 4], [0, 4]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [-22, -20], r: 5, tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: [22, 20], r: 5, tone: 'warn', steps: [0, 0] },
  ],
  alt: 'After the first J Kick, Brute Justice splits into robots around the arena for the Abbreviated Intermission: Hidden Mine, Vortexer, Brawler, Onslaughter, and Swindler act in sequence before reforming.',
  keyStep: 1,
  note: 'Blaster has no Mirage/Supercharge casts during Normal’s Abbreviated Intermission.',
};

const hiddenMine: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Minefield: 5y indicators mark Steam Bomb spawn spots', duration: 1900 },
    { caption: 'Steam Bombs turn invisible—avoid where spots appeared', duration: 2300 },
    { caption: 'Stepping on one triggers 12y Mine (Esuna Paralysis)', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -38], facing: 180, size: 5 },
    ...players(FULL_PARTY, {
      t1: [[0, -24], [0, -24], [0, -24]],
      t2: [[16, -18], [16, -18], [16, -18]],
      h1: [[-10, 0], [-4, -4], [-4, -4]],
      h2: [[10, -4], [0, -10], [0, -10]],
      d1: [[-18, 4], [-28, 12], [-28, 12]],
      d2: [[6, 8], [-2, 10], [-2, 10]],
      d3: [[-24, 18], [-26, 26], [-26, 26]],
      d4: [[14, 28], [6, 32], [6, 32]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [-22, -14], r: 6, tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: [20, 12], r: 6, tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: [-8, 28], r: 6, tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: [-22, -14], r: 6, tone: 'neutral', steps: [1, 1] },
    { kind: 'circle', at: [20, 12], r: 6, tone: 'neutral', steps: [1, 1] },
    { kind: 'circle', at: [-8, 28], r: 6, tone: 'neutral', steps: [1, 1] },
    { kind: 'circle', at: [20, 12], r: 12, tone: 'danger', steps: [2, 2], resolve: 2 },
  ],
  alt: 'Hidden Mine casts Minefield to flash 5y spawn indicators before the Steam Bomb landmines turn invisible. Remember those floor spots and route around them to avoid triggering a 12y Mine explosion and Paralysis.',
  keyStep: 1,
  note: 'Mine positions illustrative; grey circles show remembered invisible Steam Bomb spots.',
};

const shock100Megatonze = proximityAway({
  arena: CIRCLE,
  at: [-24, -18],
  captions: [
    '100-megatonze Shock: proximity marker drops off-center',
    'Run to the opposite side to reduce impact damage',
  ],
  alt: 'During the Abbreviated Intermission, a pulsing proximity-falloff impact marker telegraphs Onslaughter’s 100-megatonze Shock. Move as far away from the marker as possible while avoiding mines and puddles.',
  note: 'Proximity marker position illustrative.',
});

const flarethrower: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Flarethrower: 31y frontal cone cleave on active tank', duration: 1900 },
    { caption: 'MT faces boss north & stays out of Long Needle stack', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -14]],
      t2: [[14, -6], [8, 14]],
      h1: [[-18, 12], [0, 18]],
      h2: [[18, 12], [-8, 14]],
      d1: [[-10, 16], [-8, 23]],
      d2: [[10, 16], [8, 23]],
      d3: [[-14, 26], [0, 27]],
      d4: [[14, 26], [0, 9]],
    }),
  ],
  effects: [
    { kind: 'cone', at: 'boss', dir: 0, angle: 90, r: 36, resolve: 1 },
    { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 1 },
    { kind: 'marker', marker: 'stack', on: 'h1', r: 9, resolve: 1 },
  ],
  alt: 'Brute Justice cleaves its active tank with a 31y frontal Flarethrower cone. Keep the boss faced away from the party, and when Flarethrower overlaps Long Needle after J Kick, the active tank must stay out of the party stack.',
  keyStep: 1,
};

const megaBeam = lineAt({
  arena: CIRCLE,
  target: 'd1',
  width: 9,
  captions: [
    'Mega Beam: boss turns toward a player (no telegraph)',
    'Sidestep perpendicular out of the boss’s front line',
  ],
  alt: 'Onslaughter or Brute Justice turns toward a random player and fires an untelegraphed 70y × 6y Mega Beam frontal line. Watch the boss’s facing and sidestep perpendicular out of the front.',
});

const seedOfTheSky: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Seed of the Sky: 5y circles appear under players', duration: 1900 },
    { caption: 'Step out of all circles before detonation', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -14]],
      t2: [[14, -14], [14, -14]],
      h1: [[-20, 8], [-32, 0]],
      h2: [[20, 8], [32, 0]],
      d1: [[-10, 22], [-20, 30]],
      d2: [[10, 22], [20, 30]],
      d3: [[-16, -12], [-16, -12]],
      d4: [[0, 34], [0, 34]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [-20, 8], r: 6.5, resolve: 1 },
    { kind: 'circle', at: [20, 8], r: 6.5, resolve: 1 },
    { kind: 'circle', at: [-10, 22], r: 6.5, resolve: 1 },
    { kind: 'circle', at: [10, 22], r: 6.5, resolve: 1 },
  ],
  alt: 'Onslaughter casts Seed of the Sky, placing 5y AoE circles under players. Step out of every circle before they detonate to avoid Vulnerability Up and Damage Down.',
  keyStep: 1,
};

const iceEarthMissile: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Ice Missile marks a player; Earth Missile casts 3.0s', duration: 1900 },
    { caption: 'Drop Ice at edge; step clear of Earth Missile puddle', duration: 2100 },
    { caption: 'Avoid persistent Ice (Frostbite) & Earth (Sludge) pools', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -14], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [[0, -28], [0, -28], [0, -28]],
      t2: [[14, -22], [14, -22], [14, -22]],
      h1: [[-18, -2], [-18, -2], [-18, -2]],
      h2: [[18, -2], [18, -2], [18, -2]],
      d1: [[-16, 12], [-32, 22], [-18, 16]],
      d2: [[0, 12], [0, 12], [0, 12]],
      d3: [[-8, 24], [-8, 24], [-8, 24]],
      d4: [[24, 18], [12, 14], [12, 14]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'target', on: 'd1', steps: [0, 1] },
    { kind: 'circle', at: [24, 18], r: 6, tone: 'warn', steps: [0, 0] },
    { kind: 'puddle', at: [24, 18], r: 6, tone: 'fire', steps: [1, 2] },
    { kind: 'puddle', at: [-32, 22], r: 7, tone: 'ice', steps: [2, 2] },
    { kind: 'arrow', from: [-16, 12], to: [-30, 20], steps: [0, 1] },
  ],
  alt: 'Vortexer’s Ballistic Missile triggers Ice Missile (marked player drops a 6y Frostbite puddle near the edge) and Earth Missile (target steps out of a 5y Sludge/Leaden puddle). Stay out of both persistent puddles.',
  keyStep: 2,
};

const superCyclone: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Super Cyclone: wind knockback near Ice/Earth puddles', duration: 1900 },
    { caption: 'Angle knockback away from puddles or use immunity', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(
      FULL_PARTY,
      Object.fromEntries(
        [0, 35, 70, 105, 175, 210, 245, 280].map((deg, i) => [
          FULL_PARTY[i]!.id,
          [polar(deg, 15), polar(deg, 32)],
        ]),
      ),
    ),
  ],
  effects: [
    { kind: 'puddle', at: [-32, -22], r: 7, tone: 'ice' },
    { kind: 'puddle', at: [32, 20], r: 7, tone: 'fire' },
    { kind: 'knockback', at: 'boss', r: 22, tone: 'warn', resolve: 1 },
  ],
  alt: 'Vortexer casts Super Cyclone for raidwide damage and outward knockback. Angle your position away from persistent Ice and Earth puddles or use Arm’s Length or Surecast.',
  keyStep: 1,
};

const longNeedle: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Long Needle: 4 ground AoEs + 1 stack marker', duration: 1900 },
    { caption: 'Dodge 4 circles and stack on marker (MT stays out)', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -14], facing: 0 },
    ...players(FULL_PARTY, (() => {
      const outer = ring(6, 8.5, 0, [0, 18]);
      const stacked: Record<string, [number, number]> = {
        h1: [0, 18],
        t2: outer[0]!,
        h2: outer[1]!,
        d1: outer[2]!,
        d2: outer[3]!,
        d3: outer[4]!,
        d4: outer[5]!,
      };
      const start: Record<string, [number, number]> = {
        t2: [12, 10],
        h1: [0, 18],
        h2: [-24, 6],
        d1: [24, 6],
        d2: [-20, 26],
        d3: [20, 26],
        d4: [-12, 10],
      };
      return {
        t1: [[0, -28], [0, -28]],
        ...Object.fromEntries(FULL_PARTY.slice(1).map((m) => [m.id, [start[m.id]!, stacked[m.id]!]])),
      };
    })()),
  ],
  effects: [
    { kind: 'circle', at: [-24, 6], r: 6, resolve: 1 },
    { kind: 'circle', at: [24, 6], r: 6, resolve: 1 },
    { kind: 'circle', at: [-20, 26], r: 6, resolve: 1 },
    { kind: 'circle', at: [20, 26], r: 6, resolve: 1 },
    { kind: 'marker', marker: 'stack', on: 'h1', r: 8, resolve: 1 },
  ],
  alt: 'Missile Command’s Long Needle places 6y AoE circles under four players and a stack marker on one player. Non-active-tank players dodge the circles and stack together; the active tank stays away so Flarethrower does not cleave the stack.',
  keyStep: 1,
};

const superJump: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Super Jump: Brute Justice targets a player for 10y leap', duration: 1900 },
    { caption: 'Bait away from the group and clear the 10y splash', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [[0, -10], [28, 22]], facing: 135 },
    ...players(FULL_PARTY, {
      t1: [[0, -24], [0, -24]],
      t2: [[12, -18], [12, -18]],
      h1: [[-18, 6], [-18, 6]],
      h2: [[4, 8], [0, 6]],
      d1: [[-14, 20], [-14, 20]],
      d2: [[-26, -6], [-26, -6]],
      d3: [[-2, 24], [-2, 24]],
      d4: [[28, 22], [10, 14]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'target', on: 'd4', steps: [0, 0] },
    { kind: 'circle', at: [28, 22], r: 12, resolve: 1 },
    { kind: 'arrow', from: [28, 22], to: [13, 15], steps: [0, 1] },
  ],
  alt: 'Brute Justice casts Super Jump, leaping onto a targeted player with a 10y splash AoE that inflicts Stun and Vulnerability Up. Bait away from teammates and clear the landing circle.',
  keyStep: 1,
};

const transformBruteJustice: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Transform / J Kick: heavy center slam & knockback', duration: 1900 },
    { caption: 'Group near center for knockback & AoE heals', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 180 },
    ...players(
      FULL_PARTY,
      (() => {
        const inner = ring(FULL_PARTY.length, 12, 0);
        const outer = ring(FULL_PARTY.length, 26, 0);
        return Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [inner[i]!, outer[i]!]]));
      })(),
    ),
  ],
  effects: [
    { kind: 'raidwide', tone: 'danger', resolve: 1 },
    { kind: 'knockback', at: 'boss', r: 20, tone: 'warn', resolve: 1 },
  ],
  alt: 'Transform merges the five robots into Brute Justice with raidwide damage and knockback; J Kick later slams the center for raidwide damage and triggers the Abbreviated Intermission on its first cast.',
  keyStep: 1,
};

const raidwidesMindShort = raidwide({
  arena: CIRCLE,
  caption: 'Mind Blast & Short Needle: group for AoE healing',
  alt: 'Blaster casts repeated Mind Blast raidwides and Brute Justice fires three-hit Short Needle volleys. Stay in healing range and mitigate through.',
});

// ─────────────────────────── Mechanics ───────────────────────────

const mechanics: Mechanic[] = [
  {
    id: 'final-sentence',
    name: 'Final Sentence (Hard Enrage)',
    tell: '10-second "auto-clean" countdown followed by Final Sentence (~10–12 min fight timer)',
    categories: ['enrage'],
    severity: 'lethal',
    action: 'Defeat Brute Justice before the 10-second Final Sentence countdown finishes.',
    consequence: 'Wipes the entire party.',
    summary: true,
  },
  {
    id: 'steam-regulators',
    name: 'Execution & Steam Regulators',
    tell: '3.0s Execution cast summoning 2 Steam Regulator A and 2 Steam Regulator B adds around the arena',
    categories: ['adds', 'raidwide'],
    severity: 'lethal',
    action: 'Switch immediately to all four Steam Regulators and burn them down before Retribution fires.',
    consequence: 'Each surviving regulator triggers Retribution (100y raidwide), stacking Vulnerability Up and Damage Down until the party wipes.',
    summary: true,
  },
  {
    id: 'discoid',
    name: 'Discoid & Steam Gasket Orbs',
    tell: '3.0s Discoid cast tethering 4 drifting Steam Gasket orbs to random players',
    categories: ['tether', 'adds', 'aoe'],
    severity: 'lethal',
    action: 'Un-tethered players (ideally tanks) intercept the drifting orbs away from teammates before they reach their targets.',
    consequence: 'An orb reaching its tethered player detonates Explosion (4y AoE), killing the target.',
    summary: true,
  },
  {
    id: 'perpetual-ray',
    name: 'Perpetual Ray & Hydrothermal Missile',
    tell: '4.0s Perpetual Ray cast on Onslaughter’s main tank, followed by instant 3y Hydrothermal Missile',
    categories: ['tankbuster', 'debuff'],
    severity: 'lethal',
    action: 'Off-tank provokes during or right after Perpetual Ray (or MT heavily mitigates); melee stay clear of the 3y splash.',
    consequence: 'Perpetual Ray inflicts non-Esuna-able Magic Vulnerability Up (~11–12s), making follow-up Hydrothermal Missiles lethal without a tank swap or major cooldowns.',
    summary: true,
  },
  {
    id: 'attachment',
    name: 'Attachment (Single & Double Buster)',
    tell: 'Brawler equips 1 arm cannon (Single Buster) or 2 arm cannons (Double Buster) with no floor telegraph',
    categories: ['line', 'stack', 'tankbuster'],
    severity: 'lethal',
    action: '1 cannon: only MT stays in front (everyone else steps aside). 2 cannons: party stacks in front of Brawler to split Double Buster.',
    consequence: 'Staying in front for Single Buster hits allies heavily; failing to stack for Double Buster kills the main tank.',
    details: [
      'Brawler reuses Attachment during Brute Justice’s Abbreviated Intermission—always check how many arm cannons glow.',
    ],
    summary: true,
  },
  {
    id: 'double-rocket-punch',
    name: 'Double Rocket Punch',
    tell: '4.0s cast on Brute Justice’s primary target (3y shared tankbuster AoE)',
    categories: ['tankbuster', 'stack'],
    severity: 'lethal',
    action: 'Both tanks stack tightly in front of Brute Justice to split the hit (or MT invulns alone).',
    consequence: 'Taking Double Rocket Punch unshared without an invulnerability cooldown kills the main tank.',
    summary: true,
  },
  {
    id: 'apocalyptic-ray',
    name: 'Apocalyptic Ray',
    tell: '3.0s cast turning Brute Justice toward a random player before channeling a ~5s 25y frontal cone laser',
    categories: ['cone', 'cleave'],
    severity: 'lethal',
    action: 'Move behind or beside Brute Justice as soon as it turns and begins casting.',
    consequence: 'Standing in the laser barrage stacks Vulnerability Up every tick and deals rapid lethal damage.',
    summary: true,
  },
  {
    id: 'brawler-vortexer',
    name: 'Brawler & Vortexer (Duo Separation)',
    tell: 'Onslaughter falls and Brawler & Vortexer drop simultaneously',
    categories: ['adds', 'tankbuster'],
    severity: 'high',
    action: 'Each tank picks up one robot, pulls them to opposite sides (e.g., east and west) faced outward, and mitigates Magicked Mark / Brute Force.',
    consequence: 'Clumping the duo together overlaps tankbusters and frontal/AoE hazards across melee.',
    summary: true,
  },
  {
    id: 'swindler-blaster',
    name: 'Swindler & Blaster (Allied Arithmeticks)',
    tell: 'Brawler & Vortexer fall and Swindler & Blaster drop simultaneously; Swindler gains Allied Arithmeticks if near Blaster',
    categories: ['adds', 'debuff', 'tankbuster'],
    severity: 'high',
    action: 'Tanks pull Swindler and Blaster to opposite sides (e.g., north and south) and mitigate Magicked Mark / Brute Force tankbusters.',
    consequence: 'Keeping another boss close grants Swindler the Allied Arithmeticks buff, amplifying raid and tank damage.',
    summary: true,
  },
  {
    id: 'height',
    name: 'Height (Low & High Arithmeticks)',
    tell: '5.0s Height cast while half the arena rises; players receive red Low Arithmeticks or blue/purple High Arithmeticks',
    categories: ['arena', 'debuff'],
    severity: 'high',
    action: 'Stand on HIGH (raised) ground with red Low Arithmeticks, or on LOW ground with blue/purple High Arithmeticks.',
    consequence: 'Standing at the wrong elevation triggers Height Error for heavy damage and Vulnerability Up.',
    details: [
      'Swindler also casts Height during Brute Justice’s Abbreviated Intermission.',
    ],
    summary: true,
  },
  {
    id: 'enumeration',
    name: 'Enumeration',
    tell: '5y circle around a player with 2, 3, or 4 floating orbs overhead',
    categories: ['stack', 'debuff'],
    severity: 'high',
    action: 'Stand inside the circle with the exact number of players shown by the overhead orbs (counting the target); everyone else stays out.',
    consequence: 'Having too few or too many players inside deals heavy damage and inflicts Vulnerability Up to everyone hit.',
    summary: true,
  },
  {
    id: 'blaster-mirage',
    name: 'Blaster Mirage & Supercharge',
    tell: 'Blue arrow markers (Mirage) drop clones onto targeted players (5y AoE), then clones cast 5.0s Supercharge',
    categories: ['adds', 'line', 'aoe'],
    severity: 'high',
    action: 'Spread Mirage drops away from teammates and sidestep out of each clone’s front line before Supercharge finishes.',
    consequence: 'Mirage drops and Supercharge line dashes deal heavy damage and inflict Vulnerability Up.',
    details: [
      'In Normal mode, Blaster has no Mirage/Supercharge casts during Brute Justice’s Abbreviated Intermission (unlike Savage).',
    ],
    summary: true,
  },
  {
    id: 'abbreviated-intermission',
    name: 'Abbreviated Intermission (Robot Split)',
    tell: 'Triggered once after the first J Kick: Brute Justice separates into the robots around the arena',
    categories: ['adds', 'arena'],
    severity: 'high',
    action: 'Remember Minefield spots, drop Ice/Earth Missiles cleanly, watch Brawler’s 1/2 cannons, run from 100-megatonze Shock, resolve Height, and dodge Mega Beam.',
    consequence: 'Overlapping intermission mechanics cause rapid deaths and Vulnerability Up stacks before Brute Justice reforms.',
    details: [
      'Hidden Mine, Vortexer, Brawler, Onslaughter, and Swindler act in sequence; Blaster does not cast Mirage/Supercharge during Normal’s intermission.',
    ],
    summary: true,
  },
  {
    id: 'hidden-mine',
    name: 'Hidden Mine & Steam Bomb (Minefield)',
    tell: 'Hidden Mine casts 3.0s Minefield showing 5y spawn indicators that turn into invisible Steam Bombs',
    categories: ['aoe', 'cleanse'],
    severity: 'high',
    action: 'Remember where the initial 5y Minefield indicators appeared and avoid stepping over those spots for the rest of the intermission.',
    consequence: 'Stepping on a hidden Steam Bomb triggers Mine (12y AoE), dealing heavy damage and inflicting Vulnerability Up and Esuna-able Paralysis.',
    summary: true,
  },
  {
    id: '100-megatonze-shock',
    name: '100-megatonze Shock',
    tell: 'Pulsing proximity-falloff AoE marker appears during the Abbreviated Intermission',
    categories: ['proximity', 'raidwide'],
    severity: 'high',
    action: 'Move as far away from the proximity impact marker as possible while avoiding invisible Steam Bombs and missile puddles.',
    consequence: 'Standing close to Onslaughter’s 100-megatonze Shock impact deals heavy proximity damage.',
    summary: true,
  },
  {
    id: 'flarethrower',
    name: 'Flarethrower',
    tell: 'Instant 31y frontal cone AoE on Brute Justice’s active tank (overlaps Long Needle after J Kick)',
    categories: ['cone', 'cleave'],
    severity: 'high',
    action: 'Active tank faces Brute Justice away from the raid and NEVER joins the Long Needle party stack.',
    consequence: 'Cleaves allies in front or wipes the Long Needle stack if the active tank stands with the group.',
    summary: true,
  },
  {
    id: 'mega-beam',
    name: 'Mega Beam',
    tell: '4.0s untelegraphed cast firing a 70y × 6y frontal line laser toward a random player',
    categories: ['line', 'knockback'],
    severity: 'moderate',
    action: 'Watch who Onslaughter or Brute Justice turns toward and sidestep perpendicular out of its front.',
    consequence: 'Deals heavy damage, knocks back, and inflicts Vulnerability Up.',
    details: [
      'Used by Onslaughter in Phase 1, by Brute Justice in Phase 4, and during the Abbreviated Intermission.',
    ],
    summary: true,
  },
  {
    id: 'seed-of-the-sky',
    name: 'Seed of the Sky',
    tell: '3.0s cast placing 5y AoE circles beneath players during Onslaughter',
    categories: ['aoe', 'debuff'],
    severity: 'moderate',
    action: 'Move out of the circular ground telegraphs before they detonate.',
    consequence: 'Deals heavy damage and inflicts Vulnerability Up and Damage Down.',
    summary: true,
  },
  {
    id: 'ice-earth-missile',
    name: 'Ballistic Missile (Ice & Earth Missile)',
    tell: 'Blue marker (Ice Missile, 6y puddle) and 3.0s cast (Earth Missile, 5y puddle) from Vortexer',
    categories: ['puddle', 'debuff'],
    severity: 'moderate',
    action: 'Drop Ice Missile near the outer edge and step out of Earth Missile telegraphs; never stand in persistent puddles.',
    consequence: 'Ice puddles inflict non-Esuna-able Frostbite DoT; Earth puddles inflict non-Esuna-able Sludge DoT and Leaden slow.',
    summary: true,
  },
  {
    id: 'super-cyclone',
    name: 'Super Cyclone',
    tell: '3.0s cast by Vortexer for an 80y wind raidwide with knockback',
    categories: ['knockback', 'raidwide'],
    severity: 'moderate',
    action: 'Position with your back away from Ice/Earth Missile puddles (or use Arm’s Length / Surecast).',
    consequence: 'Deals raidwide damage and knocks players outward, potentially into Frostbite or Sludge puddles.',
    summary: true,
  },
  {
    id: 'long-needle',
    name: 'Missile Command (Long Needle)',
    tell: '3.0s cast spawning 6y AoEs under 4 players alongside a 6y stack marker on 1 player',
    categories: ['stack', 'aoe'],
    severity: 'moderate',
    action: 'Non-active-tank players gather on the stack marker while dodging the 4 ground AoE circles.',
    consequence: 'Failing to share kills the stack target; getting clipped by ground AoEs inflicts Vulnerability Up and Damage Down.',
    details: [
      'After the first J Kick, Long Needle overlaps with Flarethrower—the active tank must stay out of the party stack.',
    ],
    summary: true,
  },
  {
    id: 'super-jump',
    name: 'Super Jump',
    tell: '4.0s cast as Brute Justice targets a player for a 10y leap AoE',
    categories: ['aoe', 'spread'],
    severity: 'moderate',
    action: 'Bait away or spread clear of the targeted landing area before Brute Justice jumps.',
    consequence: 'Caught players take heavy splash damage, Stun, and Vulnerability Up.',
    summary: true,
  },
  {
    id: 'transform-brute-justice',
    name: 'Transform & J Kick',
    tell: 'Robots merge with Transform (80y raidwide + knockback); Brute Justice later leaps off-arena and slams center with J Kick (80y raidwide)',
    categories: ['raidwide', 'knockback'],
    severity: 'low',
    action: 'Group near center for Transform’s knockback and heal through both Transform and J Kick raidwides.',
    consequence: 'Party-wide damage and knockback; the first J Kick initiates the Abbreviated Intermission.',
    summary: true,
  },
  {
    id: 'raidwides-mind-short',
    name: 'Mind Blast & Short Needle',
    tell: 'Instant 80y Mind Blast (Blaster) and 3-hit Short Needle raidwide volleys (Brute Justice)',
    categories: ['raidwide'],
    severity: 'low',
    action: 'Stay grouped for AoE healing and mitigate through multi-hit raidwides.',
    consequence: 'Sustained party-wide damage.',
    summary: true,
  },
];

// ─────────────────────────── Guide ───────────────────────────

const guide: Guide = {
  dutyId: 'alexander-8',
  difficulty: 'normal',
  encounters: [
    {
      id: 'brute-justice',
      name: 'Brute Justice',
      coverage: { summary: 'complete', detailed: 'complete' },
      overview:
        'A continuous four-stage gauntlet with no mid-fight checkpoint: defeat Onslaughter (swap Perpetual Ray, burn Steam Regulators, intercept Discoid orbs), separate Brawler & Vortexer (1- vs 2-cannon Attachment, Ice/Earth puddles), separate Swindler & Blaster (Height elevation, Enumeration, Mirages), then defeat Brute Justice through Transform, Double Rocket Punch, Flarethrower/Long Needle, Apocalyptic Ray, and one Abbreviated Intermission.',
      mechanics,
      phases: [
        {
          id: 'p1-onslaughter',
          name: 'Phase 1 — Onslaughter',
          trigger: 'Pull',
          order: 'fixed',
          sequence: [
            { mechanic: 'perpetual-ray', note: 'Swap tanks or heavily mitigate before Hydrothermal Missile' },
            { mechanic: 'mega-beam', note: 'Watch who Onslaughter faces; sidestep out of front' },
            { mechanic: 'seed-of-the-sky', note: 'Step out of 5y ground circles' },
            { mechanic: 'steam-regulators', note: 'Execution spawns 4 Regulators; burn before Retribution' },
            { mechanic: 'discoid', note: 'Tanks intercept 4 tethered Steam Gasket orbs' },
          ],
        },
        {
          id: 'p2-brawler-vortexer',
          name: 'Phase 2 — Brawler & Vortexer',
          trigger: 'Onslaughter defeated',
          order: 'variable',
          sequence: [
            { mechanic: 'brawler-vortexer', note: 'Tanks pull Brawler & Vortexer to opposite sides' },
            { mechanic: 'attachment', note: '1 cannon = step aside; 2 cannons = stack in front' },
            { mechanic: 'ice-earth-missile', note: 'Drop Ice Missile at edge; dodge Earth Missile' },
            { mechanic: 'super-cyclone', note: 'Angle knockback away from puddles or use immunity' },
          ],
        },
        {
          id: 'p3-swindler-blaster',
          name: 'Phase 3 — Swindler & Blaster',
          trigger: 'Brawler & Vortexer defeated',
          order: 'variable',
          sequence: [
            { mechanic: 'swindler-blaster', note: 'Keep Swindler away from Blaster to avoid Allied Arithmeticks' },
            { mechanic: 'raidwides-mind-short', note: 'Heal repeated Mind Blast raidwides' },
            { mechanic: 'blaster-mirage', note: 'Dodge Mirage drops and Supercharge line dashes' },
            { mechanic: 'height', note: 'Red Low Arithmeticks -> High ground; blue High -> Low ground' },
            { mechanic: 'enumeration', note: 'Match exact 2, 3, or 4 player count in circle' },
          ],
        },
        {
          id: 'p4-brute-justice',
          name: 'Phase 4 — Brute Justice',
          trigger: 'Swindler & Blaster defeated (Transform)',
          order: 'variable',
          sequence: [
            { mechanic: 'transform-brute-justice', note: 'Heal Transform raidwide + knockback' },
            { mechanic: 'double-rocket-punch', note: 'Both tanks stack in front (or invuln)' },
            { mechanic: 'flarethrower', note: 'Face boss away; active tank stays out of Long Needle stack' },
            { mechanic: 'long-needle', note: 'Non-MT stack on marker while dodging 4 circles' },
            { mechanic: 'raidwides-mind-short', note: 'Short Needle 3-hit raidwide volley' },
            { mechanic: 'apocalyptic-ray', note: 'Move behind/beside Brute Justice as it turns' },
            { mechanic: 'super-jump', note: 'Bait/spread clear of 10y leap splash' },
            { mechanic: 'mega-beam', note: 'Sidestep out of Brute Justice’s front line' },
            { mechanic: 'transform-brute-justice', note: 'First J Kick launches the Abbreviated Intermission' },
            { mechanic: 'final-sentence', note: '10s hard enrage if fight exceeds ~10–12 minutes' },
          ],
        },
        {
          id: 'p5-intermission',
          name: 'Abbreviated Intermission',
          trigger: 'First J Kick (~mid Phase 4)',
          order: 'fixed',
          sequence: [
            {
              mechanic: 'abbreviated-intermission',
              note: 'Hidden Mine, Vortexer, Brawler, Onslaughter, Swindler act (no Blaster Mirages)',
            },
            { mechanic: 'hidden-mine', note: 'Remember Minefield 5y spots; avoid invisible Steam Bombs' },
            { mechanic: 'ice-earth-missile', note: 'Drop Ice Missile at edge; step out of Earth Missile' },
            { mechanic: 'attachment', note: '1 cannon = step aside; 2 cannons = stack in front' },
            { mechanic: '100-megatonze-shock', note: 'Run away from proximity impact marker' },
            { mechanic: 'height', note: 'Resolve Low/High Arithmeticks elevation check' },
            { mechanic: 'mega-beam', note: 'Dodge Onslaughter’s Mega Beam before robots reform' },
          ],
        },
      ],
    },
  ],
  sources: [CW_SRC, AK_SRC, CB_TXT_SRC, CB_TS_SRC, XIV_SRC, XIV_ST_SRC],
  validation: {
    status: 'approved',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: ACCESSED,
    reviewedBy: 'rannieryjesuino',
    notes:
      'Researched from Console Games Wiki, Akurōsia GitHub mirror, Cactbot a8n.txt/a8n.ts, and XIVAPI v2; independently audited by subagent 633a93f7-add0-4696-8ceb-fdff4c9cc919 (added: 0; fixed 0x1636 proximity telegraph, Normal Abbreviated Intermission actor list, and invisible Steam Bombs). Summary and Detailed phase coverage complete (0 inventory gaps). Approved by maintainer.',
  },
};

const withRoleTips = withTips(guide, {
  'steam-regulators': {
    dps: 'Burn all four Steam Regulators down as soon as Execution spawns them.',
  },
  discoid: {
    tank: 'Intercept drifting Steam Gasket orbs away from teammates before they reach tethered players.',
  },
  'perpetual-ray': {
    tank: 'Swap tanks on Perpetual Ray (Magic Vulnerability Up) or use heavy mitigation before Hydrothermal Missile.',
    dps: 'Melee stay outside 3y of the main tank during Hydrothermal Missile.',
  },
  attachment: {
    tank: 'Hold Brawler still facing away; pop mitigation for Single Buster.',
  },
  'double-rocket-punch': {
    tank: 'Both tanks stack tightly in front of Brute Justice to share Double Rocket Punch (or invuln alone).',
  },
  'brawler-vortexer': {
    tank: 'Grab one robot each, pull them to opposite sides faced away, and mitigate Magicked Mark / Brute Force.',
  },
  'swindler-blaster': {
    tank: 'Keep Swindler and Blaster on opposite sides so Swindler does not gain Allied Arithmeticks.',
  },
  'hidden-mine': {
    healer: 'Esuna Paralysis if anyone triggers an invisible Steam Bomb.',
  },
  flarethrower: {
    tank: 'Face Brute Justice away and NEVER enter the Long Needle party stack after J Kick.',
  },
  'super-cyclone': {
    tank: 'Use Arm’s Length or angle away from Ice/Earth puddles.',
    healer: 'Heal Super Cyclone raidwide damage and watch anyone pushed into Frostbite or Sludge.',
  },
  'raidwides-mind-short': {
    healer: 'Heal through repeated Mind Blast casts and 3-hit Short Needle volleys.',
  },
});

export const alexander8: Guide = withVisuals(withRoleTips, {
  'brute-justice/final-sentence': finalSentence,
  'brute-justice/steam-regulators': steamRegulators,
  'brute-justice/discoid': discoid,
  'brute-justice/perpetual-ray': perpetualRay,
  'brute-justice/attachment': attachment,
  'brute-justice/double-rocket-punch': doubleRocketPunch,
  'brute-justice/apocalyptic-ray': apocalypticRay,
  'brute-justice/brawler-vortexer': brawlerVortexer,
  'brute-justice/swindler-blaster': swindlerBlaster,
  'brute-justice/height': heightDiagram,
  'brute-justice/enumeration': enumeration,
  'brute-justice/blaster-mirage': blasterMirage,
  'brute-justice/abbreviated-intermission': abbreviatedIntermission,
  'brute-justice/hidden-mine': hiddenMine,
  'brute-justice/100-megatonze-shock': shock100Megatonze,
  'brute-justice/flarethrower': flarethrower,
  'brute-justice/mega-beam': megaBeam,
  'brute-justice/seed-of-the-sky': seedOfTheSky,
  'brute-justice/ice-earth-missile': iceEarthMissile,
  'brute-justice/super-cyclone': superCyclone,
  'brute-justice/long-needle': longNeedle,
  'brute-justice/super-jump': superJump,
  'brute-justice/transform-brute-justice': transformBruteJustice,
  'brute-justice/raidwides-mind-short': raidwidesMindShort,
});
