import {
  FULL_PARTY,
  players,
  raidwide,
  ring,
  staging,
  tankSwap,
  tankbuster,
} from '../../diagram/templates';
import type { DiagramDef, Effect, Vec } from '../../diagram/types';
import type { Guide, Mechanic } from '../types';
import { withTips, withVisuals } from './shared';

const ACCESSED = '2026-12-03';

const CW_SRC = {
  title: 'Console Games Wiki — Alexander - The Cuff of the Son',
  url: 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Cuff_of_the_Son',
  supports:
    'Normal-mode walkthrough for Serviceway #763 trash, Blaster, Brawler, Swindler, and Vortexer, including tank-swap thresholds and Ultra Flash line-of-sight.',
  accessed: ACCESSED,
};

const AK_SRC = {
  title: 'Akurōsia — Alexander - The Cuff of the Son combat data',
  url: 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-cuff-of-the-son.html',
  supports:
    'Normal-mode (iLvl 200, Patch 3.2) boss action IDs, add roster (Steam Bomb, Blaster Mirage, Waterspout, Gelid Gaol, trash), and status IDs/durations including Leaden (0x43).',
  accessed: ACCESSED,
};

const CB_SRC = {
  title: 'Cactbot — A6 Normal timeline (a6n.txt)',
  url: 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/03-hw/raid/a6n.txt',
  supports:
    'Exact Normal-mode ability order, loop timings across Machinery Bays 67–70, and verification that Savage mechanics/adds are absent.',
  accessed: ACCESSED,
};

const XIV_SRC = {
  title: 'XIVAPI v2 — Action sheet (Midas A6 Normal)',
  url: 'https://v2.xivapi.com/api/sheet/Action?rows=1919,1920,1929,4908,5620,5633,5653,5659,5666,5898,5899,5901,5902,5906,5907,5909,5911,5912,5913,5915,5916,5917,5918,5919,5921,5922,5924,5926,5927,5928&fields=Name,Cast100ms,EffectRange,XAxisModifier,CastType',
  supports:
    'Verified English action spellings, cast times, effect ranges, line widths, and cast types for all A6 Normal boss and trash actions.',
  accessed: ACCESSED,
};

const XIV_STATUS_SRC = {
  title: 'XIVAPI v2 — Status sheet (Midas A6 Normal)',
  url: 'https://v2.xivapi.com/api/sheet/Status?rows=17,67,202,285,287,657,658,714,1021,1022,1023&fields=Name,Description,CanDispel,MaxStacks',
  supports:
    'Verified English status names, descriptions, max stack counts, and Esuna dispellability (Paralysis CanDispel=true; Leaden/Arithmeticks/Compressed Water/Vulns CanDispel=false).',
  accessed: ACCESSED,
};

const BAY = { shape: 'square' as const };
const STAGING = staging(FULL_PARTY);

// ─────────────────────────── Blaster Diagrams ───────────────────────────

const mirageSupercharge: DiagramDef = {
  arena: BAY,
  steps: [
    { caption: 'Mirage marks 4 players; spread out to space clone drops', duration: 1900 },
    { caption: 'Blaster Mirages drop and telegraph 70y × 5y Supercharge', duration: 2200 },
    { caption: 'Sidestep every Mirage line before the 5.0s cast fires', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'm1', pos: [-34, -32], label: 'Mirage', size: 3.4, steps: [1, 2] },
    { kind: 'add', id: 'm2', pos: [34, -6], label: 'Mirage', size: 3.4, steps: [1, 2] },
    { kind: 'add', id: 'm3', pos: [-34, 14], label: 'Mirage', size: 3.4, steps: [1, 2] },
    { kind: 'add', id: 'm4', pos: [34, 32], label: 'Mirage', size: 3.4, steps: [1, 2] },
    ...players(FULL_PARTY, {
      t1: [[0, -15], [0, -18], [0, -18]],
      t2: [[14, -6], [14, -18], [14, -18]],
      h1: [[-18, 8], [-34, 14], [-24, 23]],
      h2: [[18, 8], [34, 32], [24, 4]],
      d1: [[-10, 14], [-34, -32], [-24, -20]],
      d2: [[10, 14], [34, -6], [24, -20]],
      d3: [[-14, 24], [-12, 4], [-12, 4]],
      d4: [[14, 24], [10, 23], [10, 23]],
    }),
  ],
  effects: [
    ...['d1', 'd2', 'h1', 'h2'].map((id): Effect => ({
      kind: 'marker',
      marker: 'spread',
      on: id,
      r: 7,
      steps: [0, 1],
      resolve: 1,
    })),
    { kind: 'line', from: 'm1', dir: 90, width: 7, length: 72, steps: [1, 2], resolve: 2 },
    { kind: 'line', from: 'm2', dir: 270, width: 7, length: 72, steps: [1, 2], resolve: 2 },
    { kind: 'line', from: 'm3', dir: 90, width: 7, length: 72, steps: [1, 2], resolve: 2 },
    { kind: 'line', from: 'm4', dir: 270, width: 7, length: 72, steps: [1, 2], resolve: 2 },
  ],
  alt: 'Mirage marks four players to drop 5y Blaster Mirage clones, which then cast a 70y by 5y Supercharge dash along their facing direction. Spread out for clone drops and sidestep out of every line.',
  keyStep: 2,
  note: 'Clone drop positions and dash directions illustrative.',
};

