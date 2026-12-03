import { polar } from '../../diagram/geometry';
import {
  FULL_PARTY,
  enrage,
  frontalCone,
  players,
  raidwide,
  stackOn,
  tankbuster,
} from '../../diagram/templates';
import type { DiagramDef } from '../../diagram/types';
import type { Guide, Mechanic } from '../types';
import { withTips, withVisuals } from './shared';

const ACCESSED = '2026-12-03';

const CW_SRC = {
  title: 'Console Games Wiki — Alexander - The Eyes of the Creator',
  url: 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Eyes_of_the_Creator',
  supports:
    'Normal-mode (iLvl 230, Patch 3.4) duty flow: Faust Z opening encounter, four-quadrant Lava floor and Burns, Power Generator rules, Full-Metal Faust NW spawn and NW→NE→SW→SE lava order, Scrap, Scrap Burst, Scrapline, Scrapbomb, and Scrap Storm hard enrage.',
  accessed: ACCESSED,
};

const AK_SRC = {
  title: 'Akurōsia — Alexander - The Eyes of the Creator combat data',
  url: 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-eyes-of-the-creator.html',
  supports:
    'Normal-mode enemy/add roster (Alexandrian Glider, Faust Z, Power Generator, Vangob Scrap, Gobtank Scrap, Panzer Doll Scrap, Scrap rocks, Full-Metal Faust), action IDs, Double Scrapline (0x1B11), Scorched Earth (0x1B0B), and status durations.',
  accessed: ACCESSED,
};

const FF_SRC = {
  title: 'FF14 Online Wiki JP — 機工城アレキサンダー：天動編 (1層：リファビッシャー)',
  url: 'https://ff14wiki.info/?%E6%A9%9F%E5%B7%A5%E5%9F%8E%E3%82%A2%E3%83%AC%E3%82%AD%E3%82%B5%E3%83%B3%E3%83%80%E3%83%BC%EF%BC%9A%E5%A4%A9%E5%8B%95%E7%B7%A8',
  supports:
    'Normal-mode Refurbisher 0 mechanics: Power Generator add tether (ignoring enmity), red perimeter wall lava telegraph, Full-Metal Faust lava wipe, Scrap Burst rock LOS, and Left Arm reassembly upgrading Scrapline into full-arena Double Scrapline.',
  accessed: ACCESSED,
};

const XIV_ACT_SRC = {
  title: 'XIVAPI v2 — Action sheet (Creator A9 Normal)',
  url: 'https://v2.xivapi.com/api/sheet/Action?rows=1929,4055,6702,6703,6704,6911,6912,6914,6915,6916,6917,6918,6919,6922,6923,6924,6925,6926,6927,6928,6929,6930,6931,7173,7174,7175&fields=Name,Cast100ms,EffectRange,XAxisModifier,CastType,Unknown15',
  supports:
    'Exact English action spellings, cast times (5.0s Normal Scrapline vs 3.0s Savage), effect ranges, line widths, and cast types.',
  accessed: ACCESSED,
};

const XIV_STAT_SRC = {
  title: 'XIVAPI v2 — Status sheet (Creator A9 Normal)',
  url: 'https://v2.xivapi.com/api/sheet/Status?rows=266,350,404,443,503,931,1016,1126,1127,1128,1129,1130,1131&fields=Name,Description,CanDispel,MaxStacks',
  supports:
    'Exact status names, stack limits, and Esuna dispel flags (Esuna-able Concussion 0x10A on Scrap Burst; un-Esunable Burns 0x1F7, Transporting 0x194, Damage Down 0x3F8, Blunt Resistance Down 0x3A3, and Reassembly/Operational states).',
  accessed: ACCESSED,
};

const SQUARE = { shape: 'square' as const };

// ─────────────────────────── Faust Z Diagrams ───────────────────────────

const faustKaltstrahl = frontalCone({
  arena: SQUARE,
  angle: 90,
  r: 22,
  tankbuster: true,
  captions: [
    'Kaltstrahl: 6y frontal cleave on the main tank',
    'MT faces Faust Z away; everyone else stays behind',
  ],
  alt: 'Faust Z cleaves in front with Kaltstrahl. Keep the boss faced away from the party while tanks mitigate or share the hit.',
});

const faustPanzerschreck = raidwide({
  arena: SQUARE,
  caption: 'Panzerschreck: unavoidable raidwide AoE; heal through',
  alt: 'Faust Z periodically casts Panzerschreck for unavoidable raidwide damage. Stay in healing range so healers can top the party.',
});

