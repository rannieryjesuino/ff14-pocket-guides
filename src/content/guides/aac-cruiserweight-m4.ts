import { polar } from '../../diagram/geometry';
import { FULL_PARTY, players, ring } from '../../diagram/templates';
import type { DiagramDef, Effect, Vec } from '../../diagram/types';
import { aacCruiserweightM4Moveset as inventory } from '../movesets/aac-cruiserweight-m4';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena = { shape: 'circle', edge: 'deadly' } as const;

const guide: Guide = {
  dutyId: inventory.dutyId,
  difficulty: 'normal',
  sources: inventory.sources,
  validation: {
    status: 'approved',
    reviewedBy: 'Ranniery',
    aiAssisted: true,
    patchVerified: '7.2',
    researchedOn: inventory.researchedOn,
    notes:
      'Selective Normal Summary following independent pre-card inventory audit. No live in-game or combat-log verification; action IDs omitted. Ravenous Saber, Extraplanar Pursuit, Titanic Pursuit, and Phase 2 upgraded wolf follow-up variants remain uncovered inventory gaps.',
  },
  encounters: [
    {
      id: 'howling-blade',
      name: 'Howling Blade',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        "Howling Blade fights on the circular Hunter's Ring with a fatal bleed/fall edge; Ravenous Saber later shrinks the arena. Watch shade, clone, fang, and pillar-cut tells rather than assuming fixed patterns. Phase 2 upgraded wolf follow-ups and raidwide transitions remain documented in the inventory.",
      mechanics: [
        {
          id: 'great-divide',
          name: 'Great Divide',
          categories: ['tankbuster', 'line', 'stack'],
          severity: 'high',
          summary: true,
          tell: 'A shared line tankbuster marker targets the tanks.',
          action: 'Both tanks stack together inside the line and mitigate; healers and DPS stay out of the line.',
          roles: {
            tank: 'Stack together with your co-tank in the line and mitigate.',
            healer: 'Stay clear of the line and heal both tanks.',
            dps: 'Keep clear of the line through the tanks.',
          },
          consequence: 'Deals heavy line damage shared between the two tanks; non-tanks hit inside the line risk lethal damage.',
        },
        {
          id: 'wolves-reign',
          name: "Wolves' Reign",
          categories: ['aoe', 'line', 'cleave', 'knockback'],
          severity: 'high',
          summary: true,
          tell: 'Howling Blade charges a point-blank AoE as three shades telegraph edge circles before the boss jumps to an edge.',
          action: 'Move out of the point-blank and three shade edge circles, stay clear of the boss’s dash line across the ring, then flank behind the boss at the far edge before the forward knockback cleave.',
          roles: {
            healer: 'Top up the party after the dash and cleave.',
          },
          consequence: 'Being caught in the forward cleave or knockback can push players into the fatal arena edge.',
          details: [
            'The boss jumps to one edge, dashes straight through the ring, then turns around at the opposite edge to cleave forward with knockback.',
            'In Phase 2 on the smaller arena, an upgraded variant accelerates and adds two stone wolf line AoEs.',
          ],
        },
        {
          id: 'beckon-moonlight',
          name: 'Beckon Moonlight',
          categories: ['cleave', 'aoe'],
          severity: 'high',
          summary: true,
          tell: 'Four cardinal Moonlit Shadows appear in sequence, each holding a sword on the side it will cleave.',
          action: 'Read the first two shadows’ appearance order and sword sides to stand in their shared safe quarter, then cross to the safe quarter for the third and fourth.',
          consequence: 'Each shadow cleaves half the arena; standing in a cleaved half deals heavy damage and applies Vulnerability Up.',
          details: [
            'Appearance order is not a fixed clockwise rotation—always check the actual order and sword side.',
            'A later variant adds four stone wolves projecting cross-arena lanes followed by baited circles.',
          ],
        },
        {
          id: 'shadowchase',
          name: 'Shadowchase',
          categories: ['line', 'aoe'],
          severity: 'high',
          summary: true,
          tell: 'Five clones spawn at pentagon vertices facing outward.',
          action: 'Move behind any outward-facing clone to avoid all five forward line AoEs.',
          consequence: 'Standing in front of a clone’s line deals heavy damage and applies Vulnerability Up.',
          details: [
            'A later upgraded variant adds Wind wolf follow-up line attacks; re-read each follow-up line’s origin and axis after dodging the clones.',
          ],
        },
        {
          id: 'bare-fangs',
          name: 'Bare Fangs & Terrestrial Rage',
          categories: ['line', 'aoe', 'stack'],
          severity: 'high',
          summary: true,
          tell: 'Four Gleaming Fangs appear in two pairs (first and second) while three rounds of baited Terrestrial Rage circles target players, ending with Heavensearth.',
          action: 'Start near the second pair’s lanes while baiting Terrestrial Rage, move into the first pair’s spent lanes as the second pair fires, then stack for Heavensearth.',
          roles: {
            healer: 'Prepare party healing across the Terrestrial Rage baits and the Heavensearth stack.',
          },
          consequence: 'Unavoided Fanged Charge lanes or baited circles deal heavy damage; missing the Heavensearth stack can kill the marked player.',
          details: [
            'The two pairs of Gleaming Fangs execute Fanged Charge in order (first pair, then second pair).',
            'Three rounds of baited Terrestrial Rage circles frequently overlap the lane dodges before the Heavensearth party stack.',
          ],
        },
        {
          id: 'tactical-pack',
          name: 'Tactical Pack',
          categories: ['adds', 'line', 'spread', 'stack', 'enrage'],
          severity: 'lethal',
          summary: true,
          tell: 'A Wolf of Stone and a Wolf of Wind spawn while the Saber Intensity gauge begins filling.',
          action: 'Each tank picks up one wolf and aims its Weal line away from the party while DPS burn both down; spread for Gust markers or group up on the stack cue, and defeat both before Saber Intensity fills.',
          roles: {
            tank: 'Pick up separate wolves (you may bring them together) and keep Weal of Stone / Weal of Wind aimed away from the party.',
            healer: 'Heal through add damage, Gust spreads, and the group stack cue.',
            dps: 'Defeat both wolves before Saber Intensity reaches full.',
          },
          consequence: 'If Saber Intensity fills before both wolves die, the party wipes.',
          details: [
            'Each wolf casts forward line attacks (Weal of Stone and Weal of Wind) while Gust places all-player spread markers or a contrasting group stack cue resolves.',
          ],
        },
        {
          id: 'terrestrial-titans',
          name: 'Terrestrial Titans',
          categories: ['line', 'aoe'],
          severity: 'high',
          summary: true,
          tell: 'Three sets of three slashed pillars appear across the arena with no early ground telegraph.',
          action: 'Inspect the downward slope of each pillar’s slash and move out of the direction each pillar will fall.',
          consequence: 'Falling pillars deal heavy damage along their cut vectors without prior floor markers.',
          details: [
            'Three sets of three pillars resolve during this phase, accompanied by Titanic Pursuit raidwide damage.',
          ],
        },
        {
          id: 'tracking-tremors',
          name: 'Tracking Tremors',
          categories: ['stack'],
          severity: 'high',
          summary: true,
          tell: 'A multi-hit stack marker appears on one player.',
          action: 'Stack on the marked player and remain grouped until all five hits finish.',
          roles: {
            healer: 'Use sustained healing across all five stack hits.',
          },
          consequence: 'Leaving the stack early leaves remaining hits lethal to the target and remaining players.',
          uncertain:
            'Sources conflict on whether the target is random or always a healer; follow the stack marker rather than assuming a fixed role.',
        },
      ],
    },
  ],
};

