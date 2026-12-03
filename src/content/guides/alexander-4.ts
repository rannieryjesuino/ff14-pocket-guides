import { polar } from '../../diagram/geometry';
import {
  FULL_PARTY,
  enrage,
  players,
  raidwide,
  spreadOut,
} from '../../diagram/templates';
import type { DiagramDef } from '../../diagram/types';
import type { Guide, Mechanic } from '../types';
import { withTips, withVisuals } from './shared';

const ACCESSED = '2026-12-03';

const CW_SRC = {
  title: 'Console Games Wiki — Alexander - The Burden of the Father',
  url: 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Burden_of_the_Father',
  supports:
    'Normal-mode (iLvl 170, Patch 3.01) 3-phase flow (Leg #1, Leg #2, Manipulator body), Quarantine room & no-revive rule, Discoid orbs, Carnage laser interception, Jagd Dolls, Carnage Zero, and Judgment Nisi.',
  accessed: ACCESSED,
};

const AK_SRC = {
  title: 'Akurōsia — Alexander - The Burden of the Father combat data',
  url: 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-burden-of-the-father.html',
  supports:
    'Normal-mode boss/add roster (The Manipulator, Left/Right Foreleg & Hindleg metadata, Steam Bit, Steam Gasket, Jagd Doll, Panzer Doll), Normal action IDs (0xF5E–0xF78, 0x1337–0x133B, 0x1390, 0x13B7, 0x13BD–0x13BE, 0x13D0, 0x13E8, 0xFAD), and status IDs/durations.',
  accessed: ACCESSED,
};

const FF_SRC = {
  title: 'FF14 Online Wiki JP — 機工城アレキサンダー：起動編 (4層)',
  url: 'https://ff14wiki.info/?%E6%A9%9F%E5%B7%A5%E5%9F%8E%E3%82%A2%E3%83%AC%E3%82%AD%E3%82%B5%E3%83%B3%E3%83%80%E3%83%BC%EF%BC%9A%E8%B5%B7%E5%8B%95%E7%B7%A8',
  supports:
    'Normal-mode core HP transitions (~91% after Leg #1, ~81% after Leg #2), Perpetual Ray leg stun mitigation (blue to orange beam) and Phase 3 random-target beam, Phase 3 Discoid 4-hit tank burst, Quarantine 2nd-enmity OT + DPS pairing, and 5-Discoid Phase 3 time-out signal.',
  accessed: ACCESSED,
};

const G8_SRC = {
  title: 'Game8 JP — 機工城アレキサンダー：起動編4 (A4 Normal)',
  url: 'https://game8.jp/ff14/308601',
  supports:
    'Normal-mode 3-phase flow (2 Forelegs across Phases 1–2, Manipulator core in Phase 3), Quarantine, Carnage, Jagd Dolls, Discoid, and Judgment Nisi.',
  accessed: ACCESSED,
};

const XIV_ACT_SRC = {
  title: 'XIVAPI v2 — Action sheet (Gordias A4 Normal)',
  url: 'https://v2.xivapi.com/api/sheet/Action?rows=3934,3936,3937,3938,3939,3943,3949,3950,3951,3960,4013,4919,4920,4921,4922,4923,5008,5047,5053,5054,5072,5096&fields=Name,Cast100ms,Range,EffectRange,XAxisModifier,CastType',
  supports:
    'Exact English action spellings, cast times, ranges, effect radii, and cast types for Normal-mode IDs.',
  accessed: ACCESSED,
};

const XIV_STS_SRC = {
  title: 'XIVAPI v2 — Status sheet (Gordias A4 Normal)',
  url: 'https://v2.xivapi.com/api/sheet/Status?rows=39,443,706,707,708,932&fields=Name,Description,CanDispel,MaxStacks',
  supports:
    'Exact English status spellings, stack caps, non-Esuna flags, and descriptions for Stun Resistance (0x27), Damage Up (0x1BB), Luminous Aetheroplasm (0x2C2), Decree Nisi A/B (0x2C3/0x2C4), and Quarantine (0x3A4).',
  accessed: ACCESSED,
};

// ─────────────────────────── Diagrams ───────────────────────────

