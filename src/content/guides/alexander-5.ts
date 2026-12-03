import {
  FULL_PARTY,
  frontalCone,
  players,
  raidwide,
  ring,
} from '../../diagram/templates';
import type { DiagramDef } from '../../diagram/types';
import type { Guide, Mechanic } from '../types';
import { withTips, withVisuals } from './shared';

const ACCESSED = '2026-12-03';

const CW_SRC = {
  title: 'Console Games Wiki — Alexander - The Fist of the Son',
  url: 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Fist_of_the_Son',
  supports:
    'Normal-mode (iLvl 200, Patch 3.2) objectives, Giant-form 4x Headache/Concussion tank swap, Aether Converter, Red/Violet puddles, Smartbomb counts (1→2→3), Boost bird dodge, Glupgloop marker, and corner adds.',
  accessed: ACCESSED,
};

const AK_SRC = {
  title: 'Akurōsia — Alexander - The Fist of the Son combat data',
  url: 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-fist-of-the-son.html',
  supports:
    'Normal-mode enemy/add roster (Faust, Hummelfaust, Ratfinx Twinkledinks, Aether Converter, Smartbomb, Glassy-Eyed Cobra, Gobbledygroper), exact hex action IDs, and status IDs/durations.',
  accessed: ACCESSED,
};

const FF_SRC = {
  title: 'FF14 Online Wiki JP — 機工城アレキサンダー：律動編 (1層：鬼才のラットフィンクス)',
  url: 'https://ff14wiki.info/?%E6%A9%9F%E5%B7%A5%E5%9F%8E%E3%82%A2%E3%83%AC%E3%82%AD%E3%82%B5%E3%83%B3%E3%83%80%E3%83%BC%EF%BC%9A%E5%BE%8B%E5%8B%95%E7%B7%A8',
  supports:
    'Normal-mode twin Faust → Hummelfaust progression, Goblixer Sample gauge refill, confirmation that only Red and Violet puddles activate in Normal, Gobswing multi-hit slam, and late-phase Cobra/Gobbledygroper spawns.',
  accessed: ACCESSED,
};

const FW_SRC = {
  title: 'FemiWiki — 기공성 알렉산더: 율동편 1 (일반 난이도)',
  url: 'https://femiwiki.com/w/%EA%B8%B0%EA%B3%B5%EC%84%B1_%EC%95%8C%EB%A0%89%EC%82%B0%EB%8D%94:_%EC%9C%A8%EB%8F%99%ED%8E%B8_1',
  supports:
    'Normal-mode Faust and Hummelfaust breakdown (Panzer Vor proximity drop, Kaltstrahl Physical Vulnerability Up, Panzerschreck), East Red / West Violet puddle activation, Goblixer Overgulp/Grumblygut, and Ratfinx phase flow.',
  accessed: ACCESSED,
};

const XIV_ACT_SRC = {
  title: 'XIVAPI v2 — Action sheet (Midas A5 Normal)',
  url: 'https://v2.xivapi.com/api/sheet/Action?rows=5475,5476,5477,5517,5520,5521,5522,5523,5524,5525,5526,5528,5531,5532,5533,5534,5605,5607,5609,5611&fields=Name,Cast100ms,EffectRange,XAxisModifier,CastType,Range',
  supports:
    'Verified English action spellings, cast times, effect ranges, line widths, magic attack type on Panzerschreck (0x15E9) and Earth magic Gobswing (0x1593), and transformation hotbar actions.',
  accessed: ACCESSED,
};

const XIV_STAT_SRC = {
  title: 'XIVAPI v2 — Status sheet (Midas A5 Normal)',
  url: 'https://v2.xivapi.com/api/sheet/Status?rows=202,320,566,657,995,996,998,999,1001,1002,1003,1570&fields=Name,Description,CanDispel,MaxStacks',
  supports:
    'Verified status names, max stack counts, and Esuna flags (Concussion 0x3E4, Physical Vulnerability Up 0x291, and Bleeding 0x140 are CanDispel: False).',
  accessed: ACCESSED,
};

const SQUARE = { shape: 'square' as const };
const CIRCLE = { shape: 'circle' as const };

// ─────────────────────────── Hummelfaust Diagrams ───────────────────────────

