import { polar } from '../../diagram/geometry';
import { ring } from '../../diagram/templates';
import type { DiagramDef, Effect, Entity, Vec } from '../../diagram/types';
import { aacHeavyweightM1Moveset as inventory } from '../movesets/aac-heavyweight-m1';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const squareArena = { shape: 'square', edge: 'deadly' } as const;
const circleArena = { shape: 'circle', edge: 'deadly' } as const;

const tiles = (d: DiagramDef, broken: number[][][] = []): DiagramDef => ({
  ...d,
  custom: { id: 'm1-tiles', params: { broken } },
});

const outerCols = [
  [0, 0], [0, 1], [0, 2], [0, 3],
  [3, 0], [3, 1], [3, 2], [3, 3],
];
const row0Inner = [[1, 0], [2, 0]];
const row1Inner = [[1, 1], [2, 1]];
const row2Inner = [[1, 2], [2, 2]];

const guide: Guide = {
  dutyId: inventory.dutyId,
  difficulty: 'normal',
  sources: inventory.sources,
  validation: {
    status: 'approved',
    reviewedBy: 'Ranniery',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: inventory.researchedOn,
    notes:
      'Selective Normal Summary following independent pre-card inventory audit. No combat-log or in-game verification; other mechanics (Killer Voice, Flaying Fry, Coffinfiller, Brutal Rain, Finale Fatale floor circles, Crowd Kill/Satisfied, and late-phase overlaps) remain documented in the moveset inventory as uncovered gaps.',
  },
  encounters: [
    {
      id: 'vamp-fatale',
      name: 'Vamp Fatale',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Ring Noir starts as an open-edged 4×4 grid that twice narrows to 2×4 (Coffinmaker first, edge saws and towers second) and becomes an electrified ring during Finale Fatale.',
      mechanics: [
        {
          id: 'half-moon',
          name: 'Half Moon',
          categories: ['cleave'],
          severity: 'high',
          summary: true,
          tell: 'An orb appears on one side of Vamp Fatale before two sequential half-arena cleaves.',
          action:
            'Move to the side opposite the orb for the first cleave, then cross into the cleared half for the second. After the second Crowd Kill, shift farther onto the opposite flank to clear the added center strip.',
          consequence: 'Standing in either cleave or the empowered center strip deals heavy damage.',
          details: [
            'First cleave strikes the orb-indicated half; the second immediately strikes the opposite half.',
            'Second version (after the second Crowd Kill and on restoration): Satisfied adds a center strip to Half Moon, shifting true safety farther onto the opposite flank.',
            'Can also overlap Coffinfiller line attacks from behind the party during the first Sadistic Screech.',
          ],
        },
        {
          id: 'hardcore',
          name: 'Hardcore',
          categories: ['tankbuster', 'aoe'],
          severity: 'high',
          summary: true,
          tell: 'Both tanks receive independent circular tankbuster markers.',
          action:
            'Both tanks separate their circles away from each other and the party and mitigate; unmarked players hold clear.',
          roles: {
            tank: 'Move your circle apart from the co-tank and party, and mitigate. Expect larger circles on restoration after Crowd Kill.',
            healer: 'Heal and mitigate both tanks through the hits.',
          },
          consequence: 'Overlapping tankbuster circles or clipping allies deals heavy splash damage.',
          details: [
            'Targets both tanks independently while non-tanks stay clear.',
            'Second version (on restoration after Crowd Kill): the tankbuster circles become larger, requiring wider separation.',
          ],
        },
        {
          id: 'vamp-stomp',
          name: 'Vamp Stomp',
          categories: ['aoe', 'adds'],
          severity: 'high',
          summary: true,
          tell: 'A center circle telegraph appears as a pulse expands outward toward rings of bats.',
          action:
            'Dodge outside the center circle and inner bats, let the inner bats detonate, then step inward into spent space as the middle and outer bat waves explode.',
          consequence: 'Being caught inside the center AoE or an exploding bat wave deals heavy damage.',
          details: [
            'Normal spawns 2 inner, 3 middle, and 5 outer bats ignited sequentially by the center-outward pulse.',
            'Touching a bat before the pulse ignites it does not deal damage.',
            'Second version / late overlap: Finale Fatale later overlaps Vamp Stomp, adding electrified ring edges and floor danger.',
          ],
        },
        {
          id: 'coffinmaker',
          name: 'Coffinmaker & Dead Wake',
          categories: ['arena', 'adds', 'aoe'],
          severity: 'lethal',
          summary: true,
          tell: 'First Sadistic Screech removes both outer columns (leaving 2×4) and spawns Coffinmaker at the north edge.',
          action:
            'Stay on the two middle columns, never touch Coffinmaker, and burn it down before Dead Wake consumes the final row.',
          roles: {
            dps: 'Prioritize killing Coffinmaker before the final 2×1 row is lost.',
            tank: 'Hold intact inner tiles clear of Coffinmaker.',
            healer: 'Prepare party healing for Flaying Fry on 2×2 and Penetrating Pitch on 2×1 while the floor shrinks.',
          },
          consequence:
            'Touching Coffinmaker, falling off the 2×4 floor, or losing the final row kills players.',
          details: [
            'First Sadistic Screech removes outer columns 1 and 4, leaving a 2×4 arena.',
            'Dead Wake advances row by row from north to south, shrinking usable space to 2×3, then 2×2 (during eight Flaying Fry spreads), then 2×1 (during Penetrating Pitch).',
            'Coffinfiller line attacks and a late Half Moon from behind the party can overlap while finishing Coffinmaker.',
          ],
        },
        {
          id: 'penetrating-pitch',
          name: 'Penetrating Pitch',
          categories: ['stack', 'arena'],
          severity: 'lethal',
          summary: true,
          tell: 'Both healers receive stack markers while Dead Wake leaves only a 2×1 strip of floor.',
          action:
            'Split into two physically separate 4-player groups—one on the west tile and one on the east tile—to soak each healer stack without overlapping.',
          roles: {
            healer: 'Stand on opposite tiles of the 2×1 floor so the two stack markers do not overlap, and heal through the hits.',
            tank: 'Join your assigned tile group and avoid crossing between stacks.',
            dps: 'Keep groups evenly split on separate tiles while finishing Coffinmaker.',
          },
          consequence: 'Cross-soaking or overlapping both stack markers can be lethal.',
          details: [
            'Follows the 2×2 Flaying Fry spreads once Dead Wake leaves only two tiles (2×1).',
            'Second overlap note: if Coffinmaker survives past this point, Coffinfiller lines and a late Half Moon can still occur.',
          ],
        },
        {
          id: 'aetherletting',
          name: 'Aetherletting',
          categories: ['spread', 'line', 'arena'],
          severity: 'high',
          summary: true,
          tell: 'Inside Finale Fatale’s circular electrified ring, four players receive spread puddle markers.',
          action:
            'Marked players place the four puddles away from center without stepping into the electrified rim; everyone then reads the + or X cracks and dodges the crossed-line lanes.',
          roles: {
            healer: 'Heal Finale Fatale raid damage and watch for players clipping the electrified outer rim.',
          },
          consequence:
            'Center puddles leave few safe lanes, and standing in the crossed lines or electrified rim deals heavy or lethal damage.',
          details: [
            'Separate puddle baiting from lane resolution: each of the four puddles fires crossed lines (+ or X matching its crack shape).',
            'Insatiable Thirst later removes the dangerous electrified rim.',
          ],
        },
        {
          id: 'plummet-flails',
          name: 'Plummet & Fatal Flail',
          categories: ['tower', 'adds', 'arena'],
          severity: 'lethal',
          summary: true,
          tell: 'Second Sadistic Screech again leaves a 2×4 floor with edge saws and two simultaneous Plummet towers.',
          action:
            'Dodge large saws moving east/west and small saws moving north/south, put at least one player in each of the two Plummet towers, and kill both Fatal Flail adds before Barbed Burst resolves.',
          roles: {
            tank: 'Help soak a Plummet tower if needed and engage the Fatal Flail adds.',
            healer: 'Heal through any saw DoT damage and tower hits while adds are burned.',
            dps: 'Ensure both towers are soaked, then defeat both Fatal Flails before Barbed Burst.',
          },
          consequence:
            'Unsoaked towers, failing to kill both Fatal Flails before Barbed Burst, or edge falls cause deaths or a wipe.',
          details: [
            'Do not conflate with the first Sadistic Screech: this 2×4 phase has large east/west-moving saws and small north/south-moving saws (damage + DoT) with no Coffinmaker.',
            'Each of the two simultaneous Plummet towers spawns a respective Fatal Flail add (use official Normal name Fatal Flail).',
            'Second version / post-restoration note: on restoration, Crowd Kill buffs Half Moon (center strip) and Hardcore (bigger circles), and Finale Fatale later overlaps Vamp Stomp.',
          ],
        },
      ],
    },
  ],
};

