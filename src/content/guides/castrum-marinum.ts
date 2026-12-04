import { polar } from '../../diagram/geometry';
import {
  cluster,
  FULL_PARTY,
  inOrOut,
  players,
  raidwide,
  ring,
  staging,
  tankbuster,
} from '../../diagram/templates';
import type { ArenaDef, Effect, Vec } from '../../diagram/types';
import { castrumMarinumMoveset as inventory } from '../movesets/castrum-marinum';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const p1Arena: ArenaDef = { shape: 'circle', edge: 'deadly' };
const p1ShrinkingArena: ArenaDef = { shape: 'circle', edge: 'deadly', scale: [1, 1, 0.78] };
const p2Arena: ArenaDef = { shape: 'square', edge: 'deadly' };
const baseStaging = staging(FULL_PARTY);

const guide: Guide = {
  dutyId: inventory.dutyId,
  difficulty: 'normal',
  sources: inventory.sources,
  validation: {
    status: 'approved',
    reviewedBy: 'ValerIA',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: inventory.researchedOn,
    notes:
      'Normal-mode (Lv. 80, iLvl 485, 8-player) guide built from Console Games Wiki, FFXIV.wtf, Gamer Escape, Gamepur, Lodestone duty cd08ecb15cc, and Astri’s independent pre-card moveset audit on 2026-12-04 (no video, raw combat log, or in-game run). Coverage is partial: Vulnerability Up remains an uncovered gap in the moveset inventory, and exact cast-bar names for descriptive labels, exact Phase 1 floor collapse order (1st vs. 2nd Emerald Beam), exact Phase 1/2 rotation order, Secundus marker count, and any hard enrage or rare-phase casts remain unconfirmed in Normal.',
  },
  encounters: [
    {
      id: 'emerald-weapon',
      name: 'The Emerald Weapon',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Phase 1 fights on a circular platform with a fatal outer drop that later shrinks after Emerald Beam: rotate with the live directional indicator while weaving outward pulses, read Magitek Magnetism + / - tethers to stay outside final mine circles, step inside Emerald Hands for the donut, and clear Sidescathe with crossing orbs before bracing for the edge knockback. Defeating Phase 1 sets a checkpoint and shifts to a square arena bordered by an instant-death blue wall: spread for Phase 2 Divide Et Impera cones, respect Primus knockback columns, place Secundus + / x lines away from the center, start in the 3rd Tertius sword lane before shifting into the resolved 1st lane, and follow each missing-soldier gap during Legio Phantasmatis.',
      mechanics: [
        {
          id: 'emerald-beam',
          name: 'Emerald Beam & Shrinking Circular Floor',
          categories: ['cone', 'donut', 'arena'],
          severity: 'lethal',
          summary: true,
          tell: 'Opposing front-and-rear cone beams appear alongside a directional rotation indicator (yellow clockwise or blue counter-clockwise) and a center telegraph.',
          action:
            'Follow the live rotation indicator behind the turning beams while dodging out for the center blast and weaving inward between outward-traveling ring pulses; stay off the outer rim once it collapses.',
          consequence:
            'Stepping or getting knocked past the outer edge causes an instant KO (raisable after a brief delay); getting clipped by beams or rings deals heavy damage.',
          details: [
            'Phase 1 begins on a circular platform surrounded by a fatal outer drop.',
            'After Emerald Beam concludes, the outer rim collapses and permanently shrinks the playable floor for the rest of Phase 1.',
            'Always read the live rotation indicator rather than assuming a fixed clockwise or counter-clockwise spin.',
          ],
          uncertain:
            'Documentary sources differ on whether the outer rim collapses after the first or second Emerald Beam in Normal.',
        },
        {
          id: 'drop-down-emerald-crusher',
          name: 'Drop-Down / Emerald Crusher',
          categories: ['knockback', 'arena'],
          severity: 'lethal',
          summary: true,
          tell: 'After Split and Sidescathe, a blue knockback telegraph appears along the arena edge where the lower half lands.',
          action:
            'Move close to the knockback source angled across intact floor—or use Arm’s Length / Surecast—so you are not pushed over the lethal rim.',
          consequence:
            'Getting knocked off the shrunken circular edge causes an immediate KO.',
          details: [
            'Sidescathe and crossing Emerald Hands orbs lead into this edge knockback threat; reposition promptly once the safe half is clear.',
          ],
          uncertain:
            'Labelled "Drop-Down" on Console Games Wiki and "Emerald Crusher" on Gamer Escape; exact Normal cast-bar text is unconfirmed.',
        },
        {
          id: 'phase-2-transition',
          name: 'Phase 2 Checkpoint & Lethal Perimeter Wall',
          categories: ['arena'],
          severity: 'lethal',
          summary: true,
          tell: 'Reducing the Emerald Weapon in Phase 1 triggers a transition onto a new square arena ringed by a glowing blue wall.',
          action:
            'Stay clear of the blue energy wall at all times; reaching Phase 2 sets a checkpoint so wipes restart from Phase 2.',
          consequence:
            'Touching or being pushed into the square perimeter wall causes instant death.',
          details: [
            'Optimized Ultima and an upgraded Divide Et Impera return in Phase 2 alongside Terminus Est and Legio Phantasmatis.',
          ],
          uncertain: 'Exact Normal cast-bar name (if any) for the Phase 1-to-2 transition is unconfirmed.',
        },
        {
          id: 'primus-terminus-est',
          name: 'Primus Terminus Est',
          categories: ['knockback', 'line', 'aoe', 'arena'],
          severity: 'lethal',
          summary: true,
          tell: 'Three players receive bright blue directional arrow columns while ground hazard circles spawn along one side of the room.',
          action:
            'Marked players back near a wall (without touching the lethal border) aimed across open floor clear of hazard circles and teammates; unmarked players stay outside every column.',
          consequence:
            'Each column knocks back anyone clipped along its direction, pushing hit players into the deadly perimeter wall or hazard circles.',
          details: [
            'Leave enough landing space before the opposite wall so your knockback stops safely inside the square floor.',
          ],
        },
        {
          id: 'magitek-magnetism',
          name: 'Magitek Magnetism',
          categories: ['aoe', 'tether', 'arena'],
          severity: 'high',
          summary: true,
          tell: 'Explosive mines with large circular telegraphs spawn around the floor, linked in pairs by + or - polarity tethers.',
          action:
            'Read the polarity rule—same poles repel, opposite poles attract—and stand outside the final shifted mine circles.',
          consequence:
            'Standing inside a detonating mine circle deals heavy AoE damage.',
          details: [
            'Two repelling mines (+/+ or -/-) slide apart and open a safe pocket between them; attracting mines (+/-) pull toward each other.',
          ],
        },
        {
          id: 'sidescathe-and-orbs',
          name: 'Sidescathe & Emerald Hands Orbs',
          categories: ['cleave', 'adds', 'aoe'],
          severity: 'high',
          summary: true,
          tell: 'Glowing wing lights mark one half of the boss for a 180-degree cleave; later, a semicircle of Emerald Hands launches slow orbs across the arena.',
          action:
            'Move to the unlit opposite half for Sidescathe and weave between crossing orbs while staying clear of the ensuing edge knockback.',
          consequence:
            'Getting hit by Sidescathe deals heavy cleave damage; touching an orb detonates it in a larger AoE and inflicts Vulnerability Up.',
        },
        {
          id: 'emerald-hands-donut',
          name: 'Emerald Hands (Donut AoE)',
          categories: ['donut'],
          severity: 'high',
          summary: true,
          tell: 'The Emerald Weapon deploys multiple floating hands around itself.',
          action:
            'Move inside the Emerald Weapon’s hitbox before the outer donut AoE resolves.',
          consequence:
            'Heavy AoE damage to anyone standing outside the boss’s hitbox.',
          uncertain: 'Exact Normal cast-bar name (if any) for the Phase 1 donut is unconfirmed.',
        },
        {
          id: 'divide-et-impera-p2',
          name: 'Divide Et Impera (Phase 2)',
          categories: ['tankbuster', 'cone', 'spread'],
          severity: 'high',
          summary: true,
          tell: 'A red tankbuster marker appears on the primary tank in Phase 2 while directed cones target all other party members.',
          action:
            'Main tank mitigates away from the party; all other players spread around the boss so their directed cones do not overlap allies or the tank.',
          consequence:
            'Heavy damage on the tank and overlapping cone damage across clustered party members.',
          roles: {
            tank: 'Mitigate the red-marked hit and hold position clear of everyone else’s cone lanes.',
            healer: 'Keep the tank topped up and heal non-tanks clipped by spread cones.',
          },
          uncertain: 'Whether Phase 2 Divide Et Impera hits one tank or requires both tanks to share in Normal is unconfirmed.',
        },
        {
          id: 'secundus-terminus-est',
          name: 'Secundus Terminus Est',
          categories: ['line', 'spread'],
          severity: 'high',
          summary: true,
          tell: 'Players are marked with + (cardinal) or x (diagonal) icons that fire matching ground lines after a short delay.',
          action:
            'Place + markers on intercardinals and x markers on cardinals away from the center to leave clear exits, then step out of the lines before they fire.',
          consequence:
            'Heavy overlapping line damage if markers flood the middle of the square arena.',
          uncertain: 'Exact number of players marked by Secundus Terminus Est in Normal is unconfirmed.',
        },
        {
          id: 'tertius-terminus-est',
          name: 'Tertius Terminus Est',
          categories: ['line', 'aoe'],
          severity: 'high',
          summary: true,
          tell: 'Three pairs of glowing swords drop sequentially onto the arena, each telegraphing x-shaped lines in drop order.',
          action:
            'Stand in the last (third) pair’s lane while the first pair detonates, then shift immediately into the resolved first lane before the rest go off.',
          consequence:
            'Heavy overlapping AoE damage if caught in an active sword detonation.',
          details: [
            'None of the three sword pairs explode until all three have landed, so track the 1st and 3rd drop locations.',
          ],
        },
        {
          id: 'legio-phantasmatis',
          name: 'Legio Phantasmatis & Black Wolf’s Image',
          categories: ['adds', 'line'],
          severity: 'high',
          summary: true,
          tell: 'The Emerald Weapon vanishes and summons Black Wolf’s Image alongside three rows of imperial soldiers along one edge.',
          action:
            'Main tank holds Black Wolf’s Image while the party burns it down and sidesteps sequentially through the single missing-soldier gap in each of the three firing rows.',
          consequence:
            'Standing in a firing-line row deals heavy damage and inflicts Vulnerability Up.',
          roles: {
            tank: 'Pick up Black Wolf’s Image promptly (commonly near the firing edge) and keep it controlled while dodging.',
            dps: 'Burn down Black Wolf’s Image between the three sequential gap dodges.',
          },
          details: [
            'All three rows share the same facing-relative firing direction; read the missing soldier in Row 1, Row 2, and Row 3 in spawn order.',
          ],
          uncertain:
            'Gamer Escape labels the imperial firing lines "Rank and File"; whether Black Wolf’s Image uses any additional named casts in Normal is unconfirmed.',
        },
        {
          id: 'pulse-laser',
          name: 'Pulse Laser',
          categories: ['line'],
          severity: 'moderate',
          summary: true,
          tell: 'Three random players are targeted in sequence with straight-line laser telegraphs from the boss.',
          action:
            'Sidestep perpendicular out of any line telegraph aimed at you and avoid aiming lasers through teammates.',
          consequence:
            'Moderate-to-heavy line AoE damage to anyone caught in the laser path.',
        },
        {
          id: 'divide-et-impera-p1',
          name: 'Divide Et Impera (Phase 1)',
          categories: ['tankbuster'],
          severity: 'high',
          summary: false,
          tell: 'A red circular tankbuster marker appears on the primary tank during Phase 1.',
          action: 'Main tank uses defensive mitigation; healers top off the tank after the hit.',
          roles: {
            tank: 'Use a defensive cooldown for the red-marked tankbuster.',
            healer: 'Pre-shield or heal the primary tank cleanly.',
          },
          uncertain: 'Exact single-target vs. shared tuning of Phase 1 Divide Et Impera in Normal is unconfirmed.',
        },
        {
          id: 'emerald-shot',
          name: 'Emerald Shot',
          categories: ['tankbuster'],
          severity: 'moderate',
          summary: false,
          tell: 'Emerald Weapon casts a single-target tankbuster on the main tank early in Phase 1.',
          action: 'Main tank mitigates with a cooldown and healers keep them healthy.',
          roles: {
            tank: 'Mitigate the early Emerald Shot tankbuster.',
            healer: 'Shield or top off the main tank.',
          },
        },
        {
          id: 'optimized-ultima',
          name: 'Optimized Ultima',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: false,
          tell: 'Emerald Weapon casts Optimized Ultima in both Phase 1 and Phase 2.',
          action: 'Stay grouped within healing range for party mitigation and recovery.',
          roles: {
            healer: 'Mitigate and heal the unavoidable party-wide damage.',
          },
        },
      ],
      phases: [
        {
          id: 'phase-1',
          name: 'Phase 1 — Circular Arena (The Emerald Weapon)',
          order: 'variable',
          sequence: [
            { mechanic: 'emerald-shot', note: 'Early Phase 1 single-target tankbuster.' },
            { mechanic: 'optimized-ultima', note: 'Unavoidable raid-wide magic damage.' },
            { mechanic: 'emerald-beam', note: 'Follow the live rotation indicator and weave pulses; outer rim collapses afterward.' },
            { mechanic: 'magitek-magnetism', note: 'Same poles repel, opposite poles attract; stay outside final mine circles.' },
            { mechanic: 'emerald-hands-donut', note: 'Move inside the boss hitbox when floating hands appear.' },
            { mechanic: 'divide-et-impera-p1', note: 'Red-marked Phase 1 tankbuster.' },
            { mechanic: 'pulse-laser', note: 'Three targeted line AoEs.' },
            { mechanic: 'sidescathe-and-orbs', note: 'Move to the unlit safe half; later weave crossing orbs.' },
            { mechanic: 'drop-down-emerald-crusher', note: 'Edge knockback after Split/Sidescathe; angle across intact floor or use immunity.' },
            { mechanic: 'phase-2-transition', note: 'Defeating Phase 1 triggers the checkpoint into Phase 2.' },
          ],
        },
        {
          id: 'phase-2',
          name: 'Phase 2 — Square Arena (Lethal Perimeter Wall)',
          trigger: 'Phase 1 defeated (checkpoint active)',
          order: 'variable',
          sequence: [
            { mechanic: 'phase-2-transition', note: 'Square arena surrounded by an instant-death glowing blue wall.' },
            { mechanic: 'optimized-ultima', note: 'Recurs as a party-wide raidwide in Phase 2.' },
            { mechanic: 'divide-et-impera-p2', note: 'Red tankbuster plus directed cones aimed at all non-tanks.' },
            { mechanic: 'primus-terminus-est', note: 'Three directional knockback columns; avoid hazard circles, teammates, and the wall.' },
            { mechanic: 'secundus-terminus-est', note: 'Drop + on intercardinals and x on cardinals away from center, then move out.' },
            { mechanic: 'tertius-terminus-est', note: 'Start in 3rd sword lane, then shift into resolved 1st lane.' },
            { mechanic: 'legio-phantasmatis', note: 'Tank controls Black Wolf’s Image while party dodges three sequential missing-soldier rows.' },
          ],
        },
      ],
    },
  ],
};

