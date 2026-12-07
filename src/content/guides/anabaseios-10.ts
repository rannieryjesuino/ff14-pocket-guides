import type { Effect } from '../../diagram/types';
import { anabaseios10Moveset as inventory } from '../movesets/anabaseios-10';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena = { shape: 'square', edge: 'deadly' } as const;

// Green acid channels separate the main center platform (x: -26..26) from the
// West (x: -50..-34) and East (x: 34..50) side platforms.
const acidChannels: Effect[] = [
  { kind: 'line', from: [-30, -50], dir: 180, width: 8, length: 100, tone: 'poison' },
  { kind: 'line', from: [30, -50], dir: 180, width: 8, length: 100, tone: 'poison' },
];

const guide: Guide = {
  dutyId: inventory.dutyId,
  difficulty: 'normal',
  sources: inventory.sources,
  validation: {
    status: 'approved', reviewedBy: 'Ranniery',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: inventory.researchedOn,
    notes:
      'Partial P10 Normal guide (Summary only; Detailed none) built from audited local snapshots of ConsoleGamesWiki, Cactbot p10n timeline/triggers, and Lyra Normal walkthrough. Linked MTQcapture footage (XEN0kFGOmUM) and live gameplay/logs were not checked. Remaining inventory gaps: Bury (825E/825F), Ultima + bleed DoT, Pandæmonic Meltdown + marker (87A2), Soul Grasp, opening sequence, and repeat loop. Savage mechanics and unsupported knockback immunity are excluded.',
  },
  encounters: [
    {
      id: 'pandaemonium',
      name: 'Pandæmonium',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Stay off the open arena edges and green acid channels. Spread apart from teammates and side posts for Silkspit so no tethers form, soak all six Pandæmonic Pillars before dodging out (Imprisonment) or under a pillar (Cannonspawn), rotate around the Parted Plumes center puddle, cross the active Entangling Web bridge to a side platform for Touchdown, dodge the half-room Pandæmonic Ray, stand tight against the boss at the front edge for Harrowing Hell\'s knockback, and leave Wicked Step towers strictly to the two tanks.',
      mechanics: [
        {
          id: 'silkspit',
          name: 'Silkspit',
          categories: ['spread', 'tether', 'debuff', 'arena'],
          severity: 'lethal',
          summary: true,
          tell: 'Targeted players receive web AoE markers (headmarker 01CE); webs tether to nearby players or side posts if anyone is in range when the cast resolves.',
          action:
            'Spread apart from all other players and away from the side posts so no web tethers are visible when Silkspit resolves. If tethers form, unbound players must run through them to break the webs.',
          consequence:
            'Remaining tethered at resolution inflicts Binding Soul Snare, binding affected players in place and killing them at 5 stacks.',
          details: [
            'Later casts add more tethers; use active Entangling Web bridges and side platforms for extra room without stepping into green acid.',
            'Unmarked players should keep clear of marked players until Silkspit resolves, then cut through any formed web tethers.',
          ],
          uncertain: 'Exact safe spread radius and tether count scaling on later casts were not verified in live play or footage.',
        },
        {
          id: 'pillars',
          name: 'Pandæmonic Pillars (Imprisonment / Cannonspawn)',
          categories: ['tower', 'aoe', 'donut', 'cleanse', 'debuff'],
          severity: 'lethal',
          summary: true,
          tell: 'Six towers spawn across the center platform (Pandæmonic Pillars), followed by either Imprisonment (cages/point-blank AoEs) or Cannonspawn (spinning lasers/donut AoEs).',
          action:
            'Soak all six towers first with one player each, then read the follow-up cast: move away from pillars for Imprisonment (out), or stand directly under a pillar for Cannonspawn (in).',
          consequence:
            'Standing inside the resulting Imprisonment or Cannonspawn AoE inflicts removable Doom, which kills if not cleansed in time.',
          roles: {
            healer: 'Use Esuna promptly to cleanse Doom from any player clipped by Imprisonment or Cannonspawn.',
          },
          details: [
            'Corner(s) that had no towers originally are always safe from both follow-ups.',
            'The first Pillars cast resolves as Imprisonment, the second as Cannonspawn, and later casts randomize between the two.',
          ],
          uncertain:
            'Subordinate Bury (825E/825F) tower-impact penalty details and Cactbot CN/TC "under or away" wording for Cannonspawn were not verified in live play.',
        },
        {
          id: 'parted-plumes',
          name: 'Parted Plumes',
          categories: ['cone', 'puddle', 'debuff'],
          severity: 'high',
          summary: true,
          tell: 'A damaging puddle forms in the center while sequential conal AoE markers rotate in a circle around it.',
          action:
            'Stand on the last conal marker to appear, then move around the center puddle into the first marker\'s spot as soon as it goes off.',
          consequence:
            'Crossing the center puddle deals avoidable damage, and getting hit by a cone deals damage plus removable Paralysis.',
          roles: {
            healer: 'Cleanse Paralysis with Esuna if any player gets clipped by a cone.',
          },
          uncertain: 'Exact cone count, angle, and rotation direction were not verified in live play or footage.',
        },
        {
          id: 'touchdown',
          name: 'Entangling Web & Touchdown',
          categories: ['aoe', 'knockback', 'arena'],
          severity: 'lethal',
          summary: true,
          tell: 'Entangling Web drops webs that connect to side posts to build bridges across the green acid; Touchdown later grows a massive red-and-black AoE over the entire center platform.',
          action:
            'When Touchdown begins, cross an active Entangling Web bridge onto a side platform—never take a shortcut through the green acid channels.',
          consequence:
            'Touchdown instantly kills anyone left on the center platform and knocks them off the arena; running through green acid inflicts stacking poison damage over time.',
          details: [
            'Only one web bridge is active before the first Touchdown; bridge count and placement on later Entangling Web and Touchdown casts may vary (exact later bridge layouts are unverified).',
            'Stay inside the side platform boundaries once across, as the outer edges are lethal drops.',
          ],
        },
        {
          id: 'pandaemonic-ray',
          name: 'Pandæmonic Ray',
          categories: ['cleave', 'debuff'],
          severity: 'lethal',
          summary: true,
          tell: 'Pandæmonium looks toward either the east or west side of the arena before firing a half-arena cleave in the direction it faces.',
          action:
            'Move to the opposite half from where the boss is looking (west if it faces east; east if it faces west), staying clear of the green acid channels.',
          consequence:
            'Getting hit inflicts Hysteria, causing affected players to run uncontrollably and usually fall off the lethal arena edge.',
          roles: {
            healer: 'Players hit with Hysteria can be saved with a timely Rescue before they run off the edge.',
          },
        },
        {
          id: 'harrowing-hell',
          name: 'Harrowing Hell',
          categories: ['raidwide', 'knockback'],
          severity: 'lethal',
          summary: true,
          tell: 'Harrowing Hell fires an 8-hit raidwide barrage (826A), immediately followed by a knockback cast (826F) originating from the boss at the front edge.',
          action:
            'Stack and mitigate/heal heavily through all eight raidwide hits, then stand very close to Pandæmonium at the front edge so the knockback pushes you safely across the center platform.',
          consequence:
            'Heavy unmitigated raidwide damage can drop low players, and standing too far from the boss during the knockback sends players off the lethal arena edges.',
          roles: {
            tank: 'Mitigate the 8-hit raidwide and hold steady at the front edge for the knockback.',
            healer: 'Shield and heal continuously through all eight raidwide hits before the knockback resolves.',
            dps: 'Contribute party mitigation and move tight against the boss at the front edge for the knockback.',
          },
          uncertain: 'Whether longer Normal pulls ever repeat Harrowing Hell after the ~339.5s Cactbot loop starts is unverified.',
        },
        {
          id: 'wicked-step',
          name: 'Wicked Step',
          categories: ['tankbuster', 'tower'],
          severity: 'high',
          summary: true,
          tell: 'Two tankbuster towers (Wicked Step) spawn simultaneously on the arena.',
          action:
            'One tank stands in each tower while all healers and DPS stay completely out. If one tank is down, the surviving tank soaks the left tower first and uses Sprint to reach the right tower after the left disappears.',
          consequence:
            'Non-tanks inside a tower take lethal tankbuster damage, and unsoaked towers punish the party.',
          roles: {
            tank: 'Take one tower each; if solo-tanking, soak the left tower first (it always resolves first), then Sprint into the right tower.',
            healer: 'Stay outside both towers and heal both tanks heavily through the hits.',
            dps: 'Keep well clear of both tankbuster towers.',
          },
          uncertain: 'Whether longer Normal pulls ever repeat Wicked Step after the ~339.5s Cactbot loop starts is unverified.',
        },
      ],
    },
  ],
};