// ─────────────────────────── Refurbisher 0 Diagrams ───────────────────────────

const lavaQuadrants: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Glowing red edge telegraphs the next lava quadrant', duration: 1900 },
    { caption: 'Step off before molten lava melts corpses (Burns DoT)', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'corpse', pos: [-24, -22], label: 'Corpse', size: 3.4, steps: [0, 0] },
    ...players(FULL_PARTY, {
      t1: [[8, -14], [10, -14]],
      t2: [[-10, -14], [18, -10]],
      h1: [[-24, 14], [-24, 14]],
      h2: [[24, 14], [24, 14]],
      d1: [[-16, -24], [-14, 12]],
      d2: [[14, 10], [14, 10]],
      d3: [[-10, 22], [-10, 22]],
      d4: [[10, 22], [10, 22]],
    }),
  ],
  effects: [
    { kind: 'line', from: [-25, 0], dir: 0, width: 50, length: 50, tone: 'fire', resolve: 1 },
    { kind: 'arrow', from: [-10, -14], to: [14, -11], steps: [0, 1] },
    { kind: 'arrow', from: [-16, -24], to: [-14, 8], steps: [0, 1] },
  ],
  alt: 'Life Support is split into four quadrants, and a glowing red perimeter telegraphs which quadrant will drop into molten lava. Step off the marked quadrant before it drops to avoid 15s un-Esunable Burns while dead Scrap corpses melt inside.',
  keyStep: 1,
  note: 'Quadrant order varies outside Full-Metal Faust.',
};

const doubleScrapline: DiagramDef = {
  arena: SQUARE,
  steps: [{ caption: 'Double Scrapline: 50y arena wipe if Left Arm rebuilds' }],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [0, -14],
      t2: [14, -8],
      h1: [-20, 14],
      h2: [20, 14],
      d1: [-10, 14],
      d2: [10, 14],
      d3: [-12, 26],
      d4: [12, 26],
    }).map((p) => ({ ...p, ko: true })),
  ],
  effects: [{ kind: 'circle', at: [0, 0], r: 68, tone: 'fire', resolve: 0 }],
  alt: 'If Stockpile completes Left Arm Reassembly, Scrapline upgrades into Double Scrapline, a 50y full-arena AoE with no rear safe spot that wipes or lethally damages the party.',
  note: 'Prevented by melting Scrap corpses before Stockpile absorbs them.',
};

const stockpileDiagram: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Stockpile (5.0s): boss absorbs any un-melted corpses', duration: 1900 },
    { caption: 'Melt corpses in glowing lava before Stockpile finishes', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'c1', pos: [20, -18], label: 'Corpse', size: 3.4, steps: [0, 0] },
    { kind: 'add', id: 'c2', pos: [32, -28], label: 'Corpse', size: 3.4, steps: [0, 0] },
    ...players(FULL_PARTY, {
      t1: [[-10, -14], [-10, -14]],
      t2: [[-22, -10], [-22, -10]],
      h1: [[-22, 14], [-22, 14]],
      h2: [[20, 14], [20, 14]],
      d1: [[-12, 16], [-12, 16]],
      d2: [[10, 16], [10, 16]],
      d3: [[-10, 28], [-10, 28]],
      d4: [[10, 28], [10, 28]],
    }),
  ],
  effects: [
    { kind: 'line', from: [25, 0], dir: 0, width: 50, length: 50, tone: 'fire', resolve: 1 },
    { kind: 'tether', from: 'c1', to: 'boss', tone: 'warn', steps: [0, 0] },
    { kind: 'tether', from: 'c2', to: 'boss', tone: 'warn', steps: [0, 0] },
  ],
  alt: 'When Refurbisher 0 casts Stockpile, any un-melted Scrap corpses remaining on the arena are absorbed to grant Damage Up and stack Arm and Hull Reassembly. Melt all corpses on glowing lava quadrants beforehand.',
  keyStep: 1,
};