// Half Moon: 3-step cleave sequence (orb east -> dodge west -> cross east)
const halfMoonWest = wholeParty([
  [-20, -24], [-36, -24], [-20, -8], [-36, -8],
  [-20, 8], [-36, 8], [-20, 24], [-36, 24],
]);
const halfMoonEast = wholeParty([
  [36, -24], [20, -24], [36, -8], [20, -8],
  [36, 8], [20, 8], [36, 24], [20, 24],
]);

// Hardcore: only the two marked tanks separate; unmarked party holds steady
const hardcoreStart = wholeParty([
  [-10, -16], [10, -16],
  [-16, 20], [16, 20],
  [-32, 24], [-10, 36], [10, 36], [32, 24],
]);
const hardcoreSpread = wholeParty([
  [-30, -28], [30, -28],
  [-16, 20], [16, 20],
  [-32, 24], [-10, 36], [10, 36], [32, 24],
]);

// Vamp Stomp: 2 inner, 3 middle, 5 outer bats in Normal
const vampInnerPos: Vec[] = [polar(0, 17), polar(180, 17)];
const vampMidPos: Vec[] = [polar(60, 30), polar(180, 30), polar(300, 30)];
const vampOuterPos: Vec[] = [
  polar(20, 41), polar(92, 41), polar(164, 41), polar(236, 41), polar(308, 41),
];
const vampEntities: Entity[] = [
  boss([0, 0], 0),
  ...vampInnerPos.map((p, i) => ({ kind: 'add' as const, id: `bat-in-${i}`, pos: p, size: 3, steps: [0, 2] as [number, number] })),
  ...vampMidPos.map((p, i) => ({ kind: 'add' as const, id: `bat-mid-${i}`, pos: p, size: 3, steps: [0, 3] as [number, number] })),
  ...vampOuterPos.map((p, i) => ({ kind: 'add' as const, id: `bat-out-${i}`, pos: p, size: 3, steps: [0, 4] as [number, number] })),
];
const vampEffects: Effect[] = [
  { kind: 'circle', at: 'boss', r: 14, resolve: 1, steps: [0, 1] },
  ...vampInnerPos.map((_, i): Effect => ({ kind: 'circle', at: `bat-in-${i}`, r: 10, resolve: 2, steps: [1, 2] })),
  ...vampMidPos.map((_, i): Effect => ({ kind: 'circle', at: `bat-mid-${i}`, r: 10, resolve: 3, steps: [2, 3] })),
  ...vampOuterPos.map((_, i): Effect => ({ kind: 'circle', at: `bat-out-${i}`, r: 10, resolve: 4, steps: [3, 4] })),
  { kind: 'arrow', from: [-26, -4], to: [-15, -4], steps: [2, 3] },
  { kind: 'arrow', from: [22, -4], to: [15, -4], steps: [2, 3] },
];
const vampOuterSafe = wholeParty([
  [-26, -4], [-39, -5], [-20, 14], [20, 14],
  [-36, 12], [36, 12], [22, -4], [38, -14],
]);
const vampInnerSafe = wholeParty(ring(8, 16, 22.5));