const panzerVor: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Panzer Vor: Hummelfaust marks a spot for proximity drop', duration: 1900 },
    { caption: 'Everyone runs to the far wall to cut falloff damage', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -28], facing: 180, steps: [1, 1] },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [-6, 26]],
      t2: [[12, -8], [6, 26]],
      h1: [[-16, 10], [-18, 28]],
      h2: [[16, 10], [18, 28]],
      d1: [[-8, 12], [-10, 36]],
      d2: [[8, 12], [10, 36]],
      d3: [[-20, 20], [-22, 38]],
      d4: [[0, -28], [22, 38]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [0, -28], r: 34, tone: 'danger', resolve: 1 },
    { kind: 'circle', at: [0, -28], r: 14, tone: 'fire', resolve: 1 },
    { kind: 'arrow', from: [0, -22], to: [0, 20], steps: [0, 1] },
  ],
  alt: 'After both Fausts die, Hummelfaust drops onto a random player’s proximity marker with Panzer Vor. Move away from the landing marker to the far side of the room to minimize raidwide proximity damage.',
  keyStep: 1,
  note: 'Falloff radius illustrative; marker spawns on a random player.',
};

const twinFausts: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Two Fausts wait at pull; each tank picks up one add', duration: 1900 },
    { caption: 'Tanks face both Fausts north away from 6y Kaltstrahl', duration: 2400 },
  ],
  entities: [
    { kind: 'add', id: 'f1', pos: [-16, -10], label: 'Faust', size: 4.2 },
    { kind: 'add', id: 'f2', pos: [16, -10], label: 'Faust', size: 4.2 },
    ...players(FULL_PARTY, {
      t1: [[-16, 4], [-16, -24]],
      t2: [[16, 4], [16, -24]],
      h1: [[-22, 18], [-22, 18]],
      h2: [[22, 18], [22, 18]],
      d1: [[-10, 12], [-10, 12]],
      d2: [[10, 12], [10, 12]],
      d3: [[-10, 26], [-10, 26]],
      d4: [[10, 26], [10, 26]],
    }),
  ],
  effects: [
    { kind: 'cone', at: 'f1', dir: 0, angle: 90, r: 20, resolve: 1, steps: [0, 1] },
    { kind: 'cone', at: 'f2', dir: 0, angle: 90, r: 20, resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [-16, 2], to: [-16, -20], steps: [0, 1] },
    { kind: 'arrow', from: [16, 2], to: [16, -20], steps: [0, 1] },
  ],
  alt: 'Two Faust adds start the encounter and cleave with 6-yalm Kaltstrahl cones. Each tank picks up one Faust and turns it away from the party while DPS burn both down.',
  keyStep: 1,
};

const kaltstrahl = frontalCone({
  arena: SQUARE,
  angle: 90,
  r: 22,
  captions: [
    'Kaltstrahl: 6y frontal cone stacks Physical Vuln Up',
    'MT faces boss N (swap if high); party stays behind',
  ],
  alt: 'Hummelfaust cleaves 6 yalms in front with Kaltstrahl, applying stacking Physical Vulnerability Up on the main tank. Keep Hummelfaust faced away from teammates and swap tanks if stacks climb.',
});

const panzerschreck = raidwide({
  arena: SQUARE,
  caption: 'Panzerschreck: unavoidable 50y magic raidwide; heal up',
  alt: 'If Hummelfaust survives long enough, it casts Panzerschreck for unavoidable arena-wide magic damage. Stay in healing range and top the party.',
});

// ─────────────────────────── Ratfinx Diagrams ───────────────────────────

const birdHoverRing = ring(8, 10, 22.5, [-28, 0]);

const boostGobswing: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Boost (6s): party runs to West Violet puddle for Bird', duration: 1900 },
    { caption: 'Swiftkicks Goblixer hovers over 4–5 Gobswing slams', duration: 2300 },
    { caption: 'Use Apothecary after slams to revert & resume DPS', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -18], facing: 180 },
    { kind: 'add', id: 'conv', pos: [0, 0], label: 'Converter', size: 3.0 },
    ...players(FULL_PARTY, {
      t1: [[0, -32], birdHoverRing[0]!, [0, -32]],
      t2: [[14, -22], birdHoverRing[1]!, [14, -22]],
      h1: [[-16, 12], birdHoverRing[5]!, [-16, 12]],
      h2: [[16, 12], birdHoverRing[2]!, [16, 12]],
      d1: [[-8, 16], birdHoverRing[6]!, [-8, 16]],
      d2: [[8, 16], birdHoverRing[3]!, [8, 16]],
      d3: [[-14, -12], birdHoverRing[7]!, [-14, -12]],
      d4: [[12, 22], birdHoverRing[4]!, [12, 22]],
    }),
  ],
  effects: [
    { kind: 'puddle', at: [-28, 0], r: 7, tone: 'poison' },
    { kind: 'puddle', at: [28, 0], r: 6.5, tone: 'fire' },
    { kind: 'puddle', at: [0, 0], r: 6, tone: 'warn' },
    { kind: 'circle', at: [-28, 0], r: 14, tone: 'safe', steps: [1, 1] },
    { kind: 'raidwide', tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [8, -12], to: [-20, -2], steps: [0, 1] },
  ],
  alt: 'When Giant Ratfinx casts Boost, everyone runs to the West Violet Goblixer puddle to become birds (Swiftkicks Goblixer) and hover safely over 4 to 5 Earth magic Gobswing slams, then presses Apothecary to revert.',
  keyStep: 1,
  note: 'West Violet puddle grants Bird form; East Red puddle is Gorilla.',
};