const fullMetalFaust: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Panzer Vor: Full-Metal Faust drops NW; move away', duration: 1900 },
    { caption: 'OT pulls Full-Metal Faust SE ahead of fast lava', duration: 2300 },
    { caption: 'OT faces Kaltstrahl SE; burn before SE floods', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 180 },
    { kind: 'add', id: 'fmf', pos: [[-25, -25], [-25, -25], [24, 24]], label: 'Full-Metal Faust', size: 4.5, steps: [1, 2] },
    ...players(FULL_PARTY, {
      t1: [[0, 12], [-4, 20], [-12, 12]],
      t2: [[-10, 6], [6, 8], [37, 37]],
      h1: [[-12, 20], [10, 20], [6, 24]],
      h2: [[12, 16], [34, 18], [40, 22]],
      d1: [[-4, 24], [14, 12], [12, 16]],
      d2: [[8, 26], [26, 12], [28, 10]],
      d3: [[18, 8], [18, 28], [11, 32]],
      d4: [[24, 20], [26, 34], [22, 40]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [-25, -25], r: 32, tone: 'danger', steps: [0, 1], resolve: 1 },
    { kind: 'circle', at: [-25, -25], r: 14, tone: 'fire', steps: [0, 1], resolve: 1 },
    { kind: 'arrow', from: [-25, -25], to: [19, 19], steps: [1, 2] },
    { kind: 'line', from: [-25, 0], dir: 0, width: 50, length: 50, tone: 'fire', steps: [2, 2], resolve: 2 },
    { kind: 'line', from: [25, 0], dir: 0, width: 50, length: 50, tone: 'warn', steps: [2, 2] },
    { kind: 'marker', marker: 'tankbuster', on: 't2', steps: [2, 2] },
  ],
  alt: 'Full-Metal Faust spawns in the NW quadrant with a 5.0s Panzer Vor proximity drop while Refurbisher 0 becomes invulnerable. Move away from NW, then have the off-tank pull Full-Metal Faust to SE facing away for Kaltstrahl and burn it before NW→NE→SW→SE lava reaches it.',
  keyStep: 2,
};

const scorchedEarth: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Kill revived Scrap adds inside the glowing quadrant', duration: 1900 },
    { caption: 'Adds must die BEFORE lava drops or Scorched Earth hits', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 180 },
    { kind: 'add', id: 'vangob', pos: [-20, -24], label: 'Vangob', size: 3.4, steps: [0, 0] },
    { kind: 'add', id: 'gobtank', pos: [-30, -14], label: 'Gobtank', size: 3.6, steps: [0, 0] },
    ...players(FULL_PARTY, {
      t1: [[12, 12], [12, 12]],
      t2: [[-12, -14], [14, -14]],
      h1: [[-22, 24], [-22, 24]],
      h2: [[22, 20], [22, 20]],
      d1: [[-16, -32], [12, -28]],
      d2: [[-34, -24], [-34, 12]],
      d3: [[-14, 14], [-14, 14]],
      d4: [[18, -14], [24, -12]],
    }),
  ],
  effects: [
    { kind: 'line', from: [-25, 0], dir: 0, width: 50, length: 50, tone: 'fire', resolve: 1 },
    { kind: 'arrow', from: [-16, -32], to: [8, -28], steps: [0, 1] },
    { kind: 'arrow', from: [-34, -24], to: [-34, 8], steps: [0, 1] },
  ],
  alt: 'If a revived Scrap add touches active molten lava while still alive, it triggers Scorched Earth and stacks 60s Damage Down on the raid (or wipes on Full-Metal Faust). Kill all adds on the telegraphed quadrant before the floor drops.',
  keyStep: 1,
};

const scrapStorm = enrage({
  arena: SQUARE,
  caption: 'Scrap Storm (3.0s): wipes the raid if Main Hull rebuilds',
  alt: 'If Stockpile absorbs enough corpses to complete Main Hull Operational, Refurbisher 0 casts Scrap Storm for a 50y unavoidable raidwide wipe.',
});