// Phase 1 Emerald Beam: rotating front/back cones + center blast + outward pulse + outer rim collapse.
const beamStep0 = wholeParty([
  polar(310, 22),
  polar(290, 26),
  polar(85, 24),
  polar(265, 24),
  polar(110, 26),
  polar(304, 28),
  polar(124, 28),
  polar(100, 21),
]);
const beamStep1 = wholeParty([
  polar(355, 25),
  polar(335, 27),
  polar(130, 25),
  polar(310, 25),
  polar(155, 27),
  polar(2, 26),
  polar(182, 26),
  polar(150, 22),
]);
const beamStep2 = wholeParty([
  polar(40, 14.5),
  polar(18, 15),
  polar(178, 14.5),
  polar(356, 14.5),
  polar(200, 15),
  polar(60, 15),
  polar(240, 14.5),
  polar(218, 15),
]);

// Phase 1 Drop-Down / Emerald Crusher edge knockback.
const dropStage = wholeParty([
  [0, -24],
  [-8, -22],
  [8, -22],
  [-4, -19],
  [4, -19],
  [-12, -18],
  [12, -18],
  [0, -16],
]);
const dropLand = wholeParty([
  [0, 8],
  [-10, 10],
  [10, 10],
  [-5, 14],
  [5, 14],
  [-14, 16],
  [14, 16],
  [0, 20],
]);