// ── Geometry helpers & verified positions ──

const greatDividePositions = {
  t1: [
    [0, -16],
    [0, -16],
  ] as Vec[],
  t2: [
    [18, -14],
    [0, -30],
  ] as Vec[],
  h1: [
    [-24, 18],
    [-24, 18],
  ] as Vec[],
  h2: [
    [24, 18],
    [24, 18],
  ] as Vec[],
  d1: [
    [-14, 32],
    [-14, 32],
  ] as Vec[],
  d2: [
    [14, 32],
    [14, 32],
  ] as Vec[],
  d3: [
    [-34, 4],
    [-34, 4],
  ] as Vec[],
  d4: [
    [34, 4],
    [34, 4],
  ] as Vec[],
};

const wolvesStage = wholeParty([
  [0, -14],
  [12, -10],
  [-16, 8],
  [16, 8],
  [-10, 20],
  [10, 20],
  [-24, -2],
  [24, -2],
]);

const wolvesMid = wholeParty([
  [-22, -2],
  [22, -2],
  [-22, 16],
  [22, 16],
  [-36, 18],
  [36, 18],
  [-36, 4],
  [36, 4],
]);

const wolvesFlank = wholeParty([
  [-23, 21],
  [23, 21],
  [-18, 34],
  [18, 34],
  [-32, 31],
  [32, 31],
  [-38, 18],
  [38, 18],
]);