const judgmentNisi: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Judgment Nisi: Decree Nisi A & B hit both healers', duration: 1900 },
    { caption: 'Healers stay opposite for 30s; allies keep clear', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -16], [0, -16]],
      t2: [[14, -10], [14, -10]],
      h1: [[-18, 12], [-34, 0]],
      h2: [[18, 12], [34, 0]],
      d1: [[-10, 18], [-10, 16]],
      d2: [[10, 18], [10, 16]],
      d3: [[-18, 28], [-16, 28]],
      d4: [[18, 28], [16, 28]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'spread', on: 'h1', r: 8, steps: [0, 1] },
    { kind: 'marker', marker: 'spread', on: 'h2', r: 8, steps: [0, 1] },
    { kind: 'arrow', from: [-18, 12], to: [-31, 3], steps: [0, 1] },
    { kind: 'arrow', from: [18, 12], to: [31, 3], steps: [0, 1] },
  ],
  alt: 'In Phase 3, Judgment Nisi applies Decree Nisi A to one healer and Decree Nisi B to the other for 30 seconds. Both healers move to opposite sides and everyone keeps clear so the two debuffs never touch and trigger an instant-death explosion.',
  keyStep: 1,
  note: 'Healer separation positions illustrative; keep A and B apart for the full 30s duration.',
};

const jd1Pos = polar(-60, 28);
const jd2Pos = polar(60, 28);
const jd3Pos = polar(180, 28);

const jagdDoll: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Jagd Dolls spawn at 10, 2 & 6 o’clock in Phase 2', duration: 1900 },
    { caption: 'Separate players take 1 Doll each; burn before 4 stacks', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'jd1', pos: jd1Pos, label: 'Jagd Doll', size: 3.4 },
    { kind: 'add', id: 'jd2', pos: jd2Pos, label: 'Jagd Doll', size: 3.4 },
    { kind: 'add', id: 'jd3', pos: jd3Pos, label: 'Jagd Doll', size: 3.4 },
    ...players(FULL_PARTY, {
      t1: [[0, -15], [0, -15]],
      t2: [[14, -8], [30, -25]],
      h1: [[-14, 6], [-12, 8]],
      h2: [[14, 6], [12, 8]],
      d1: [[-12, 12], [-30, -25]],
      d2: [[12, 16], [19, -23]],
      d3: [[-18, 22], [-13, 28]],
      d4: [[18, 22], [13, 28]],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'jd1', r: 6, tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: 'jd2', r: 6, tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: 'jd3', r: 6, tone: 'warn', steps: [0, 0] },
    { kind: 'tether', from: 'jd1', to: 'd1', tone: 'danger', steps: [1, 1] },
    { kind: 'tether', from: 'jd2', to: 't2', tone: 'danger', steps: [1, 1] },
    { kind: 'tether', from: 'jd3', to: 'd3', tone: 'danger', steps: [1, 1] },
    { kind: 'arrow', from: [-12, 12], to: [-28, -21], steps: [0, 1] },
    { kind: 'arrow', from: [14, -8], to: [27, -21], steps: [0, 1] },
  ],
  alt: 'Three Jagd Dolls spawn at 10, 2, and 6 o’clock during Phase 2. Assign separate players so nobody holds two Dolls and burn them quickly before Exhaust stacks Luminous Aetheroplasm to 4 and explodes.',
  keyStep: 1,
};

const emergencyQuarantine: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Emergency Quarantine: OT + 1 DPS pulled into sub-room', duration: 1900 },
    { caption: 'Quarantined pair burns Panzer Doll quickly to return', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'panzer', pos: [28, -24], label: 'Panzer Doll', size: 3.6, steps: [1, 1] },
    ...players(FULL_PARTY, {
      t1: [[0, -15], [0, -15]],
      t2: [[14, -8], [18, -32]],
      h1: [[-20, 8], [-20, 8]],
      h2: [[16, 12], [14, 14]],
      d1: [[-10, 14], [36, -32]],
      d2: [[6, 16], [4, 16]],
      d3: [[-14, 22], [-14, 22]],
      d4: [[20, 24], [20, 24]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [28, -26], r: 16, tone: 'neutral', steps: [0, 1] },
    { kind: 'tether', from: 'boss', to: 't2', tone: 'warn', steps: [0, 0] },
    { kind: 'tether', from: 'boss', to: 'd1', tone: 'warn', steps: [0, 0] },
    { kind: 'arrow', from: [14, -8], to: [19, -29], steps: [0, 1] },
    { kind: 'arrow', from: [-10, 14], to: [32, -28], steps: [0, 1] },
  ],
  alt: 'Emergency Quarantine pulls the off-tank (second enmity) and one random DPS into a separate Quarantine room containing a Panzer Doll. Kill the Panzer Doll quickly to return, as players who die inside cannot be raised from outside.',
  keyStep: 1,
  note: 'Quarantine room is a separate enclosed sub-arena; shown inset at top-right.',
};

