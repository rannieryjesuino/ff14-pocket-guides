import { polar } from '../../diagram/geometry';
import {
  FULL_PARTY,
  cluster,
  inOrOut,
  players,
  spreadOut,
  staging,
} from '../../diagram/templates';
import type { DiagramDef } from '../../diagram/types';
import type { Guide, Mechanic } from '../types';
import { withTips, withVisuals } from './shared';

const ACCESSED = '2026-12-03';

const CW_SRC = {
  title: 'Console Games Wiki — Alexander - The Heart of the Creator',
  url: 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Heart_of_the_Creator',
  supports:
    'Normal-mode Cruise Chaser Phase 1 & Phase 2 mechanics (Optical Sight modes, Photon, Propeller Wind, GA-100, E.D.D., duct boarding Active Time Maneuver, Lapis Lazuli, Eternal Darkness, Claster adds, Plasma Shield, and Prey).',
  accessed: ACCESSED,
};

const AK_SRC = {
  title: 'Akurōsia — Alexander - The Heart of the Creator combat data',
  url: 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-heart-of-the-creator.html',
  supports:
    'Normal-mode enemy/add roster (Cruise Chaser, Actuator, Actuator 0, Claster, E.D.D., Lapis Lazuli, Electromagnetic Coil, Plasma Shield), action IDs, and status IDs (Confused, Burns, Electrocution, Passenger, Directional Invincibility, Prey).',
  accessed: ACCESSED,
};

const FF_SRC = {
  title: 'FF14 Online Wiki JP — 機工城アレキサンダー：天動編 (天動編3：クルーズチェイサー)',
  url: 'https://ff14wiki.info/?%E6%A9%9F%E5%B7%A5%E5%9F%8E%E3%82%A2%E3%83%AC%E3%82%AD%E3%82%B5%E3%83%B3%E3%83%80%E3%83%BC%EF%BC%9A%E5%A4%A9%E5%8B%95%E7%B7%A8',
  supports:
    'Normal-mode timeline details including Spin Crusher, Left/Right Laser Sword flanks, Electromagnetic Coil post-Propeller Wind self-detonation, Phase 2 fiery rim hazard, persistent Burns from Eternal Darkness, and Blassty Charge after Plasma Shield.',
  accessed: ACCESSED,
};

const XIV_SRC = {
  title: 'XIVAPI v2 — Action sheet (Creator A11 Normal)',
  url: 'https://v2.xivapi.com/api/sheet/Action?rows=6681,6723,6724,6725,6726,6727,6728,6729,6733,6734,6735,6736,6737,6738,6739,6740,6741,6742,6743,6744,6745,6748,6749,6750,6751,6752,6784,6829,6850,6851&fields=Name,Cast100ms,EffectRange,XAxisModifier,CastType,Unknown15',
  supports:
    'Verified English action spellings, cast times, effect ranges, line widths, and separation of Normal-mode action block from Savage-only actions.',
  accessed: ACCESSED,
};

const FIERY_ARENA = { shape: 'circle' as const, edge: 'deadly' as const };
const CIRCLE_ARENA = { shape: 'circle' as const };

// ─────────────────────────── Diagrams ───────────────────────────

const blastoffAtm: DiagramDef = {
  arena: CIRCLE_ARENA,
  steps: [
    { caption: 'Blastoff knocks raid back; 4 glowing ducts spawn', duration: 1900 },
    { caption: 'Click a duct to board, then hit Disembark ATM', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [polar(337.5, 14), [-4, -34]],
      d1: [polar(22.5, 14), [4, -34]],
      t2: [polar(67.5, 14), [34, -4]],
      d2: [polar(112.5, 14), [34, 4]],
      h1: [polar(157.5, 14), [-4, 34]],
      d3: [polar(202.5, 14), [4, 34]],
      h2: [polar(247.5, 14), [-34, -4]],
      d4: [polar(292.5, 14), [-34, 4]],
    }),
  ],
  effects: [
    { kind: 'knockback', at: [0, 0], r: 26, tone: 'warn', steps: [0, 0], resolve: 0 },
    { kind: 'tower', at: [0, -34], r: 7, tone: 'safe', steps: [0, 1], resolve: 1 },
    { kind: 'tower', at: [34, 0], r: 7, tone: 'safe', steps: [0, 1], resolve: 1 },
    { kind: 'tower', at: [0, 34], r: 7, tone: 'safe', steps: [0, 1], resolve: 1 },
    { kind: 'tower', at: [-34, 0], r: 7, tone: 'safe', steps: [0, 1], resolve: 1 },
    { kind: 'arrow', from: [0, -16], to: [0, -27], steps: [0, 1] },
    { kind: 'arrow', from: [16, 0], to: [27, 0], steps: [0, 1] },
    { kind: 'arrow', from: [0, 16], to: [0, 27], steps: [0, 1] },
    { kind: 'arrow', from: [-16, 0], to: [-27, 0], steps: [0, 1] },
  ],
  alt: 'Around 50% HP, Blastoff knocks the party outward as Cruise Chaser transforms into cruiser form. Click one of the four glowing ducts immediately to board and press the Disembark Active Time Maneuver button before the timer expires.',
  keyStep: 1,
  note: 'Duct positions illustrative; any player can click any glowing duct.',
};