const moonBefore: Vec[] = [
  [-11, -11], [-24, -11], [-33, -11], [-11, -24],
  [-24, -24], [-33, -22], [-11, -33], [-22, -33],
];
const moonNW = wholeParty(moonBefore);
const moonSE = wholeParty(moonBefore.map(([x, y]) => [x + 44, y + 44]));

const shadowStart = wholeParty(ring(8, 37, 15));
const shadowSafe = wholeParty(ring(8, 18, 22.5));
const shadowCloneAngles = [0, 72, 144, 216, 288];

const fangSecondLanes = wholeParty([
  [-9, -22],
  [-9, -8],
  [-9, 8],
  [27, -22],
  [-9, 22],
  [27, -8],
  [27, 8],
  [27, 22],
]);

const fangSpentFirstLanes = wholeParty([
  [-27, -22],
  [-27, -8],
  [-27, 8],
  [9, -22],
  [-27, 22],
  [9, -8],
  [9, 8],
  [9, 22],
]);

const heavensearthRing = ring(7, 13, 0, [0, 14]);
const heavensearthStack = wholeParty([
  heavensearthRing[0]!,
  heavensearthRing[6]!,
  heavensearthRing[5]!,
  heavensearthRing[1]!,
  [0, 14],
  heavensearthRing[2]!,
  heavensearthRing[4]!,
  heavensearthRing[3]!,
]);

const packStart = wholeParty([
  [-14, -4],
  [14, -4],
  [-18, 18],
  [18, 18],
  [-6, 12],
  [6, 12],
  [-26, 30],
  [26, 30],
]);

const packSpread = wholeParty([
  [-34, -14],
  [34, -14],
  [-34, 8],
  [34, 8],
  [-14, 10],
  [14, 10],
  [-20, 32],
  [20, 32],
]);

const packStack = wholeParty([
  [-11, 8],
  [11, 8],
  [0, 18],
  [-12, 18],
  [12, 18],
  [0, 6],
  [-9, 28],
  [9, 28],
]);

const titansSafe = wholeParty([
  [12, -10],
  [26, -10],
  [40, -10],
  [12, 6],
  [26, 6],
  [40, 6],
  [-12, 12],
  [-12, 28],
]);

const tremorsRing = ring(7, 12, 0, [0, 18]);
const tremorsStack = wholeParty([
  tremorsRing[0]!,
  tremorsRing[1]!,
  tremorsRing[2]!,
  tremorsRing[3]!,
  [0, 18],
  tremorsRing[4]!,
  tremorsRing[5]!,
  tremorsRing[6]!,
]);

const wolvesReignDef: DiagramDef = {
  arena,
  steps: [
    { caption: "Wolves' Reign: point-blank + three shades", duration: 1900 },
    { caption: 'Dodge center and shades; boss jumps to edge', duration: 2200 },
    { caption: 'Boss dashes straight across the ring', duration: 2200 },
    { caption: 'Boss turns at new edge: flank the knockback cone', duration: 2500 },
  ],
  entities: [
    boss(
      [
        [0, 0],
        [0, -40],
        [0, 40],
        [0, 40],
      ],
      [0, 180, 180, 0],
    ),
    add('shade1', 'S1', [32, -18], [0, 1]),
    add('shade2', 'S2', [0, 37], [0, 1]),
    add('shade3', 'S3', [-32, -18], [0, 1]),
    ...players(
      FULL_PARTY,
      Object.fromEntries(
        FULL_PARTY.map(({ id }) => [id, [wolvesStage[id]!, wolvesMid[id]!, wolvesMid[id]!, wolvesFlank[id]!]]),
      ),
    ),
  ],
  effects: [
    { kind: 'circle', at: [0, 0], r: 20, resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: 'shade1', r: 11, resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: 'shade2', r: 11, resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: 'shade3', r: 11, resolve: 1, steps: [0, 1] },
    { kind: 'line', from: [0, -40], dir: 180, width: 16, length: 80, resolve: 2, steps: [1, 2] },
    { kind: 'cone', at: 'boss', dir: 0, angle: 90, r: 90, resolve: 3, steps: [2, 3] },
    { kind: 'knockback', at: 'boss', r: 16, tone: 'warn', resolve: 3, steps: [2, 3] },
  ],
  keyStep: 3,
  note: 'Schematic example: shade directions, dash axis, and AoE sizes are illustrative; Phase 2 adds two stone wolf lines.',
  alt: 'Move out of the initial point-blank and three shade circles, avoid the boss’s cross-arena dash, then flank behind the boss at the far edge for the forward knockback cleave.',
};