const smartbomb: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Bomb’s Away drops Smartbomb; 1–2 take Red puddle', duration: 1900 },
    { caption: 'Gorilla uses Browbeat to knock bomb to SE corner', duration: 2300 },
    { caption: 'Party hugs far NW wall while Big Burst detonates', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [-18, -28], facing: 135 },
    { kind: 'add', id: 'bomb', pos: [[0, 6], [0, 6], [28, 28]], label: 'Smartbomb', size: 3.8 },
    ...players(FULL_PARTY, {
      t1: [[-26, -38], [-26, -38], [-26, -38]],
      t2: [[-8, -34], [-12, -34], [-12, -34]],
      h1: [[-34, -20], [-34, -20], [-34, -20]],
      h2: [[-8, -14], [-12, -20], [-12, -20]],
      d1: [[28, 0], [-5, 2], [-20, -4]],
      d2: [[-20, -16], [-24, -14], [-24, -14]],
      d3: [[-14, -4], [-34, -8], [-36, -8]],
      d4: [[-28, -6], [-16, -8], [-10, -8]],
    }),
  ],
  effects: [
    { kind: 'puddle', at: [28, 0], r: 6.5, tone: 'fire' },
    { kind: 'puddle', at: [-28, 0], r: 6, tone: 'poison' },
    { kind: 'arrow', from: [0, 6], to: [25, 25], steps: [1, 2] },
    { kind: 'circle', at: 'bomb', r: 42, tone: 'fire', steps: [1, 2], resolve: 2 },
  ],
  alt: 'Ratfinx is tanked in a corner while Bomb’s Away drops timed Smartbombs. One or two players take the East Red puddle for Bigbulge Goblixer and use Browbeat to knock each Smartbomb into the opposite corner while everyone hugs the far wall away from Big Burst.',
  keyStep: 2,
  note: 'Later casts drop 2 then 3 Smartbombs; knock each into empty corners.',
};

const gobstraightTankSwap: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Giant form: 4x Gobjab stacks Headache to Concussion', duration: 1900 },
    { caption: 'MT stunned by Concussion; OT provokes & turns NE', duration: 2300 },
    { caption: 'Gobstraight: 40y × 4y line tankbuster hits mitigated OT', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -10], facing: [0, 56, 56] },
    ...players(FULL_PARTY, {
      t1: [[0, -24], [0, -24], [0, -24]],
      t2: [[14, -14], [18, -22], [18, -22]],
      h1: [[-18, 12], [-18, 12], [-18, 12]],
      h2: [[18, 12], [18, 12], [18, 12]],
      d1: [[-10, 18], [-10, 18], [-10, 18]],
      d2: [[10, 18], [10, 18], [10, 18]],
      d3: [[-14, 28], [-14, 28], [-14, 28]],
      d4: [[14, 28], [14, 28], [14, 28]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'doom', on: 't1', steps: [0, 1] },
    { kind: 'marker', marker: 'tankbuster', on: 't2', steps: [1, 2], resolve: 2 },
    { kind: 'line', from: 'boss', dir: 56, width: 5, length: 55, resolve: 2, steps: [1, 2] },
    { kind: 'arrow', from: [14, -14], to: [17, -20], steps: [0, 1] },
  ],
  alt: 'In Giant form, four Gobjab hits inflict Concussion stun on the main tank right before Gobstraight. The off-tank provokes at 4 Headache stacks or Concussion, mitigates, and aims the 40y by 4y Gobstraight line away from the stunned tank and party.',
  keyStep: 2,
};