const phase3Enrage = enrage({
  caption: 'Phase 3 damage escalates; 5 Discoid cycles signals time-out',
  alt: 'In Phase 3, incoming damage ramps up over time until reaching five Discoid cycles signals the time-out threshold. Burn The Manipulator down before healing and mitigation are overwhelmed.',
  note: 'Exact hard-enrage cast name and Damage Up (0x1BB) trigger unconfirmed in Normal prose guides.',
});

const carnage: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Carnage: 3 Steam Bits tether orange lines to 1 player', duration: 1900 },
    { caption: 'Allies intercept 2+ lines; everyone holds still', duration: 2300 },
    { caption: 'Lasers & 4y splashes resolve safely on split players', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'bit1', pos: [-32, -16], label: 'Steam Bit', size: 3.2 },
    { kind: 'add', id: 'bit2', pos: [32, -16], label: 'Steam Bit', size: 3.2 },
    { kind: 'add', id: 'bit3', pos: [0, 34], label: 'Steam Bit', size: 3.2 },
    ...players(FULL_PARTY, {
      t1: [[0, -16], [0, -16], [0, -16]],
      t2: [[-14, -14], [-18, -3], [-18, -3]],
      h1: [[-26, 14], [-26, 14], [-26, 14]],
      h2: [[26, 14], [26, 14], [26, 14]],
      d1: [[14, -14], [18, -3], [18, -3]],
      d2: [[0, 14], [0, 14], [0, 14]],
      d3: [[-18, 28], [-18, 28], [-18, 28]],
      d4: [[18, 28], [18, 28], [18, 28]],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'bit1', to: 'd2', tone: 'danger', steps: [0, 0] },
    { kind: 'tether', from: 'bit2', to: 'd2', tone: 'danger', steps: [0, 0] },
    { kind: 'tether', from: 'bit3', to: 'd2', tone: 'danger', steps: [0, 0] },
    { kind: 'tether', from: 'bit1', to: 't2', tone: 'warn', steps: [1, 2], resolve: 2 },
    { kind: 'tether', from: 'bit2', to: 'd1', tone: 'warn', steps: [1, 2], resolve: 2 },
    { kind: 'tether', from: 'bit3', to: 'd2', tone: 'warn', steps: [1, 2], resolve: 2 },
    { kind: 'marker', marker: 'spread', on: 't2', r: 6, steps: [1, 2], resolve: 2 },
    { kind: 'marker', marker: 'spread', on: 'd1', r: 6, steps: [1, 2], resolve: 2 },
    { kind: 'marker', marker: 'spread', on: 'd2', r: 6, steps: [1, 2], resolve: 2 },
    { kind: 'arrow', from: [-14, -14], to: [-17, -5], steps: [0, 1] },
    { kind: 'arrow', from: [14, -14], to: [17, -5], steps: [0, 1] },
  ],
  alt: 'Carnage summons three untargetable Steam Bits that tether orange lines to one player. Two teammates step into separate lines to intercept them, and all tethered players hold still separated until the lasers and 4y splashes resolve.',
  keyStep: 1,
};