const tacticalPackDef: DiagramDef = {
  arena,
  steps: [
    { caption: 'Tactical Pack: tanks pull wolves away from party', duration: 1900 },
    { caption: 'Spread for Gust while wolf lines aim outward', duration: 2400 },
    { caption: 'Or gather together when the group stack cue appears', duration: 2400 },
  ],
  entities: [
    add('stone', 'Stone', [-18, -16]),
    add('wind', 'Wind', [18, -16]),
    ...players(
      FULL_PARTY,
      Object.fromEntries(
        FULL_PARTY.map(({ id }) => [id, [packStart[id]!, packSpread[id]!, packStack[id]!]]),
      ),
    ),
  ],
  effects: [
    { kind: 'line', from: 'stone', dir: 335, width: 14, length: 42, resolve: 1, steps: [0, 1] },
    { kind: 'line', from: 'wind', dir: 25, width: 14, length: 42, resolve: 1, steps: [0, 1] },
    ...FULL_PARTY.map((m): Effect => ({ kind: 'marker', marker: 'spread', on: m.id, r: 7, resolve: 1, steps: [0, 1] })),
    { kind: 'line', from: 'stone', dir: 0, width: 14, length: 34, resolve: 2, steps: [2, 2] },
    { kind: 'line', from: 'wind', dir: 0, width: 14, length: 34, resolve: 2, steps: [2, 2] },
    { kind: 'marker', marker: 'stack', on: 'h1', r: 16, resolve: 2, steps: [2, 2] },
  ],
  keyStep: 1,
  note: 'Schematic positions and stack target shown; tanks can bring wolves together while keeping lines away, and DPS must kill both before Saber Intensity fills.',
  alt: 'Tanks pick up the Wolf of Stone and Wolf of Wind and face their lines away from the party while players spread for Gust or gather for the stack cue before Saber Intensity fills.',
};