const burningPerimeter: DiagramDef = {
  arena: FIERY_ARENA,
  steps: [{ caption: 'Fiery rim inflicts Electrocution; fight inside the ring' }],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, staging(FULL_PARTY)),
  ],
  effects: [
    { kind: 'donut', at: [0, 0], inner: 42, outer: 50, tone: 'danger', resolve: 0 },
  ],
  alt: 'After Perfect Landing, the outer perimeter of the arena burns for the rest of Phase 2, inflicting un-cleansable Electrocution DoT. Keep Cruise Chaser centered and stay inside the fiery rim.',
};

const lapisLazuli: DiagramDef = {
  arena: FIERY_ARENA,
  steps: [
    { caption: 'Limit Cut: boss turns invincible; 4 Lapis Lazuli spawn', duration: 1900 },
    { caption: 'Burn all 4 Lapis Lazuli orbs before Eternal Darkness', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'l1', pos: [-18, -18], label: 'Lapis', size: 3.8 },
    { kind: 'add', id: 'l2', pos: [18, -18], label: 'Lapis', size: 3.8 },
    { kind: 'add', id: 'l3', pos: [18, 18], label: 'Lapis', size: 3.8 },
    { kind: 'add', id: 'l4', pos: [-18, 18], label: 'Lapis', size: 3.8 },
    ...players(FULL_PARTY, {
      t1: [[0, -13], [-12, -25]],
      t2: [[14, -6], [12, -25]],
      d1: [[-17, 4], [-25, -12]],
      d2: [[17, 4], [25, -12]],
      h1: [[-20, 12], [-25, 12]],
      d3: [[-8, 22], [-12, 25]],
      h2: [[20, 12], [25, 12]],
      d4: [[8, 22], [12, 25]],
    }),
  ],
  effects: [
    { kind: 'donut', at: [0, 0], inner: 43, outer: 50, tone: 'danger' },
    { kind: 'circle', at: 'l1', r: 6, tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: 'l2', r: 6, tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: 'l3', r: 6, tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: 'l4', r: 6, tone: 'warn', steps: [0, 0] },
    { kind: 'arrow', from: [-8, -10], to: [-15, -15], steps: [0, 1] },
    { kind: 'arrow', from: [8, -10], to: [15, -15], steps: [0, 1] },
    { kind: 'arrow', from: [8, 10], to: [15, 15], steps: [0, 1] },
    { kind: 'arrow', from: [-8, 10], to: [-15, 15], steps: [0, 1] },
  ],
  alt: 'During the first Phase 2 Limit Cut, Cruise Chaser turns invincible and spawns four Lapis Lazuli orbs. Focus and destroy all four orbs before Eternal Darkness finishes casting or the raid wipes.',
  keyStep: 1,
  note: 'Orb positions illustrative; Phase 2 fiery rim remains active.',
};

const eternalDarkness: DiagramDef = {
  arena: FIERY_ARENA,
  steps: [{ caption: 'Eternal Darkness: heavy raidwide + permanent Burns DoT' }],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -8], facing: 180 },
    ...players(
      FULL_PARTY,
      Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, cluster(FULL_PARTY.length, [0, 12], 7)[i]!])),
    ),
  ],
  effects: [
    { kind: 'raidwide', tone: 'fire', resolve: 0 },
    { kind: 'donut', at: [0, 0], inner: 43, outer: 50, tone: 'danger' },
  ],
  alt: 'Eternal Darkness wipes the raid if any Lapis Lazuli orb survives. Once all four orbs are destroyed, stay grouped for healing through the heavy raidwide hit and permanent un-cleansable Burns DoT.',
  note: 'Wipes the party if any Lapis Lazuli orb remains alive.',
};

const plasmaShield: DiagramDef = {
  arena: FIERY_ARENA,
  steps: [
    { caption: 'Limit Cut: Plasma Shield blocks rear & flank attacks', duration: 1900 },
    { caption: 'Everyone moves in front of boss to break Plasma Shield', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 10], facing: 0 },
    { kind: 'add', id: 'shield', pos: [0, -5], label: 'Shield', size: 3.6 },
    ...players(FULL_PARTY, {
      t1: [[0, -16], [0, -16]],
      t2: [[14, -2], [-9, -20]],
      d1: [[-16, 16], [9, -20]],
      d2: [[16, 16], [-17, -25]],
      d3: [[-8, 26], [0, -26]],
      d4: [[8, 26], [17, -25]],
      h1: [[-22, 4], [-9, -33]],
      h2: [[22, 4], [9, -33]],
    }),
  ],
  effects: [
    { kind: 'donut', at: [0, 0], inner: 43, outer: 50, tone: 'danger' },
    { kind: 'marker', marker: 'target', on: 'shield', steps: [0, 1] },
    { kind: 'arrow', from: [-18, 14], to: [-15, -18], steps: [0, 1] },
    { kind: 'arrow', from: [18, 14], to: [15, -18], steps: [0, 1] },
  ],
  alt: 'Around 30% HP, Cruise Chaser casts Limit Cut and deploys Plasma Shield in front with Directional Invincibility. Every player must move directly in front of the boss to destroy the shield before Blassty Charge.',
  keyStep: 1,
};