// Phase 1 Magitek Magnetism: safe north-center pocket opened between repelled + / + mines.
const magnetSafe = wholeParty([
  [0, -14],
  [0, -22],
  [-5, -18],
  [5, -18],
  [-5, -26],
  [5, -26],
  [0, -30],
  [0, -36],
]);

// Phase 1 Sidescathe + Emerald Hands crossing orbs on safe west half.
const sidescatheSafe = wholeParty([
  [-12, -11],
  [-12, 11],
  [-18, -11],
  [-18, 11],
  [-24, -11],
  [-24, 11],
  [-20, -13],
  [-20, 13],
]);

// Phase 2 Primus Terminus Est: 3 marked players near north wall, 5 unmarked clear of columns & east circles.
const primusSetup: Record<string, Vec> = {
  t1: [16, -18],
  t2: [16, -4],
  h1: [2, -36],
  h2: [16, 10],
  d1: [-34, -36],
  d2: [-16, -36],
  d3: [-25, 26],
  d4: [-7, 26],
};
const primusLand: Record<string, Vec> = {
  ...primusSetup,
  h1: [2, 24],
  d1: [-34, 24],
  d2: [-16, 24],
};

// Phase 2 Divide Et Impera: T1 north with tankbuster, 7 others spread with directed cones.
const divideP2Spread: Record<string, Vec> = {
  t1: [0, -18],
  t2: polar(50, 26),
  h1: polar(95, 26),
  h2: polar(140, 26),
  d1: polar(180, 26),
  d2: polar(220, 26),
  d3: polar(265, 26),
  d4: polar(310, 26),
};
const divideCones: Effect[] = ['t2', 'h1', 'h2', 'd1', 'd2', 'd3', 'd4'].map((id) => ({
  kind: 'cone',
  at: 'boss',
  dir: id,
  angle: 24,
  r: 46,
  steps: [0, 1],
  resolve: 1,
}));