const scrapBurst: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Orange markers: drop Scrap boulders in safe quadrants', duration: 1900 },
    { caption: 'Scrap Burst (3.0s): tuck behind a Scrap boulder', duration: 2200 },
    { caption: 'Boulders block line of sight and prevent Concussion', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 180 },
    { kind: 'add', id: 'rock1', pos: [-18, 18], label: 'Scrap', size: 4.0, steps: [1, 2] },
    { kind: 'add', id: 'rock2', pos: [18, 18], label: 'Scrap', size: 4.0, steps: [1, 2] },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [-12, 12], polar(225, 33)],
      t2: [[12, -8], [14, 10], polar(135, 33)],
      h1: [[-18, 18], [-20, 26], polar(215, 38)],
      h2: [[24, 6], [22, 24], polar(145, 38)],
      d1: [[-12, 6], [-24, 20], polar(235, 38)],
      d2: [[12, 6], [24, 20], polar(125, 38)],
      d3: [[18, 18], [26, 28], polar(135, 43)],
      d4: [[-24, 6], [-28, 28], polar(225, 43)],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'spread', on: 'h1', r: 7, steps: [0, 0] },
    { kind: 'marker', marker: 'spread', on: 'd3', r: 7, steps: [0, 0] },
    // Exposed regions around the two boulder shadow wedges (205..245 deg and 115..155 deg)
    { kind: 'circle', at: [0, 0], r: 18, tone: 'danger', steps: [1, 2], resolve: 2 },
    { kind: 'cone', at: [0, 0], dir: 0, angle: 230, r: 72, tone: 'danger', steps: [1, 2], resolve: 2 },
    { kind: 'cone', at: [0, 0], dir: 180, angle: 50, r: 72, tone: 'danger', steps: [1, 2], resolve: 2 },
    { kind: 'arrow', from: [0, -14], to: [-21, 21], steps: [1, 2] },
  ],
  alt: 'Orange markers drop Scrap boulders onto the arena before Refurbisher 0 casts 3.0s Scrap Burst. Drop boulders away from lava, then tuck behind a Scrap boulder to break line of sight and avoid heavy damage plus Esuna-able 20s Concussion.',
  keyStep: 2,
  note: 'Boulder count and safe shadow angle illustrative.',
};

const powerGenerator: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Non-MT picks up Power Generator (boss hits drop it)', duration: 1900 },
    { caption: 'Place next to corpses to pulse Energy Discharge & revive', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'gen', pos: [[0, 26], [22, -16]], label: 'Generator', size: 3.4 },
    { kind: 'add', id: 'c1', pos: [20, -24], label: 'Corpse', size: 3.4 },
    { kind: 'add', id: 'c2', pos: [32, -18], label: 'Corpse', size: 3.4 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -14]],
      t2: [[12, -8], [12, -8]],
      h1: [[-18, 12], [-18, 12]],
      h2: [[18, 12], [18, 12]],
      d1: [[-10, 14], [-10, 14]],
      d2: [[10, 14], [10, 14]],
      d3: [[-4, 24], [14, -18]],
      d4: [[12, 24], [12, 24]],
    }),
  ],
  effects: [
    { kind: 'arrow', from: [0, 26], to: [20, -16], steps: [0, 1] },
    { kind: 'circle', at: [22, -16], r: 10, tone: 'safe', steps: [1, 1], resolve: 1 },
  ],
  alt: 'A healer or DPS picks up a Power Generator (Transporting) and sets it down beside inactive Scrap corpses to pulse 6y Energy Discharge and revive them. The main tank must never carry a battery because taking any boss hit drops it permanently.',
  keyStep: 1,
};

const scrapAdds: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Revived adds tether the carrier (ignore tank enmity)', duration: 1900 },
    { caption: 'Kite adds onto glowing quadrant, burn & dodge Boomcannon', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [12, 12], facing: 90 },
    { kind: 'add', id: 'vangob', pos: [[24, -14], [-16, -16]], label: 'Vangob', size: 3.4 },
    { kind: 'add', id: 'gobtank', pos: [[32, -24], [-26, -24]], label: 'Gobtank', size: 3.8 },
    ...players(FULL_PARTY, {
      t1: [[26, 12], [26, 12]],
      t2: [[-6, -20], [-14, -28]],
      h1: [[-14, 18], [-14, 18]],
      h2: [[14, 26], [14, 26]],
      d1: [[-10, -8], [-10, -12]],
      d2: [[6, -18], [-14, -6]],
      d3: [[14, -18], [-18, -32]],
      d4: [[-4, 24], [-4, 24]],
    }),
  ],
  effects: [
    { kind: 'line', from: [-25, 0], dir: 0, width: 50, length: 50, tone: 'warn', steps: [0, 1] },
    { kind: 'tether', from: 'vangob', to: 'd3', tone: 'danger', steps: [0, 1] },
    { kind: 'tether', from: 'gobtank', to: 'd3', tone: 'danger', steps: [0, 1] },
    { kind: 'cone', at: 'gobtank', dir: 270, angle: 70, r: 16, tone: 'danger', steps: [1, 1], resolve: 1 },
    { kind: 'arrow', from: [20, -18], to: [-14, -22], steps: [0, 1] },
  ],
  alt: 'Revived Vangob Scrap, Gobtank Scrap, and Panzer Doll Scrap tether to the Power Generator carrier and ignore tank aggro. Kite them onto the glowing red upcoming lava quadrant, dodge Gobtank Boomcannon, and kill them before the floor drops.',
  keyStep: 1,
};