const blasstyCharge: DiagramDef = {
  arena: FIERY_ARENA,
  steps: [
    { caption: 'Blassty Charge: 10y line rush locks onto the main tank', duration: 1900 },
    { caption: 'Non-tanks move behind boss; MT mitigates the line hit', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -14]],
      t2: [[-10, -18], [14, 12]],
      d1: [[10, -18], [-10, 16]],
      d2: [[-16, -24], [10, 16]],
      d3: [[0, -25], [-14, 26]],
      d4: [[16, -24], [14, 26]],
      h1: [[-10, -32], [-22, 14]],
      h2: [[10, -32], [22, 14]],
    }),
  ],
  effects: [
    { kind: 'donut', at: [0, 0], inner: 43, outer: 50, tone: 'danger' },
    { kind: 'line', from: 'boss', dir: 0, width: 12, length: 42, resolve: 1 },
    { kind: 'marker', marker: 'tankbuster', on: 't1', steps: [0, 1], resolve: 1 },
    { kind: 'arrow', from: [-14, -20], to: [-18, 10], steps: [0, 1] },
    { kind: 'arrow', from: [14, -20], to: [18, 10], steps: [0, 1] },
  ],
  alt: 'Immediately after Plasma Shield breaks, Cruise Chaser fires Blassty Charge, a wide 50y × 10y line rush toward the main tank. Everyone except the main tank moves behind the boss while the main tank mitigates.',
  keyStep: 1,
};

const laserSword: DiagramDef = {
  arena: CIRCLE_ARENA,
  steps: [
    { caption: 'Right Laser Sword: 210° cleave sweeps the boss’s right', duration: 1900 },
    { caption: 'Move to the opposite flank; north/south edges clip', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -13], polar(320, 15)],
      t2: [[14, -6], polar(300, 22)],
      h1: [[-16, 12], polar(295, 32)],
      h2: [[16, 12], polar(235, 32)],
      d1: [[-8, 16], polar(285, 16)],
      d2: [[8, 16], polar(260, 17)],
      d3: [[-14, 24], polar(240, 24)],
      d4: [[14, 24], polar(220, 18)],
    }),
  ],
  effects: [
    { kind: 'cone', at: 'boss', dir: 90, angle: 210, r: 46, resolve: 1 },
    { kind: 'arrow', from: [14, 10], to: [-14, 10], steps: [0, 1] },
    { kind: 'arrow', from: [0, -13], to: [-9, -11], steps: [0, 1] },
  ],
  alt: 'Left Laser Sword and Right Laser Sword sweep a wide 210° arc on the named flank, clipping directly in front and behind. Move well onto the opposite flank to avoid heavy damage and Vulnerability Up.',
  keyStep: 1,
  note: 'Left Laser Sword mirrors this onto the left side; dodge right.',
};

const opticalSightSpread = spreadOut({
  targets: ['t1', 'h1', 'h2', 'd1', 'd3'],
  r: 9,
  captions: [
    'Optical Sight (triangles): 4–5 players marked to spread',
    'Spread apart so Hawk Blaster circles do not overlap',
  ],
  alt: 'When Cruise Chaser uses Optical Sight with green overhead triangles, four to five players are targeted by 10y Hawk Blaster circles. Spread apart without overlapping teammates.',
  note: 'In Phase 2, stay inside the fiery perimeter while spreading.',
});

const opticalSightCenter = inOrOut({
  shape: 'circle',
  r: 24,
  captions: [
    'Optical Sight (center): giant 18y Hawk Blaster charges',
    'Move to the outer ring (inside the fiery rim in Phase 2)',
  ],
  alt: 'When Cruise Chaser charges a large central Optical Sight circle, move to the outer half of the arena to dodge the 18y Hawk Blaster while staying inside the fiery rim in Phase 2.',
  note: 'In Phase 2, stop between the center blast and the burning perimeter.',
});

const ringCenterStart = cluster(FULL_PARTY.length, [0, 0], 7);
const ringSafeEnd = cluster(FULL_PARTY.length, [0, -28], 6);