const goblixerPuddles: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Dip into center ring briefly to charge Goblixer Sample', duration: 1900 },
    { caption: 'East Red = Gorilla (bombs); West Violet = Bird (slams)', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -24], facing: 0 },
    { kind: 'add', id: 'conv', pos: [0, 0], label: 'Aether Converter', size: 3.3 },
    ...players(FULL_PARTY, {
      t1: [[0, -36], [0, -36]],
      t2: [[14, -22], [14, -22]],
      h1: [[-16, 16], [-16, 16]],
      h2: [[16, 16], [16, 16]],
      d1: [[6, 4], [28, 0]],
      d2: [[-14, -14], [-28, 0]],
      d3: [[-8, 24], [-8, 24]],
      d4: [[8, 24], [8, 24]],
    }),
  ],
  effects: [
    { kind: 'puddle', at: [0, 0], r: 8.5, tone: 'warn' },
    { kind: 'puddle', at: [28, 0], r: 7, tone: 'fire' },
    { kind: 'puddle', at: [-28, 0], r: 7, tone: 'poison' },
    { kind: 'arrow', from: [6, 4], to: [22, 1], steps: [1, 1] },
    { kind: 'arrow', from: [-14, -14], to: [-24, -3], steps: [1, 1] },
  ],
  alt: 'Stepping briefly into the central Aether Converter ring refills Goblixer Sample to activate the East Red and West Violet puddles. East Red turns you into a Gorilla (Browbeat) for Smartbombs, and West Violet turns you into a Bird to dodge Gobswing.',
  keyStep: 1,
  note: 'Press Apothecary to revert early; never reach 12 Overgulp stacks or let it expire.',
};

const glupgloop: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Glupgloop: marker targets a player; run to empty edge', duration: 1900 },
    { caption: 'Drop 8y AoE away from center & East/West puddles', duration: 2300 },
    { caption: 'Step out of the persistent Bleeding puddle and rejoin', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -18], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [[0, -32], [0, -32], [0, -32]],
      t2: [[14, -22], [14, -22], [14, -22]],
      h1: [[-16, 14], [-16, 14], [-16, 14]],
      h2: [[16, 14], [16, 14], [16, 14]],
      d1: [[-10, 22], [-10, 22], [-10, 22]],
      d2: [[10, 22], [10, 22], [10, 22]],
      d3: [[-18, -14], [-18, -14], [-18, -14]],
      d4: [[12, 2], [30, 30], [16, 24]],
    }),
  ],
  effects: [
    { kind: 'puddle', at: [0, 0], r: 7, tone: 'warn' },
    { kind: 'puddle', at: [28, 0], r: 6, tone: 'neutral' },
    { kind: 'puddle', at: [-28, 0], r: 6, tone: 'neutral' },
    { kind: 'marker', marker: 'spread', on: 'd4', r: 8, steps: [0, 1], resolve: 1 },
    { kind: 'puddle', at: [30, 30], r: 8, tone: 'poison', steps: [2, 2] },
    { kind: 'arrow', from: [14, 5], to: [27, 26], steps: [0, 1] },
  ],
  alt: 'Glupgloop places a red-orange marker on a random player. Run to an empty corner away from teammates, center, and the East/West puddles, drop the 8y AoE, and step clear of the lingering Bleeding puddle.',
  keyStep: 1,
};

const cobraAdds: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Glassy-Eyed Cobras spawn in corners; OT picks them up', duration: 1900 },
    { caption: 'Stun Steel Scales (3s cast) and burn both Cobras down', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -24], facing: 0 },
    { kind: 'add', id: 'c1', pos: [[-28, 24], [-16, 18]], label: 'Cobra (Stun)', size: 3.5 },
    { kind: 'add', id: 'c2', pos: [[28, 24], [16, 18]], label: 'Cobra (Stun)', size: 3.5 },
    ...players(FULL_PARTY, {
      t1: [[0, -36], [0, -36]],
      t2: [[12, -16], [0, 18]],
      h1: [[-18, -6], [-22, -6]],
      h2: [[18, -6], [22, -6]],
      d1: [[-8, -10], [-14, 10]],
      d2: [[8, -10], [14, 10]],
      d3: [[-14, 10], [-26, 14]],
      d4: [[14, 10], [26, 14]],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'c1', r: 5, tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: 'c2', r: 5, tone: 'warn', steps: [0, 0] },
    { kind: 'marker', marker: 'target', on: 'c1', steps: [1, 1] },
    { kind: 'marker', marker: 'target', on: 'c2', steps: [1, 1] },
    { kind: 'arrow', from: [12, -16], to: [2, 16], steps: [0, 1] },
  ],
  alt: 'Two Glassy-Eyed Cobras spawn in the arena corners. The off-tank picks them up while DPS burn them down and stun their 3-second Steel Scales cast to prevent Damage Up stacks.',
  keyStep: 1,
};