const scraplineDiagram: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Scrapline (5.0s): 270° frontal cone telegraphs', duration: 1900 },
    { caption: 'All players, including MT, move behind Refurbisher 0', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, 16]],
      t2: [[16, -6], [8, 20]],
      h1: [[-18, 6], [-12, 26]],
      h2: [[18, 6], [12, 26]],
      d1: [[-12, 16], [-7, 19]],
      d2: [[12, 16], [0, 26]],
      d3: [[-8, 26], [-16, 34]],
      d4: [[8, 26], [16, 34]],
    }),
  ],
  effects: [
    { kind: 'cone', at: 'boss', dir: 0, angle: 270, r: 68, resolve: 1 },
    { kind: 'arrow', from: [0, -14], to: [-14, 14], steps: [0, 1] },
  ],
  alt: 'Scrapline is a 5.0s cast firing a 270-degree frontal cone around Refurbisher 0. Everyone, including the main tank, runs behind the boss into the 90-degree rear safe wedge.',
  keyStep: 1,
};

const scrapBomb = stackOn({
  arena: SQUARE,
  target: 'h2',
  at: [0, 18],
  captions: [
    'Scrap Bomb: orange stack marker on one player',
    'Stack together to split the 6y shared hit',
  ],
  alt: 'Scrap Bomb places a stack marker on one party member. Gather tightly on the marked player to split the 6y shared AoE damage.',
});

const scrapTankbuster = tankbuster({
  arena: SQUARE,
  caption: 'Scrap: 30y × 8y line tankbuster; face away from raid',
  alt: 'Scrap is an instant 30y by 8y line tankbuster aimed at the main tank. Keep Refurbisher 0 faced away from the party and any Power Generator carrier.',
});

// ─────────────────────────── Mechanics ───────────────────────────

const faustZMechanics: Mechanic[] = [
  {
    id: 'kaltstrahl',
    name: 'Kaltstrahl',
    tell: 'Instant 6y frontal cone tankbuster cleave on Faust Z',
    categories: ['tankbuster', 'cone', 'cleave'],
    severity: 'moderate',
    action: 'Tank faces Faust Z away from the party and mitigates (can be shared between both tanks).',
    consequence: 'Cleaves anyone standing in front of Faust Z.',
    summary: true,
  },
  {
    id: 'panzerschreck',
    name: 'Panzerschreck',
    tell: 'Instant 100y unavoidable raidwide AoE',
    categories: ['raidwide'],
    severity: 'low',
    action: 'Healers keep the party topped through periodic raidwide pulses.',
    consequence: 'Deals moderate party-wide damage.',
    summary: true,
  },
];