const opticalSightRing: DiagramDef = {
  arena: CIRCLE_ARENA,
  steps: [
    { caption: 'Optical Sight (ring): wait center as outer blasts start', duration: 1900 },
    { caption: 'First outer blast detonates; watch the safe opening', duration: 2300 },
    { caption: 'Step into the first spot before the center explodes', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(
      FULL_PARTY,
      Object.fromEntries(
        FULL_PARTY.map((m, i) => [m.id, [ringCenterStart[i]!, ringCenterStart[i]!, ringSafeEnd[i]!]]),
      ),
    ),
  ],
  effects: [
    { kind: 'circle', at: polar(0, 28), r: 11, resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: polar(60, 28), r: 11, resolve: 2, steps: [0, 2] },
    { kind: 'circle', at: polar(120, 28), r: 11, resolve: 2, steps: [0, 2] },
    { kind: 'circle', at: polar(180, 28), r: 11, resolve: 2, steps: [0, 2] },
    { kind: 'circle', at: polar(240, 28), r: 11, resolve: 2, steps: [0, 2] },
    { kind: 'circle', at: polar(300, 28), r: 11, resolve: 2, steps: [0, 2] },
    { kind: 'circle', at: [0, 0], r: 14, resolve: 2, steps: [1, 2] },
    { kind: 'arrow', from: [0, -6], to: [0, -22], steps: [1, 2] },
  ],
  alt: 'When Cruise Chaser uses the clockwise Optical Sight ring, wait in the center until the first outer circle detonates, then step into that safe spot to avoid the remaining outer blasts and final center explosion.',
  keyStep: 2,
  note: 'Outer blast count illustrative; move into the first outer detonation.',
};

const photon: DiagramDef = {
  arena: CIRCLE_ARENA,
  steps: [
    { caption: 'Photon: drops 4 random party members to 1 HP', duration: 1900 },
    { caption: 'Healers top 1-HP targets immediately with AoE heals', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -6], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [[0, -18], [0, -14]],
      t2: [[14, 0], [10, 4]],
      h1: [[-14, 12], [-8, 10]],
      h2: [[14, 12], [8, 10]],
      d1: [[-10, 4], [-10, 2]],
      d2: [[10, 20], [8, 18]],
      d3: [[-10, 20], [-8, 18]],
      d4: [[0, 24], [0, 20]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'target', on: 't2', steps: [0, 1], resolve: 1 },
    { kind: 'marker', marker: 'target', on: 'h1', steps: [0, 1], resolve: 1 },
    { kind: 'marker', marker: 'target', on: 'd1', steps: [0, 1], resolve: 1 },
    { kind: 'marker', marker: 'target', on: 'd3', steps: [0, 1], resolve: 1 },
    { kind: 'circle', at: [0, 8], r: 22, tone: 'safe', steps: [1, 1], resolve: 1 },
  ],
  alt: 'Photon drops four random party members to 1 HP. Stay within healing range so healers can immediately top up all targeted players before follow-up AoE damage.',
  keyStep: 1,
};

const propellerWind: DiagramDef = {
  arena: CIRCLE_ARENA,
  steps: [
    { caption: 'Coils drop via 5y Plummet circles; step clear of drops', duration: 1900 },
    { caption: 'Propeller Wind: hide behind a Coil to break LoS', duration: 2300 },
    { caption: 'Coils self-detonate for raidwide damage; heal up', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'c1', pos: [-22, -6], label: 'Coil', size: 3.8, steps: [0, 1] },
    { kind: 'add', id: 'c2', pos: [22, -6], label: 'Coil', size: 3.8, steps: [0, 1] },
    ...players(FULL_PARTY, {
      t1: [[0, -14], polar(294, 30), [0, -14]],
      t2: [[14, 6], polar(66, 30), [14, 6]],
      h1: [[-22, 14], polar(276, 30), [-22, 14]],
      h2: [[22, 14], polar(84, 30), [22, 14]],
      d1: [[-10, 12], polar(292, 39), [-10, 12]],
      d2: [[8, 18], polar(68, 39), [8, 18]],
      d3: [[-10, 26], polar(278, 39), [-10, 26]],
      d4: [[18, 26], polar(82, 39), [18, 26]],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'c1', r: 8, tone: 'danger', steps: [0, 0], resolve: 0 },
    { kind: 'circle', at: 'c2', r: 8, tone: 'danger', steps: [0, 0], resolve: 0 },
    { kind: 'cone', at: 'boss', dir: 0, angle: 116, r: 48, tone: 'danger', steps: [1, 1], resolve: 1 },
    { kind: 'cone', at: 'boss', dir: 180, angle: 176, r: 48, tone: 'danger', steps: [1, 1], resolve: 1 },
    { kind: 'arrow', from: [-10, 10], to: [-30, -8], steps: [0, 1] },
    { kind: 'arrow', from: [10, 10], to: [30, -8], steps: [0, 1] },
    { kind: 'raidwide', tone: 'danger', steps: [2, 2], resolve: 2 },
  ],
  alt: 'Electromagnetic Coils drop onto ground telegraphs, then provide line-of-sight cover against Propeller Wind so players avoid 15s Confused before the pillars self-detonate for raidwide damage.',
  keyStep: 1,
  note: 'Coil count and positions illustrative; hide behind any pillar.',
};

const eddAdd: DiagramDef = {
  arena: CIRCLE_ARENA,
  steps: [
    { caption: 'E.D.D. spawns; off-tank picks it up away from raid', duration: 1900 },
    { caption: 'Dodge Beam Saber lines; burn E.D.D. before Self-detonate', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [-6, -6], facing: 0 },
    { kind: 'add', id: 'edd', pos: [[22, 8], [24, 8]], label: 'E.D.D.', size: 4 },
    ...players(FULL_PARTY, {
      t1: [[-6, -19], [-6, -19]],
      t2: [[12, -2], [32, -3]],
      h1: [[-20, 10], [-20, 10]],
      h2: [[-14, -4], [-14, -4]],
      d1: [[10, 12], [12, 16]],
      d2: [[6, 0], [10, 0]],
      d3: [[-8, 18], [-8, 18]],
      d4: [[0, 24], [0, 24]],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'edd', r: 6, tone: 'warn', steps: [0, 0] },
    { kind: 'line', from: 'edd', dir: 90, width: 6, length: 24, steps: [1, 1], resolve: 1 },
    { kind: 'marker', marker: 'target', on: 'edd', steps: [1, 1] },
    { kind: 'arrow', from: [12, -2], to: [30, -3], steps: [0, 1] },
  ],
  alt: 'When an E.D.D. add spawns, the off-tank picks it up and faces it away while DPS focus it down and sidestep Beam Saber line attacks before it casts Self-detonate.',
  keyStep: 1,
  note: 'Spawns in Phase 1 and again below ~10% HP in Phase 2.',
};

const ga100: DiagramDef = {
  arena: CIRCLE_ARENA,
  steps: [
    { caption: 'GA-100: proximity marker targets the off-tank', duration: 1900 },
    { caption: 'Off-tank runs to an empty corner; raid moves opposite', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -13], [-4, -15]],
      t2: [[12, 4], [28, 26]],
      h1: [[-18, 10], [-22, -4]],
      h2: [[14, 14], [-10, -24]],
      d1: [[-10, 14], [-14, 8]],
      d2: [[4, 18], [-4, 12]],
      d3: [[-16, 24], [-24, 10]],
      d4: [[8, 26], [-24, -16]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'proximity', on: 't2', r: 18, steps: [0, 1], resolve: 1 },
    { kind: 'arrow', from: [12, 4], to: [26, 24], steps: [0, 1] },
  ],
  alt: 'GA-100 places a proximity-falloff marker on the off-tank. The marked off-tank runs to an empty far corner while the rest of the party moves toward the opposite side to reduce raidwide damage.',
  keyStep: 1,
};

const prey: DiagramDef = {
  arena: FIERY_ARENA,
  steps: [
    { caption: 'Prey: red marker targets a random player in Phase 2', duration: 1900 },
    { caption: 'Target steps clear of allies; healers heal all 3 hits', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -13], [0, -13]],
      t2: [[12, -6], [12, -6]],
      h1: [[-14, 10], [-12, 8]],
      h2: [[14, 10], [14, 10]],
      d1: [[-6, 14], [-4, 12]],
      d2: [[6, 14], [6, 14]],
      d3: [[0, 24], [-26, 24]],
      d4: [[16, 22], [16, 22]],
    }),
  ],
  effects: [
    { kind: 'donut', at: [0, 0], inner: 43, outer: 50, tone: 'danger' },
    { kind: 'marker', marker: 'target', on: 'd3', steps: [0, 1], resolve: 1 },
    { kind: 'circle', at: 'd3', r: 8, tone: 'danger', steps: [1, 1], resolve: 1 },
    { kind: 'arrow', from: [0, 24], to: [-22, 24], steps: [0, 1] },
  ],
  alt: 'In Phase 2, Prey marks a random player with a red target icon and bombards them with three consecutive instant Super Hawk Blaster AoEs. Move clear of allies inside the fiery rim while healers shield and heal through all three hits.',
  keyStep: 1,
};

