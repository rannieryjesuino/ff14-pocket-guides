import {
  addsAppear,
  cluster,
  frontalCone,
  FULL_PARTY,
  raidwide,
  ring,
  stackOn,
  staging,
} from '../../diagram/templates';
import type { Effect, Vec } from '../../diagram/types';
import { castrumFluminisMoveset as inventory } from '../movesets/castrum-fluminis';
import type { Guide } from '../types';
import { add, boss, schematic, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena = { shape: 'circle' } as const;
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
      'Normal-mode (Lv. 70, iLvl 335, 8-player) guide built from documentary sources and ValerIA’s independent pre-card moveset audit on 2026-12-03 (no video, raw combat log, or in-game verification). Coverage is partial: Down for the Count remains an unconfirmed gap in the moveset inventory, and exact Phase 2 add casts/wave order, To Ashes damage severity, Dance of the Dead HP threshold, Lunacy hit count, and any rare-phase casts remain unverified in play.',
  },
  encounters: [
    {
      id: 'tsukuyomi',
      name: 'Tsukuyomi',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Keep Tsukuyomi faced away for Torment Unto Death, dodge sequential fans by entering the cleared center, and clear Phase 2 specters before the Suffering gauge reaches 100%. In Phase 3, swap lunar floor colors around 3 stacks and stay on the new color until the next tick clears your stacks; follow visible cleaves on Dark/Bright Blade and stay stacked through all Lunacy hits.',
      mechanics: [
        {
          id: 'selenomancy',
          name: 'Selenomancy (Moonlit / Moonshadowed)',
          categories: ['arena', 'debuff'],
          severity: 'lethal',
          summary: true,
          tell: 'The arena floor splits into white (light) and black (dark) halves while stacks of Moonlit or Moonshadowed tick up.',
          action:
            'Cross to the opposite floor color around 3 stacks—well before 5 stacks—and stay there until the next tick visibly clears your existing stacks.',
          consequence: 'Reaching 5 stacks of either debuff kills you (or inflicts lethal Doom).',
          details: [
            'Simply crossing the boundary and stepping right back does not clear your stacks; wait on the opposite color for a tick so your existing debuff resets and switches.',
            'Continue respecting floor stacks while dodging Lunar Halo donuts and other Phase 3 attacks.',
          ],
        },
        {
          id: 'suffering-adds',
          name: 'Phase 2: Specters & Suffering Gauge',
          categories: ['adds', 'tether', 'enrage', 'knockback'],
          severity: 'lethal',
          summary: true,
          tell: 'Tsukuyomi leaves the field while tethered specters from Yotsuyu’s past spawn around her and the Suffering gauge begins filling.',
          action:
            'Burn down tethered specters promptly to keep the Suffering gauge low, then handle Specter of Zenos cleanly through the concluding knockback and stun.',
          consequence:
            'Reaching 100% Suffering wipes the party; lower gauge values reduce the raidwide Nightbloom damage at the end of the phase.',
          roles: {
            tank: 'Pick up hostile specters (including Specter of Zenos when it spawns) and keep them controlled away from the group.',
            healer: 'Prepare party healing and mitigation for the scaled Nightbloom at the end of the add phase.',
            dps: 'Focus tethered specters quickly so the Suffering gauge stays as low as possible.',
          },
          details: [
            'Specter of Gosetsu appears during the final wave to guard Yotsuyu and engage Specter of Zenos; no separate Gosetsu healing assignment is required in Normal.',
            'Handle Specter of Zenos’s concluding knockback and stun safely without assuming Extreme-only Dispersivity casts.',
          ],
          uncertain:
            'Exact Phase 2 wave order and individual add casts in Normal remain unconfirmed from documentary sources.',
        },
        {
          id: 'zashiki-asobi',
          name: 'Zashiki-asobi (Paper Fans)',
          categories: ['aoe', 'adds', 'debuff'],
          severity: 'high',
          summary: true,
          tell: 'Paper fans (Tsuki-no-Maiogi) appear in the center first, then around the outer ring.',
          action:
            'Start beside a late-appearing outer fan, then move into the cleared center right after the center fan explodes.',
          consequence: 'Standing in an erupting fan deals heavy damage and inflicts Vulnerability Up.',
          details: [
            'Fans detonate in the order they appeared—center first, followed by the outer ring.',
            'Watch for overlapping Nightfall weapon casts while moving into the center.',
          ],
          uncertain: 'The complete list of other Normal attacks that inflict Vulnerability Up is unconfirmed.',
        },
        {
          id: 'dark-bright-blade',
          name: 'Dark Blade / Bright Blade',
          categories: ['cleave', 'cone'],
          severity: 'high',
          summary: true,
          tell: 'Tsukuyomi prepares a wide cleave covering more than half of the arena.',
          action: 'Read the visible cleave telegraph and move onto the safe side before impact.',
          consequence: 'Heavy AoE damage if caught in the cleaved half.',
          details: [
            'Follow the visible safe side each cast rather than memorizing a fixed left/right side.',
          ],
          uncertain:
            'Fixed safe sides and Extreme Full Moon / New Moon proximity pairings are not independently corroborated for Normal and are not assumed.',
        },
        {
          id: 'lunacy',
          name: 'Lunacy',
          categories: ['stack'],
          severity: 'high',
          summary: true,
          tell: 'A multi-hit stack marker appears over a random player.',
          action: 'Gather tightly on the marked player and stay stacked until the entire stream of hits finishes.',
          consequence: 'Leaving the stack early concentrates the remaining hits and can kill the target or survivors.',
          roles: {
            healer: 'Keep party healing rolling across the full multi-hit stream.',
          },
          uncertain: 'Exact Normal hit count is not independently corroborated across sources, so stay stacked until the stream ends.',
        },
        {
          id: 'lead-of-the-underworld',
          name: 'Nightfall: Lead of the Underworld',
          categories: ['line', 'stack'],
          severity: 'high',
          summary: true,
          tell: 'During Nightfall, Tsukuyomi draws a gun and marks one player with a line stack indicator.',
          action: 'Line up together with the marked player along the beam path to share the damage.',
          consequence: 'Failing to stack leaves the targeted player to take heavy line damage alone.',
          details: [
            'Do not assume a fixed full Nightfall sequence in Normal; react to the gun/line-stack tell whenever it appears.',
          ],
        },
        {
          id: 'steel-of-the-underworld',
          name: 'Nightfall: Steel of the Underworld',
          categories: ['cone'],
          severity: 'high',
          summary: true,
          tell: 'During Nightfall, Tsukuyomi draws a spear and telegraphs a wide frontal cone.',
          action: 'Move to Tsukuyomi’s sides or behind her to clear the frontal cone.',
          consequence: 'Heavy frontal AoE damage to anyone left in front of Tsukuyomi.',
          details: [
            'Do not assume a fixed full Nightfall sequence in Normal; react to the spear/cone tell whenever it appears.',
          ],
        },
        {
          id: 'midnight-haze',
          name: 'Midnight Haze (To Ashes)',
          categories: ['adds'],
          severity: 'high',
          summary: true,
          tell: 'Two Midnight Haze adds spawn on opposite sides of the arena and move toward each other.',
          action: 'Destroy both Midnight Haze adds before they meet or finish casting To Ashes.',
          consequence: 'Letting the adds meet triggers To Ashes on the party.',
          roles: {
            dps: 'Switch promptly and burn both adds before they converge.',
          },
          uncertain: 'Exact To Ashes damage severity in Normal is unconfirmed.',
        },
        {
          id: 'lunar-halo',
          name: 'Lunar Halo',
          categories: ['donut', 'adds'],
          severity: 'high',
          summary: true,
          tell: 'Untargetable Moonlight orbs spawn during Selenomancy and telegraph donut-shaped AoEs.',
          action: 'Step inside an orb’s safe inner circle before the donut resolves while still tracking your lunar floor stacks.',
          consequence: 'Heavy AoE damage from the donut ring.',
        },
        {
          id: 'torment-unto-death',
          name: 'Torment Unto Death',
          categories: ['tankbuster', 'cone'],
          severity: 'high',
          summary: true,
          tell: 'Tsukuyomi winds up a heavy frontal cone tankbuster on the main tank.',
          action: 'Main tank mitigates and faces Tsukuyomi away; all other players stay behind or to the sides.',
          consequence: 'Heavy cleave damage on the main tank and anyone standing in front of the boss.',
          roles: {
            tank: 'Use defensive mitigation and keep Tsukuyomi pointed away from the party.',
            healer: 'Keep the main tank topped up before and after the cleave.',
          },
        },
        {
          id: 'nightbloom',
          name: 'Nightbloom',
          categories: ['raidwide'],
          severity: 'high',
          summary: false,
          tell: 'Tsukuyomi casts Nightbloom to close Phase 1 and again at the end of the Phase 2 add intermission.',
          action: 'Stay grouped for party mitigation and healing; Phase 2 damage scales with the Suffering gauge.',
          roles: {
            healer: 'Mitigate and heal the party through both Nightbloom transitions.',
          },
          uncertain:
            'Down for the Count (brief stun on Nightbloom) is mentioned in one Normal source; exact duration and Phase 2 recurrence remain unconfirmed.',
        },
        {
          id: 'dance-of-the-dead',
          name: 'Dance of the Dead',
          categories: ['raidwide'],
          severity: 'high',
          summary: false,
          tell: 'Tsukuyomi casts a heavy raidwide magical attack to transition into the final phase.',
          action: 'Stay grouped for party mitigation and recovery.',
          roles: {
            healer: 'Heal and mitigate the heavy transition raidwide.',
          },
          uncertain: 'Exact Normal HP threshold for Dance of the Dead remains unconfirmed.',
        },
        {
          id: 'reprimand',
          name: 'Reprimand',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: false,
          tell: 'Tsukuyomi casts an unavoidable room-wide magical attack.',
          action: 'Stay in healing range and mitigate raidwide damage.',
          roles: {
            healer: 'Top off the party after Reprimand.',
          },
        },
        {
          id: 'antitwilight-perilune',
          name: 'Antitwilight / Perilune',
          categories: ['raidwide', 'arena'],
          severity: 'moderate',
          summary: false,
          tell: 'Tsukuyomi casts Antitwilight or Perilune at the end of a Selenomancy cycle.',
          action: 'Stay grouped for party healing as the raidwide clears the split-arena floor effect.',
          roles: {
            healer: 'Heal the party through the floor-clearing raidwide.',
          },
          uncertain:
            'Treated as a floor clear and raidwide in Normal; Extreme color-matching lethality rules are unproven in Normal and are not assumed.',
        },
      ],
      phases: [
        {
          id: 'phase-1',
          name: 'Phase 1 — Tsukuyomi',
          order: 'variable',
          sequence: [
            { mechanic: 'torment-unto-death' },
            { mechanic: 'reprimand' },
            { mechanic: 'zashiki-asobi', note: 'Fans erupt in appearance order; start near a late fan then enter the cleared center.' },
            { mechanic: 'lead-of-the-underworld', note: 'Nightfall gun follow-up (no fixed full Nightfall sequence).' },
            { mechanic: 'steel-of-the-underworld', note: 'Nightfall spear follow-up (no fixed full Nightfall sequence).' },
            { mechanic: 'midnight-haze', note: 'Burn both adds before they meet or cast To Ashes.' },
            { mechanic: 'nightbloom', note: 'Concludes Phase 1 into the add intermission.' },
          ],
        },
        {
          id: 'phase-2',
          name: "Phase 2 — Yotsuyu's Memories (Adds)",
          trigger: 'After Phase 1 Nightbloom',
          order: 'variable',
          sequence: [
            { mechanic: 'suffering-adds', note: 'Kill tethered specters promptly; 100% Suffering wipes the party.' },
            { mechanic: 'nightbloom', note: 'Damage scales with the Suffering gauge before Phase 3 begins.' },
          ],
        },
        {
          id: 'phase-3',
          name: 'Phase 3 — Selenomancy (Lunar Split)',
          trigger: 'After Phase 2 Nightbloom',
          order: 'variable',
          sequence: [
            { mechanic: 'selenomancy', note: 'Swap at ~3 stacks and stay on the opposite color until the next tick clears stacks.' },
            { mechanic: 'lunar-halo', note: 'Stand inside a Moonlight orb’s safe inner circle.' },
            { mechanic: 'torment-unto-death' },
            { mechanic: 'reprimand' },
            { mechanic: 'antitwilight-perilune', note: 'Raidwide that clears the split-arena lunar floor.' },
          ],
        },
        {
          id: 'phase-4',
          name: 'Phase 4 — Final Stretch',
          trigger: 'Dance of the Dead (exact HP trigger unconfirmed)',
          order: 'variable',
          sequence: [
            { mechanic: 'dance-of-the-dead', note: 'Heavy raidwide entering the final phase.' },
            { mechanic: 'dark-bright-blade', note: 'Follow the visible cleave safe side.' },
            { mechanic: 'lunacy', note: 'Stay stacked through the entire multi-hit stream.' },
            { mechanic: 'zashiki-asobi' },
            { mechanic: 'lead-of-the-underworld' },
            { mechanic: 'steel-of-the-underworld' },
            { mechanic: 'torment-unto-death' },
            { mechanic: 'reprimand' },
          ],
        },
      ],
    },
  ],
};