export const aacCruiserweightM4 = withVisuals(guide, {
  'howling-blade/great-divide': {
    arena,
    steps: [
      { caption: 'Great Divide: shared line tankbuster', duration: 1900 },
      { caption: 'Both tanks share the line; everyone else stays out', duration: 2400 },
    ],
    entities: [boss([0, 0], 0), ...players(FULL_PARTY, greatDividePositions)],
    effects: [
      { kind: 'line', from: 'boss', dir: 0, width: 14, length: 48, resolve: 1 },
      { kind: 'marker', marker: 'line-stack', on: 't1', resolve: 1 },
    ],
    keyStep: 1,
    note: 'Line width and positions are illustrative; only the two tanks share the line.',
    alt: 'Both tanks stack together inside the Great Divide line and mitigate while healers and DPS stay outside the line.',
  },
  'howling-blade/wolves-reign': wolvesReignDef,
  'howling-blade/beckon-moonlight': trialSequence({
    arena,
    captions: [
      'Beckon Moonlight: check order and sword sides',
      '1st shadow cleaves East — hold NW safe quarter',
      '2nd shadow cleaves South — stay in NW safe quarter',
      'Cross to the SE safe quarter before the third hit',
      '4th shadow cleaves North — hold SE safe quarter',
    ],
    entities: [
      boss([0, 0], 0),
      add('shadow1', '1', [0, -43], [0, 1]),
      add('shadow2', '2', [43, 0], [0, 2]),
      add('shadow3', '3', [0, 43], [0, 3]),
      add('shadow4', '4', [-43, 0], [0, 4]),
    ],
    frames: [moonNW, moonNW, moonNW, moonSE, moonSE],
    effects: [
      { kind: 'half', at: [0, 0], dir: 90, resolve: 1, steps: [0, 1] },
      { kind: 'half', at: [0, 0], dir: 180, resolve: 2, steps: [0, 2] },
      { kind: 'half', at: [0, 0], dir: 0, resolve: 3, steps: [2, 3] },
      { kind: 'half', at: [0, 0], dir: 0, resolve: 4, steps: [2, 4] },
      { kind: 'arrow', from: [-18, -18], to: [18, 18], steps: [2, 3] },
    ],
    keyStep: 2,
    note: 'Clockwise example; follow actual spawn order (either direction) and the indicated sword side.',
    alt: 'Four cardinal Moonlit Shadows cleave half the arena by sword side in appearance order. Stand in the shared safe quarter for the first two cleaves, then cross to the new safe quarter for the final two.',
  }),
  'howling-blade/shadowchase': trialSequence({
    arena,
    captions: [
      'Shadowchase: five clones face outward at pentagon points',
      'Stand behind a clone to avoid all five lines',
    ],
    entities: [
      boss([0, 0], 0),
      ...shadowCloneAngles.map((deg, i) => add(`clone${i}`, `C${i + 1}`, polar(deg, 30))),
    ],
    frames: [shadowStart, shadowSafe],
    effects: shadowCloneAngles.map((deg, i): Effect => ({
      kind: 'line',
      from: `clone${i}`,
      dir: deg,
      width: 22,
      length: 30,
      resolve: 1,
    })),
    keyStep: 1,
    note: 'Line width and clone ring radius are illustrative; later variants add Wind wolf follow-up lines.',
    alt: 'Five clones at pentagon vertices fire forward line attacks outward; stand behind any clone inside the pentagon to stay safe.',
  }),
  'howling-blade/bare-fangs': trialSequence({
    arena,
    captions: [
      'Bare Fangs: start near 2nd-pair lanes while baiting',
      '1st pair fires; bait Terrestrial Rage circles',
      'Step into spent 1st lanes as 2nd pair fires',
      'Gather together for the Heavensearth party stack',
    ],
    entities: [
      boss([0, -42], 180),
      add('fang1a', '1', [-27, -34], [0, 1]),
      add('fang2a', '2', [-9, -34], [0, 2]),
      add('fang1b', '1', [9, -34], [0, 1]),
      add('fang2b', '2', [27, -34], [0, 2]),
    ],
    frames: [fangSecondLanes, fangSecondLanes, fangSpentFirstLanes, heavensearthStack],
    effects: [
      { kind: 'line', from: 'fang1a', dir: 180, width: 15, length: 68, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: 'fang1b', dir: 180, width: 15, length: 68, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: 'fang2a', dir: 180, width: 15, length: 68, resolve: 2, steps: [1, 2] },
      { kind: 'line', from: 'fang2b', dir: 180, width: 15, length: 68, resolve: 2, steps: [1, 2] },
      ...Object.values(fangSecondLanes).map((p): Effect => ({
        kind: 'circle',
        at: p,
        r: 6,
        resolve: 2,
        steps: [1, 2],
      })),
      { kind: 'marker', marker: 'stack', on: 'd1', r: 16, resolve: 3, steps: [2, 3] },
    ],
    keyStep: 2,
    note: 'Schematic lane pairing, baited circles (one of three rounds), and stack target shown; follow the actual fang order.',
    alt: 'Start near the second Gleaming Fangs lanes while baiting Terrestrial Rage circles, move into the spent first lanes when the second pair fires, then stack for Heavensearth.',
  }),
  'howling-blade/tactical-pack': tacticalPackDef,
  'howling-blade/terrestrial-titans': trialSequence({
    arena,
    captions: [
      'Terrestrial Titans: read each pillar’s downward slash slope',
      'Each pillar falls along its cut vector with no prior AoE',
    ],
    entities: [
      boss([0, 0], 0),
      add('p1', 'P1', [-26, -24]),
      add('p2', 'P2', [26, -24]),
      add('p3', 'P3', [0, 26]),
    ],
    frames: [Object.fromEntries(Object.entries(titansSafe).map(([id, [x, y]]) => [id, [x - 9, y - 4] as Vec])), titansSafe],
    effects: [
      { kind: 'arrow', from: [-26, -24], to: [-26, -8], steps: [0, 0] },
      { kind: 'arrow', from: [26, -24], to: [10, -24], steps: [0, 0] },
      { kind: 'arrow', from: [0, 26], to: [16, 26], steps: [0, 0] },
      { kind: 'line', from: 'p1', dir: 180, width: 14, length: 52, resolve: 1, steps: [1, 1] },
      { kind: 'line', from: 'p2', dir: 270, width: 14, length: 52, resolve: 1, steps: [1, 1] },
      { kind: 'line', from: 'p3', dir: 90, width: 14, length: 42, resolve: 1, steps: [1, 1] },
    ],
    keyStep: 1,
    note: 'First set of three pillars (one of three sets) shown on a schematic ring; fall vectors vary with each pillar’s slash slope.',
    alt: 'Three slashed pillars fall along the direction of their downward slash slopes without an early floor telegraph; read each cut vector and dodge out of its path.',
  }),
  'howling-blade/tracking-tremors': trialSequence({
    arena,
    captions: [
      'Tracking Tremors: five-hit party stack marker',
      'Stack on the marker and hold until all five hits end',
    ],
    frames: [wholeParty(ring(8, 28, 22.5)), tremorsStack],
    effects: [{ kind: 'marker', marker: 'stack', on: 'd1', r: 16, resolve: 1 }],
    keyStep: 1,
    note: 'Representative stack target shown (sources conflict on random vs healer target); stay stacked for all five hits.',
    alt: 'All eight players stack on the Tracking Tremors marker and remain grouped until all five hits resolve.',
  }),
});