const discoid: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Discoid: blue mark + Steam Gasket orbs home on target', duration: 1900 },
    { caption: 'Tanks & spare allies intercept orbs separately', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'orb1', pos: [[-34, -12], [-24, -4]], label: 'Orb', size: 3.0 },
    { kind: 'add', id: 'orb2', pos: [[34, -12], [24, -4]], label: 'Orb', size: 3.0 },
    { kind: 'add', id: 'orb3', pos: [[0, 36], [-4, 24]], label: 'Orb', size: 3.0 },
    ...players(FULL_PARTY, {
      t1: [[0, -16], [0, -16]],
      t2: [[-12, -12], [-18, -13]],
      h1: [[-26, 12], [-26, 12]],
      h2: [[18, 14], [18, 14]],
      d1: [[14, -10], [18, -13]],
      d2: [[2, 12], [2, 12]],
      d3: [[-14, 24], [-14, 24]],
      d4: [[26, 26], [26, 26]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'target', on: 'h2', steps: [0, 1] },
    { kind: 'tether', from: 'orb1', to: 'h2', tone: 'warn', steps: [0, 0] },
    { kind: 'tether', from: 'orb2', to: 'h2', tone: 'warn', steps: [0, 0] },
    { kind: 'tether', from: 'orb3', to: 'h2', tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: [-24, -4], r: 5, tone: 'danger', steps: [0, 1], resolve: 1 },
    { kind: 'circle', at: [24, -4], r: 5, tone: 'danger', steps: [0, 1], resolve: 1 },
    { kind: 'circle', at: [-4, 24], r: 5, tone: 'danger', steps: [0, 1], resolve: 1 },
    { kind: 'arrow', from: [-12, -12], to: [-17, -13], steps: [0, 1] },
    { kind: 'arrow', from: [14, -10], to: [17, -13], steps: [0, 1] },
  ],
  alt: 'Discoid marks one player and spawns homing Steam Gasket orbs from the edge. Tanks and spare teammates intercept orbs separately away from others so the 4y Explosion AoEs do not pile onto the marked player.',
  keyStep: 1,
  note: 'Orb count illustrative; in Phase 3, Discoid also hits the MT 4 times as orbs spawn.',
};

const perpetualRay: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Perpetual Ray: steam-venting leg drops Stun Resistance', duration: 1900 },
    { caption: 'Stun the venting leg (blue to orange) to cut damage', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -6], facing: 180 },
    { kind: 'add', id: 'lleg', pos: [-16, 4], label: 'Foreleg (Stun)', size: 3.6 },
    { kind: 'add', id: 'rleg', pos: [16, 4], label: 'Foreleg', size: 3.6 },
    ...players(FULL_PARTY, {
      t1: [[0, -22], [0, -22]],
      t2: [[-22, -12], [-22, -4]],
      h1: [[-22, 28], [-22, 28]],
      h2: [[22, 26], [22, 26]],
      d1: [[-8, 22], [-8, 22]],
      d2: [[4, 22], [4, 22]],
      d3: [[-30, 8], [-30, 8]],
      d4: [[18, 18], [18, 18]],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'lleg', r: 7, tone: 'ice', steps: [0, 0] },
    { kind: 'marker', marker: 'target', on: 'lleg', steps: [0, 1], resolve: 1 },
    { kind: 'tether', from: 'lleg', to: 'd2', tone: 'warn', steps: [1, 1], resolve: 1 },
    { kind: 'arrow', from: [-22, -12], to: [-22, -6], steps: [0, 1] },
  ],
  alt: 'During Phases 1 and 2, one Foreleg vents steam and drops Stun Resistance before firing Perpetual Ray. Stun that Foreleg to turn its beam from blue to orange and weaken the multi-hit damage.',
  keyStep: 1,
  note: 'Stun mitigation applies to Forelegs in Phases 1–2; Phase 3 targets 1 random player.',
};

const manipulatorLegs: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Phases 1–2: focus one Foreleg; broken leg heals other', duration: 1900 },
    { caption: 'Break Foreleg #1, burn core (~91%), repeat for #2', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -6], facing: 180 },
    { kind: 'add', id: 'lleg', pos: [-16, 4], label: 'Foreleg #1', size: 3.6 },
    { kind: 'add', id: 'rleg', pos: [16, 4], label: 'Foreleg #2', size: 3.6 },
    ...players(FULL_PARTY, {
      t1: [[0, -22], [0, -22]],
      t2: [[-26, -2], [-26, -2]],
      h1: [[10, 32], [10, 32]],
      h2: [[24, 24], [24, 24]],
      d1: [[-6, 20], [-6, 20]],
      d2: [[10, 20], [-20, 20]],
      d3: [[-32, 14], [-32, 14]],
      d4: [[26, 10], [-14, 30]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'target', on: 'lleg', steps: [0, 1], resolve: 1 },
    { kind: 'arrow', from: [10, 20], to: [-16, 20], steps: [0, 1] },
    { kind: 'arrow', from: [26, 10], to: [-11, 28], steps: [0, 1] },
  ],
  alt: 'In Phases 1 and 2, focus all DPS on one Foreleg at a time because surviving legs heal to full when one breaks. Burn The Manipulator core during each break window (~91% then ~81% HP) before Phase 3 begins.',
  keyStep: 1,
  note: 'Only 2 Forelegs are destroyed in Normal (4 killable legs is Savage).',
};