// Phase 2 Secundus Terminus Est: drop + at intercardinals and x at cardinals away from center, then move into center.
const secundusPlace: Record<string, Vec> = {
  t1: [0, -12],
  t2: [11, -6],
  h1: [0, -34],
  h2: [-11, 6],
  d1: [-32, -32],
  d2: [32, 32],
  d3: [0, 34],
  d4: [8, 8],
};
const secundusSafeCenter = wholeParty(ring(8, 12, 22));
const crossLines = (at: Vec, dirs: number[]): Effect[] =>
  dirs.map((dir) => ({ kind: 'line', from: at, dir, width: 7, length: 110, steps: [1, 2], resolve: 2 }));

// Phase 2 Tertius Terminus Est: 3 sword pairs (1st, 2nd, 3rd) firing x-lines in drop order.
const tertiusStart3rd = wholeParty(cluster(8, [-24, 24], 5.5));
const tertiusMove1st = wholeParty(cluster(8, [-24, -24], 5.5));
const xLines = (at: Vec, steps: [number, number], resolve: number): Effect[] =>
  [45, 135, 225, 315].map((dir) => ({ kind: 'line', from: at, dir, width: 8, length: 110, steps, resolve }));

// Phase 2 Legio Phantasmatis: 3 sequential missing-soldier rows along the same firing direction.
const legioWest = wholeParty([
  [-34, -34],
  [-36, -6],
  [-30, 4],
  [-38, 14],
  [-30, -8],
  [-38, 2],
  [-30, 14],
  [-34, 22],
]);
const legioCenter = wholeParty([
  [0, -34],
  [-2, -6],
  [4, 4],
  [-4, 14],
  [4, -8],
  [-4, 2],
  [4, 14],
  [0, 22],
]);
const legioEast = wholeParty([
  [34, -34],
  [32, -6],
  [38, 4],
  [30, 14],
  [38, -8],
  [30, 2],
  [38, 14],
  [34, 22],
]);