// All 8 tokens explicitly placed in every frame.
const centerStage = wholeParty([
  [0, -14],
  [9, -10],
  [-12, 12],
  [12, 12],
  [-18, 4],
  [18, 4],
  [-8, 22],
  [8, 22],
]);

const silkCluster = wholeParty([
  [0, -13],
  [7, -8],
  [-9, 10],
  [8, 11],
  [-12, 2],
  [11, 2],
  [-4, 16],
  [5, 16],
]);

const silkSpread = wholeParty([
  [-18, -32],
  [18, -32],
  [-18, 32],
  [18, 32],
  [-18, -10],
  [18, -10],
  [-18, 12],
  [18, 12],
]);

const pillarPositions: [number, number][] = [
  [-15, -24],
  [0, -24],
  [15, -24],
  [-15, 10],
  [0, 10],
  [15, 10],
];

const pillarSoak = wholeParty([
  [-15, -24],
  [0, -24],
  [15, -24],
  [-15, 10],
  [0, 10],
  [15, 10],
  [-18, 34],
  [18, 34],
]);

const imprisonmentOut = wholeParty([
  [-21, -38],
  [0, -38],
  [21, -38],
  [-21, 32],
  [0, 32],
  [21, 32],
  [-12, 38],
  [12, 38],
]);