const carnageZero = spreadOut({
  r: 8,
  captions: [
    'Carnage Zero: heavy splash AoEs target random players',
    'Spread across the arena so blasts do not overlap',
  ],
  alt: 'In Phase 3, Carnage Zero fires heavy splash AoEs onto random party members. Spread out across the arena so splash radii do not overlap.',
});

const seedOfTheSky: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Seed of the Sky: 5y circles appear under 4 players', duration: 1900 },
    { caption: 'Step out of all ground circles before detonation', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -15], [0, -15]],
      t2: [[16, -6], [28, -14]],
      h1: [[-20, 8], [-32, 16]],
      h2: [[20, 10], [20, 10]],
      d1: [[-8, 14], [-8, 30]],
      d2: [[6, 12], [6, 12]],
      d3: [[-20, 22], [-20, 22]],
      d4: [[14, 22], [28, 28]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [16, -6], r: 6, tone: 'danger', resolve: 1 },
    { kind: 'circle', at: [-20, 8], r: 6, tone: 'danger', resolve: 1 },
    { kind: 'circle', at: [-8, 14], r: 6, tone: 'danger', resolve: 1 },
    { kind: 'circle', at: [14, 22], r: 6, tone: 'danger', resolve: 1 },
  ],
  alt: 'Seed of the Sky telegraphs 5y circular ground AoEs under four random players. Step out of every circle before detonation.',
  keyStep: 1,
  note: 'Frequently fires two back-to-back sets of 4 circles in Phase 3.',
};

const hydrothermalMissile: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Hydrothermal Missile: untelegraphed 3y splash; keep spread' },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [0, -16],
      t2: [18, -10],
      h1: [-26, -6],
      h2: [28, 8],
      d1: [-16, 12],
      d2: [12, 16],
      d3: [-22, 26],
      d4: [4, 30],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'spread', on: 't1', r: 6 },
    { kind: 'marker', marker: 'spread', on: 'd3', r: 6 },
  ],
  alt: 'Hydrothermal Missile fires instant untelegraphed 3y splash AoEs throughout the fight. Maintain light spread away from the main tank and targeted allies.',
};

const mortalRevolution = raidwide({
  caption: 'Mortal Revolution: 6.0s heavy raidwide phase transition',
  alt: 'Mortal Revolution is an unavoidable 6.0-second raidwide AoE cast at the end of each Foreleg burn window to transition to the next phase. Stay grouped for heals and mitigation.',
});

// ─────────────────────────── Mechanics ───────────────────────────