const gobbledygroper: DiagramDef = {
  arena: CIRCLE,
  steps: [
    { caption: 'Gobbledygroper spawns; OT grabs enmity on the flank', duration: 1900 },
    { caption: 'OT faces The Lion’s Breath away; DPS burn add down', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -24], facing: 0 },
    { kind: 'add', id: 'groper', pos: [[24, 20], [24, 20]], label: 'Gobbledygroper', size: 4.0 },
    ...players(FULL_PARTY, {
      t1: [[0, -36], [0, -36]],
      t2: [[12, -14], [32, 20]],
      h1: [[-18, -8], [-18, -8]],
      h2: [[18, -8], [16, -4]],
      d1: [[-8, -12], [14, 14]],
      d2: [[8, -12], [14, 26]],
      d3: [[-10, 10], [-10, 10]],
      d4: [[10, 10], [6, 18]],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'groper', r: 6, tone: 'warn', steps: [0, 0] },
    { kind: 'cone', at: 'groper', dir: 90, angle: 90, r: 16, resolve: 1, steps: [1, 1] },
    { kind: 'arrow', from: [12, -14], to: [30, 17], steps: [0, 1] },
  ],
  alt: 'A Gobbledygroper spawns in later phases with heavy auto-attacks and a 6-yalm frontal cone cleave (The Lion’s Breath). The off-tank grabs it and faces it outward while DPS burn it down.',
  keyStep: 1,
};

const shockTherapy = raidwide({
  arena: CIRCLE,
  caption: 'Shock Therapy: 45y lightning magic raidwide; heal up',
  alt: 'Ratfinx casts Shock Therapy (0x159C), triggering the central Aether Converter to pulse a 45y unavoidable lightning magic raidwide (0x159D). Stay in healing range and top the party.',
});

// ─────────────────────────── Mechanics ───────────────────────────

const hummelfaustMechanics: Mechanic[] = [
  {
    id: 'panzer-vor',
    name: 'Hummelfaust & Panzer Vor',
    tell: '5.0s cast after both Fausts fall; proximity marker drops on a random player',
    categories: ['proximity', 'raidwide'],
    severity: 'high',
    action: 'Run to the far side of the room away from the landing proximity marker.',
    consequence: 'Standing near Hummelfaust’s landing spot deals heavy 50y proximity-falloff raidwide damage.',
    summary: true,
  },
  {
    id: 'twin-fausts',
    name: 'Twin Fausts (Kaltstrahl)',
    tell: 'Two Faust adds waiting on pull; instant 6y frontal cone cleave (Kaltstrahl)',
    categories: ['adds', 'cone', 'cleave'],
    severity: 'moderate',
    action: 'Each tank picks up one Faust and faces it away from the party while DPS burn both down.',
    consequence: 'Cleaves teammates standing in front of either Faust.',
    summary: true,
  },
  {
    id: 'kaltstrahl',
    name: 'Kaltstrahl (Hummelfaust)',
    tell: 'Instant 6y frontal cone cleave on Hummelfaust’s main tank',
    categories: ['cone', 'cleave', 'debuff'],
    severity: 'moderate',
    action: 'Keep Hummelfaust faced away from the party and swap tanks if Physical Vulnerability Up stacks climb.',
    consequence: 'Cleaves anyone in front and inflicts un-Esuna-able stacking Physical Vulnerability Up (20s).',
    summary: true,
  },
  {
    id: 'panzerschreck',
    name: 'Panzerschreck',
    tell: '4.0s cast 50y unavoidable raidwide magic AoE (often skipped in fast kills)',
    categories: ['raidwide'],
    severity: 'low',
    action: 'Healers keep the party topped through arena-wide magic damage.',
    consequence: 'Moderate raidwide magic damage.',
    details: [
      'Unlogged in Akurōsia, Console Games Wiki, and FF14 Online Wiki JP Normal pulls due to fast roulette kill times; verified in FemiWiki and XIVAPI.',
    ],
    summary: true,
  },
];