const refurbisherMechanics: Mechanic[] = [
  {
    id: 'lava-quadrants',
    name: 'Molten Lava Quadrants (Burns)',
    tell: 'Glowing red perimeter energy marks which of the 4 quadrants (NW, NE, SW, SE) will drop',
    categories: ['arena', 'puddle', 'debuff'],
    severity: 'lethal',
    action: 'Move off the glowing quadrant before the floor drops into molten lava.',
    consequence: 'Players caught in active lava take heavy damage and 15s un-Esunable Burns DoT, often dying.',
    details: [
      'Life Support is divided into four square quadrants (NW, NE, SW, SE).',
      'Dead Scrap corpses resting on a quadrant when it drops into lava are melted away cleanly.',
    ],
    summary: true,
  },
  {
    id: 'double-scrapline',
    name: 'Double Scrapline',
    tell: '5.0s cast replacing Scrapline if Left Arm finishes reassembly (6 Stockpile stacks)',
    categories: ['aoe'],
    severity: 'lethal',
    action: 'Melt Scrap corpses to prevent Left Arm Operational; shield and mitigate heavily if cast.',
    consequence: 'Strikes a full 50y arena circle with no rear safe spot, wiping or lethally damaging the party.',
    summary: true,
  },
  {
    id: 'stockpile',
    name: 'Stockpile & Arm/Hull Reassembly',
    tell: '5.0s Stockpile cast while un-melted Scrap corpses remain on the arena',
    categories: ['debuff', 'raidwide'],
    severity: 'lethal',
    action: 'Revive and kill Scrap adds on glowing quadrants so lava melts all corpses before Stockpile.',
    consequence: 'Each absorbed corpse grants Damage Up (up to 16 stacks) and advances Right Arm, Left Arm (Double Scrapline), and Heat Shielding (Scrap Storm) up to 6 stacks each.',
    details: [
      'Reassembly progresses sequentially through Right Arm Operational, Left Arm Operational, and Main Hull Operational.',
    ],
    summary: true,
  },
  {
    id: 'full-metal-faust',
    name: 'Full-Metal Faust (Panzer Vor & Fast Lava)',
    tell: 'Boss gains Vulnerability Down (invulnerable); Full-Metal Faust drops NW with 5.0s Panzer Vor',
    categories: ['adds', 'proximity', 'cleave', 'raidwide'],
    severity: 'lethal',
    action: 'Move away from NW for Panzer Vor, then OT pulls Full-Metal Faust to SE facing away and everyone burns it fast.',
    consequence: 'Standing near NW takes heavy proximity damage; if Full-Metal Faust touches active NW→NE→SW→SE lava alive, Scorched Earth wipes the raid.',
    details: [
      'During this phase, quadrants drop rapidly in fixed order: NW → NE → SW → SE.',
      'Full-Metal Faust uses Kaltstrahl (6y frontal cone applying stacking Blunt Resistance Down) and Panzerschreck (unavoidable raidwide).',
    ],
    summary: true,
  },
  {
    id: 'scorched-earth',
    name: 'Scorched Earth',
    tell: 'A revived Scrap add or Full-Metal Faust enters an active molten lava quadrant while still alive',
    categories: ['adds', 'debuff', 'raidwide'],
    severity: 'lethal',
    action: 'Kill revived Scrap adds inside the telegraphed quadrant BEFORE the floor drops into active lava.',
    consequence: 'Triggers a 100y Scorched Earth blast stacking 60s Damage Down (up to 16 stacks) for Scrap adds, or an instant wipe for Full-Metal Faust.',
    summary: true,
  },
  {
    id: 'scrap-storm',
    name: 'Scrap Storm (Hard Enrage)',
    tell: '3.0s cast after Stockpile completes Main Hull Operational',
    categories: ['enrage', 'raidwide'],
    severity: 'lethal',
    action: 'Melt Scrap corpses consistently so Refurbisher 0 never completes full reassembly.',
    consequence: 'Unavoidable 50y raidwide wipe.',
    summary: true,
  },
  {
    id: 'scrap-burst',
    name: 'Scrap Burst & Scrap Boulders',
    tell: 'Orange markers drop Scrap boulders, followed by 3.0s Scrap Burst cast',
    categories: ['aoe', 'cleanse'],
    severity: 'high',
    action: 'Drop boulders away from lava, then tuck behind a Scrap boulder to break line of sight from the boss.',
    consequence: 'Exposed players take heavy damage and an Esuna-able 20s Concussion DoT.',
    summary: true,
  },
  {
    id: 'power-generator',
    name: 'Power Generator (Energy Discharge)',
    tell: 'Power Generator batteries spawn on the arena (Transporting debuff when picked up)',
    categories: ['arena', 'tether'],
    severity: 'high',
    action: 'A healer or DPS (never the MT) carries each battery beside inactive Scrap corpses to pulse Energy Discharge.',
    consequence: 'Taking any boss damage (auto-attacks or Scrap) forces the carrier to drop the battery permanently.',
    details: [
      'Each Power Generator can only be placed once, pulsing a 6y Energy Discharge to wake nearby Scrap corpses.',
    ],
    summary: true,
  },
  {
    id: 'scrap-adds',
    name: 'Scrap Adds (Vangob, Gobtank, Panzer Doll)',
    tell: 'Revived machina adds tether directly to the Power Generator carrier',
    categories: ['adds', 'tether', 'aoe'],
    severity: 'high',
    action: 'Carrier kites tethered adds onto the glowing upcoming lava quadrant; burn them there and dodge Boomcannon.',
    consequence: 'Killing adds outside glowing quadrants leaves corpses for Stockpile; Gobtank Snapcannon/Boomcannon hits players in front.',
    summary: true,
  },
  {
    id: 'scrapline',
    name: 'Scrapline',
    tell: '5.0s cast telegraphing a 30y 270° frontal cone',
    categories: ['cone', 'cleave'],
    severity: 'moderate',
    action: 'Everyone, including the main tank, moves behind Refurbisher 0 into the 90° rear safe wedge.',
    consequence: 'Heavy damage to anyone caught in the 270° frontal sweep.',
    summary: true,
  },
  {
    id: 'scrap-bomb',
    name: 'Scrap Bomb',
    tell: 'Orange stack marker on a random party member',
    categories: ['stack'],
    severity: 'moderate',
    action: 'Stack together on the marked player to split the 6y shared AoE.',
    consequence: 'Heavy or lethal damage if taken solo or with too few players.',
    summary: true,
  },
  {
    id: 'scrap',
    name: 'Scrap',
    tell: 'Instant 30y × 8y line tankbuster aimed at the main tank',
    categories: ['tankbuster', 'line'],
    severity: 'moderate',
    action: 'Main tank faces Refurbisher 0 away from the party and Power Generator carriers, and mitigates.',
    consequence: 'Hits anyone in the line path and forces a hit generator carrier to drop the battery.',
    summary: true,
  },
];

