import { polar } from '../../diagram/geometry';
import { ring } from '../../diagram/templates';
import type { Effect } from '../../diagram/types';
import { theWindwardWildsMoveset as inventory } from '../movesets/the-windward-wilds';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena = { shape: 'circle' } as const;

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
      'Partial Normal Summary guide based on written sources, Astri’s independent pre-card audit, and the public Normal Cactbot timeline; no in-game or gameplay video verification. Covers six highest-risk / non-obvious mechanics (Exaflares + crystal blasts + lethal spreads, towers + baited circles, Wyvern’s Siegeflight cracks, Rush charges + concentric donuts, Wyvern’s Weal rotating beam + spread, and Half-room cleave into Steeltail Thrust). Detailed timeline and remaining inventory entries stay open.',
  },
  encounters: [
    {
      id: 'guardian-arkveld',
      name: 'Guardian Arkveld',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Guardian Arkveld displays no in-game cast bars—watch body animations, colored ground cracks, battle log messages, and overhead markers before late ground telegraphs appear. Everyone begins with Well-done, Steak (max HP and passive healing-over-time) plus 10 optional Mega Potions. Prioritize keeping Wild Energy spreads apart during Exaflares, baiting tower circles clear before soaking, and reading White vs. Red ground cracks.',
      mechanics: [
        {
          id: 'wild-energy-exaflares',
          name: 'Wyvern’s Vengeance & Wild Energy',
          categories: ['aoe', 'spread', 'debuff'],
          severity: 'lethal',
          summary: true,
          tell: 'Battle log message "Guardian Arkveld gathers energy..." precedes four alternating cardinal and intercardinal sets of moving exaflare circles.',
          action:
            'Dodge the first cardinal exaflare set while staying clear of white crystal formations before they explode; then weave between alternating exaflare lanes and separate Wild Energy spread markers.',
          consequence:
            'The first exaflare set detonates crystal formations into point-blank AoEs (larger crystals hit wider), and overlapping Wild Energy spreads inflict lethal Magic Vulnerability Up.',
          details: [
            'Four sets of four moving exaflares spawn from center, alternating between cardinals and intercardinals.',
            'Larger crystals left by tankbuster towers emit larger late-telegraphed explosions when struck by the first exaflare set.',
          ],
          uncertain:
            'Crystal placement, blast radii, and spread target count are illustrative; follow active ground telegraphs.',
        },
        {
          id: 'towers-baited-aoes',
          name: 'Towers & Baited Circle AoEs',
          categories: ['tower', 'tankbuster', 'puddle'],
          severity: 'high',
          summary: true,
          tell: 'Towers appear across the arena (two larger opposite tankbuster towers and smaller normal towers) while targeted circle AoEs repeatedly bait under players.',
          action:
            'Drop the baited circle AoEs away from all towers until they finish, then tanks soak the large tankbuster towers with mitigation and non-tanks soak the normal towers.',
          consequence:
            'Baiting circles onto towers obstructs soaking; missed towers or unmitigated tankbuster towers deal heavy damage, and resolved towers leave white crystals for Exaflares.',
          roles: {
            tank: 'Wait out the baited circle AoEs, then each tank soaks one opposite tankbuster tower with mitigation.',
            healer: 'Heal through baited circles and tower resolution, then soak a normal tower.',
            dps: 'Bait circle AoEs clear of towers, then move into normal towers to soak.',
          },
          uncertain:
            'Written sources differ on exact tower counts (wiki: 2 tankbuster + 4 normal; FFXIV.wtf: 6 small + 2 large) and baited circle sets—follow the live ground tells rather than a fixed count.',
        },
        {
          id: 'wyverns-siegeflight',
          name: "Wyvern's Siegeflight (Cracks)",
          categories: ['line', 'cleave'],
          severity: 'high',
          summary: true,
          tell: 'Boss jumps to the arena edge and charges across, leaving either White or Red cracks along the charge path (no cast bar).',
          action:
            'Step off the charge lane, then read the crack color: stay on the sides for White cracks, or squeeze into the narrow center lane for Red cracks.',
          consequence:
            'The charge hits anyone in its path; White cracks fire a late-telegraphed center line AoE, whereas Red cracks fire two wide side line AoEs.',
          uncertain: 'Action name from FFXIV.wtf; no in-game cast bar appears.',
        },
        {
          id: 'rush-donut-charges',
          name: 'Rush & Concentric Donuts',
          categories: ['line', 'donut', 'aoe'],
          severity: 'high',
          summary: true,
          tell: 'Boss previews three sequential line charges, each ending in a brief circle telegraph with outward arrows (no cast bar).',
          action:
            'Stay clear of all three charge lanes and the first epicenter circle, then step into each cleared center as its concentric donut expands outward.',
          consequence:
            'Charges and late-telegraphed epicenter circles resolve in order before expanding outward as concentric donut AoEs.',
          uncertain: 'Action name "Rush" from FFXIV.wtf; exact charge angles and donut ring count are illustrative.',
        },
        {
          id: 'wyverns-weal',
          name: "Wyvern's Weal (Rotating Beam)",
          categories: ['line', 'spread'],
          severity: 'high',
          summary: true,
          tell: 'A purple line AoE spawns with directional rotation arrows, followed by spread markers on every player.',
          action:
            'Move behind the rotating arrows as the beam sweeps, then immediately spread out so individual AoE markers do not overlap.',
          consequence:
            'Standing in the rotating beam or overlapping the follow-up spread AoEs deals heavy avoidable damage.',
          uncertain: 'Exact sweep speed and angle are illustrative.',
        },
        {
          id: 'half-room-cleave-tail',
          name: 'Half-Room Cleave & Steeltail Thrust',
          categories: ['cleave', 'line'],
          severity: 'high',
          summary: true,
          tell: 'Boss raises its head and one side of its body before a late-telegraphed half-room cleave, then raises its tail for a rear line AoE (no cast bar).',
          action:
            'Move to the side opposite the boss’s raised head and flank, then stay off its rear axis when its tail rises.',
          consequence:
            'Both attacks show late ground telegraphs; getting clipped inflicts avoidable damage and Vulnerability Up.',
          details: [
            'Watch limb animations closely across the fight—raised-claw cleaves (Chainblade Blow) also hit one flank and through the boss’s hitbox.',
          ],
          uncertain: 'Steeltail Thrust action name from Icy Veins and the Normal Cactbot timeline; no in-game cast bar appears.',
        },
      ],
    },
  ],
};