const clasterCannon: DiagramDef = {
  arena: FIERY_ARENA,
  steps: [
    { caption: 'Claster adds telegraph narrow Assault Cannon lines', duration: 1900 },
    { caption: 'Step out of line telegraphs while staying inside rim', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'cl1', pos: [-38, -14], label: 'Claster', size: 3.2 },
    { kind: 'add', id: 'cl2', pos: [38, 12], label: 'Claster', size: 3.2 },
    { kind: 'add', id: 'cl3', pos: [-16, -36], label: 'Claster', size: 3.2 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -24]],
      t2: [[14, -6], [14, -4]],
      h1: [[-16, 12], [-28, 22]],
      h2: [[18, 12], [22, 24]],
      d1: [[-16, -4], [-4, -4]],
      d2: [[10, 4], [10, 2]],
      d3: [[-8, 22], [-6, 24]],
      d4: [[10, 22], [10, 24]],
    }),
  ],
  effects: [
    { kind: 'donut', at: [0, 0], inner: 43, outer: 50, tone: 'danger' },
    { kind: 'line', from: [-38, -14], dir: 90, width: 5, length: 76, resolve: 1 },
    { kind: 'line', from: [38, 12], dir: 270, width: 5, length: 76, resolve: 1 },
    { kind: 'line', from: [-16, -36], dir: 180, width: 5, length: 76, resolve: 1 },
  ],
  alt: 'In Phase 2, untargetable Claster adds appear around the arena and fire narrow Assault Cannon line AoEs across the platform. Sidestep out of the lines while staying inside the fiery perimeter.',
  keyStep: 1,
  note: 'Claster positions and line count illustrative; stay inside fiery rim.',
};

const spinCrusher: DiagramDef = {
  arena: CIRCLE_ARENA,
  steps: [
    { caption: 'Spin Crusher: 2.5s frontal cone cleave with knockback', duration: 1900 },
    { caption: 'Keep boss faced away; everyone dodges out of front', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [-14, -4]],
      t2: [[12, -6], [14, 4]],
      h1: [[-18, 12], [-18, 12]],
      h2: [[18, 12], [18, 12]],
      d1: [[-10, 14], [-10, 14]],
      d2: [[10, 14], [10, 14]],
      d3: [[-12, 24], [-12, 24]],
      d4: [[12, 24], [12, 24]],
    }),
  ],
  effects: [
    { kind: 'cone', at: 'boss', dir: 0, angle: 90, r: 38, resolve: 1 },
    { kind: 'arrow', from: [0, -14], to: [-12, -5], steps: [0, 1] },
  ],
  alt: 'Cruise Chaser casts Spin Crusher as a 2.5-second frontal cone cleave with knockback. Keep the boss faced away from the party and step out of the front before the cast finishes.',
  keyStep: 1,
};

// ─────────────────────────── Mechanics ───────────────────────────