// ─────────────────────────── Guide ───────────────────────────

const guide: Guide = {
  dutyId: 'alexander-9',
  difficulty: 'normal',
  encounters: [
    {
      id: 'faust-z',
      name: 'Faust Z',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'A brief opening mini-boss after clearing the Alexandrian Glider pack. Face Kaltstrahl away from the party, heal through Panzerschreck, and burn Faust Z down.',
      mechanics: faustZMechanics,
      phases: [
        {
          id: 'faust-z-burn',
          name: 'Faust Z',
          trigger: 'Engaging Faust Z on The Cranial Plate',
          order: 'variable',
          sequence: [
            { mechanic: 'kaltstrahl', note: 'Keep Faust Z faced away from the party (can share between tanks)' },
            { mechanic: 'panzerschreck', note: 'Healers top unavoidable raidwide damage' },
          ],
        },
      ],
    },
    {
      id: 'refurbisher-0',
      name: 'Refurbisher 0',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Use Power Generators (carried by non-MT players) to wake Scrap corpses, kite them onto whichever quadrant is glowing red for lava, and kill them before the floor drops to melt their corpses. Hide behind Scrap boulders for Scrap Burst, dodge behind Refurbisher 0 for Scrapline, and burn Full-Metal Faust in SE ahead of the NW→NE→SW→SE lava sweep.',
      mechanics: refurbisherMechanics,
      phases: [
        {
          id: 'p1-scrap-cycle',
          name: 'Phase 1 — Scrap Revival & Lava Cycles',
          trigger: 'Pull on Life Support',
          order: 'variable',
          sequence: [
            { mechanic: 'scrap', note: 'MT faces boss away from raid and generator carriers' },
            { mechanic: 'scrapline', note: 'Everyone runs behind Refurbisher 0 (90° rear safe wedge)' },
            { mechanic: 'scrap-bomb', note: 'Stack on marked player' },
            { mechanic: 'power-generator', note: 'Non-MT drops battery next to inactive corpses' },
            { mechanic: 'scrap-adds', note: 'Kite tethered adds onto glowing quadrant & kill' },
            { mechanic: 'lava-quadrants', note: 'Step off glowing quadrant before lava drops to melt corpses' },
            { mechanic: 'scorched-earth', note: 'Ensure no living add enters active lava' },
            { mechanic: 'scrap-burst', note: 'Drop boulders & hide behind one to break LoS' },
            { mechanic: 'stockpile', note: 'Absorbs any remaining corpses into Arm/Hull stacks' },
          ],
        },
        {
          id: 'p2-full-metal-faust',
          name: 'Phase 2 — Full-Metal Faust & Fast Lava',
          trigger: 'Refurbisher 0 turns invulnerable; Full-Metal Faust drops NW',
          order: 'fixed',
          sequence: [
            {
              mechanic: 'full-metal-faust',
              note: 'Move away from NW Panzer Vor; OT pulls to SE ahead of NW→NE→SW→SE lava',
            },
            {
              mechanic: 'scorched-earth',
              note: 'Burn Full-Metal Faust before lava reaches SE (touching lava alive wipes)',
            },
          ],
        },
        {
          id: 'p3-repeat-reassembly',
          name: 'Phase 3 — Repeat Cycles & Reassembly',
          trigger: 'After Full-Metal Faust is defeated',
          order: 'variable',
          sequence: [
            { mechanic: 'lava-quadrants' },
            { mechanic: 'power-generator' },
            { mechanic: 'scrap-adds' },
            { mechanic: 'scrap-burst' },
            { mechanic: 'double-scrapline', note: 'Replaces Scrapline if Left Arm Operational completes' },
            { mechanic: 'scrap-storm', note: 'Hard enrage if Main Hull Operational completes' },
          ],
        },
      ],
    },
  ],
  sources: [CW_SRC, AK_SRC, FF_SRC, XIV_ACT_SRC, XIV_STAT_SRC],
  validation: {
    status: 'approved',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: ACCESSED,
    reviewedBy: 'rannieryjesuino',
    notes:
      'Researched from Console Games Wiki, Akurōsia GitHub mirror, FF14 Online Wiki JP, and XIVAPI v2 Action/Status sheets; independently audited by subagent 18c2d9a5-b98f-4796-b4fd-4d50940085fd. Summary coverage complete (0 inventory gaps); Detailed phase coverage is partial as quadrant telegraph order and loop repeats vary outside Full-Metal Faust. Approved by maintainer.',
  },
};