const ratfinxMechanics: Mechanic[] = [
  {
    id: 'boost-gobswing',
    name: 'Boost & Gobswing',
    tell: '6.0s Boost cast in Giant form followed by 4–5 consecutive 50y Earth magic slams',
    categories: ['raidwide', 'debuff', 'puddle'],
    severity: 'lethal',
    action: 'Step into the West Violet puddle to hover as a bird (Swiftkicks Goblixer) until slams finish, then use Apothecary.',
    consequence: 'Grounded players take heavy Earth magic slams and stacking Vulnerability Up (0xCA), quickly turning fatal.',
    details: [
      'Normal-mode Gobswing logs Vulnerability Up (0xCA) without Stun; JP sources vary between 4 and 5 consecutive hits.',
      'Press Apothecary on the transformation hotbar once slams end to revert early and avoid building unnecessary Goblixer Overgulp time.',
    ],
    summary: true,
  },
  {
    id: 'smartbomb',
    name: "Bomb's Away & Smartbombs (Big Burst)",
    tell: "2.0s Bomb's Away cast drops timed Smartbombs (escalating 1 -> 2 -> 3)",
    categories: ['adds', 'aoe', 'knockback'],
    severity: 'lethal',
    action: 'Tank Ratfinx in a corner; 1–2 players use the East Red puddle and Browbeat to knock Smartbombs opposite while the party hugs the far wall.',
    consequence: 'Big Burst detonates in a 35y near-arena-wide fire AoE that deals heavy damage and stacks Vulnerability Up.',
    details: [
      'Browbeat (0x1563) is a 6y knockback punch on the Bigbulge Goblixer hotbar; hit each Smartbomb toward an empty wall/corner away from the party.',
      'Successive Bomb’s Away casts drop 1, then 2, then 3 Smartbombs — assign two Gorilla players once multiple bombs drop.',
    ],
    summary: true,
  },
  {
    id: 'gobstraight-tank-swap',
    name: 'Gobjab, Concussion & Gobstraight',
    tell: 'Giant form (Guzzle): 4x Gobjab stacks Headache into 10s Concussion stun before Gobstraight',
    categories: ['tankbuster', 'line', 'debuff'],
    severity: 'lethal',
    action: 'Off-tank provokes at 4 Headache stacks / Concussion, mitigates, and faces the 40y × 4y Gobstraight line away from the party.',
    consequence: 'Concussion stuns the main tank (un-Esuna-able) and raises damage taken, making Gobstraight deal ~90%+ HP or lethal damage to an unswapped MT or anyone in the line.',
    details: [
      'Guzzle applies Bigbulge Biggerbrain (Damage Up and Damage Taken Reduced) while Ratfinx is Giant.',
      'When Concussion hits, the MT cannot use defensive cooldowns or move; OT must provoke immediately and aim Gobstraight clear of both MT and raid.',
    ],
    summary: true,
  },
  {
    id: 'goblixer-puddles',
    name: 'Aether Converter & Goblixer Puddles',
    tell: 'Central glowing ring refills Goblixer Sample to keep East Red and West Violet puddles active',
    categories: ['arena', 'puddle', 'debuff'],
    severity: 'high',
    action: 'Dip briefly into the central ring only to recharge puddles (never linger); use East Red for Gorilla and West Violet for Bird.',
    consequence: 'Lingering in the central electric field deals heavy lightning damage; letting Goblixer Overgulp expire or reach 12 stacks inflicts Goblixer Grumblygut (slow + heavy DoT) and cancels transformations.',
    details: [
      'Only the East Red (Bigbulge Goblixer) and West Violet (Swiftkicks Goblixer) puddles activate in Normal mode; Green and Blue puddles are Savage-only.',
      'Always press Apothecary (hotbar action) to revert early once a mechanic ends so you do not waste transformation duration or risk Overgulp stacks.',
    ],
    summary: true,
  },
  {
    id: 'glupgloop',
    name: 'Glupgloop (Bleeding Puddles)',
    tell: '3.0s cast placing a red-orange overhead spread marker on a random player',
    categories: ['spread', 'puddle', 'debuff'],
    severity: 'moderate',
    action: 'Marked player runs to an empty edge/corner away from teammates, center, and East/West puddles, then steps out of the puddle.',
    consequence: 'Explodes in an 8y AoE and leaves a persistent puddle inflicting un-Esuna-able Bleeding (0x140).',
    summary: true,
  },
  {
    id: 'cobra-adds',
    name: 'Glassy-Eyed Cobras (Steel Scales)',
    tell: 'Two Glassy-Eyed Cobras spawn in the arena corners',
    categories: ['adds', 'debuff'],
    severity: 'moderate',
    action: 'Off-tank picks up both Cobras while DPS stun Steel Scales (3.0s cast) and burn them down.',
    consequence: 'Completed Steel Scales casts grant stacking Damage Up (0x236) to the Cobra.',
    summary: true,
  },
  {
    id: 'gobbledygroper',
    name: "Gobbledygroper (The Lion's Breath)",
    tell: 'Winged goblin chimera spawns in later Normal-size phases',
    categories: ['adds', 'cone', 'cleave'],
    severity: 'moderate',
    action: 'Off-tank picks up Gobbledygroper and faces it away from teammates while DPS burn it down.',
    consequence: "Heavy auto-attacks and instant 6y frontal cone cleave (The Lion's Breath) hit anyone in front.",
    summary: true,
  },
  {
    id: 'shock-therapy',
    name: 'Shock Therapy',
    tell: '3.0s Shock Therapy cast by Ratfinx (0x159C) triggers the central Aether Converter',
    categories: ['raidwide'],
    severity: 'low',
    action: 'Healers shield or top the party through the 45y lightning magic raidwide from the Aether Converter.',
    consequence: 'Arena-wide lightning magic damage (0x159D).',
    summary: true,
  },
];