// 1. Wyvern's Vengeance & Wild Energy: cardinal exaflares + crystal blasts -> intercardinal exaflares + spreads
const exaflareStart = wholeParty(ring(8, 22, 22.5));
const exaflareStep1 = wholeParty([
  polar(32, 36),
  polar(58, 36),
  polar(122, 36),
  polar(148, 36),
  polar(212, 36),
  polar(238, 36),
  polar(302, 36),
  polar(328, 36),
]);
const exaflareStep2 = wholeParty([
  [0, -16],
  [0, -38],
  [18, 0],
  [39, 0],
  [0, 18],
  [0, 39],
  [-18, 0],
  [-39, 0],
]);

// 2. Towers & Baited Circle AoEs
const towerStep0 = wholeParty([
  [-10, -10],
  [10, -10],
  [-10, 10],
  [10, 10],
  [0, -26],
  [0, 26],
  [-16, 0],
  [16, 0],
]);
const towerStep1 = wholeParty([
  [-30, -10],
  [30, 10],
  [-16, 16],
  [16, -16],
  [-14, 34],
  [14, -34],
  [-14, -36],
  [14, 36],
]);
const towerStep2 = wholeParty([
  [-34, 0],
  [34, 0],
  [-22, 26],
  [22, -26],
  [22, 26],
  [-22, -26],
  [0, -34],
  [0, 34],
]);