// Plumes: center puddle r=7 at [0,0]; cone 1 = N (0 deg), cones 2-5 = 60..240 deg, last cone 6 = NW (300 deg).
// Step 0 & 1: all 8 tokens hold strictly inside last wedge (273..326 deg, r=11..42, x >= -25) outside center puddle r=7.
const plumesWaitLast = wholeParty([
  [-11, -2],
  [-24, -35],
  [-25, -15],
  [-11, -16],
  [-25, -2],
  [-18, -25],
  [-18, -9],
  [-7, -9],
]);

// Step 2: all 8 tokens rotate north outside the center puddle into cleared first wedge (334..26 deg, r=12..44).
const plumesMoveFirst = wholeParty([
  [0, -12],
  [-18, -40],
  [18, -40],
  [0, -32],
  [-11, -23],
  [11, -23],
  [-6, -43],
  [6, -43],
]);

// Touchdown: center x in [-22, 22], East acid x in [22, 28], narrow bridge at y: 0 (width 5 -> y: -2.5..2.5),
// East side platform x in [28, 50]. Staggered wave crossing guarantees >= 10 units between tokens in every frame,
// <= 1 token inside the bridge segment [22, 28] per frame, and zero acid overlap during interpolation (y = 0 across [22, 28]).
const touchdownAcid: Effect[] = [
  { kind: 'line', from: [-25, -50], dir: 180, width: 6, length: 100, tone: 'poison' },
  { kind: 'line', from: [25, -50], dir: 180, width: 6, length: 100, tone: 'poison' },
];