const mechanics: Mechanic[] = [
  {
    id: 'blastoff-atm',
    name: 'Blastoff & Active Time Maneuver',
    tell: 'Around ~50% HP: Blastoff knockback, Transform into cruiser form, and 4 glowing ducts',
    categories: ['knockback', 'arena'],
    severity: 'lethal',
    action: 'Click a glowing duct immediately after Blastoff to board, then hammer Disembark during the Active Time Maneuver.',
    consequence: 'Failing to board a duct or failing the Disembark ATM kills the player / wipes the party during Perfect Landing.',
    details: [
      'When Cruise Chaser transforms around ~50% HP, it centers and knocks everyone back with Blastoff.',
      'Click any of the 4 glowing ducts around the platform to gain Passenger, then rapidly press the Active Time Maneuver button to Disembark before the gauge empties.',
    ],
    summary: true,
  },
  {
    id: 'burning-perimeter',
    name: 'Burning Arena Perimeter',
    tell: 'Outer rim ignites in flames immediately after Perfect Landing',
    categories: ['arena', 'debuff'],
    severity: 'lethal',
    action: 'Keep Cruise Chaser near the center and never step into the fiery outer perimeter during Phase 2.',
    consequence: 'Touching the burning edge inflicts rapid un-cleansable Electrocution DoT that quickly kills players.',
    summary: true,
  },
  {
    id: 'lapis-lazuli',
    name: 'Lapis Lazuli & Limit Cut',
    tell: '2.0s Limit Cut cast turns Cruise Chaser invincible and spawns 4 purple Lapis Lazuli orbs',
    categories: ['adds', 'enrage'],
    severity: 'lethal',
    action: 'Switch immediately from the invincible boss and burn down all 4 Lapis Lazuli orbs.',
    consequence: 'If any orb survives when Eternal Darkness resolves, the entire raid wipes.',
    details: [
      'In Normal mode, Limit Cut simply makes Cruise Chaser glow red and invincible while orbs or Plasma Shield are active (no 1–8 numbered Alpha Sword dashes).',
      'Destroy all four orbs evenly before Eternal Darkness finishes casting.',
    ],
    summary: true,
  },
  {
    id: 'eternal-darkness',
    name: 'Eternal Darkness',
    tell: '8.0s arena-wide cast following Lapis Lazuli',
    categories: ['enrage', 'raidwide', 'debuff'],
    severity: 'lethal',
    action: 'Ensure all 4 Lapis Lazuli orbs are dead, then group up for healing through the raidwide and permanent Burns DoT.',
    consequence: 'Wipes the raid if any orb remains; otherwise deals heavy raidwide damage and applies un-cleansable permanent Burns (persisting through death) for the rest of the fight.',
    summary: true,
  },
  {
    id: 'plasma-shield',
    name: 'Plasma Shield (Directional Invincibility)',
    tell: 'Second Limit Cut (~30% HP) deploys a barrier in front of Cruise Chaser',
    categories: ['adds', 'aoe'],
    severity: 'lethal',
    action: 'Move directly in front of Cruise Chaser and attack from the front to shatter Plasma Shield.',
    consequence: 'Attacks from the flanks or rear deal zero damage due to Directional Invincibility; failing to break the shield in time leads to a lethal follow-up.',
    summary: true,
  },
  {
    id: 'blassty-charge',
    name: 'Blassty Charge',
    tell: '3.0s 50y × 10y line rush aimed at the main tank immediately after Plasma Shield breaks',
    categories: ['line', 'tankbuster', 'debuff'],
    severity: 'lethal',
    action: 'All non-tanks immediately move behind Cruise Chaser once Plasma Shield breaks while the main tank mitigates.',
    consequence: 'Deals heavy line damage and 15s Bleeding — easily lethal to unmitigated non-tanks (or if Plasma Shield was not broken).',
    details: [
      'The main tank can either mitigate the line hit in front or pass through Cruise Chaser right as the shield breaks.',
    ],
    summary: true,
  },
  {
    id: 'laser-sword',
    name: 'Left Laser Sword & Right Laser Sword',
    tell: '2.5s cast naming Left or Right Laser Sword',
    categories: ['cone', 'cleave', 'debuff'],
    severity: 'high',
    action: 'Move to the opposite flank of Cruise Chaser (dodge right for Left Laser Sword; dodge left for Right Laser Sword).',
    consequence: 'Sweeps a wide 210° arc on the named side, clipping directly in front and behind and inflicting heavy damage + 90s Vulnerability Up.',
    summary: true,
  },
  {
    id: 'optical-sight-spread',
    name: 'Optical Sight (Spread / Hawk Blaster)',
    tell: '2.0s Optical Sight with green overhead triangle markers on 4–5 players',
    categories: ['spread', 'aoe', 'debuff'],
    severity: 'high',
    action: 'Spread out across the arena so 10y Hawk Blaster circles and follow-up hits do not overlap teammates.',
    consequence: 'Overlapping circles deal heavy stacked damage and apply 90s Vulnerability Up.',
    details: [
      'Telegraphed 3.0s 10y Hawk Blaster circles can trigger instant untelegraphed Super Hawk Blaster follow-ups — keep spread until blasts finish.',
      'In Phase 2, spread within the safe floor without stepping onto the burning perimeter.',
    ],
    summary: true,
  },
  {
    id: 'optical-sight-center',
    name: 'Optical Sight (Center Blast)',
    tell: '2.0s Optical Sight places a giant light circle in the center of the arena',
    categories: ['aoe', 'debuff'],
    severity: 'high',
    action: 'Move out to the outer ring (stopping inside the fiery perimeter during Phase 2).',
    consequence: '4.0s 18y Hawk Blaster deals heavy damage and inflicts Vulnerability Up.',
    summary: true,
  },
  {
    id: 'optical-sight-ring',
    name: 'Optical Sight (Clockwise Ring)',
    tell: '2.0s Optical Sight triggers blasts clockwise around the outer ring, ending in the center',
    categories: ['aoe', 'debuff'],
    severity: 'high',
    action: 'Wait in the center until the first outer blast detonates, then step into that safe outer spot.',
    consequence: 'Standing in the outer ring early or staying in the center too long results in getting hit by 10y Super Hawk Blaster / Hawk Blaster blasts and Vulnerability Up.',
    summary: true,
  },
  {
    id: 'photon',
    name: 'Photon',
    tell: '3.0s cast targeting 4 random party members',
    categories: ['raidwide', 'debuff'],
    severity: 'high',
    action: 'Healers top all 4 targeted players immediately before the next AoE or raidwide hits.',
    consequence: 'Drops 4 players straight to 1 HP, leaving them vulnerable to any follow-up damage.',
    summary: true,
  },
  {
    id: 'propeller-wind',
    name: 'Propeller Wind & Electromagnetic Coils',
    tell: 'Ground telegraphs drop Electromagnetic Coil pillars (Plummet), followed by 7.0s Propeller Wind',
    categories: ['adds', 'cleanse', 'raidwide', 'debuff'],
    severity: 'high',
    action: 'Dodge Coil drops, hide behind a Coil to break line of sight on Propeller Wind, then heal when Coils self-detonate.',
    consequence: 'Failing to LoS Propeller Wind inflicts 15s Esuna-able Confused (causing players to hit allies or walk into the fiery rim); Coils also deal roomwide damage on self-detonation.',
    recovery: 'Healers can immediately Esuna Confused off any player who failed to hide behind a Coil.',
    summary: true,
  },
  {
    id: 'edd-add',
    name: 'E.D.D. (Beam Saber & Self-detonate)',
    tell: 'E.D.D. add spawns in Phase 1 and again below ~10% HP in Phase 2',
    categories: ['adds', 'line', 'knockback', 'raidwide'],
    severity: 'high',
    action: 'Off-tank picks up E.D.D. away from the party; dodge 12y × 3y Beam Saber lines and burn it before 3.0s Self-detonate.',
    consequence: 'Beam Saber knocks back anyone in its line; completing Self-detonate deals heavy raidwide damage and 90s Vulnerability Up.',
    summary: true,
  },
  {
    id: 'ga-100',
    name: 'GA-100',
    tell: '8.0s proximity-falloff flare marker targeting the off-tank (enmity #2)',
    categories: ['proximity', 'raidwide'],
    severity: 'moderate',
    action: 'Marked off-tank runs to an empty far corner away from the party until detonation.',
    consequence: 'Detonating near teammates deals heavy raidwide proximity damage.',
    summary: true,
  },
  {
    id: 'prey',
    name: 'Prey (Super Hawk Blaster)',
    tell: 'Red Prey marker appears over a random player (usually DPS) in Phase 2',
    categories: ['spread', 'aoe'],
    severity: 'moderate',
    action: 'Move clear of teammates while staying inside the fiery rim; healers shield and heal through 3 consecutive hits.',
    consequence: 'Instant untelegraphed Super Hawk Blaster hits splash nearby allies if stacked.',
    summary: true,
  },
  {
    id: 'claster-cannon',
    name: 'Claster (Assault Cannon)',
    tell: 'Untargetable Claster machina adds appear around the edge during Phase 2 Optical Sight',
    categories: ['line', 'adds', 'debuff'],
    severity: 'moderate',
    action: 'Watch the arena edges and sidestep out of the narrow 45y × 2y Assault Cannon line telegraphs.',
    consequence: 'Deals heavy line damage and inflicts Vulnerability Up.',
    summary: true,
  },
  {
    id: 'spin-crusher',
    name: 'Spin Crusher',
    tell: '2.5s frontal cone cleave cast toward the main tank',
    categories: ['cone', 'cleave', 'knockback'],
    severity: 'moderate',
    action: 'Keep Cruise Chaser faced away from the party and step out of the front during the cast.',
    consequence: 'Cleaves and knocks back anyone caught in front of the boss (dangerous near the Phase 2 fiery rim).',
    summary: true,
  },
];