// 3. Wyvern's Siegeflight: White cracks (sides safe) vs Red cracks (narrow middle safe)
const siegeStep0 = wholeParty([
  [-12, -16],
  [12, -16],
  [-6, -2],
  [6, -2],
  [-14, 12],
  [14, 12],
  [-6, 24],
  [6, 24],
]);
const siegeStep1 = wholeParty([
  [-24, -22],
  [24, -22],
  [-34, -8],
  [34, -8],
  [-24, 8],
  [24, 8],
  [-34, 22],
  [34, 22],
]);
const siegeStep2 = wholeParty([
  [-5.5, -24],
  [5.5, -24],
  [-5.5, -10],
  [5.5, -10],
  [-5.5, 4],
  [5.5, 4],
  [-5.5, 18],
  [5.5, 18],
]);

// 4. Rush & Concentric Donuts
const rushStep0 = wholeParty(ring(8, 14, 22.5));
const rushStep1 = wholeParty([
  [-10, -7],
  [4, -7],
  [-10, 7],
  [4, 7],
  [-32, -6],
  [-32, 8],
  [-22, -34],
  [0, -34],
]);
const rushStep2 = wholeParty([
  [16, -22],
  [-14, -8],
  [-14, 6],
  [-28, -6],
  [27, -22],
  [22, -12],
  [-28, 8],
  [-8, 32],
]);

// 5. Wyvern's Weal: Rotating purple beam + spread
const wealStep0 = wholeParty([
  [-14, 12],
  [-28, 10],
  [-14, 26],
  [-28, 24],
  [-40, 6],
  [-20, -2],
  [-34, -8],
  [-14, -14],
]);
const wealStep1 = wholeParty([
  [-14, -22],
  [-28, -14],
  [-14, -6],
  [-28, 2],
  [-14, 10],
  [-28, 18],
  [-14, 26],
  [-40, -2],
]);
const wealStep2 = wholeParty(ring(8, 34, 22.5));

// 6. Half-Room Cleave -> Steeltail Thrust
const cleaveStep0 = wholeParty([
  [0, -14],
  [-22, -10],
  [-18, 14],
  [18, 14],
  [-30, 22],
  [30, 22],
  [-10, 28],
  [10, 28],
]);
const cleaveWestSafe = wholeParty([
  [-12, -16],
  [-26, -16],
  [-14, 0],
  [-28, 0],
  [-14, 16],
  [-28, 16],
  [-14, 32],
  [-38, -8],
]);