const touchdownFrames = [
  wholeParty([
    [-16, -20],
    [-2, -20],
    [-16, -6],
    [-2, -6],
    [-16, 8],
    [-2, 8],
    [-16, 22],
    [-2, 22],
  ]),
  wholeParty([
    [25, 0],
    [15, 0],
    [5, 0],
    [-5, 0],
    [-17, -14],
    [-7, -14],
    [-17, 14],
    [-7, 14],
  ]),
  wholeParty([
    [45, 0],
    [35, 0],
    [25, 0],
    [15, 0],
    [5, 0],
    [-5, 0],
    [-17, -14],
    [-17, 14],
  ]),
  wholeParty([
    [45, -26],
    [35, -26],
    [45, 0],
    [35, 0],
    [25, 0],
    [15, 0],
    [5, 0],
    [-5, 0],
  ]),
  wholeParty([
    [45, -26],
    [35, -26],
    [45, 26],
    [35, 26],
    [45, 0],
    [35, 0],
    [25, 0],
    [15, 0],
  ]),
  wholeParty([
    [45, -26],
    [35, -26],
    [45, 26],
    [35, 26],
    [45, -13],
    [35, -13],
    [45, 0],
    [35, 0],
  ]),
];

const raySafeWest = wholeParty([
  [-10, -14],
  [-18, -14],
  [-10, 0],
  [-18, 0],
  [-10, 14],
  [-18, 14],
  [-10, 28],
  [-18, 28],
]);

// Harrowing Hell: 8-hit raidwide grouped mid -> move tight to boss at front edge -> pushed safely south onto center platform.
const hellGroup = wholeParty([
  [-5, 6],
  [5, 6],
  [-8, 13],
  [8, 13],
  [-4, 19],
  [4, 19],
  [-10, 24],
  [10, 24],
]);

const hellFrontTight = wholeParty([
  [-8, -28],
  [8, -28],
  [-6, -22],
  [6, -22],
  [-11, -21],
  [11, -21],
  [-4, -15],
  [4, -15],
]);

const hellPushedSafe = wholeParty([
  [-8, 4],
  [8, 4],
  [-6, 11],
  [6, 11],
  [-12, 12],
  [12, 12],
  [-4, 19],
  [4, 19],
]);

// Wicked Step: tanks soak left/right towers; healers & DPS stay outside.
const wickedSoak = wholeParty([
  [-12, 4],
  [12, 4],
  [-14, 24],
  [14, 24],
  [-20, 32],
  [-7, 32],
  [7, 32],
  [20, 32],
]);