// ─────────────────────────── Guide ───────────────────────────

const guide: Guide = {
  dutyId: 'alexander-11',
  difficulty: 'normal',
  encounters: [
    {
      id: 'cruise-chaser',
      name: 'Cruise Chaser',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Keep Cruise Chaser centered and faced away. Learn the three Optical Sight patterns (spread, outer ring, center -> first outer spot), hide behind Electromagnetic Coils for Propeller Wind, and kill E.D.D. adds before Self-detonate. At ~50% HP, board a glowing duct after Blastoff for the Disembark ATM, then stay out of the burning Phase 2 rim while burning Lapis Lazuli orbs, breaking Plasma Shield from the front, and dodging Blassty Charge.',
      mechanics,
      phases: [
        {
          id: 'p1-cruise-chaser',
          name: 'Phase 1 — Ground Combat',
          trigger: 'Pull to ~50% HP',
          order: 'variable',
          sequence: [
            { mechanic: 'spin-crusher', note: 'MT keeps Cruise Chaser faced away from the party' },
            { mechanic: 'laser-sword', note: '210° Left or Right Laser Sword; dodge to opposite flank' },
            { mechanic: 'optical-sight-spread', note: 'Optical Sight rotates spread, center, and clockwise ring patterns' },
            { mechanic: 'edd-add', note: 'OT grabs E.D.D. away; DPS burn before Self-detonate' },
            { mechanic: 'photon', note: 'Drops 4 players to 1 HP; healers top immediately' },
            { mechanic: 'propeller-wind', note: 'Hide behind an Electromagnetic Coil to break LoS, then heal detonation' },
            { mechanic: 'ga-100', note: 'OT runs proximity marker to an empty corner' },
          ],
        },
        {
          id: 'intermission-transform',
          name: 'Intermission — Blastoff & Active Time Maneuver',
          trigger: 'Around ~50% HP (Transform)',
          order: 'fixed',
          sequence: [
            { mechanic: 'blastoff-atm', note: 'Click one of 4 glowing ducts after Blastoff and complete Disembark ATM' },
            { mechanic: 'burning-perimeter', note: 'Perfect Landing ignites the outer arena rim for Phase 2' },
          ],
        },
        {
          id: 'p2-lapis-clasters',
          name: 'Phase 2 — Limit Cut (Lapis Lazuli) & Clasters',
          trigger: 'After Perfect Landing (~50% to ~30% HP)',
          order: 'variable',
          sequence: [
            { mechanic: 'lapis-lazuli', note: 'Boss turns invincible; burn all 4 orbs immediately' },
            { mechanic: 'eternal-darkness', note: 'Wipes if any orb survives; otherwise raidwide + permanent Burns' },
            { mechanic: 'optical-sight-center', note: 'Center or clockwise ring Optical Sight paired with Clasters' },
            { mechanic: 'claster-cannon', note: 'Sidestep narrow Assault Cannon lines inside the fiery rim' },
            { mechanic: 'prey', note: 'Prey target moves clear of allies for 3 Super Hawk Blaster hits' },
            { mechanic: 'laser-sword' },
            { mechanic: 'ga-100' },
          ],
        },
        {
          id: 'p3-plasma-shield',
          name: 'Phase 3 — Plasma Shield & Final Burn',
          trigger: 'Second Limit Cut (~30% HP to 0%)',
          order: 'variable',
          sequence: [
            { mechanic: 'plasma-shield', note: 'Entire party stacks directly in front to break Directional Invincibility' },
            { mechanic: 'blassty-charge', note: 'Non-tanks move behind boss immediately as shield breaks' },
            { mechanic: 'edd-add', note: 'Final E.D.D. spawns below ~10% HP; burn quickly' },
            { mechanic: 'optical-sight-ring', note: 'Wait center -> step into first outer blast while dodging Clasters' },
          ],
        },
      ],
    },
  ],
  sources: [CW_SRC, AK_SRC, FF_SRC, XIV_SRC],
  validation: {
    status: 'approved',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: ACCESSED,
    reviewedBy: 'rannieryjesuino',
    notes:
      'Researched from Console Games Wiki, Akurōsia GitHub mirror, FF14 Online Wiki JP, and XIVAPI v2; independently audited by subagent ff193e12-fc34-426a-b620-51491f005e52 (0 added entries; Savage-only Laser X Sword, Whirlwind, 1-8 Limit Cut, Plasmasphere, and Overboost excluded). Summary coverage complete (0 inventory gaps); Detailed phase sequence is partial as exact Phase 1/Phase 2 loop timings vary. Approved by maintainer.',
  },
};