// Selenomancy party positions: start on dark (east) half, cross to light (west) half and hold.
const lunarEast = wholeParty([
  [14, -14],
  [24, -12],
  [16, 12],
  [26, 10],
  [14, -2],
  [24, -2],
  [18, 22],
  [28, 20],
]);
const lunarWest = wholeParty([
  [-14, -14],
  [-24, -12],
  [-16, 12],
  [-26, 10],
  [-14, -2],
  [-24, -2],
  [-18, 22],
  [-28, 20],
]);

// Zashiki-asobi outer fans (6 illustrative positions on r = 32) and party positions.
const outerFans = ring(6, 32, 0);
const fanWait = wholeParty(cluster(8, [-29, -15], 5.5));
const fanCenter = wholeParty(ring(8, 8.5, 22));

// Dark / Bright Blade safe side (west cluster, strictly outside the east-centered 210° cleave).
const bladeSafe = wholeParty([
  [-26, -12],
  [-20, -8],
  [-28, -4],
  [-22, 0],
  [-28, 4],
  [-20, 8],
  [-26, 12],
  [-18, 0],
]);

// Lead of the Underworld line stack (south of boss at [0, -10]).
const lineStackStart = {
  ...baseStaging,
  t1: [0, -24] as Vec,
  h1: [0, 29] as Vec,
};
const lineStackEnd = wholeParty([
  [-2, 4],
  [2, 8],
  [0, 29],
  [0, 35],
  [-2, 12],
  [2, 16],
  [-2, 20],
  [2, 24],
]);