// Coffinmaker & Dead Wake: 2x4 -> 2x3 -> 2x2 -> 2x1
const coffin2x4 = wholeParty([
  [-16, -12], [16, -12], [-16, 4], [16, 4],
  [-16, 20], [16, 20], [-16, 36], [16, 36],
]);
const coffin2x3 = wholeParty([
  [-16, -8], [16, -8], [-16, 8], [16, 8],
  [-16, 24], [16, 24], [-16, 40], [16, 40],
]);
const coffin2x2 = wholeParty([
  [-17, 8], [17, 8], [-17, 21], [17, 21],
  [-17, 34], [17, 34], [-7, 45], [7, 45],
]);
const coffin2x1 = wholeParty([
  [-19, 31], [7, 31], [-7, 31], [19, 31],
  [-19, 43], [-7, 43], [7, 43], [19, 43],
]);
const coffinBroken = [
  outerCols,
  [...outerCols, ...row0Inner],
  [...outerCols, ...row0Inner, ...row1Inner],
  [...outerCols, ...row0Inner, ...row1Inner, ...row2Inner],
];

// Penetrating Pitch: 2x1 remaining floor, two physically separate 4-player healer stacks
const pitch2x1Broken = [...outerCols, ...row0Inner, ...row1Inner, ...row2Inner];
const pitchStart = wholeParty([
  [-21, 28], [21, 28], [-15, 37], [15, 37],
  [-21, 46], [-5, 29], [5, 45], [21, 46],
]);
const pitchSplit = wholeParty([
  [-21, 28], [21, 28], [-15, 37], [15, 37],
  [-21, 46], [-5, 37], [5, 37], [21, 46],
]);