export const anabaseios10 = withVisuals(guide, {
  'pandaemonium/silkspit': trialSequence({
    arena,
    captions: [
      'Silkspit: web markers appear on targeted players',
      'Spread apart and away from posts so no tethers form',
    ],
    entities: [
      boss([0, 0], 180),
      add('pw1', 'Post', [-38, -20]),
      add('pw2', 'Post', [-38, 20]),
      add('pe1', 'Post', [38, -20]),
      add('pe2', 'Post', [38, 20]),
    ],
    frames: [silkCluster, silkSpread],
    effects: [
      ...acidChannels,
      ...(['t1', 'h1', 'd1', 'd4'] as const).map(
        (on): Effect => ({ kind: 'marker', marker: 'spread', on, r: 9, resolve: 1 }),
      ),
      // Illustrate dangerous tethers on step 0 only if players stay clustered near each other/posts.
      { kind: 'tether', from: 't1', to: 'd1', tone: 'danger', steps: [0, 0] },
      { kind: 'tether', from: 'd1', to: 'h1', tone: 'danger', steps: [0, 0] },
      { kind: 'tether', from: 'd4', to: 'h1', tone: 'danger', steps: [0, 0] },
    ],
    note: 'Marked targets, post positions, and acid channels are illustrative; later casts add more tethers. Break any formed webs if unbound.',
    alt: 'Four players receive Silkspit web markers. Everyone spreads far apart from each other and from the side posts so no tethers are active when Silkspit resolves, avoiding Binding Soul Snare.',
  }),

  'pandaemonium/pillars': trialSequence({
    arena,
    captions: [
      'Pandæmonic Pillars: 6 towers appear; check empty corners',
      'Soak all 6 towers first, then watch the follow-up',
      'Imprisonment: move out (Cannonspawn: stay under pillar)',
    ],
    entities: [boss([0, -40], 180)],
    frames: [centerStage, pillarSoak, imprisonmentOut],
    effects: [
      ...acidChannels,
      ...pillarPositions.map((at): Effect => ({ kind: 'tower', at, r: 6.5, tone: 'warn', steps: [0, 1], resolve: 1 })),
      ...pillarPositions.map((at): Effect => ({ kind: 'circle', at, r: 9.5, tone: 'danger', steps: [1, 2], resolve: 2 })),
    ],
    keyStep: 2,
    note: 'Imprisonment (out) follow-up and an illustrative 6-tower layout are shown; for Cannonspawn, stand directly under a pillar instead. Towerless corners stay safe for both.',
    alt: 'Six Pandæmonic Pillars towers appear on the center platform. Six players soak one tower each, then read the follow-up cast: move away from pillars (or to a towerless corner) for Imprisonment, or stand directly under a pillar (or in a towerless corner) for Cannonspawn.',
  }),

  'pandaemonium/parted-plumes': trialSequence({
    arena,
    captions: [
      'Parted Plumes: avoid center puddle; wait in last cone',
      'Hold in last wedge as the first cone detonates',
      'Rotate around center puddle into the cleared wedge',
    ],
    entities: [boss([0, 0], 180)],
    frames: [plumesWaitLast, plumesWaitLast, plumesMoveFirst],
    effects: [
      ...acidChannels,
      { kind: 'puddle', at: [0, 0], r: 7, tone: 'danger' },
      { kind: 'cone', at: [0, 0], dir: 0, angle: 60, r: 44, tone: 'danger', steps: [0, 1], resolve: 1 },
      { kind: 'cone', at: [0, 0], dir: 60, angle: 60, r: 44, tone: 'danger', steps: [0, 1], resolve: 1 },
      { kind: 'cone', at: [0, 0], dir: 120, angle: 60, r: 44, tone: 'danger', steps: [0, 2], resolve: 2 },
      { kind: 'cone', at: [0, 0], dir: 180, angle: 60, r: 44, tone: 'danger', steps: [0, 2], resolve: 2 },
      { kind: 'cone', at: [0, 0], dir: 240, angle: 60, r: 44, tone: 'danger', steps: [1, 2], resolve: 2 },
      { kind: 'cone', at: [0, 0], dir: 300, angle: 60, r: 44, tone: 'danger', steps: [1, 2], resolve: 2 },
      { kind: 'arrow', from: [-14, -16], to: [-2, -20], steps: [1, 2] },
    ],
    keyStep: 2,
    note: 'Cone count, angle, and rotation direction are illustrative. Never cut through the damaging center puddle when stepping into the first cleared wedge.',
    alt: 'A damaging puddle sits at the arena center while rotating Parted Plumes cones telegraph around it. Stand in the last cone to appear, wait for the first cone to explode, then step around the center puddle into the cleared space.',
  }),

  'pandaemonium/touchdown': trialSequence({
    arena,
    captions: [
      'Touchdown grows on center; locate narrow web bridge',
      'Queue at center; cross one at a time on bridge lane',
      'Keep moving across the bridge to the side platform',
      'First pairs fan out on side as queue crosses bridge',
      'Hold safe side spacing while remaining players cross',
      'Touchdown hits center; whole party is safe on side',
    ],
    entities: [
      boss([0, -38], 180),
      { kind: 'add', id: 'postN', pos: [29, -4], size: 2 },
      { kind: 'add', id: 'postS', pos: [29, 4], size: 2 },
    ],
    frames: touchdownFrames,
    effects: [
      ...touchdownAcid,
      // Single narrow active web bridge across East acid channel (x: 21..29, y: -2.5..2.5).
      { kind: 'line', from: [21, 0], dir: 90, width: 5, length: 8, tone: 'safe' },
      // Touchdown covers the entire center platform (x: -22..22).
      { kind: 'line', from: [0, -50], dir: 180, width: 44, length: 100, tone: 'danger', steps: [0, 5], resolve: 5 },
      { kind: 'arrow', from: [8, 0], to: [36, 0], steps: [1, 4] },
    ],
    keyStep: 5,
    note: 'Schematic staggered queue shown (at most one token in the narrow bridge per frame, rather than a full real-time simulation). First Touchdown has one active bridge (side illustrative; later bridge count and placement may vary). Never cut through green acid.',
    alt: 'Touchdown expands to cover the entire center platform. Cross the active Entangling Web bridge to the side platform without touching the green acid channels or falling off the outer edge.',
  }),

  'pandaemonium/pandaemonic-ray': trialSequence({
    arena,
    captions: [
      'Pandæmonic Ray: boss faces one half (east shown)',
      'Move to the opposite half, clear of green acid',
    ],
    entities: [boss([0, 0], 90)],
    frames: [centerStage, raySafeWest],
    effects: [
      ...acidChannels,
      { kind: 'half', at: [0, 0], dir: 90, tone: 'danger', resolve: 1 },
      { kind: 'arrow', from: [10, 0], to: [-12, 0], steps: [0, 1] },
    ],
    keyStep: 1,
    note: 'East cleave shown (boss can also face and cleave west). Getting hit inflicts Hysteria and usually sends players off the edge.',
    alt: 'Pandæmonium looks toward one side of the arena and cleaves that entire half. Move to the opposite half of the center platform while staying out of the green acid.',
  }),

  'pandaemonium/harrowing-hell': trialSequence({
    arena,
    captions: [
      'Harrowing Hell: group and heal 8 raidwide hits',
      'Move very close to the boss at the front edge',
      'Front-origin knockback pushes safely down center',
    ],
    entities: [boss([[0, -18], [0, -36], [0, -36]], 180)],
    frames: [hellGroup, hellFrontTight, hellPushedSafe],
    effects: [
      ...acidChannels,
      { kind: 'raidwide', tone: 'danger', steps: [0, 1], resolve: 1 },
      { kind: 'knockback', at: 'boss', r: 34, tone: 'warn', steps: [1, 2], resolve: 2 },
      { kind: 'arrow', from: [0, 10], to: [0, -22], steps: [0, 1] },
      { kind: 'arrow', from: [0, -22], to: [0, 8], steps: [1, 2] },
    ],
    keyStep: 2,
    note: 'Mitigate and heal all 8 raidwide hits first, then stand very close to the boss at the front edge so the knockback does not push you off.',
    alt: 'Harrowing Hell strikes the party eight times with heavy raidwide damage, then knocks everyone back from the boss at the front edge. Stand very close to Pandæmonium so the knockback pushes you safely across the center platform.',
  }),

  'pandaemonium/wicked-step': trialSequence({
    arena,
    captions: [
      'Wicked Step: two tankbuster towers spawn',
      'Tanks soak one tower each; non-tanks stay out',
    ],
    entities: [boss([0, -18], 180)],
    frames: [centerStage, wickedSoak],
    effects: [
      ...acidChannels,
      { kind: 'tower', at: [-12, 4], r: 7, tone: 'warn', resolve: 1 },
      { kind: 'tower', at: [12, 4], r: 7, tone: 'warn', resolve: 1 },
    ],
    keyStep: 1,
    note: 'Tower positions are illustrative. If one tank is down, the left tower always resolves first—soak left, then Sprint into the right tower.',
    alt: 'Wicked Step spawns two tankbuster towers. Each tank soaks one tower while healers and DPS stay outside; if solo-tanking, soak the left tower first then Sprint to the right tower.',
  }),
});