const minefield: DiagramDef = {
  arena: BAY,
  steps: [
    { caption: 'Minefield (3.0s): visible Steam Bombs arm on the floor', duration: 1900 },
    { caption: 'Tank pulls Blaster clear; stay outside 12y mine blasts', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [[0, 0], [-18, -22]], facing: 0 },
    { kind: 'add', id: 'b1', pos: [18, -10], label: 'Mine', size: 3.4 },
    { kind: 'add', id: 'b2', pos: [24, 16], label: 'Mine', size: 3.4 },
    { kind: 'add', id: 'b3', pos: [-2, 24], label: 'Mine', size: 3.4 },
    { kind: 'add', id: 'b4', pos: [-24, 16], label: 'Mine', size: 3.4 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [-18, -36]],
      t2: [[12, -6], [-4, -24]],
      h1: [[-16, 12], [-34, -10]],
      h2: [[16, 12], [-4, -10]],
      d1: [[-8, 12], [-26, -4]],
      d2: [[8, 12], [-14, -6]],
      d3: [[-10, 22], [-34, -24]],
      d4: [[10, 22], [-12, -14]],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'b1', r: 10, tone: 'danger', resolve: 1 },
    { kind: 'circle', at: 'b2', r: 10, tone: 'danger', resolve: 1 },
    { kind: 'circle', at: 'b3', r: 10, tone: 'danger', resolve: 1 },
    { kind: 'circle', at: 'b4', r: 10, tone: 'danger', resolve: 1 },
    { kind: 'arrow', from: [0, 0], to: [-15, -18], steps: [0, 1] },
  ],
  alt: 'Minefield deploys visible Steam Bombs around the arena that detonate in a 12y AoE with knockback, Vulnerability Up, and Paralysis if stepped near. The main tank pulls Blaster into clear space while everyone avoids the mines.',
  keyStep: 1,
  note: 'Mine placement and blast radius illustrative.',
};

const blasterBruteForce = tankbuster({
  arena: BAY,
  caption: 'Brute Force: instant physical tankbuster on the MT',
  alt: 'Blaster hits the main tank with Brute Force, an instant single-target physical tankbuster. Mitigate as needed; no tank swap is required in Normal.',
});

const mindBlast = raidwide({
  arena: BAY,
  caption: 'Mind Blast: instant unavoidable raidwide; heal through',
  alt: 'Blaster emits Mind Blast, an instant arena-wide magic AoE with no cast bar to interrupt. Healers recover the party.',
});

// ─────────────────────────── Brawler Diagrams ───────────────────────────

const doubleBuster: DiagramDef = {
  arena: BAY,
  steps: [
    { caption: 'Double Cannons: party moves in front of Brawler to share', duration: 1900 },
    { caption: 'All 8 players stack in the beam to split Double Buster', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -13], [-4, -15]],
      t2: [[12, -6], [4, -15]],
      d1: [[-8, 12], [-4, -22]],
      d2: [[8, 12], [4, -22]],
      d3: [[-12, 22], [-4, -29]],
      d4: [[12, 22], [4, -29]],
      h1: [[-18, 10], [-4, -36]],
      h2: [[18, 10], [4, -36]],
    }),
  ],
  effects: [
    { kind: 'line', from: 'boss', dir: 0, width: 16, length: 48, tone: 'warn', resolve: 1 },
    { kind: 'marker', marker: 'line-stack', on: 'd1', steps: [0, 1], resolve: 1 },
    { kind: 'arrow', from: [0, 16], to: [0, -14], steps: [0, 1] },
  ],
  alt: 'When Brawler equips cannons on both arms, it fires Double Buster, a lethal 70y by 16y frontal laser that bypasses tank invulnerabilities. The tank and the entire party stack together in front of Brawler to share the hit.',
  keyStep: 1,
};

const singleBuster: DiagramDef = {
  arena: BAY,
  steps: [
    { caption: 'Single Cannon: 70y × 8y laser targets the main tank', duration: 1900 },
    { caption: 'MT mitigates alone in front; everyone else stays behind', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -14]],
      t2: [[12, -6], [20, -4]],
      h1: [STAGING.h1!, [-18, 12]],
      h2: [STAGING.h2!, [18, 12]],
      d1: [STAGING.d1!, [-10, 16]],
      d2: [STAGING.d2!, [10, 16]],
      d3: [STAGING.d3!, [-12, 26]],
      d4: [STAGING.d4!, [12, 26]],
    }),
  ],
  effects: [
    { kind: 'line', from: 'boss', dir: 0, width: 10, length: 48, resolve: 1 },
    { kind: 'marker', marker: 'tankbuster', on: 't1', steps: [0, 1], resolve: 1 },
  ],
  alt: 'When Brawler equips a single arm cannon, it fires Single Buster in a 70y by 8y frontal line at the main tank. The main tank faces it away and mitigates solo while everyone else stays behind Brawler.',
  keyStep: 1,
};