// Phase 1 Pulse Laser: 3 targeted line AoEs; targets sidestep perpendicular.
const pulseStart: Record<string, Vec> = {
  t1: [0, -14],
  t2: [14, -12],
  h1: [24, 0],
  h2: [-24, 10],
  d1: [20, 16],
  d2: [0, 24],
  d3: [-16, 18],
  d4: [-21, -12],
};
const pulseEnd: Record<string, Vec> = {
  ...pulseStart,
  h1: [24, -12],
  d2: [12, 24],
  d4: [-26, 2],
};

export const castrumMarinum = withVisuals(guide, {
  'emerald-beam': trialSequence({
    arena: p1ShrinkingArena,
    entities: [boss([0, 0], [0, 60, 120])],
    captions: [
      'Emerald Beam: front/rear cones spin; center explodes',
      'Follow the live spin out past the center blast',
      'Weave inside the outward pulse; outer rim collapses',
    ],
    frames: [beamStep0, beamStep1, beamStep2],
    effects: [
      { kind: 'cone', at: 'boss', dir: 0, angle: 44, r: 50, steps: [0, 0] },
      { kind: 'cone', at: 'boss', dir: 180, angle: 44, r: 50, steps: [0, 0] },
      { kind: 'arrow', from: polar(25, 28), to: polar(65, 28), steps: [0, 0] },
      { kind: 'arrow', from: polar(205, 28), to: polar(245, 28), steps: [0, 0] },
      { kind: 'circle', at: 'boss', r: 14, steps: [0, 1], resolve: 1 },
      { kind: 'cone', at: 'boss', dir: 60, angle: 44, r: 50, steps: [1, 1], resolve: 1 },
      { kind: 'cone', at: 'boss', dir: 240, angle: 44, r: 50, steps: [1, 1], resolve: 1 },
      { kind: 'donut', at: 'boss', inner: 21, outer: 31, steps: [1, 2], resolve: 2 },
      { kind: 'cone', at: 'boss', dir: 120, angle: 44, r: 40, steps: [2, 2], resolve: 2 },
      { kind: 'cone', at: 'boss', dir: 300, angle: 44, r: 40, steps: [2, 2], resolve: 2 },
    ],
    keyStep: 1,
    alt: 'Emerald Weapon fires opposing front and rear cones that rotate with the live directional marker while a center blast and outward ring pulse fire before the outer rim collapses.',
    note: 'Rotation direction (CW/CCW) and exact collapse timing are illustrative; follow the live indicator.',
  }),

  'drop-down-emerald-crusher': trialSequence({
    arena: p1Arena,
    entities: [boss([0, 0], 0), add('lower', 'Impact', [0, -34])],
    captions: [
      'Drop-Down / Emerald Crusher: edge knockback telegraph',
      'Move close to the impact point facing intact floor',
      'Push lands safely inside the floor (or use immunity)',
    ],
    frames: [baseStaging, dropStage, dropLand],
    effects: [
      { kind: 'knockback', at: [0, -34], r: 14, tone: 'warn', steps: [0, 2], resolve: 2 },
      { kind: 'arrow', from: [0, -20], to: [0, 12], steps: [1, 2] },
    ],
    keyStep: 2,
    alt: 'A blue knockback indicator spawns at the arena edge; gather close to the impact point angled across intact floor or use knockback immunity to avoid being thrown off the lethal rim.',
    note: 'Impact edge and push distance are illustrative; Arm’s Length / Surecast also negates the knockback.',
  }),

  'phase-2-transition': {
    arena: p2Arena,
    steps: [{ caption: 'Phase 2 checkpoint: square arena with instant-death blue wall' }],
    entities: [
      boss([0, -6], 180),
      ...players(FULL_PARTY, {
        t1: [0, -22],
        t2: [14, -18],
        h1: [-18, 12],
        h2: [18, 12],
        d1: [-12, 20],
        d2: [12, 20],
        d3: [-24, 2],
        d4: [24, 2],
      }),
    ],
    effects: [],
    alt: 'Clearing Phase 1 sets a checkpoint and transitions to a square platform surrounded by an instant-death energy wall.',
    note: 'Touching or getting knocked into the blue perimeter wall kills players immediately.',
  },

  'primus-terminus-est': trialSequence({
    arena: p2Arena,
    entities: [boss([0, -2], 0)],
    captions: [
      'Primus Terminus Est: 3 arrow marks + edge hazard circles',
      'Marked back to a clear wall; others clear every column',
      'Knockback columns fire; land clear of circles and wall',
    ],
    frames: [baseStaging, primusSetup, primusLand],
    effects: [
      { kind: 'circle', at: [34, -26], r: 9, steps: [0, 2], resolve: 2 },
      { kind: 'circle', at: [34, 0], r: 9, steps: [0, 2], resolve: 2 },
      { kind: 'circle', at: [34, 26], r: 9, steps: [0, 2], resolve: 2 },
      { kind: 'marker', marker: 'target', on: 'd1', steps: [0, 1], resolve: 1 },
      { kind: 'marker', marker: 'target', on: 'd2', steps: [0, 1], resolve: 1 },
      { kind: 'marker', marker: 'target', on: 'h1', steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [-34, -36], dir: 180, width: 7, length: 56, tone: 'warn', steps: [1, 1], resolve: 1 },
      { kind: 'line', from: [-16, -36], dir: 180, width: 7, length: 56, tone: 'warn', steps: [1, 1], resolve: 1 },
      { kind: 'line', from: [2, -36], dir: 180, width: 7, length: 56, tone: 'warn', steps: [1, 1], resolve: 1 },
      { kind: 'arrow', from: [-34, -32], to: [-34, 20], steps: [1, 2] },
      { kind: 'arrow', from: [-16, -32], to: [-16, 20], steps: [1, 2] },
      { kind: 'arrow', from: [2, -32], to: [2, 20], steps: [1, 2] },
    ],
    keyStep: 2,
    alt: 'Three marked players drop directional knockback columns while ground hazard circles appear; anyone clipped by a column is knocked back, so marked players aim across open floor clear of circles and the deadly wall while unmarked players stay out of the columns.',
    note: 'Arrow directions, circle side, and target assignments are illustrative; anyone clipped by a column is knocked back.',
  }),

  'magitek-magnetism': trialSequence({
    arena: p1Arena,
    entities: [
      boss([0, 0], 0),
      add('m1', '+', [[-10, -18], [-28, -24], [-28, -24]]),
      add('m2', '+', [[10, -18], [28, -24], [28, -24]]),
      add('m3', '+', [[-26, 24], [-8, 24], [-8, 24]]),
      add('m4', '-', [[26, 24], [8, 24], [8, 24]]),
    ],
    captions: [
      'Magitek Magnetism: + / - tethers link mine pairs',
      'Same poles repel apart; opposite poles attract together',
      'Stand outside all final shifted blast circles',
    ],
    frames: [baseStaging, magnetSafe, magnetSafe],
    effects: [
      { kind: 'tether', from: 'm1', to: 'm2', tone: 'warn', steps: [0, 1] },
      { kind: 'tether', from: 'm3', to: 'm4', tone: 'danger', steps: [0, 1] },
      { kind: 'arrow', from: [-12, -18], to: [-24, -22], steps: [0, 1] },
      { kind: 'arrow', from: [12, -18], to: [24, -22], steps: [0, 1] },
      { kind: 'arrow', from: [-22, 24], to: [-11, 24], steps: [0, 1] },
      { kind: 'arrow', from: [22, 24], to: [11, 24], steps: [0, 1] },
      { kind: 'circle', at: 'm1', r: 17, steps: [1, 2], resolve: 2 },
      { kind: 'circle', at: 'm2', r: 17, steps: [1, 2], resolve: 2 },
      { kind: 'circle', at: 'm3', r: 17, steps: [1, 2], resolve: 2 },
      { kind: 'circle', at: 'm4', r: 17, steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
    alt: 'Explosive mines tethered with + and - polarities shift before exploding—same poles repel apart while opposite poles attract—so read the final vectors and move outside the resulting blast circles.',
    note: 'Mine count, polarity pairing, and blast radius are illustrative; read the live + / - tethers.',
  }),

  'sidescathe-and-orbs': trialSequence({
    arena: p1Arena,
    entities: [
      boss([0, 0], 0),
      add('o1', 'Orb', [[-40, -22], [-22, -22], [6, -22]]),
      add('o2', 'Orb', [[-42, 0], [-22, 0], [6, 0]]),
      add('o3', 'Orb', [[-40, 22], [-22, 22], [6, 22]]),
    ],
    captions: [
      'Sidescathe cleaves one half; orbs launch from the rim',
      'Hold the unlit safe half between crossing orb lanes',
      'Avoid orb contact while preparing for the edge knockback',
    ],
    frames: [baseStaging, sidescatheSafe, sidescatheSafe],
    effects: [
      { kind: 'half', at: [0, 0], dir: 90, steps: [0, 1], resolve: 1 },
      { kind: 'arrow', from: [-36, -22], to: [-16, -22], steps: [0, 1] },
      { kind: 'arrow', from: [-38, 0], to: [-16, 0], steps: [0, 1] },
      { kind: 'arrow', from: [-36, 22], to: [-16, 22], steps: [0, 1] },
      { kind: 'circle', at: 'o1', r: 6, steps: [1, 2], resolve: 2 },
      { kind: 'circle', at: 'o2', r: 6, steps: [1, 2], resolve: 2 },
      { kind: 'circle', at: 'o3', r: 6, steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
    alt: 'Sidescathe blasts half the platform while Emerald Hands launch slow-moving orbs across the arena; move to the safe unlit half and weave between orb paths before the ensuing knockback.',
    note: 'Safe side and orb spacing are illustrative; watch for the ensuing edge knockback.',
  }),

  'emerald-hands-donut': inOrOut({
    shape: 'donut',
    r: 15,
    arena: p1Arena,
    captions: [
      'Emerald Hands: floating hands signal a donut AoE',
      'Move inside the Emerald Weapon’s hitbox to stay safe',
    ],
    alt: 'Floating mechanical hands surround the Emerald Weapon before an outer donut AoE detonates; stack inside the boss’s hitbox.',
    note: 'Safe radius and Normal cast-bar name are illustrative.',
  }),

  'divide-et-impera-p2': trialSequence({
    arena: p2Arena,
    entities: [boss([0, 0], 0)],
    captions: [
      'Divide Et Impera: tankbuster on T1 + cones on others',
      'Main tank isolates north; non-tanks spread around boss',
    ],
    frames: [baseStaging, divideP2Spread],
    effects: [
      { kind: 'marker', marker: 'tankbuster', on: 't1', steps: [0, 1], resolve: 1 },
      ...divideCones,
    ],
    keyStep: 1,
    alt: 'Divide Et Impera places a red tankbuster on the main tank while firing directed cones toward all other players; the tank isolates and mitigates while non-tanks spread around the boss.',
    note: 'Cone width and clock positions are illustrative; keep cones off teammates and the main tank.',
  }),

  'secundus-terminus-est': trialSequence({
    arena: p2Arena,
    entities: [boss([0, 0], 0)],
    captions: [
      'Secundus Terminus Est: + and x markers appear',
      'Place + on intercardinals, x on cardinals outside center',
      'Move into the open center safe pocket before lines fire',
    ],
    frames: [baseStaging, secundusPlace, secundusSafeCenter],
    effects: [
      { kind: 'marker', marker: 'target', on: 'd1', steps: [0, 1], resolve: 1 },
      { kind: 'marker', marker: 'target', on: 'd2', steps: [0, 1], resolve: 1 },
      { kind: 'marker', marker: 'target', on: 'h1', steps: [0, 1], resolve: 1 },
      { kind: 'marker', marker: 'target', on: 'd3', steps: [0, 1], resolve: 1 },
      ...crossLines([-32, -32], [0, 90, 180, 270]),
      ...crossLines([32, 32], [0, 90, 180, 270]),
      ...crossLines([0, -34], [45, 135, 225, 315]),
      ...crossLines([0, 34], [45, 135, 225, 315]),
    ],
    keyStep: 2,
    alt: 'Players marked with + and x indicators place + away from center on intercardinals and x on cardinals to preserve center exits, then move out before the matching ground lines fire.',
    note: 'Marker count and layout are illustrative; drop + at intercardinals and x at cardinals (away from center) to preserve safe exits.',
  }),

  'tertius-terminus-est': trialSequence({
    arena: p2Arena,
    entities: [
      boss([0, 0], 0),
      add('s1a', '1st', [-24, -24], [0, 1]),
      add('s1b', '1st', [24, 24], [0, 1]),
      add('s2a', '2nd', [0, -24], [0, 2]),
      add('s2b', '2nd', [0, 24], [0, 2]),
      add('s3a', '3rd', [-24, 24], [0, 3]),
      add('s3b', '3rd', [24, -24], [0, 3]),
    ],
    captions: [
      'Tertius Terminus Est: 3 sword pairs land sequentially',
      '1st pair fires: wait in the 3rd pair’s lane',
      '2nd pair fires: shift into the resolved 1st pair’s lane',
      '3rd pair fires: hold safely in the resolved 1st lane',
    ],
    frames: [baseStaging, tertiusStart3rd, tertiusMove1st, tertiusMove1st],
    effects: [
      ...xLines([-24, -24], [0, 1], 1),
      ...xLines([24, 24], [0, 1], 1),
      ...xLines([0, -24], [0, 2], 2),
      ...xLines([0, 24], [0, 2], 2),
      ...xLines([-24, 24], [0, 3], 3),
      ...xLines([24, -24], [0, 3], 3),
      { kind: 'arrow', from: [-24, 16], to: [-24, -16], steps: [1, 2] },
    ],
    keyStep: 2,
    alt: 'Three pairs of swords drop sequentially and fire x-shaped lines in drop order; wait in the third pair’s lane as the first pair fires, then shift into the resolved first lane before the second and third pairs fire.',
    note: 'Drop coordinates and line width are illustrative; always start in the 3rd pair’s lane then shift into the resolved 1st lane.',
  }),

  'legio-phantasmatis': trialSequence({
    arena: p2Arena,
    entities: [
      add('wolf', 'Black Wolf', [[0, -24], [-34, -24], [0, -24], [34, -24]]),
      add('sol1a', 'Row 1', [0, -46], [0, 1]),
      add('sol1b', 'Row 1', [34, -46], [0, 1]),
      add('sol2a', 'Row 2', [-34, -46], [1, 2]),
      add('sol2b', 'Row 2', [34, -46], [1, 2]),
      add('sol3a', 'Row 3', [-34, -46], [2, 3]),
      add('sol3b', 'Row 3', [0, -46], [2, 3]),
    ],
    captions: [
      'Legio Phantasmatis: Black Wolf + 3 firing rows appear',
      'Row 1 fires: tank holds add; party uses missing-soldier gap',
      'Row 2 fires: sidestep into the second missing-soldier gap',
      'Row 3 fires: sidestep into the third missing-soldier gap',
    ],
    frames: [baseStaging, legioWest, legioCenter, legioEast],
    effects: [
      { kind: 'line', from: [0, -48], dir: 180, width: 28, length: 96, steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [34, -48], dir: 180, width: 28, length: 96, steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [-34, -48], dir: 180, width: 28, length: 96, steps: [1, 2], resolve: 2 },
      { kind: 'line', from: [34, -48], dir: 180, width: 28, length: 96, steps: [1, 2], resolve: 2 },
      { kind: 'line', from: [-34, -48], dir: 180, width: 28, length: 96, steps: [2, 3], resolve: 3 },
      { kind: 'line', from: [0, -48], dir: 180, width: 28, length: 96, steps: [2, 3], resolve: 3 },
      { kind: 'arrow', from: [-28, 8], to: [-6, 8], steps: [1, 2] },
      { kind: 'arrow', from: [6, 8], to: [28, 8], steps: [2, 3] },
    ],
    keyStep: 2,
    alt: 'Emerald Weapon disappears and Black Wolf’s Image spawns while three rows of imperial soldiers line up on one edge with one missing soldier per row; the tank controls the add while the party dodges through the three sequential gaps.',
    note: 'Row edge and gap sequence are illustrative; all three rows fire in the same direction—follow each row’s missing soldier.',
  }),

  'pulse-laser': trialSequence({
    arena: p1Arena,
    entities: [boss([0, 0], 0)],
    captions: [
      'Pulse Laser: 3 straight-line lasers target random players',
      'Sidestep perpendicular out of the lines without clipping allies',
    ],
    frames: [pulseStart, pulseEnd],
    effects: [
      { kind: 'line', from: [0, 0], dir: 90, width: 8, length: 52, steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [0, 0], dir: 180, width: 8, length: 52, steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [0, 0], dir: 300, width: 8, length: 52, steps: [0, 1], resolve: 1 },
      { kind: 'arrow', from: [24, 0], to: [24, -10], steps: [0, 1] },
      { kind: 'arrow', from: [0, 24], to: [10, 24], steps: [0, 1] },
      { kind: 'arrow', from: [-21, -12], to: [-25, 0], steps: [0, 1] },
    ],
    keyStep: 1,
    alt: 'Emerald Weapon aims straight-line Pulse Lasers at three random players; sidestep perpendicular out of any line aimed your way.',
    note: 'Targets and angles are illustrative; step perpendicular out of any line aimed your way.',
  }),

  'divide-et-impera-p1': tankbuster({
    arena: p1Arena,
    caption: 'Divide Et Impera (Phase 1): red-marked tankbuster on the main tank',
    alt: 'Red tankbuster marker targets the main tank in Phase 1 while the rest of the party stays clear behind the boss.',
    note: 'Phase 1 version; exact single vs. shared tuning is unconfirmed in Normal.',
  }),

  'emerald-shot': tankbuster({
    arena: p1Arena,
    caption: 'Emerald Shot: single-target tankbuster on the main tank',
    alt: 'Emerald Shot hits the main tank for single-target tankbuster damage early in Phase 1.',
  }),

  'optimized-ultima': raidwide({
    arena: p1Arena,
    caption: 'Optimized Ultima: unavoidable raid-wide damage across both phases',
    alt: 'Unavoidable magical raid-wide damage hits the entire party; stay grouped within healing range.',
  }),
});