const mechanics: Mechanic[] = [
  {
    id: 'judgment-nisi',
    name: 'Judgment Nisi (Decree Nisi A & B)',
    tell: '3.0s/3.5s Phase 3 cast placing 5-stack un-Esunable Decree Nisi A and Decree Nisi B (30s) on both healers',
    categories: ['debuff'],
    severity: 'lethal',
    action: 'Both healers stay separated on opposite sides until the 30s debuffs expire; everyone else keeps clear of healers.',
    consequence: 'Deals heavy ticking DoT, passes on contact, and instantly kills anyone carrying both Decree Nisi A and B.',
    details: [
      'Normal mode has no Royal Pentacle / Steam Regulators — simply keep the two afflicted healers apart for 30 seconds.',
      'Neither Decree Nisi A nor Decree Nisi B can be removed with Esuna.',
    ],
    summary: true,
  },
  {
    id: 'jagd-doll',
    name: 'Jagd Doll & Luminous Aetheroplasm',
    tell: 'Three priority Jagd Dolls spawn around Phase 2 edges (10, 2, and 6 o’clock)',
    categories: ['adds', 'aoe', 'debuff'],
    severity: 'lethal',
    action: 'Assign separate players so no one holds two Dolls and burn them down before Exhaust hits 4 Luminous Aetheroplasm stacks.',
    consequence: 'Reaching 4 stacks of un-Esunable Luminous Aetheroplasm detonates for an instant-death explosion; surviving Dolls also pulse Reducible Complexity.',
    details: [
      'Jagd Dolls use Forward Cannon and 8y Exhaust (which applies Luminous Aetheroplasm) plus raidwide Reducible Complexity.',
    ],
    summary: true,
  },
  {
    id: 'emergency-quarantine',
    name: 'Emergency Quarantine & Panzer Doll',
    tell: '4.0s cast in Phases 1–2 pulling the off-tank (2nd enmity) and 1 random DPS into the Quarantine room',
    categories: ['arena', 'adds'],
    severity: 'lethal',
    action: 'Quarantined off-tank and DPS burn the Panzer Doll immediately to return to the main arena.',
    consequence: 'Players killed inside the enclosed Quarantine room cannot be resurrected by party members outside.',
    details: [
      'Ensure an off-tank holds 2nd enmity during Phases 1–2 so a healer or extra DPS is not paired poorly inside Quarantine.',
      'Panzer Doll uses melee Attack and Panzerfaust.',
    ],
    summary: true,
  },
  {
    id: 'phase-3-enrage',
    name: 'Phase 3 Ramping Damage (5-Discoid Enrage)',
    tell: 'Outgoing damage escalates through Phase 3; reaching 5 Discoid cycles signals the time-out threshold',
    categories: ['enrage', 'debuff'],
    severity: 'lethal',
    action: 'Burn The Manipulator down in Phase 3 before escalating damage and Discoid cycles overwhelm healing.',
    consequence: 'Sustained healing collapse and eventual time-out wipe.',
    uncertain:
      'Normal combat data logs Damage Up (0x1BB, up to 16 stacks) on The Manipulator, but its exact trigger and exact Phase 3 hard-enrage cast name are unconfirmed in Normal prose guides (unlike Savage’s 13:10 Mortal Revolution); FF14 Online Wiki JP flags 5 Discoid cycles as the time-out signal.',
    summary: true,
  },
  {
    id: 'carnage',
    name: 'Carnage (Steam Bit Lasers)',
    tell: '5.0s cast summoning 3 untargetable Steam Bit drones with orange tether lines onto 1 player',
    categories: ['tether', 'line', 'adds'],
    severity: 'high',
    action: 'Teammates intercept at least 2 orange lines and all tethered players hold still until lasers and 4y splashes resolve.',
    consequence: 'Leaving all 3 Aetherochemical Lasers and 4y Laser Diffusion splashes on one player kills them.',
    details: [
      'Each Steam Bit executes Laser Absorption and fires Aetherochemical Laser plus 4y Laser Diffusion onto whoever holds its line.',
    ],
    summary: true,
  },
  {
    id: 'discoid',
    name: 'Discoid & Steam Gasket Orbs',
    tell: '3.0s cast placing a blue overhead marker on one player while yellow/orange Steam Gasket orbs spawn at the edge',
    categories: ['tether', 'aoe', 'tankbuster'],
    severity: 'high',
    action: 'Tanks and spare teammates intercept homing Steam Gasket orbs separately before they reach the marked player.',
    consequence: 'Each orb triggers a 4y Explosion AoE on contact; letting multiple orbs hit the marked target or allies together causes lethal burst.',
    uncertain:
      'FF14 Online Wiki JP attributes a four-hit burst on the main tank during Phase 3 to Discoid as orbs spawn, whereas Console Games Wiki lists four-target circles under Discoid (matching Seed of the Sky).',
    summary: true,
  },
  {
    id: 'perpetual-ray',
    name: 'Perpetual Ray',
    tell: 'A Foreleg vents steam and drops Stun Resistance (blue beam indicator) in Phases 1–2',
    categories: ['aoe', 'debuff'],
    severity: 'high',
    action: 'Stun the steam-venting Foreleg immediately to turn the beam from blue to orange and cut multi-hit damage.',
    consequence: 'An unstunned blue Perpetual Ray deals heavy multi-hit magic damage.',
    uncertain:
      'In Phase 3, Perpetual Ray (0x13B7) targets 1 random player per FF14 Online Wiki JP; whether Phase 3 Perpetual Ray deals escalating tank damage on its own is unconfirmed (the Phase 3 4-hit tank burst is attributed to Discoid).',
    summary: true,
  },
  {
    id: 'manipulator-legs',
    name: 'Manipulator Forelegs & Phase Transitions',
    tell: 'Left Foreleg and Right Foreleg protect The Manipulator in Phases 1–2; breaking one opens the core (~91% then ~81% HP)',
    categories: ['adds'],
    severity: 'moderate',
    action: 'Focus all DPS onto one Foreleg at a time, then burn The Manipulator core during each brief window.',
    consequence: 'Splitting damage wastes time because the surviving Foreleg heals to full when one breaks.',
    details: [
      'In Normal mode only the two Forelegs are destroyed across Phases 1–2 (Left/Right Hindleg appear in Normal BNpc metadata only; 4 killable legs is Savage).',
      'Forelegs hold Stun Resistance except briefly when venting steam before Perpetual Ray.',
    ],
    summary: true,
  },
  {
    id: 'carnage-zero',
    name: 'Carnage Zero',
    tell: '3.0s Phase 3 cast firing heavy splash AoEs onto random party members',
    categories: ['spread', 'aoe'],
    severity: 'moderate',
    action: 'Spread apart across the arena so splash AoEs do not overlap on teammates.',
    consequence: 'Overlapping splashes cause heavy spike damage across nearby players.',
    summary: true,
  },
  {
    id: 'seed-of-the-sky',
    name: 'Seed of the Sky',
    tell: '3.0s cast telegraphing 5y ground circles under 4 random players (often back-to-back sets in Phase 3)',
    categories: ['aoe'],
    severity: 'moderate',
    action: 'Step out of the 5y circular AoEs before they detonate.',
    consequence: 'Standing in overlapping circles deals heavy damage.',
    summary: true,
  },
  {
    id: 'hydrothermal-missile',
    name: 'Hydrothermal Missile',
    tell: 'Instant untelegraphed 3y splash AoE used throughout the fight',
    categories: ['spread', 'aoe'],
    severity: 'moderate',
    action: 'Keep light spread away from the main tank and targeted allies so 3y splashes stay single-target.',
    consequence: 'Stacking on the main tank or allies splashes extra raid damage.',
    summary: true,
  },
  {
    id: 'mortal-revolution',
    name: 'Mortal Revolution',
    tell: '6.0s raidwide cast at the end of each Foreleg burn window',
    categories: ['raidwide'],
    severity: 'low',
    action: 'Group up for healing and mitigate the unavoidable phase-transition raidwide.',
    consequence: 'Heavy unavoidable party-wide damage.',
    summary: true,
  },
];