const withRoleTips = withTips(guide, {
  'faust-z/kaltstrahl': {
    tank: 'Keep Faust Z faced away from the party and mitigate (both tanks can share Kaltstrahl).',
  },
  'faust-z/panzerschreck': {
    healer: 'Heal through periodic Panzerschreck raidwides.',
  },
  'refurbisher-0/lava-quadrants': {
    healer: 'Spot-heal anyone clipped by lava, as 15s Burns cannot be cleansed with Esuna.',
  },
  'refurbisher-0/stockpile': {
    dps: 'Prioritize killing revived adds inside the glowing quadrant so Stockpile has zero corpses to absorb.',
  },
  'refurbisher-0/full-metal-faust': {
    tank: 'MT holds invulnerable Refurbisher 0; OT provokes Full-Metal Faust and pulls it immediately to SE facing away for Kaltstrahl.',
    healer: 'Top Panzerschreck raidwide damage and watch Blunt Resistance Down stacks on the off-tank.',
    dps: 'Move away from NW for Panzer Vor, then burst Full-Metal Faust in SE before the fast lava reaches it.',
  },
  'refurbisher-0/scorched-earth': {
    dps: 'Finish revived Scrap adds before the quadrant drops so they never enter active lava alive.',
  },
  'refurbisher-0/scrap-burst': {
    healer: 'Use Esuna to cleanse the 20s Concussion DoT from anyone caught outside boulder line of sight.',
  },
  'refurbisher-0/power-generator': {
    tank: 'Main tank must never pick up a Power Generator — any boss hit forces an immediate drop.',
    healer: 'A healer or ranged DPS can carry a Power Generator safely while staying clear of the boss’s front.',
    dps: 'Carry Power Generators beside inactive Scrap corpses to wake them, then kite them into glowing lava.',
  },
  'refurbisher-0/scrap-adds': {
    tank: 'Revived Scrap adds ignore enmity and chase the Power Generator carrier; focus boss or help burn adds.',
    dps: 'Dodge Gobtank Boomcannon and kill tethered adds inside the glowing upcoming lava quadrant.',
  },
  'refurbisher-0/scrapline': {
    tank: 'Run behind Refurbisher 0 with the party during the 5.0s Scrapline cast.',
  },
  'refurbisher-0/scrap-bomb': {
    healer: 'Shield and heal the group after Scrap Bomb splits.',
  },
  'refurbisher-0/scrap': {
    tank: 'Face Refurbisher 0 away from teammates and Power Generator carriers so Scrap never forces a battery drop.',
  },
});

export const alexander9: Guide = withVisuals(withRoleTips, {
  'faust-z/kaltstrahl': faustKaltstrahl,
  'faust-z/panzerschreck': faustPanzerschreck,
  'refurbisher-0/lava-quadrants': lavaQuadrants,
  'refurbisher-0/double-scrapline': doubleScrapline,
  'refurbisher-0/stockpile': stockpileDiagram,
  'refurbisher-0/full-metal-faust': fullMetalFaust,
  'refurbisher-0/scorched-earth': scorchedEarth,
  'refurbisher-0/scrap-storm': scrapStorm,
  'refurbisher-0/scrap-burst': scrapBurst,
  'refurbisher-0/power-generator': powerGenerator,
  'refurbisher-0/scrap-adds': scrapAdds,
  'refurbisher-0/scrapline': scraplineDiagram,
  'refurbisher-0/scrap-bomb': scrapBomb,
  'refurbisher-0/scrap': scrapTankbuster,
});