const withRoleTips = withTips(guide, {
  'burning-perimeter': {
    tank: 'Hold Cruise Chaser near the center so melee can hit flanks safely without touching the fiery rim.',
  },
  'lapis-lazuli': {
    dps: 'Switch immediately to the four Lapis Lazuli orbs while Cruise Chaser is invincible.',
  },
  'eternal-darkness': {
    healer: 'Shield and heal through Eternal Darkness, then expect permanent Burns ticking on the party for the rest of the fight.',
  },
  'plasma-shield': {
    tank: 'Keep Cruise Chaser facing cleanly toward a safe open quadrant so the whole party can stand directly in front.',
    dps: 'Stand strictly in front of Cruise Chaser — flank and rear attacks deal zero damage.',
  },
  'blassty-charge': {
    tank: 'Main tank mitigates Blassty Charge (heavy line damage + 15s Bleeding) or passes through right as the shield breaks.',
    healer: 'Top and Esuna/heal through 15s Bleeding on the main tank after Blassty Charge.',
  },
  'laser-sword': {
    tank: 'Step onto the safe flank too — the 210° cleave clips directly in front of Cruise Chaser.',
  },
  photon: {
    healer: 'Prepare AoE or instant single-target heals to top the 4 players dropped to 1 HP before follow-up hits.',
  },
  'propeller-wind': {
    healer: 'Esuna Confused immediately if anyone fails to break line of sight behind a Coil, and heal Coil self-detonations.',
  },
  'edd-add': {
    tank: 'Off-tank picks up E.D.D. immediately and turns Beam Saber lines away from the party.',
    dps: 'Burst E.D.D. down before 3.0s Self-detonate finishes.',
  },
  'ga-100': {
    tank: 'Off-tank watches for the proximity marker and sprints to an empty corner far from the raid.',
    healer: 'Heal raidwide proximity damage once GA-100 resolves.',
  },
  prey: {
    healer: 'Shield and spot-heal the Prey target through all three consecutive Super Hawk Blaster hits.',
    dps: 'If marked with Prey, move clear of teammates (staying inside the fiery rim) until all 3 hits finish.',
  },
  'spin-crusher': {
    tank: 'Face Cruise Chaser away from the raid and sidestep the 2.5s frontal cone.',
  },
});

export const alexander11: Guide = withVisuals(withRoleTips, {
  'blastoff-atm': blastoffAtm,
  'burning-perimeter': burningPerimeter,
  'lapis-lazuli': lapisLazuli,
  'eternal-darkness': eternalDarkness,
  'plasma-shield': plasmaShield,
  'blassty-charge': blasstyCharge,
  'laser-sword': laserSword,
  'optical-sight-spread': opticalSightSpread,
  'optical-sight-center': opticalSightCenter,
  'optical-sight-ring': opticalSightRing,
  photon,
  'propeller-wind': propellerWind,
  'edd-add': eddAdd,
  'ga-100': ga100,
  prey,
  'claster-cannon': clasterCannon,
  'spin-crusher': spinCrusher,
});