export const theWindwardWilds = withVisuals(guide, {
  'guardian-arkveld/wild-energy-exaflares': trialSequence({
    arena,
    captions: [
      'Exaflares start on cardinals toward crystals',
      'Dodge cardinal lanes and crystal blasts',
      'Dodge intercardinals and spread Wild Energy',
    ],
    entities: [
      boss([0, 0], 0),
      add('crystal-w', 'Crystal (L)', [-26, 0], [0, 1]),
      add('crystal-e', 'Crystal (L)', [26, 0], [0, 1]),
      add('crystal-nw', '', [-5, -26], [0, 1]),
      add('crystal-ne', '', [5, -26], [0, 1]),
      add('crystal-sw', '', [-5, 26], [0, 1]),
      add('crystal-se', '', [5, 26], [0, 1]),
    ],
    frames: [exaflareStart, exaflareStep1, exaflareStep2],
    effects: [
      // First cardinal exaflare set + crystal point-blank blasts
      ...[0, 90, 180, 270].flatMap((deg): Effect[] => [
        { kind: 'circle', at: polar(deg, 15), r: 6, resolve: 1, steps: [0, 1] },
        { kind: 'circle', at: polar(deg, 26), r: 6, resolve: 1, steps: [0, 1] },
        { kind: 'arrow', from: polar(deg, 12), to: polar(deg, 36), steps: [0, 1] },
      ]),
      { kind: 'circle', at: [-26, 0], r: 14, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [26, 0], r: 14, resolve: 1, steps: [0, 1] },
      ...([[-5, -26], [5, -26], [-5, 26], [5, 26]] as const).map(
        (at): Effect => ({ kind: 'circle', at: [...at], r: 10, resolve: 1, steps: [0, 1] }),
      ),
      // Second intercardinal exaflare set + Wild Energy spread markers
      ...[45, 135, 225, 315].flatMap((deg): Effect[] => [
        { kind: 'circle', at: polar(deg, 22), r: 6, resolve: 2, steps: [1, 2] },
        { kind: 'circle', at: polar(deg, 34), r: 6, resolve: 2, steps: [1, 2] },
        { kind: 'arrow', from: polar(deg, 14), to: polar(deg, 36), steps: [1, 2] },
      ]),
      ...(['t2', 'h2', 'd2', 'd4'] as const).map(
        (on): Effect => ({ kind: 'marker', marker: 'spread', on, r: 8, resolve: 2, steps: [1, 2] }),
      ),
    ],
    keyStep: 2,
    note: 'Crystal positions, exaflare lanes, and spread targets are illustrative.',
    alt: 'Four alternating cardinal and intercardinal exaflare sets travel outward from center. Dodge the first cardinal set and exploding white crystal formations, then move out of intercardinal lanes and spread Wild Energy markers so none overlap.',
  }),

  'guardian-arkveld/towers-baited-aoes': trialSequence({
    arena,
    captions: [
      'Towers appear while circle AoEs bait',
      'Bait circles away from towers, then step out',
      'Tanks soak large towers; others soak normal towers',
    ],
    entities: [boss([0, -4], 0)],
    frames: [towerStep0, towerStep1, towerStep2],
    effects: [
      { kind: 'tower', at: [-34, 0], r: 8, tone: 'fire', resolve: 2 },
      { kind: 'tower', at: [34, 0], r: 8, tone: 'fire', resolve: 2 },
      { kind: 'tower', at: [-22, -26], r: 6, tone: 'warn', resolve: 2 },
      { kind: 'tower', at: [22, -26], r: 6, tone: 'warn', resolve: 2 },
      { kind: 'tower', at: [-22, 26], r: 6, tone: 'warn', resolve: 2 },
      { kind: 'tower', at: [22, 26], r: 6, tone: 'warn', resolve: 2 },
      ...([[-10, -10], [10, 10], [0, -26], [0, 26]] as const).map(
        (at): Effect => ({ kind: 'circle', at: [...at], r: 6.5, resolve: 1, steps: [0, 1] }),
      ),
    ],
    keyStep: 2,
    note: 'Tower layout and bait count are illustrative; follow active ground tells.',
    alt: 'Six towers spawn—two opposite large tankbuster towers and four normal towers—while targeted circle AoEs bait under players. Bait the circles away from the towers and step clear before tanks soak the large towers with mitigation and non-tanks soak the normal towers.',
  }),

  'guardian-arkveld/wyverns-siegeflight': trialSequence({
    arena,
    captions: [
      'Siegeflight: boss jumps to edge and charges',
      'White cracks: center hits — stay on sides',
      'Separate red-crack example: sides hit — squeeze into middle',
    ],
    entities: [boss([[0, -40], [0, 40], [0, -39]], [180, 0, 180])],
    frames: [siegeStep0, siegeStep1, siegeStep2],
    effects: [
      // White crack charge + center follow-up
      { kind: 'line', from: [0, -40], dir: 180, width: 20, length: 85, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [0, -40], dir: 180, width: 2.5, length: 80, tone: 'neutral', steps: [0, 1] },
      // Red crack side AoEs
      { kind: 'line', from: [-32, -50], dir: 180, width: 38, length: 100, tone: 'fire', resolve: 2, steps: [2, 2] },
      { kind: 'line', from: [32, -50], dir: 180, width: 38, length: 100, tone: 'fire', resolve: 2, steps: [2, 2] },
    ],
    keyStep: 2,
    note: 'Shows White and Red crack outcomes sequentially; each charge spawns one color.',
    alt: 'Guardian Arkveld jumps to an edge and charges across, leaving colored cracks. Stay on the sides when White cracks fire down the center, or move into the narrow center lane when Red cracks fire wide side AoEs.',
  }),

  'guardian-arkveld/rush-donut-charges': trialSequence({
    arena,
    captions: [
      'Rush: three line charges and epicenter circles',
      'Avoid all charges and the first epicenter',
      'Step into cleared center or stay outside donut',
    ],
    entities: [boss([[-22, -18], [22, -18], [-22, 18]], [90, 180, 270])],
    frames: [rushStep0, rushStep1, rushStep2],
    effects: [
      { kind: 'line', from: [-22, -18], dir: 90, width: 8, length: 44, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [22, -18], dir: 180, width: 8, length: 36, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [22, 18], dir: 270, width: 8, length: 44, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [22, -18], r: 10, resolve: 1, steps: [0, 1] },
      { kind: 'donut', at: [22, -18], inner: 14, outer: 27, resolve: 2, steps: [1, 2] },
      { kind: 'circle', at: [22, 18], r: 10, resolve: 2, steps: [0, 2] },
      { kind: 'circle', at: [-22, 18], r: 10, resolve: 2, steps: [0, 2] },
      { kind: 'arrow', from: [5, -8], to: [18, -17], steps: [1, 2] },
    ],
    keyStep: 2,
    note: 'Charge path and expanding donut count are illustrative.',
    alt: 'Guardian Arkveld telegraphs three sequential charges ending in epicenter circles that cascade into outward donut AoEs. Avoid the charge lines and initial circle, then move into the resolved center or stay clear of the expanding donut.',
  }),

  'guardian-arkveld/wyverns-weal': trialSequence({
    arena,
    captions: [
      'Wyvern’s Weal: purple beam with rotation arrows',
      'Rotate behind the sweeping beam',
      'Spread apart for individual AoE markers',
    ],
    entities: [boss([0, 0], [0, 0, 90])],
    frames: [wealStep0, wealStep1, wealStep2],
    effects: [
      { kind: 'line', from: 'boss', dir: 0, width: 12, length: 50, tone: 'poison', resolve: 1, steps: [0, 1] },
      { kind: 'arrow', from: [8, -32], to: [28, -20], steps: [0, 1] },
      { kind: 'line', from: 'boss', dir: 90, width: 12, length: 50, tone: 'poison', resolve: 2, steps: [1, 2] },
      ...(['t1', 't2', 'h1', 'h2', 'd1', 'd2', 'd3', 'd4'] as const).map(
        (on): Effect => ({ kind: 'marker', marker: 'spread', on, r: 8, resolve: 2, steps: [1, 2] }),
      ),
    ],
    keyStep: 2,
    note: 'Sweep arc and rotation speed are illustrative.',
    alt: 'A purple line AoE rotates in the direction of its arrows, followed by spread markers on all players. Follow behind the sweeping beam, then spread apart so the follow-up markers do not overlap.',
  }),

  'guardian-arkveld/half-room-cleave-tail': trialSequence({
    arena,
    captions: [
      'Boss raises head and right flank — move left',
      'Half-room hits; tail rises for rear line',
      'Steeltail Thrust fires behind boss — stay flank',
    ],
    entities: [boss([0, 0], 0)],
    frames: [cleaveStep0, cleaveWestSafe, cleaveWestSafe],
    effects: [
      { kind: 'half', at: 'boss', dir: 90, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: 'boss', dir: 180, width: 10, length: 50, resolve: 2, steps: [1, 2] },
    ],
    keyStep: 2,
    alt: 'Guardian Arkveld raises its head and one flank to cleave half the arena, then raises its tail to fire a narrow line AoE behind it. Move to the safe opposite side and stay off its rear axis.',
  }),
});