// ─────────────────────────── Guide ───────────────────────────

const guide: Guide = {
  dutyId: 'alexander-5',
  difficulty: 'normal',
  encounters: [
    {
      id: 'hummelfaust',
      name: 'Hummelfaust',
      coverage: { summary: 'complete', detailed: 'complete' },
      overview:
        'Mini-boss gauntlet in The Clevering. Each tank grabs one of the twin Fausts and faces it away; once both fall, run opposite Hummelfaust’s Panzer Vor landing marker and keep Hummelfaust faced away from the party.',
      mechanics: hummelfaustMechanics,
      phases: [
        {
          id: 'twin-fausts-phase',
          name: 'Phase 1 — Twin Fausts',
          trigger: 'Pull in The Clevering',
          order: 'fixed',
          sequence: [
            { mechanic: 'twin-fausts', note: 'MT and OT each hold one Faust facing away; burn both' },
          ],
        },
        {
          id: 'hummelfaust-phase',
          name: 'Phase 2 — Hummelfaust',
          trigger: 'Both Fausts defeated',
          order: 'variable',
          sequence: [
            { mechanic: 'panzer-vor', note: 'Move away from the landing proximity marker' },
            { mechanic: 'kaltstrahl', note: 'Face away; tank swap if Physical Vuln Up stacks build' },
            { mechanic: 'panzerschreck', note: 'Unavoidable 50y magic raidwide if not killed quickly' },
          ],
        },
      ],
    },
    {
      id: 'ratfinx-twinkledinks',
      name: 'Ratfinx Twinkledinks',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Tank Ratfinx near a corner and keep the central Aether Converter charged (dip briefly—never linger). Drop Glupgloop puddles at empty edges, swap tanks on 4x Gobjab / Concussion before Gobstraight, take the West Violet puddle to hover over Boost / Gobswing, and take the East Red puddle to Browbeat Smartbombs away.',
      mechanics: ratfinxMechanics,
      phases: [
        {
          id: 'ratfinx-open',
          name: 'Normal Form — Opening & Converter Setup',
          trigger: 'Pull (and after Relaxant shrinks Ratfinx)',
          order: 'variable',
          sequence: [
            { mechanic: 'goblixer-puddles', note: 'Dip center ring briefly to keep E/W puddles charged' },
            { mechanic: 'glupgloop', note: 'Drop Bleeding puddle at an empty edge' },
            { mechanic: 'shock-therapy', note: '45y lightning raidwide via Aether Converter' },
          ],
        },
        {
          id: 'ratfinx-giant',
          name: 'Giant Form (Guzzle)',
          trigger: 'Guzzle cast (repeats periodically)',
          order: 'fixed',
          sequence: [
            { mechanic: 'gobstraight-tank-swap', note: '4x Gobjab -> Concussion stun -> OT provokes Gobstraight' },
            { mechanic: 'boost-gobswing', note: 'West Violet puddle (Bird) to hover over 4–5 slams, then Apothecary' },
          ],
        },
        {
          id: 'ratfinx-bombs-adds',
          name: 'Normal Form — Escalating Smartbombs & Adds',
          trigger: 'Relaxant into mid/late Normal loops',
          order: 'variable',
          sequence: [
            { mechanic: 'smartbomb', note: 'East Red puddle (Gorilla) + Browbeat bombs opposite (1 -> 2 -> 3)' },
            { mechanic: 'cobra-adds', note: 'OT grabs corner Cobras; stun Steel Scales' },
            { mechanic: 'gobbledygroper', note: "OT faces Gobbledygroper away for The Lion's Breath" },
          ],
        },
      ],
    },
  ],
  sources: [CW_SRC, AK_SRC, FF_SRC, FW_SRC, XIV_ACT_SRC, XIV_STAT_SRC],
  validation: {
    status: 'approved',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: ACCESSED,
    reviewedBy: 'rannieryjesuino',
    notes:
      'Researched from Console Games Wiki, Akurōsia GitHub mirror, FF14 Online Wiki JP, FemiWiki, and XIVAPI v2; independently audited by subagent 06c22423-7601-438e-8b5a-f800db09a1f9. Summary coverage complete (0 inventory gaps); Detailed phase coverage is partial on Ratfinx Twinkledinks as exact loop timings vary and no Cactbot a5n timeline exists. Approved by maintainer.',
  },
};