const rocketDrillTargets = ring(8, 36, 0);
const rocketDrill: DiagramDef = {
  arena: BAY,
  steps: [
    { caption: 'Drill Arm: spread out and run away from Brawler', duration: 1900 },
    { caption: 'Take Rocket Drill far from boss and teammates', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(
      FULL_PARTY,
      Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [STAGING[m.id]!, rocketDrillTargets[i]!]])),
    ),
  ],
  effects: [
    { kind: 'circle', at: 'boss', r: 22, tone: 'danger', resolve: 1 },
    { kind: 'circle', at: 'boss', r: 10, tone: 'fire', resolve: 1 },
    { kind: 'marker', marker: 'target', on: 'd3', steps: [0, 1], resolve: 1 },
  ],
  alt: 'When Brawler equips a drill arm, Rocket Drill strikes a random player with proximity-falloff damage. Spread out and move far away from Brawler to minimize the hit.',
  keyStep: 1,
  note: 'Proximity falloff radius illustrative.',
};

const brawlerMagickedMark = tankSwap({
  arena: BAY,
  captions: [
    'Magicked Mark: tankbuster stacks Magic Vuln Up',
    'MT mitigates hit (~40s non-Esuna-able debuff)',
    'OT provokes and swaps at 3–4 stacks',
  ],
  alt: 'Brawler hits the main tank with Magicked Mark, applying stacking Magic Vulnerability Up. Tanks swap after 3 to 4 stacks.',
});

// ─────────────────────────── Swindler Diagrams ───────────────────────────

const raisedCheckerTiles: Vec[] = [
  [-37.5, -50],
  [12.5, -50],
  [-12.5, -25],
  [37.5, -25],
  [-37.5, 0],
  [12.5, 0],
  [-12.5, 25],
  [37.5, 25],
];

const heightDiagram: DiagramDef = {
  arena: BAY,
  steps: [
    { caption: 'Height: red tiles rise; Low (red) vs High (purple) debuffs', duration: 2000 },
    { caption: 'Low stands on raised red tiles; High stays on lowered floor', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      // Low Arithmeticks (red target marker) -> end on raised red tiles
      t1: [[0, -14], [-12.5, -14]],
      h1: [[-18, 8], [-36, 12.5]],
      d1: [[-10, 20], [-12.5, 36]],
      d3: [[12, 18], [12.5, 12.5]],
      // High Arithmeticks (purple doom marker) -> end on lowered dark tiles
      t2: [[14, -12], [14, -14]],
      h2: [[20, 12], [36, 12.5]],
      d2: [[6, 14], [-14, 14]],
      d4: [[14, 34], [14, 36]],
    }),
  ],
  effects: [
    ...raisedCheckerTiles.map((from): Effect => ({
      kind: 'line',
      from,
      dir: 180,
      width: 25,
      length: 25,
      tone: 'fire',
    })),
    ...['t1', 'h1', 'd1', 'd3'].map((id): Effect => ({
      kind: 'marker',
      marker: 'target',
      on: id,
      steps: [0, 1],
      resolve: 1,
    })),
    ...['t2', 'h2', 'd2', 'd4'].map((id): Effect => ({
      kind: 'marker',
      marker: 'doom',
      on: id,
      steps: [0, 1],
      resolve: 1,
    })),
    { kind: 'arrow', from: [-18, 8], to: [-33, 12], steps: [0, 1] },
    { kind: 'arrow', from: [20, 12], to: [33, 12], steps: [0, 1] },
    { kind: 'arrow', from: [6, 14], to: [-11, 14], steps: [0, 1] },
  ],
  alt: 'Swindler casts Height (5.0s), raising glowing red checkerboard tiles while assigning Low Arithmeticks (red) or High Arithmeticks (purple). Low Arithmeticks players move onto raised red tiles and High Arithmeticks players stand on lowered tiles before Height Error resolves.',
  keyStep: 1,
  note: 'Checkerboard tile layout illustrative; red crosshairs = Low, purple = High.',
};

const enumerationDiagram: DiagramDef = {
  arena: BAY,
  steps: [
    { caption: 'Enumeration: glowing orbs (2, 3, or 4) mark target rings', duration: 1900 },
    { caption: 'Match the exact player count inside each 5y circle', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -10], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [[0, -24], [0, -24]],
      t2: [[14, -10], [14, -10]],
      h1: [[-22, 16], [-22, 12]],
      d1: [[-10, 16], [-28, 22]],
      d3: [[-16, 28], [-16, 22]],
      h2: [[22, 16], [27, 16]],
      d2: [[10, 16], [17, 16]],
      d4: [[0, 28], [0, 34]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [-22, 16], r: 12, tone: 'warn', resolve: 1 },
    { kind: 'circle', at: [22, 16], r: 10, tone: 'warn', resolve: 1 },
    { kind: 'marker', marker: 'stack', on: 'h1', r: 12, steps: [0, 1], resolve: 1 },
    { kind: 'marker', marker: 'stack', on: 'd2', r: 10, steps: [0, 1], resolve: 1 },
  ],
  alt: 'Enumeration places 2, 3, or 4 glowing orbs over targeted players and draws a 5y ring around them. Exactly that number of players must stand inside each circle when it detonates to nullify damage and Vulnerability Up.',
  keyStep: 1,
  note: '2, 3, or 4 orbs may appear; shown with 3-player (west) and 2-player (east) rings.',
};

const bioArithmeticks = raidwide({
  arena: BAY,
  caption: 'Bio-arithmeticks: 3.0s unavoidable raidwide; heal through',
  alt: 'Swindler casts Bio-arithmeticks (3.0s), hitting the entire arena with magic damage. Stay grouped for AoE healing.',
});