// Aetherletting: 4 marked players bait puddles outward inside rim, then everyone dodges + lines
const aetherStep0 = wholeParty([
  [0, -16], [14, -14], [16, 0], [14, 14],
  [0, 16], [-16, 0], [-14, 14], [-14, -14],
]);
const aetherStep1 = wholeParty([
  [0, -16], [26, -26], [16, 0], [26, 26],
  [0, 16], [-16, 0], [-26, 26], [-26, -26],
]);
const aetherStep2 = wholeParty([
  [0, -16], [12, -39], [16, 0], [39, 12],
  [0, 16], [-16, 0], [-12, 39], [-39, -12],
]);
const aetherPuddles: Vec[] = [[26, -26], [26, 26], [-26, 26], [-26, -26]];
const aetherLines: Effect[] = [
  { kind: 'line', from: [26, -50], dir: 180, width: 10, length: 100, resolve: 2, steps: [1, 2] },
  { kind: 'line', from: [-26, -50], dir: 180, width: 10, length: 100, resolve: 2, steps: [1, 2] },
  { kind: 'line', from: [-50, -26], dir: 90, width: 10, length: 100, resolve: 2, steps: [1, 2] },
  { kind: 'line', from: [-50, 26], dir: 90, width: 10, length: 100, resolve: 2, steps: [1, 2] },
];

// Plummet & Fatal Flail: second Sadistic Screech 2x4 with E/W large saws, N/S small saws, 2 towers, 2 Fatal Flails
const plummetStep0 = wholeParty([
  [-8, -32], [4, 34], [-15, -36], [-14, 34],
  [14, -34], [-13, -2], [13, 2], [15, 36],
]);
const plummetSoak = wholeParty([
  [-10, -18], [10, 18], [-15, -36], [-14, 34],
  [14, -34], [-13, -2], [13, 2], [15, 36],
]);
const plummetFlails = wholeParty([
  [4, -18], [-4, 18], [-15, -36], [-14, 34],
  [14, -34], [-13, -2], [13, 2], [15, 36],
]);