// ─────────────────────────── Guide ───────────────────────────

const guide: Guide = {
  dutyId: 'alexander-4',
  difficulty: 'normal',
  encounters: [
    {
      id: 'manipulator',
      name: 'The Manipulator',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Destroy the two Forelegs one at a time across Phases 1–2 (burning the core to ~91% then ~81% HP between Mortal Revolutions), intercept Discoid orbs and Carnage Steam Bit tethers, stun the steam-venting Foreleg on Perpetual Ray, clear Emergency Quarantine quickly, separate Phase 2 Jagd Dolls, and keep Phase 3 Judgment Nisi healers apart for 30s.',
      mechanics,
      phases: [
        {
          id: 'p1-foreleg-1',
          name: 'Phase 1 — First Foreleg (~100% -> 91% Core)',
          trigger: 'Pull',
          order: 'variable',
          sequence: [
            { mechanic: 'manipulator-legs', note: 'Focus one Foreleg; burn core to ~91% HP when it breaks' },
            { mechanic: 'perpetual-ray', note: 'Stun the steam-venting Foreleg to weaken the beam' },
            { mechanic: 'discoid', note: 'Intercept homing Steam Gasket orbs separately' },
            { mechanic: 'hydrothermal-missile', note: 'Stay spread from MT and allies (3y splash)' },
            { mechanic: 'emergency-quarantine', note: 'OT (2nd enmity) + 1 DPS kill Panzer Doll inside' },
            { mechanic: 'carnage', note: 'Intercept at least 2 Steam Bit lines and hold still' },
            { mechanic: 'mortal-revolution', note: '6.0s raidwide transition to Phase 2' },
          ],
        },
        {
          id: 'p2-foreleg-2',
          name: 'Phase 2 — Second Foreleg (~91% -> 81% Core)',
          trigger: 'After first Mortal Revolution',
          order: 'variable',
          sequence: [
            { mechanic: 'manipulator-legs', note: 'Destroy the second Foreleg; burn core to ~81% HP' },
            { mechanic: 'jagd-doll', note: 'Assign separate players to 3 Jagd Dolls; kill before 4 stacks' },
            { mechanic: 'emergency-quarantine', note: 'OT + 1 DPS clear Panzer Doll inside Quarantine' },
            { mechanic: 'discoid', note: 'Intercept Steam Gasket orbs separately' },
            { mechanic: 'perpetual-ray', note: 'Stun steam-venting Foreleg (blue to orange)' },
            { mechanic: 'carnage', note: 'Intercept Steam Bit lines and stand still for lasers' },
            { mechanic: 'mortal-revolution', note: '6.0s raidwide transition permanently onto the core' },
          ],
        },
        {
          id: 'p3-manipulator',
          name: 'Phase 3 — Manipulator Core (~81% -> 0%)',
          trigger: 'After second Mortal Revolution',
          order: 'variable',
          sequence: [
            { mechanic: 'judgment-nisi', note: 'Healers with Decree Nisi A & B stay separated for 30s' },
            { mechanic: 'discoid', note: 'Intercept orbs; heal MT through 4-hit burst (FF14 Wiki JP)' },
            { mechanic: 'seed-of-the-sky', note: 'Dodge back-to-back sets of four 5y ground circles' },
            { mechanic: 'carnage-zero', note: 'Spread apart to avoid overlapping splash AoEs' },
            { mechanic: 'perpetual-ray', note: 'Spot-heal single-target beam; stay spread for missiles' },
            { mechanic: 'phase-3-enrage', note: 'Burn Manipulator before ramping damage / 5 Discoids' },
          ],
        },
      ],
    },
  ],
  sources: [CW_SRC, AK_SRC, FF_SRC, G8_SRC, XIV_ACT_SRC, XIV_STS_SRC],
  validation: {
    status: 'approved',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: ACCESSED,
    reviewedBy: 'rannieryjesuino',
    notes:
      'Researched from Console Games Wiki, Akurōsia GitHub combat data, FF14 Online Wiki JP, Game8 JP (308601), and XIVAPI v2; independently audited by subagent c45cd76e-adb3-41b3-8b40-d5e3b4eb17c8 (added: 0). Summary coverage complete (0 inventory gaps); Detailed phase coverage is partial as exact within-phase cast timings vary. Approved by maintainer.',
  },
};