// Steel of the Underworld (all 8 players including T1 clear the north frontal cone).
const steelSafe = wholeParty([
  [-22, 4],
  [20, 8],
  [-16, 20],
  [16, 20],
  [-10, 14],
  [10, 14],
  [-4, 24],
  [6, 24],
]);

// Lunar Halo safe inner circle centered on the illustrative orb at [-14, 6].
const haloCenter: Vec = [-14, 6];
const haloSafe = wholeParty(cluster(8, haloCenter, 7));

// Phase 2 add intermission positions.
const addSpread = wholeParty([
  [-24, -18],
  [24, -18],
  [-10, 16],
  [10, 16],
  [-22, -8],
  [-32, -8],
  [22, -8],
  [0, 22],
]);
const zenosFrame = wholeParty([
  [0, -32],
  [12, -22],
  [-14, 8],
  [14, 8],
  [-10, -16],
  [10, -16],
  [-6, 16],
  [6, 16],
]);

export const castrumFluminis = withVisuals(guide, {
  selenomancy: trialSequence({
    arena,
    captions: [
      'Selenomancy: floor splits into light and dark halves',
      'Cross to the opposite color around 3 stacks (before 5)',
      'Stay on the new color until the next tick clears stacks',
    ],
    alt: 'Selenomancy divides the circular arena into light and dark halves. Around 3 stacks of Moonlit or Moonshadowed, all eight players cross onto the opposite floor half and remain there until the next tick visibly clears their existing stacks.',
    entities: [boss([0, 0], 0)],
    frames: [lunarEast, lunarWest, lunarWest],
    effects: [
      { kind: 'half', at: [0, 0], dir: 270, tone: 'neutral' },
      { kind: 'half', at: [0, 0], dir: 90, tone: 'poison' },
      { kind: 'marker', marker: 'doom', on: 'd1', steps: [0, 0] },
      { kind: 'arrow', from: [12, -13], to: [-12, -13], steps: [1, 1] },
      { kind: 'arrow', from: [12, 0], to: [-12, 0], steps: [1, 1] },
      { kind: 'arrow', from: [12, 13], to: [-12, 13], steps: [1, 1] },
      ...FULL_PARTY.map(
        ({ id }): Effect => ({ kind: 'circle', at: id, r: 4.5, tone: 'safe', steps: [2, 2] }),
      ),
    ],
    keyStep: 2,
    note: 'Split orientation is illustrative. Silver = light (Moonlit) half; violet = dark (Moonshadowed) half.',
  }),

  'suffering-adds': trialSequence({
    arena,
    captions: [
      'Phase 2: tethered specters raise the Suffering gauge',
      'Burn tethered specters promptly to prevent 100% wipe',
      'Handle Specter of Zenos safely through final knockback',
    ],
    alt: 'During Phase 2, tethered specters spawn around Yotsuyu and fill the Suffering gauge, which wipes the party at 100%. The party burns tethered specters promptly, then handles Specter of Zenos safely alongside Specter of Gosetsu before the scaled Nightbloom.',
    entities: [
      add('yotsuyu', 'Yotsuyu', [0, 0]),
      add('spec-w', 'Specter', [-28, -14], [0, 1]),
      add('spec-e', 'Specter', [28, -14], [0, 1]),
      add('spec-s', 'Specter', [0, 28], [0, 1]),
      add('zenos', 'Zenos', [0, -24], [2, 2]),
      add('gosetsu', 'Gosetsu', [0, -10], [2, 2]),
    ],
    frames: [baseStaging, addSpread, zenosFrame],
    effects: [
      { kind: 'tether', from: 'spec-w', to: 'yotsuyu', tone: 'danger', steps: [0, 1] },
      { kind: 'tether', from: 'spec-e', to: 'yotsuyu', tone: 'danger', steps: [0, 1] },
      { kind: 'tether', from: 'spec-s', to: 'yotsuyu', tone: 'danger', steps: [0, 1] },
      { kind: 'marker', marker: 'target', on: 'spec-w', steps: [1, 1] },
      { kind: 'knockback', at: 'zenos', r: 22, tone: 'warn', steps: [2, 2], resolve: 2 },
    ],
    keyStep: 1,
    note: 'Wave layout and add count are illustrative. Reaching 100% Suffering wipes the party.',
  }),

  'zashiki-asobi': trialSequence({
    arena,
    captions: [
      'Zashiki-asobi: center fan spawns first, then outer ring',
      'Wait near a late outer fan while the center fan erupts',
      'Enter the cleared center before the outer fans erupt',
    ],
    alt: 'Tsukuyomi spawns a paper fan in the center followed by fans around the outer edge that erupt in appearance order. The party waits beside a late outer fan until the center fan explodes, then moves into the cleared center before the outer fans erupt.',
    entities: [
      boss([0, 0], 0),
      add('fan-c', '1st', [0, 0], [0, 1]),
      ...outerFans.map((pos, i) => add(`fan-${i}`, i === 5 ? 'Late' : 'Fan', pos, [0, 2])),
    ],
    frames: [baseStaging, fanWait, fanCenter],
    effects: [
      { kind: 'circle', at: [0, 0], r: 20, steps: [0, 1], resolve: 1 },
      ...outerFans.map(
        (pos): Effect => ({ kind: 'circle', at: pos, r: 18, steps: [0, 2], resolve: 2 }),
      ),
      { kind: 'arrow', from: [-26, -13], to: [-11, -5], steps: [2, 2] },
    ],
    keyStep: 2,
    note: 'Fan count, sizes and detonation timing are illustrative; move into the center once it clears.',
  }),

  'dark-bright-blade': trialSequence({
    arena,
    captions: [
      'Dark / Bright Blade: cleave covers over half the arena',
      'Follow the visible cleave and move to the safe side',
    ],
    alt: 'Dark Blade or Bright Blade telegraphs a wide cleave covering more than half of the arena. All eight players read the visible cleave and move onto the safe side before impact.',
    entities: [boss([0, 0], 0)],
    frames: [baseStaging, bladeSafe],
    effects: [
      { kind: 'cone', at: 'boss', dir: 90, angle: 210, r: 55, resolve: 1 },
      { kind: 'arrow', from: [8, 12], to: [-16, 4], steps: [1, 1] },
    ],
    keyStep: 1,
    note: 'Safe side shown is illustrative; follow the visible cleave rather than a fixed side.',
  }),

  lunacy: stackOn({
    arena,
    target: 'h1',
    captions: [
      'Lunacy: multi-hit stack marker on a random player',
      'Group on the target and stay stacked for all hits',
    ],
    alt: 'Lunacy places a multi-hit stack marker on one player. All eight players gather tightly on the marked player and remain stacked through the entire stream of hits.',
    note: 'Stay stacked until every hit ends; exact hit count is intentionally left variable-free.',
  }),

  'lead-of-the-underworld': trialSequence({
    arena,
    captions: [
      'Nightfall (gun): Lead of the Underworld line stack',
      'Line up together with the marked player to share damage',
    ],
    alt: 'When Tsukuyomi draws a gun during Nightfall, Lead of the Underworld marks a player with a line stack. All eight players line up along the path with the marked player to split the damage.',
    entities: [boss([0, -10], 180)],
    frames: [lineStackStart, lineStackEnd],
    effects: [
      { kind: 'line', from: 'boss', dir: 180, width: 12, length: 52, tone: 'warn', resolve: 1 },
      { kind: 'marker', marker: 'line-stack', on: 'h1', steps: [0, 1], resolve: 1 },
      { kind: 'arrow', from: [-18, 16], to: [-6, 16], steps: [1, 1] },
      { kind: 'arrow', from: [18, 16], to: [6, 16], steps: [1, 1] },
    ],
    keyStep: 1,
    note: 'Beam width and target role are illustrative.',
  }),

  'steel-of-the-underworld': trialSequence({
    arena,
    captions: [
      'Nightfall (spear): Steel of the Underworld front cone',
      'Everyone moves to Tsukuyomi’s sides or rear',
    ],
    alt: 'When Tsukuyomi draws a spear during Nightfall, Steel of the Underworld telegraphs a wide frontal cone. All eight players, including the main tank, move to Tsukuyomi’s sides or behind her before impact.',
    entities: [boss([0, 0], 0)],
    frames: [baseStaging, steelSafe],
    effects: [
      { kind: 'cone', at: 'boss', dir: 0, angle: 110, r: 46, resolve: 1 },
      { kind: 'arrow', from: [0, -13], to: [-18, 0], steps: [1, 1] },
    ],
    keyStep: 1,
    note: 'Cone angle and reach are illustrative.',
  }),

  'midnight-haze': addsAppear({
    arena,
    bossAt: [0, -34],
    adds: [
      { id: 'haze-w', pos: [[-32, 2], [-22, 2]], label: 'Haze 1' },
      { id: 'haze-e', pos: [[32, 2], [22, 2]], label: 'Haze 2' },
    ],
    moves: {
      t1: [-22, -8],
      t2: [22, -8],
      d1: [-28, 10],
      d2: [-16, 10],
      d3: [16, 10],
      d4: [28, 10],
      h1: [-8, 18],
      h2: [8, 18],
    },
    extra: [
      { kind: 'arrow', from: [-28, 2], to: [-12, 2], steps: [0, 1] },
      { kind: 'arrow', from: [28, 2], to: [12, 2], steps: [0, 1] },
    ],
    captions: [
      'Midnight Haze: two adds spawn on opposite sides',
      'Destroy both adds before they meet and cast To Ashes',
    ],
    alt: 'Two Midnight Haze adds spawn on opposite sides of the arena and move toward each other. The party switches targets to destroy both adds before they converge and cast To Ashes.',
    note: 'Spawn positions and split are illustrative; exact To Ashes damage is unconfirmed.',
  }),

  'lunar-halo': trialSequence({
    arena,
    captions: [
      'Lunar Halo: Moonlight orbs telegraph donut AoEs',
      'Move inside an orb’s safe inner circle before impact',
    ],
    alt: 'Moonlight orbs spawn during Selenomancy and telegraph donut-shaped AoEs. Players step inside an orb’s safe center circle while continuing to manage their lunar floor stacks.',
    entities: [boss([0, 0], 0), add('halo', 'Halo', haloCenter)],
    frames: [baseStaging, haloSafe],
    effects: [
      { kind: 'donut', at: 'halo', inner: 14, outer: 58, resolve: 1 },
      { kind: 'circle', at: 'halo', r: 13.5, tone: 'safe', steps: [1, 1] },
      { kind: 'arrow', from: [12, 16], to: [-4, 10], steps: [1, 1] },
    ],
    keyStep: 1,
    note: 'Single orb shown for clarity; orb count, placement and radius are illustrative.',
  }),

  'torment-unto-death': frontalCone({
    arena,
    angle: 90,
    r: 40,
    tankbuster: true,
    captions: [
      'Torment Unto Death: frontal cone tankbuster on MT',
      'MT mitigates and faces away; others stay behind',
    ],
    alt: 'Tsukuyomi aims Torment Unto Death, a heavy frontal cone tankbuster, at the main tank. The main tank mitigates and points Tsukuyomi away from the party while all other players stay behind or to the sides.',
    note: schematic,
  }),

  nightbloom: raidwide({
    arena,
    caption: 'Nightbloom: heavy raidwide transition (scaled in P2)',
    alt: 'Nightbloom deals heavy raidwide magical damage at the end of Phase 1 and again after Phase 2, scaled by the Suffering gauge. Stay grouped for mitigation and healing.',
  }),

  'dance-of-the-dead': raidwide({
    arena,
    caption: 'Dance of the Dead: heavy raidwide enters final phase',
    alt: 'Dance of the Dead strikes the entire party with heavy magical damage as Tsukuyomi enters the final phase. Stay grouped for mitigation and healing.',
  }),

  reprimand: raidwide({
    arena,
    caption: 'Reprimand: mitigate and heal raidwide magic damage',
    alt: 'Reprimand hits the whole party with unavoidable magical damage. Stay in healing range so healers can recover the group.',
  }),

  'antitwilight-perilune': raidwide({
    arena,
    caption: 'Antitwilight / Perilune: raidwide clears lunar floor',
    alt: 'Antitwilight or Perilune deals raidwide magical damage and clears the Selenomancy split-arena floor effect. Stay grouped for healing.',
    note: 'Shown as a floor-clearing raidwide; Extreme color-matching rules are not assumed for Normal.',
  }),
});