export const aacHeavyweightM1 = withVisuals(guide, {
  'vamp-fatale/half-moon': tiles({
    ...trialSequence({
      arena: squareArena,
      captions: [
        'Half Moon: orb charges on one side (east)',
        'Dodge to the opposite half for the first cleave',
        'Cross into the cleared half before the second hit',
      ],
      frames: [halfMoonWest, halfMoonWest, halfMoonEast],
      entities: [
        boss([0, 0], 0),
        add('orb', 'Orb', [16, 0], [0, 1]),
      ],
      effects: [
        { kind: 'half', at: 'boss', dir: 90, resolve: 1, steps: [0, 1] },
        { kind: 'half', at: 'boss', dir: 270, resolve: 2, steps: [1, 2] },
        { kind: 'arrow', from: [26, 12], to: [-18, 12], steps: [0, 1] },
        { kind: 'arrow', from: [-18, 0], to: [18, 0], steps: [1, 2] },
      ],
      note: 'Example first orb on east; boss faces north. After the second Crowd Kill, an added center strip shifts true safety farther onto the opposite flank.',
      alt: 'Vamp Fatale cleaves the orb-indicated half first, then the opposite half. Dodge opposite the orb, then cross into the cleared half; after the second Crowd Kill, move farther onto the flank for the added center strip.',
    }),
  }),

  'vamp-fatale/hardcore': tiles({
    ...trialSequence({
      arena: squareArena,
      captions: [
        'Hardcore: both tanks receive circular tankbusters',
        'Only tanks separate away from each other and the party',
      ],
      frames: [hardcoreStart, hardcoreSpread],
      entities: [boss([0, 0], 0)],
      effects: [
        { kind: 'circle', at: 't1', r: 18, resolve: 1, tone: 'fire' },
        { kind: 'circle', at: 't2', r: 18, resolve: 1, tone: 'fire' },
        { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 1 },
        { kind: 'marker', marker: 'tankbuster', on: 't2', resolve: 1 },
        { kind: 'arrow', from: [-10, -16], to: [-28, -26], steps: [0, 1] },
        { kind: 'arrow', from: [10, -16], to: [28, -26], steps: [0, 1] },
      ],
      note: 'Only marked tanks move to separate; circle size is illustrative and increases on restoration after Crowd Kill.',
      alt: 'Both tanks are marked with independent circular tankbusters. Only the tanks separate away from each other and the party while non-tanks hold steady.',
    }),
  }),

  'vamp-fatale/vamp-stomp': tiles({
    ...trialSequence({
      arena: squareArena,
      captions: [
        'Vamp Stomp: leave the marked center',
        'The center circle sends out an expanding pulse',
        'The pulse reaches the 2 inner bats first',
        'Step inward as the 3 middle bats explode',
        'Stay inside as the 5 outer bats go last',
      ],
      frames: [vampOuterSafe, vampOuterSafe, vampOuterSafe, vampInnerSafe, vampInnerSafe],
      entities: vampEntities,
      effects: vampEffects,
      note: 'Normal bat counts shown (2 inner, 3 middle, 5 outer); exact coordinates and radii are illustrative. Later overlaps Finale Fatale.',
      alt: 'Vamp Stomp hits the center first, then ignites 2 inner, 3 middle, and 5 outer bats in an outward pulse. Dodge the center and inner bats, then step into spent inner space as middle and outer waves detonate.',
    }),
  }),

  'vamp-fatale/coffinmaker': tiles(
    trialSequence({
      arena: squareArena,
      captions: [
        'First Sadistic Screech: 2x4 floor, Coffinmaker north',
        'Dead Wake consumes row 1, leaving 2x3',
        'Dead Wake leaves 2x2 (Flaying Fry spreads)',
        'Dead Wake leaves 2x1; burn Coffinmaker before last row falls',
      ],
      frames: [coffin2x4, coffin2x3, coffin2x2, coffin2x1],
      entities: [
        add('coffinmaker', 'Coffinmaker', [[0, -37.5], [0, -25], [0, -2], [0, 20]]),
      ],
      effects: [
        { kind: 'line', from: [-25, -37.5], dir: 90, width: 25, length: 50, resolve: 1, steps: [0, 1] },
        { kind: 'line', from: [-25, -12.5], dir: 90, width: 25, length: 50, resolve: 2, steps: [1, 2] },
        { kind: 'line', from: [-25, 12.5], dir: 90, width: 25, length: 50, resolve: 3, steps: [2, 3] },
      ],
      keyStep: 2,
      note: 'First Sadistic Screech removes outer columns (2x4 -> 2x3 -> 2x2 -> 2x1). Flaying Fry markers and Coffinfiller/Half Moon overlaps are omitted.',
      alt: 'First Sadistic Screech leaves a 2x4 floor with Coffinmaker at north. Dead Wake advances south row by row (2x3, 2x2, 2x1); stay off broken tiles and kill Coffinmaker before the last row is consumed.',
    }),
    coffinBroken,
  ),

  'vamp-fatale/penetrating-pitch': tiles(
    trialSequence({
      arena: squareArena,
      captions: [
        'Penetrating Pitch: two healer stacks on remaining 2x1 floor',
        'Split into separate West and East tile groups without crossing',
      ],
      frames: [pitchStart, pitchSplit],
      entities: [add('coffinmaker', 'Coffinmaker', [0, 14])],
      effects: [
        { kind: 'marker', marker: 'stack', on: 'h1', r: 11.5, resolve: 1 },
        { kind: 'marker', marker: 'stack', on: 'h2', r: 11.5, resolve: 1 },
        { kind: 'arrow', from: [-5, 29], to: [-5, 36], steps: [0, 1] },
        { kind: 'arrow', from: [5, 45], to: [5, 38], steps: [0, 1] },
      ],
      note: 'Remaining 2x1 floor during Dead Wake; group assignment is illustrative. Keep both stacks on separate tiles.',
      alt: 'During the 2x1 stage of Dead Wake, both healers receive stack markers. Split into two physically separate 4-player groups on the west and east tiles so the stacks do not overlap.',
    }),
    [pitch2x1Broken, pitch2x1Broken],
  ),

  'vamp-fatale/aetherletting': trialSequence({
    arena: circleArena,
    captions: [
      'Aetherletting: 4 spread puddles inside the electrified ring',
      'Only marked players bait puddles outward, clear of the rim',
      'Everyone dodges the + or X crossed-line lanes from each puddle',
    ],
    frames: [aetherStep0, aetherStep1, aetherStep2],
    entities: [boss([0, 0], 0)],
    effects: [
      ...(['t2', 'h2', 'd3', 'd4'] as const).map(
        (on): Effect => ({ kind: 'marker', marker: 'spread', on, r: 7, resolve: 1, steps: [0, 1] }),
      ),
      ...aetherPuddles.map(
        (at): Effect => ({ kind: 'puddle', at, r: 7, tone: 'poison', steps: [1, 2] }),
      ),
      ...aetherLines,
      { kind: 'arrow', from: [14, -14], to: [24, -24], steps: [0, 1] },
      { kind: 'arrow', from: [14, 14], to: [24, 24], steps: [0, 1] },
      { kind: 'arrow', from: [-14, 14], to: [-24, 24], steps: [0, 1] },
      { kind: 'arrow', from: [-14, -14], to: [-24, -24], steps: [0, 1] },
      { kind: 'arrow', from: [26, -26], to: [13, -38], steps: [1, 2] },
      { kind: 'arrow', from: [26, 26], to: [38, 13], steps: [1, 2] },
      { kind: 'arrow', from: [-26, 26], to: [-13, 38], steps: [1, 2] },
      { kind: 'arrow', from: [-26, -26], to: [-38, -13], steps: [1, 2] },
    ],
    note: 'Schematic + crack pattern shown (X cracks rotate lanes 45°); marked players (T2, H2, D3, D4) are illustrative. Stay inside the electrified outer rim.',
    alt: 'Four marked players bait Aetherletting puddles outward without touching the electrified ring rim, while unmarked players hold safe inside. Everyone then steps clear of the + or X crossed-line lanes from each puddle.',
  }),

  'vamp-fatale/plummet-flails': tiles(
    trialSequence({
      arena: squareArena,
      captions: [
        'Second Sadistic Screech: 2x4 floor with saws and 2 Plummet towers',
        'Avoid saws and soak both Plummet towers simultaneously',
        'Defeat both Fatal Flail adds before Barbed Burst',
      ],
      frames: [plummetStep0, plummetSoak, plummetFlails],
      entities: [
        add('flail1', 'Flail 1', [-10, -18], [2, 2]),
        add('flail2', 'Flail 2', [10, 18], [2, 2]),
      ],
      effects: [
        // Larger E/W edge saws and smaller N/S edge saws (illustrative positions)
        { kind: 'circle', at: [-25, 14], r: 6, tone: 'fire' },
        { kind: 'circle', at: [25, -14], r: 6, tone: 'fire' },
        { kind: 'circle', at: [-12.5, -48], r: 3.5, tone: 'fire' },
        { kind: 'circle', at: [12.5, 48], r: 3.5, tone: 'fire' },
        // Two simultaneous Plummet towers
        { kind: 'tower', at: [-10, -18], r: 8.5, resolve: 1, steps: [0, 1] },
        { kind: 'tower', at: [10, 18], r: 8.5, resolve: 1, steps: [0, 1] },
        { kind: 'arrow', from: [-8, -32], to: [-10, -20], steps: [0, 1] },
        { kind: 'arrow', from: [4, 34], to: [10, 20], steps: [0, 1] },
        { kind: 'marker', marker: 'target', on: 'flail1', resolve: 2, steps: [2, 2] },
        { kind: 'marker', marker: 'target', on: 'flail2', resolve: 2, steps: [2, 2] },
      ],
      note: 'Second Sadistic Screech 2x4 pattern (larger E/W saws, smaller N/S saws). Exact saw and tower coordinates are illustrative; soak both towers and kill both Fatal Flails.',
      alt: 'Second Sadistic Screech leaves a 2x4 floor with larger east/west saws, smaller north/south saws, and two simultaneous Plummet towers. Put at least one player in each tower while avoiding saws, then defeat both Fatal Flail adds before Barbed Burst.',
    }),
    [outerCols, outerCols, outerCols],
  ),
});