const withRoleTips = withTips(guide, {
  'judgment-nisi': {
    healer: 'Stay on opposite sides of the arena for the full 30s Decree Nisi A/B duration and heal through the DoT (cannot be Esuna’d).',
    dps: 'Never cross between the two healers while Decree Nisi A and B are active.',
  },
  'jagd-doll': {
    tank: 'Pick up one Jagd Doll so no player gets stuck holding two; never let Exhaust reach 4 Luminous Aetheroplasm stacks.',
    dps: 'Split onto separate Jagd Dolls and burn them down immediately before Reducible Complexity or 4 stacks kill.',
  },
  'emergency-quarantine': {
    tank: 'Off-tank keeps 2nd enmity in Phases 1–2 to get pulled into Quarantine with 1 DPS and burst Panzer Doll fast.',
    healer: 'Keep the main tank and remaining raid healthy while the quarantined pair is away; you cannot raise players who die inside.',
    dps: 'If pulled into Quarantine, burn Panzer Doll immediately to return.',
  },
  carnage: {
    tank: 'Off-tank can step into one orange Steam Bit line to lighten the load on non-tanks.',
    dps: 'Intercept at least 2 of the 3 orange lines and stand still clear of each other until lasers fire.',
  },
  discoid: {
    tank: 'Pop into spare Steam Gasket orbs before they reach the marked player; in Phase 3, mitigate the 4-hit Discoid tank burst.',
    healer: 'Top up orb interceptors and watch the marked player and MT during Phase 3 Discoid.',
  },
  'perpetual-ray': {
    tank: 'Stun the steam-venting Foreleg as soon as Stun Resistance drops to weaken the beam from blue to orange.',
    healer: 'Heal heavy multi-hit damage if the leg stun is missed, and spot-heal the random target in Phase 3.',
  },
  'manipulator-legs': {
    dps: 'All DPS focus one Foreleg at a time — breaking one heals the other back to full.',
  },
});

export const alexander4: Guide = withVisuals(withRoleTips, {
  'judgment-nisi': judgmentNisi,
  'jagd-doll': jagdDoll,
  'emergency-quarantine': emergencyQuarantine,
  'phase-3-enrage': phase3Enrage,
  carnage,
  discoid,
  'perpetual-ray': perpetualRay,
  'manipulator-legs': manipulatorLegs,
  'carnage-zero': carnageZero,
  'seed-of-the-sky': seedOfTheSky,
  'hydrothermal-missile': hydrothermalMissile,
  'mortal-revolution': mortalRevolution,
});