const swindlerMagickedMark = tankbuster({
  arena: BAY,
  caption: 'Magicked Mark: instant tankbuster (no Vuln Up in Normal)',
  alt: 'Swindler strikes the main tank with Magicked Mark. It inflicts no Magic Vulnerability Up in Normal, so tanks only swap if one takes Vulnerability Up from Height Error.',
});

// ─────────────────────────── Vortexer Diagrams ───────────────────────────

const ultraFlashSpots = ring(8, 10, 22.5, [0, 33]);
const ultraFlash: DiagramDef = {
  arena: BAY,
  steps: [
    { caption: 'Ultra Flash (8.0s): lethal LoS wipe cast begins', duration: 1900 },
    { caption: 'Everyone hides behind the frozen Gelid Gaol boulder', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -10], facing: 180 },
    { kind: 'add', id: 'gaol', pos: [0, 12], label: 'Gelid Gaol', size: 4.5 },
    ...players(FULL_PARTY, {
      t1: [[0, -24], ultraFlashSpots[0]!],
      t2: [[14, -10], ultraFlashSpots[1]!],
      h1: [[-18, 6], ultraFlashSpots[2]!],
      h2: [[18, 6], ultraFlashSpots[3]!],
      d1: [[-10, 8], ultraFlashSpots[4]!],
      d2: [[10, 8], ultraFlashSpots[5]!],
      d3: [[-14, 24], ultraFlashSpots[6]!],
      d4: [[14, 24], ultraFlashSpots[7]!],
    }),
  ],
  effects: [
    { kind: 'raidwide', tone: 'danger', resolve: 1 },
    { kind: 'puddle', at: [0, 12], r: 6, tone: 'ice' },
    { kind: 'circle', at: [0, 33], r: 14, tone: 'safe', steps: [1, 1] },
    { kind: 'arrow', from: [0, -24], to: [10, 22], steps: [0, 1] },
  ],
  alt: 'Vortexer casts Ultra Flash (8.0s), an arena-wide wipe attack. All players must break line-of-sight by standing directly behind the frozen Gelid Gaol ice boulder on the side opposite Vortexer.',
  keyStep: 1,
  note: 'Boulder position and cover shadow illustrative.',
};