const withRoleTips = withTips(guide, {
  'panzer-vor': {
    tank: 'Pick up Hummelfaust as soon as it lands from Panzer Vor and turn it away from the raid.',
    healer: 'Top the party after Panzer Vor landing damage.',
  },
  'twin-fausts': {
    tank: 'Each tank grabs one Faust and faces it toward an outer wall away from melee and healers.',
  },
  kaltstrahl: {
    tank: 'Face Hummelfaust away; swap if Physical Vulnerability Up stacks get high.',
    healer: 'Physical Vulnerability Up cannot be Esuna’d — watch tank HP if stacks climb.',
  },
  'boost-gobswing': {
    healer: 'Heal anyone caught un-transformed by Gobswing and watch Vulnerability Up stacks.',
    dps: 'Take the West Violet puddle immediately on Boost and press Apothecary as soon as slams stop.',
  },
  smartbomb: {
    tank: 'Hold Ratfinx in a corner so players have maximum safe space opposite the Smartbombs.',
    dps: '1–2 DPS grab the East Red puddle on Bomb’s Away and Browbeat each Smartbomb to the opposite wall.',
  },
  'gobstraight-tank-swap': {
    tank: 'OT: provoke at 4 Headache stacks / Concussion, pop mitigation, and aim Gobstraight away from the stunned MT and raid.',
    healer: 'Concussion (10s stun) cannot be Esuna’d; shield/heal the OT for Gobstraight if swap is late.',
  },
  'goblixer-puddles': {
    healer: 'Do not linger inside the central Aether Converter ring; watch anyone hit by Goblixer Grumblygut.',
    dps: 'Step into center briefly only if puddles need recharging, and revert early with Apothecary.',
  },
  glupgloop: {
    healer: 'Bleeding from Glupgloop puddles cannot be Esuna’d — heal through if someone clips one.',
  },
  'cobra-adds': {
    tank: 'OT picks up both corner Cobras.',
    dps: 'Stun Steel Scales (3.0s cast) and burn both Cobras down.',
  },
  gobbledygroper: {
    tank: 'OT picks up Gobbledygroper and faces it outward away from melee and healers.',
    dps: 'Burn Gobbledygroper down while staying behind it.',
  },
});

export const alexander5: Guide = withVisuals(withRoleTips, {
  'hummelfaust/panzer-vor': panzerVor,
  'hummelfaust/twin-fausts': twinFausts,
  'hummelfaust/kaltstrahl': kaltstrahl,
  'hummelfaust/panzerschreck': panzerschreck,
  'ratfinx-twinkledinks/boost-gobswing': boostGobswing,
  'ratfinx-twinkledinks/smartbomb': smartbomb,
  'ratfinx-twinkledinks/gobstraight-tank-swap': gobstraightTankSwap,
  'ratfinx-twinkledinks/goblixer-puddles': goblixerPuddles,
  'ratfinx-twinkledinks/glupgloop': glupgloop,
  'ratfinx-twinkledinks/cobra-adds': cobraAdds,
  'ratfinx-twinkledinks/gobbledygroper': gobbledygroper,
  'ratfinx-twinkledinks/shock-therapy': shockTherapy,
});