const iceMissile: DiagramDef = {
  arena: BAY,
  steps: [
    { caption: 'Ice Missile marks players; bring 1 marker onto Waterspout', duration: 1900 },
    { caption: 'Ice ring clips Waterspout, freezing it into Gelid Gaol', duration: 2200 },
    { caption: 'Step out of Frostbite ice rings; keep Gelid Gaol intact', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -10], facing: 180 },
    { kind: 'add', id: 'spout', pos: [0, 14], label: 'Waterspout', size: 3.8, steps: [0, 0] },
    { kind: 'add', id: 'gaol', pos: [0, 14], label: 'Gelid Gaol', size: 4.5, steps: [1, 2] },
    ...players(FULL_PARTY, {
      t1: [[0, -24], [0, -24], [0, -24]],
      t2: [[12, -14], [12, -14], [12, -14]],
      h1: [[-20, 4], [-20, 4], [-20, 4]],
      h2: [[20, 4], [20, 4], [20, 4]],
      d1: [[-16, 12], [6, 14], [18, 22]],
      d2: [[16, -6], [28, -14], [34, -26]],
      d3: [[-12, 26], [-12, 26], [-12, 26]],
      d4: [[6, 28], [6, 28], [6, 28]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'spread', on: 'd1', r: 8, steps: [0, 1], resolve: 1 },
    { kind: 'marker', marker: 'spread', on: 'd2', r: 8, steps: [0, 1], resolve: 1 },
    { kind: 'puddle', at: [6, 14], r: 8, tone: 'ice', steps: [1, 2] },
    { kind: 'puddle', at: [28, -14], r: 8, tone: 'ice', steps: [1, 2] },
    { kind: 'arrow', from: [-16, 12], to: [2, 14], steps: [0, 1] },
  ],
  alt: 'Ice Missile targets players with 6y ice AoEs that leave Frostbite puddles. At least one targeted player must overlap their ring onto the Waterspout to freeze it into a Gelid Gaol ice boulder before Ultra Flash, then step out of the ice puddles.',
  keyStep: 1,
  note: 'Ice Missile target count and positions illustrative.',
};

const cycloneIn = ring(8, 11, 15);
const cycloneOut = ring(8, 30, 15);
const superCyclone: DiagramDef = {
  arena: BAY,
  steps: [
    { caption: 'Super Cyclone (3.0s): raidwide knockback from Vortexer', duration: 1900 },
    { caption: 'Angle away from hazards or use Arm’s Length / Surecast', duration: 2200 },
    { caption: 'Ride knockback into safe floor away from puddles', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'gaol', pos: [0, 20], label: 'Gelid Gaol', size: 4 },
    ...players(
      FULL_PARTY,
      Object.fromEntries(
        FULL_PARTY.map((m, i) => [m.id, [STAGING[m.id]!, cycloneIn[i]!, cycloneOut[i]!]]),
      ),
    ),
  ],
  effects: [
    { kind: 'puddle', at: [-28, -24], r: 8, tone: 'fire' },
    { kind: 'puddle', at: [28, 24], r: 8, tone: 'fire' },
    { kind: 'knockback', at: [0, 0], r: 24, tone: 'warn', steps: [1, 2], resolve: 2 },
  ],
  alt: 'Vortexer casts Super Cyclone (3.0s), knocking every player outward from the boss twice per rotation. Angle yourself toward safe floor away from Earth Missile puddles and toward cover before Ultra Flash, or use Arm’s Length or Surecast.',
  keyStep: 1,
  note: 'Hazard puddle positions illustrative.',
};

const crashingWave: DiagramDef = {
  arena: BAY,
  steps: [
    { caption: 'Elemental Jammer: Compressed Water counts down (21s)', duration: 1900 },
    { caption: 'Holder drops Crashing Wave off-center; spawns Waterspout', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -10], facing: 180 },
    { kind: 'add', id: 'spout', pos: [0, 16], label: 'Waterspout', size: 3.8, steps: [1, 1] },
    ...players(FULL_PARTY, {
      t1: [[0, -24], [0, -24]],
      t2: [[14, -10], [14, -10]],
      h1: [[-20, 6], [-22, 6]],
      h2: [[20, 6], [22, 6]],
      d1: [[-10, 10], [0, 16]],
      d2: [[10, 10], [16, 18]],
      d3: [[-14, 24], [-18, 26]],
      d4: [[14, 24], [14, 30]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'target', on: 'd1', steps: [0, 1], resolve: 1 },
    { kind: 'circle', at: [0, 16], r: 10, tone: 'ice', steps: [1, 1], resolve: 1 },
    { kind: 'arrow', from: [-10, 10], to: [-2, 15], steps: [0, 1] },
  ],
  alt: 'Elemental Jammer inflicts Compressed Water (21s) on one player. When it expires, Crashing Wave explodes in an 8y water AoE and spawns a Waterspout at that spot; place it clear of Earth Missile puddles so Ice Missile can freeze it safely.',
  keyStep: 1,
};

const earthMissile: DiagramDef = {
  arena: BAY,
  steps: [
    { caption: 'Earth Missile (3.0s): telegraphs 5y puddles on players', duration: 1900 },
    { caption: 'Dodge circles; puddles inflict Sludge + Leaden slow', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -10], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [[0, -24], [0, -24]],
      t2: [[14, -10], [14, -10]],
      h1: [[-20, 8], [-32, 0]],
      h2: [[20, 8], [20, 8]],
      d1: [[-12, 16], [-12, 16]],
      d2: [[12, 16], [26, 20]],
      d3: [[-16, 26], [-4, 34]],
      d4: [[16, 26], [16, 26]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [-20, 8], r: 7, tone: 'fire', resolve: 1 },
    { kind: 'circle', at: [12, 16], r: 7, tone: 'fire', resolve: 1 },
    { kind: 'circle', at: [-16, 26], r: 7, tone: 'fire', resolve: 1 },
  ],
  alt: 'Earth Missile drops 5y lava/earth hazard puddles beneath players. Step out of the telegraphs and stay clear of the lingering pools, which inflict Sludge DoT and non-Esuna-able Leaden slow.',
  keyStep: 1,
  note: 'Missile count and placement illustrative; keep puddles away from the Waterspout.',
};

const vortexerBruteForce = tankSwap({
  arena: BAY,
  captions: [
    'Brute Force: tankbuster stacks Physical Vuln Up',
    'MT mitigates (~40s non-Esuna-able debuff)',
    'OT provokes and swaps at 2 stacks',
  ],
  alt: 'Vortexer strikes the main tank with Brute Force, inflicting stacking Physical Vulnerability Up. Tanks swap after two stacks.',
});

// ─────────────────────────── Mechanics ───────────────────────────

const blasterMechanics: Mechanic[] = [
  {
    id: 'mirage-supercharge',
    name: 'Mirage & Supercharge',
    tell: 'Marks 4 players and drops Blaster Mirage clones that telegraph 70y × 5y lines (5.0s)',
    categories: ['spread', 'line', 'adds'],
    severity: 'high',
    action: 'Marked players spread out to space clone drops, then sidestep every Blaster Mirage dash line.',
    consequence: 'Overlapping Mirage drops or getting clipped by Supercharge deals heavy damage and inflicts 45s Vulnerability Up.',
    details: [
      'Normal mode spawns 4 Blaster Mirages that only cast Supercharge — there is no 5-Mirage Mind Blast add phase, Blinder, or Power Tackle from Savage.',
    ],
    summary: true,
  },
  {
    id: 'minefield',
    name: 'Minefield & Steam Bombs',
    tell: '3.0s Minefield cast deploying visible Steam Bomb proximity mines around the floor',
    categories: ['aoe', 'knockback', 'cleanse'],
    severity: 'moderate',
    action: 'Keep clear of armed Steam Bombs; tank adjusts Blaster into open floor for safe melee uptime.',
    consequence: 'Stepping near a mine triggers a 12y Mine blast with knockback, 45s Vulnerability Up, and Esuna-able Paralysis.',
    details: [
      'Normal mode has only visible Steam Bombs (Hidden Minefield is Savage-only).',
    ],
    summary: true,
  },
  {
    id: 'brute-force',
    name: 'Brute Force',
    tell: 'Instant single-target physical tankbuster on the main tank',
    categories: ['tankbuster'],
    severity: 'moderate',
    action: 'Tank uses personal mitigation; no tank swap is required on Blaster in Normal.',
    consequence: 'Heavy physical damage on the main tank.',
    summary: true,
  },
  {
    id: 'mind-blast',
    name: 'Mind Blast',
    tell: 'Instant 80y unavoidable raidwide magic AoE',
    categories: ['raidwide'],
    severity: 'low',
    action: 'Healers heal through periodic party-wide damage.',
    consequence: 'Raidwide magic damage (no interruptible cast bar or Confusion in Normal).',
    summary: true,
  },
];

const brawlerMechanics: Mechanic[] = [
  {
    id: 'double-buster',
    name: 'Double Buster (Double Cannons)',
    tell: 'Attachment swaps both arms to cannons (~6s before firing a 70y × 16y frontal laser)',
    categories: ['stack', 'line', 'tankbuster'],
    severity: 'lethal',
    action: 'All 8 players stack together in front of Brawler to split the laser damage.',
    consequence: 'Deals lethal damage that bypasses tank invulnerabilities if soaked alone or by too few players.',
    details: [
      'Watch Brawler’s arms during Attachment: two arm cannons = stack in front; one arm cannon = MT solo; drill arm = spread out and away.',
      'Normal mode has no Double Drill or Power Plasma orb phase.',
    ],
    summary: true,
  },
  {
    id: 'single-buster',
    name: 'Single Buster (Single Cannon)',
    tell: 'Attachment equips one arm cannon (~6s before firing a 70y × 8y frontal laser)',
    categories: ['line', 'tankbuster'],
    severity: 'moderate',
    action: 'Main tank points the single-cannon laser away from the party and mitigates solo.',
    consequence: 'Heavy line damage to anyone standing in front of Brawler.',
    summary: true,
  },
  {
    id: 'rocket-drill',
    name: 'Rocket Drill (Drill Arm)',
    tell: 'Attachment equips a drill arm before firing at a random player',
    categories: ['proximity', 'spread'],
    severity: 'moderate',
    action: 'Spread out and move away from Brawler to minimize proximity-falloff damage.',
    consequence: 'Standing close to Brawler or stacked on the target increases damage taken.',
    summary: true,
  },
  {
    id: 'magicked-mark',
    name: 'Magicked Mark',
    tell: 'Instant single-target magic tankbuster applying stacking Magic Vulnerability Up (~40s)',
    categories: ['tankbuster', 'debuff'],
    severity: 'moderate',
    action: 'Tanks swap at 3–4 stacks of Magic Vulnerability Up; mitigate each hit.',
    consequence: 'High stacks make subsequent Magicked Marks and Double Busters lethal.',
    summary: true,
  },
];

const swindlerMechanics: Mechanic[] = [
  {
    id: 'height',
    name: 'Height (Low & High Arithmeticks)',
    tell: '5.0s cast raising half the floor tiles in glowing red while assigning red (Low) or purple (High) debuffs',
    categories: ['arena', 'debuff'],
    severity: 'high',
    action: 'Low Arithmeticks (red): stand on a raised red tile. High Arithmeticks (purple): stand on a lowered tile.',
    consequence: 'Wrong elevation triggers Height Error for heavy damage and 60s Vulnerability Up.',
    details: [
      'Neither Low Arithmeticks nor High Arithmeticks can be Esuna’d.',
      'Normal mode has no Gobwalker or Midan Gunner add waves.',
    ],
    summary: true,
  },
  {
    id: 'enumeration',
    name: 'Enumeration',
    tell: '2, 3, or 4 glowing orbs float above targeted players with a 5y ring around them',
    categories: ['stack', 'aoe'],
    severity: 'high',
    action: 'Stand inside each ring so the total players inside exactly matches the orb count above the target.',
    consequence: 'Too few or too many players deals heavy damage and inflicts 60s Vulnerability Up.',
    summary: true,
  },
  {
    id: 'bio-arithmeticks',
    name: 'Bio-arithmeticks',
    tell: '3.0s cast firing an 80y unavoidable raidwide magic AoE',
    categories: ['raidwide'],
    severity: 'moderate',
    action: 'Group for AoE healing and mitigate through the blast.',
    consequence: 'Moderate raidwide magic damage.',
    summary: true,
  },
  {
    id: 'magicked-mark',
    name: 'Magicked Mark',
    tell: 'Instant single-target tankbuster on the main tank',
    categories: ['tankbuster'],
    severity: 'moderate',
    action: 'Mitigate normally; no Magic Vulnerability Up is applied in Normal.',
    consequence: 'Heavy single-target hit (tanks only need to swap if one accrues Vulnerability Up from Height Error).',
    summary: true,
  },
];

const vortexerMechanics: Mechanic[] = [
  {
    id: 'ultra-flash',
    name: 'Ultra Flash & Gelid Gaol',
    tell: '8.0s Ultra Flash cast late in the rotation after freezing the Waterspout',
    categories: ['arena', 'raidwide'],
    severity: 'lethal',
    action: 'Hide directly behind the frozen Gelid Gaol ice boulder on the side opposite Vortexer to break line-of-sight.',
    consequence: 'Anyone in line-of-sight when Ultra Flash finishes is wiped.',
    summary: true,
  },
  {
    id: 'ice-missile',
    name: 'Ice Missile (Freeze Waterspout)',
    tell: 'Ice markers target players after Crashing Wave spawns a Waterspout',
    categories: ['spread', 'puddle', 'adds'],
    severity: 'high',
    action: 'One marked player overlaps their 6y Ice Missile ring onto the Waterspout to freeze it into a Gelid Gaol boulder; others spread clear.',
    consequence: 'Failing to freeze the Waterspout leaves no Gelid Gaol cover for Ultra Flash; lingering ice rings inflict Frostbite.',
    summary: true,
  },
  {
    id: 'super-cyclone',
    name: 'Super Cyclone',
    tell: '3.0s raidwide knockback cast (twice per rotation)',
    categories: ['knockback', 'raidwide'],
    severity: 'high',
    action: 'Angle yourself toward clear floor (or near Gelid Gaol before Ultra Flash), or use Arm’s Length / Surecast.',
    consequence: 'Pushes players across the room into Earth Missile or Frostbite puddles, or away from cover.',
    summary: true,
  },
  {
    id: 'crashing-wave',
    name: 'Compressed Water & Crashing Wave',
    tell: 'Elemental Jammer (3.0s) applies 21s blue Compressed Water ring to one player',
    categories: ['debuff', 'adds', 'aoe'],
    severity: 'moderate',
    action: 'Holder places Crashing Wave (8y) clear of lava puddles so the spawned Waterspout is easy to freeze; allies stay outside 8y.',
    consequence: 'Detonates on expiration for 8y water damage and summons the Waterspout needed for Gelid Gaol.',
    details: [
      'Normal mode has no Compressed Lightning or Crashing Thunder swap mechanic.',
    ],
    summary: true,
  },
  {
    id: 'earth-missile',
    name: 'Earth Missile',
    tell: '3.0s cast telegraphing 5y lava/earth puddles on players',
    categories: ['aoe', 'puddle', 'debuff'],
    severity: 'moderate',
    action: 'Step out of the telegraphs and avoid standing in the lingering puddles; keep them away from the Waterspout.',
    consequence: 'Standing in Earth Missile pools inflicts Sludge (DoT) and non-Esuna-able Leaden (slow).',
    summary: true,
  },
  {
    id: 'brute-force',
    name: 'Brute Force',
    tell: 'Instant physical tankbuster applying stacking Physical Vulnerability Up (~40s)',
    categories: ['tankbuster', 'debuff'],
    severity: 'moderate',
    action: 'Tanks swap after 2 stacks of Physical Vulnerability Up.',
    consequence: 'Rapidly escalating tankbuster damage if held beyond 2 stacks.',
    summary: true,
  },
];

// ─────────────────────────── Guide ───────────────────────────

const guide: Guide = {
  dutyId: 'alexander-6',
  difficulty: 'normal',
  encounters: [
    {
      id: 'blaster',
      name: 'Blaster',
      coverage: { summary: 'complete', detailed: 'complete' },
      overview:
        'After clearing the two Serviceway #763 trash packs, Blaster opens Machinery Bay 67. Pull Blaster clear of armed Steam Bomb mines, spread for Mirage clone drops, and sidestep every Supercharge dash line.',
      mechanics: blasterMechanics,
      phases: [
        {
          id: 'blaster-loop',
          name: 'Machinery Bay 67 Rotation',
          trigger: 'Engaging Blaster after Serviceway #763 trash',
          order: 'fixed',
          sequence: [
            { mechanic: 'brute-force', note: 'MT mitigates; no swap debuff' },
            { mechanic: 'mind-blast' },
            { mechanic: 'minefield', note: 'Preceded by Ballistic Missile; tank pulls Blaster clear of mines' },
            { mechanic: 'brute-force' },
            { mechanic: 'mind-blast' },
            { mechanic: 'mirage-supercharge', note: '4 clones drop (spread), then cast 5.0s Supercharge lines' },
            { mechanic: 'mind-blast', note: 'Loops back to Brute Force' },
          ],
        },
      ],
    },
    {
      id: 'brawler',
      name: 'Brawler',
      coverage: { summary: 'complete', detailed: 'complete' },
      overview:
        'Brawler’s Attachment stance swaps its arms every ~13 seconds to telegraph the next attack: two cannons = party stacks in front for Double Buster; one cannon = tank faces Single Buster away solo; drill = spread far from Brawler for Rocket Drill. Swap tanks at 3–4 Magicked Mark stacks.',
      mechanics: brawlerMechanics,
      phases: [
        {
          id: 'brawler-loop',
          name: 'Machinery Bay 68 Rotation',
          trigger: 'Engaging Brawler',
          order: 'fixed',
          sequence: [
            { mechanic: 'magicked-mark', note: 'Applies Magic Vulnerability Up; swap at 3–4 stacks' },
            { mechanic: 'double-buster', note: 'Attachment swaps arms (~6s before attack): Double Buster (both cannons), Single Buster (1 cannon), or Rocket Drill (drill)' },
            { mechanic: 'single-buster', note: 'Single cannon variant: MT faces laser away solo' },
            { mechanic: 'rocket-drill', note: 'Drill variant: spread out and move away from Brawler' },
          ],
        },
      ],
    },
    {
      id: 'swindler',
      name: 'Swindler',
      coverage: { summary: 'complete', detailed: 'complete' },
      overview:
        'Match your elevation debuff to the glowing checkerboard floor on Height (Low = raised red tile, High = lowered tile) and fill Enumeration rings with the exact number of players shown by the floating orbs.',
      mechanics: swindlerMechanics,
      phases: [
        {
          id: 'swindler-loop',
          name: 'Machinery Bay 69 Rotation',
          trigger: 'Engaging Swindler',
          order: 'fixed',
          sequence: [
            { mechanic: 'magicked-mark', note: 'No Magic Vuln Up in Normal' },
            { mechanic: 'height', note: '5.0s cast; Low on raised red tiles, High on lowered floor' },
            { mechanic: 'magicked-mark' },
            { mechanic: 'bio-arithmeticks' },
            { mechanic: 'magicked-mark' },
            { mechanic: 'enumeration', note: 'Match exact orb count inside each 5y circle' },
            { mechanic: 'magicked-mark' },
            { mechanic: 'bio-arithmeticks', note: 'Loops back to Magicked Mark -> Height' },
          ],
        },
      ],
    },
    {
      id: 'vortexer',
      name: 'Vortexer',
      coverage: { summary: 'complete', detailed: 'complete' },
      overview:
        'Swap tanks at 2 Brute Force stacks, dodge Earth Missile puddles, let Compressed Water spawn a Waterspout via Crashing Wave, clip the Waterspout with an Ice Missile to freeze it into a Gelid Gaol, handle both Super Cyclone knockbacks, and hide behind Gelid Gaol to survive Ultra Flash.',
      mechanics: vortexerMechanics,
      phases: [
        {
          id: 'vortexer-loop',
          name: 'Machinery Bay 70 Rotation',
          trigger: 'Engaging Vortexer',
          order: 'fixed',
          sequence: [
            { mechanic: 'brute-force', note: 'Swap tanks at 2 Physical Vulnerability Up stacks' },
            { mechanic: 'crashing-wave', note: 'Elemental Jammer inflicts 21s Compressed Water' },
            { mechanic: 'earth-missile', note: 'Dodge 5y puddles (Sludge + Leaden slow)' },
            { mechanic: 'super-cyclone', note: 'First raidwide knockback' },
            { mechanic: 'crashing-wave', note: 'Compressed Water expires -> Crashing Wave spawns Waterspout' },
            { mechanic: 'ice-missile', note: 'Overlap 1 Ice Missile ring onto Waterspout to form Gelid Gaol' },
            { mechanic: 'super-cyclone', note: 'Second knockback before Ultra Flash' },
            { mechanic: 'ultra-flash', note: '8.0s wipe cast; break LoS behind Gelid Gaol, then loop repeats' },
          ],
        },
      ],
    },
  ],
  sources: [CW_SRC, AK_SRC, CB_SRC, XIV_SRC, XIV_STATUS_SRC],
  validation: {
    status: 'approved',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: ACCESSED,
    reviewedBy: 'rannieryjesuino',
    notes:
      'Researched from Console Games Wiki, Akurōsia GitHub mirror, Cactbot a6n.txt, and XIVAPI v2 Action/Status sheets; independently audited by subagent 92d1c027-b788-4b25-850c-2cd819ccc34d. Summary and Detailed phase coverage complete across all four encounters (0 inventory gaps); Savage-only mechanics verified absent from Normal. Approved by maintainer.',
  },
};

const withRoleTips = withTips(guide, {
  'blaster/minefield': {
    tank: 'Pull Blaster into clear floor away from Steam Bombs so melee keep uptime.',
    healer: 'Esuna Paralysis if anyone clips a Steam Bomb mine.',
  },
  'blaster/brute-force': {
    tank: 'Use personal mitigation; no swap is needed on Blaster in Normal.',
  },
  'brawler/double-buster': {
    tank: 'Never try to invuln Double Buster alone — stack in front with the party to split it.',
  },
  'brawler/single-buster': {
    tank: 'Face Brawler away from the party and mitigate Single Buster solo.',
  },
  'brawler/magicked-mark': {
    tank: 'Swap tanks at 3–4 stacks of Magic Vulnerability Up.',
  },
  'swindler/magicked-mark': {
    tank: 'No swap needed unless the active tank catches Vulnerability Up from Height Error.',
  },
  'vortexer/ice-missile': {
    dps: 'If marked with Ice Missile, prioritize clipping the Waterspout once to form Gelid Gaol without overlapping another ring.',
  },
  'vortexer/earth-missile': {
    healer: 'Note Leaden slow in Earth Missile pools cannot be Esuna’d.',
  },
  'vortexer/brute-force': {
    tank: 'Swap tanks after 2 stacks of Physical Vulnerability Up.',
  },
});

export const alexander6: Guide = withVisuals(withRoleTips, {
  'blaster/mirage-supercharge': mirageSupercharge,
  'blaster/minefield': minefield,
  'blaster/brute-force': blasterBruteForce,
  'blaster/mind-blast': mindBlast,
  'brawler/double-buster': doubleBuster,
  'brawler/single-buster': singleBuster,
  'brawler/rocket-drill': rocketDrill,
  'brawler/magicked-mark': brawlerMagickedMark,
  'swindler/height': heightDiagram,
  'swindler/enumeration': enumerationDiagram,
  'swindler/bio-arithmeticks': bioArithmeticks,
  'swindler/magicked-mark': swindlerMagickedMark,
  'vortexer/ultra-flash': ultraFlash,
  'vortexer/ice-missile': iceMissile,
  'vortexer/super-cyclone': superCyclone,
  'vortexer/crashing-wave': crashingWave,
  'vortexer/earth-missile': earthMissile,
  'vortexer/brute-force': vortexerBruteForce,
});
