import {
  FULL_PARTY,
  cluster,
  players,
  raidwide,
  ring,
  soakTowers,
  staging,
} from '../../diagram/templates';
import type { DiagramDef, Effect, Vec } from '../../diagram/types';
import { edensGateDescentMoveset } from '../movesets/edens-gate-descent';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const arena = { shape: 'square' as const, edge: 'deadly' as const };

const guide: Guide = {
  dutyId: 'edens-gate-descent',
  difficulty: 'normal',
  encounters: [
    {
      id: 'voidwalker',
      name: 'Voidwalker',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Voidwalker fights on an open floating platform where falling kills. The encounter introduces Doomvoid AoEs with moving Nyx, The Hand of Erebos knockbacks, five-puddle Punishing Ray soaks, and Spell-in-Waiting delayed spells that overlap with later mechanics.',
      mechanics: [
        {
          id: 'empty-hate',
          name: 'Empty Hate (The Hand of Erebos)',
          tell: 'The Hand of Erebos manifests on the east or west edge with a purple tether from Voidwalker and directional push arrows.',
          categories: ['knockback', 'arena', 'adds', 'tether'],
          severity: 'lethal',
          summary: true,
          action: 'Stand close to The Hand of Erebos—or use knockback immunity—so the push lands safely inside the open platform edges.',
          consequence: 'Being pushed off the unguarded edge kills you immediately (you can be raised after a short delay).',
          details: [
            'The floating sky platform has no protective walls; watch all edges throughout the encounter.',
            'Role knockback immunities such as Arm’s Length or Surecast negate the displacement.',
          ],
          uncertain: 'Exact Normal platform dimensions and shape (rectangular vs. circular/square in community write-ups) remain unverified.',
        },
        {
          id: 'empty-hate-nyx',
          name: 'Empty Hate with Nyx Waves',
          tell: 'The Hand of Erebos prepares Empty Hate while untargetable Nyx demons are crossing the arena in parallel lanes.',
          categories: ['knockback', 'adds', 'line', 'arena'],
          severity: 'lethal',
          summary: true,
          action: 'Align near the hand in a clear lane between Nyx paths—or use knockback immunity in a safe gap—so the push avoids both Nyx and the edge.',
          consequence: 'Being pushed through a Nyx lane deals damage and applies a stacking contact penalty, or being mispositioned throws you off the edge.',
          details: [
            'Check which horizontal lanes are clear before the push resolves so the knockback path stays between moving Nyx.',
          ],
        },
        {
          id: 'empty-hate-punishing-ray',
          name: 'Empty Hate into Punishing Ray',
          tell: 'Empty Hate knockback resolves immediately before five Punishing Ray meteor puddles drop across the platform.',
          categories: ['knockback', 'tower', 'arena'],
          severity: 'lethal',
          summary: true,
          action: 'Survive the Empty Hate knockback onto the platform, then immediately step into one of the five puddles and hold it until impact.',
          consequence: 'Failing the knockback kills you off the edge; leaving any puddle unsoaked hits the party with raidwide damage and a penalty debuff.',
          roles: {
            healer: 'Stabilize players who take Bleeding damage after soaking the five puddles.',
          },
        },
        {
          id: 'punishing-ray',
          name: 'Punishing Ray',
          tell: 'Five glowing circular meteor puddles appear across the arena floor.',
          categories: ['tower', 'puddle', 'debuff'],
          severity: 'high',
          summary: true,
          action: 'Put at least one player inside each of the five puddles and stay until they resolve.',
          consequence: 'Any empty puddle triggers party-wide damage and a penalty debuff; soaking inflicts damage and Bleeding on the soaker.',
          roles: {
            healer: 'Heal through the Bleeding damage-over-time on players who soaked puddles.',
          },
          uncertain: 'Exact Normal sub-action log name and the localized penalty debuff name for unsoaked puddles are unverified.',
        },
        {
          id: 'doomvoid-guillotine',
          name: 'Doomvoid Guillotine & Nyx',
          tell: 'Voidwalker telegraphs a wide straight line through its front and back, then spawns a row of untargetable Nyx facing alternating sides.',
          categories: ['line', 'adds', 'debuff'],
          severity: 'high',
          summary: true,
          action: 'Step off the boss’s front-back line first, then weave into open gaps between the alternating Nyx moving outward.',
          consequence: 'Standing in the line or colliding with a Nyx deals damage and applies a stacking contact penalty.',
          details: [
            'Gamer Escape documents a row of seven alternating-direction Nyx spawning along the Guillotine line in Normal.',
          ],
          uncertain: 'Exact localized status name and action log name for Nyx contact are not confirmed across sources.',
        },
        {
          id: 'doomvoid-slicer',
          name: 'Doomvoid Slicer & Inward Nyx',
          tell: 'Voidwalker casts a massive donut AoE covering the outer arena while untargetable Nyx spawn at the cardinal sides.',
          categories: ['donut', 'adds', 'debuff'],
          severity: 'high',
          summary: true,
          action: 'Move tightly underneath Voidwalker to dodge the donut, then step clear of the Nyx flying inward from the four sides.',
          consequence: 'The donut hits everyone outside the safe center; colliding with an inward Nyx deals damage and applies a stacking contact penalty.',
        },
        {
          id: 'delayed-shadoweye-slicer',
          name: 'Delayed Shadoweye + Doomvoid Slicer',
          tell: 'A Shadoweye gaze marker stored by Spell-in-Waiting counts down on a player while Voidwalker casts Doomvoid Slicer.',
          categories: ['gaze', 'donut', 'debuff'],
          severity: 'high',
          summary: true,
          action: 'Move inside the Doomvoid Slicer safe center while turning away from the Shadoweye-marked player as the gaze countdown ends, then dodge the Nyx.',
          consequence: 'Facing the Shadoweye target when the countdown expires petrifies you, leaving you unable to dodge follow-up Nyx.',
          details: [
            'Shadoweye targets a party member rather than the boss; look away from that player’s position when the timer hits zero.',
          ],
          uncertain: 'Exact Normal status name (Petrification vs. Stone Curse) requires verification.',
        },
        {
          id: 'spell-in-waiting-simultaneous',
          name: 'Spell-in-Waiting: Simultaneous Fire + Stack',
          tell: 'Spell-in-Waiting delays four Dark Fire III spread markers and an Unholy Darkness stack marker whose countdowns finish together.',
          categories: ['debuff', 'spread', 'stack'],
          severity: 'high',
          summary: true,
          action: 'Check your countdown timers; when Dark Fire III and Unholy Darkness expire together, fire-marked players spread away while unmarked players share the stack.',
          consequence: 'Bringing a Dark Fire III circle into the stack or overlapping spreads can kill multiple players.',
          details: [
            'Spell-in-Waiting stores targeted spells on countdown timers rather than resolving them when Voidwalker finishes casting.',
          ],
        },
        {
          id: 'spell-in-waiting-sequential',
          name: 'Spell-in-Waiting: Delayed Stack then Spread',
          tell: 'In the later pairing after the soak tutorial, delayed Unholy Darkness expires before the separate Dark Fire III countdowns.',
          categories: ['debuff', 'stack', 'spread'],
          severity: 'high',
          summary: true,
          action: 'Stack together for Unholy Darkness first, then immediately spread the four marked Dark Fire III circles apart before their timer expires.',
          consequence: 'Spreading too early weakens the stack; failing to separate after the stack causes overlapping Dark Fire III hits.',
        },
        {
          id: 'dark-fire-unholy-darkness',
          name: 'Dark Fire III & Unholy Darkness',
          tell: 'Four players receive circular Dark Fire III spread markers, or one player receives an Unholy Darkness stack marker.',
          categories: ['spread', 'stack'],
          severity: 'high',
          summary: true,
          action: 'Spread out so Dark Fire III circles do not overlap; stack together on the Unholy Darkness marker to share damage.',
          consequence: 'Overlapping Dark Fire III circles or taking Unholy Darkness alone deals heavy damage.',
          details: [
            'When cast without Spell-in-Waiting, these resolve immediately; when delayed, wait for the countdown timer before positioning.',
          ],
        },
        {
          id: 'shadowflame',
          name: 'Shadowflame',
          tell: 'Voidwalker casts Shadowflame on both the main tank and off-tank at the same time.',
          categories: ['tankbuster'],
          severity: 'moderate',
          summary: true,
          action: 'Both tanks mitigate the simultaneous tankbuster hits; healers restore both tanks.',
          roles: {
            tank: 'Both main tank and off-tank use defensive mitigation for the simultaneous hits.',
            healer: 'Heal both tanks before and after Shadowflame.',
          },
        },
        {
          id: 'entropy',
          name: 'Entropy',
          tell: 'Voidwalker casts Entropy across the entire platform.',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: true,
          action: 'Mitigate and stay grouped for AoE healing.',
          roles: {
            healer: 'Shield or heal the party through unavoidable raidwide magic damage.',
          },
        },
      ],
      phases: [
        {
          id: 'opening-introductions',
          name: 'Opening & Core Mechanics',
          order: 'variable',
          sequence: [
            { mechanic: 'doomvoid-guillotine' },
            { mechanic: 'doomvoid-slicer' },
            { mechanic: 'shadowflame' },
            { mechanic: 'entropy' },
            { mechanic: 'dark-fire-unholy-darkness' },
            { mechanic: 'punishing-ray' },
            { mechanic: 'empty-hate' },
          ],
        },
        {
          id: 'spell-in-waiting-overlaps',
          name: 'Spell-in-Waiting & Hand Overlaps',
          order: 'variable',
          sequence: [
            { mechanic: 'delayed-shadoweye-slicer' },
            { mechanic: 'empty-hate-punishing-ray' },
            { mechanic: 'empty-hate-nyx' },
            { mechanic: 'spell-in-waiting-sequential' },
            { mechanic: 'spell-in-waiting-simultaneous' },
          ],
        },
        {
          id: 'late-repeat',
          name: 'Late-Fight Repeat Block',
          order: 'variable',
          sequence: [
            {
              note: 'Log-derived Normal timeline repeats a late overlap block; exact late timings and any distinct Normal hard enrage are not established.',
            },
            { mechanic: 'entropy' },
            { mechanic: 'shadowflame' },
            { mechanic: 'empty-hate-nyx' },
            { mechanic: 'spell-in-waiting-simultaneous' },
          ],
        },
      ],
    },
  ],
  sources: edensGateDescentMoveset.sources,
  validation: {
    status: 'approved', reviewedBy: 'Ranniery',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: '2026-12-06',
    notes:
      'Pre-card moveset inventory independently audited by Astri before writing cards. No synced or current-patch gameplay verification; exact Normal arena shape/dimensions, localized status names for Nyx contact, gaze and unsoaked puddles, and late-fight repeat timings remain open.',
  },
};

// All positions, radii and timings are schematic representations rather than measured footage.
const pairPos = (stepsPerMember: Vec[][]) =>
  Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, stepsPerMember[i]!]));

const ehStart: Vec[] = [
  [-30, -18], [-30, 18], [-34, -8], [-34, 8],
  [-24, -14], [-24, 14], [-22, -4], [-22, 4],
];
const ehLand: Vec[] = ehStart.map(([x, y]) => [x + 38, y]);
const emptyHate: DiagramDef = {
  arena,
  steps: [
    { caption: 'Empty Hate: purple tether from Voidwalker to Hand', duration: 2000 },
    { caption: 'Stand near the hand to land safely on the platform', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'hand', pos: [-46, 0], label: 'Hand', size: 4.2 },
    ...players(FULL_PARTY, pairPos(FULL_PARTY.map((_, i) => [ehStart[i]!, ehLand[i]!]))),
  ],
  effects: [
    { kind: 'tether', from: 'boss', to: 'hand', tone: 'poison', steps: [0, 1] },
    { kind: 'knockback', at: 'hand', r: 14, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [-32, -16], to: [6, -16], steps: [0, 1] },
    { kind: 'arrow', from: [-32, 0], to: [6, 0], steps: [0, 1] },
    { kind: 'arrow', from: [-32, 16], to: [6, 16], steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'The Hand of Erebos spawns at an outer edge tethered to Voidwalker and pushes everyone across the open platform. Stand close to the hand or use knockback immunity so you are not knocked off.',
  note: 'Platform shape and knockback distance schematic; hand spawns east or west.',
};

const ehNyxLoose: Vec[] = [
  [-12, -20], [-12, 16], [-20, -12], [-20, 12],
  [10, -18], [10, 18], [18, -8], [18, 8],
];
const ehNyxAlign: Vec[] = [
  [-32, -16], [-32, 16], [-24, -20], [-24, 20],
  [-22, -12], [-22, 12], [-34, -22], [-34, 22],
];
const ehNyxLand: Vec[] = ehNyxAlign.map(([x, y]) => [x + 42, y]);
const emptyHateNyx: DiagramDef = {
  arena,
  steps: [
    { caption: 'Empty Hate overlaps with moving Nyx lanes', duration: 1900 },
    { caption: 'Line up near the hand inside clear gaps between Nyx', duration: 2200 },
    { caption: 'Push crosses safely clear of Nyx and open edges', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -14], facing: 180 },
    { kind: 'add', id: 'hand', pos: [-46, 0], label: 'Hand', size: 4.2 },
    { kind: 'add', id: 'nyx1', pos: [[36, -32], [0, -32], [-36, -32]], label: 'Nyx', size: 3.2 },
    { kind: 'add', id: 'nyx2', pos: [[-36, 0], [0, 0], [36, 0]], label: 'Nyx', size: 3.2 },
    { kind: 'add', id: 'nyx3', pos: [[36, 32], [0, 32], [-36, 32]], label: 'Nyx', size: 3.2 },
    ...players(FULL_PARTY, pairPos(FULL_PARTY.map((_, i) => [ehNyxLoose[i]!, ehNyxAlign[i]!, ehNyxLand[i]!]))),
  ],
  effects: [
    { kind: 'tether', from: 'boss', to: 'hand', tone: 'poison', steps: [0, 2] },
    { kind: 'knockback', at: 'hand', r: 13, tone: 'warn', resolve: 2, steps: [0, 2] },
    { kind: 'line', from: [46, -32], dir: 270, width: 10, length: 92, tone: 'danger', resolve: 2, steps: [0, 2] },
    { kind: 'line', from: [-46, 0], dir: 90, width: 10, length: 92, tone: 'danger', resolve: 2, steps: [0, 2] },
    { kind: 'line', from: [46, 32], dir: 270, width: 10, length: 92, tone: 'danger', resolve: 2, steps: [0, 2] },
    { kind: 'arrow', from: [-30, -16], to: [12, -16], steps: [1, 2] },
    { kind: 'arrow', from: [-30, 16], to: [12, 16], steps: [1, 2] },
  ],
  keyStep: 2,
  alt: 'Empty Hate resolves while Nyx travel across the arena. Position near the hand in open gaps between Nyx lanes—or use knockback immunity in a safe lane—so the push avoids both Nyx and the edge.',
  note: 'Nyx lane count, spacing and platform proportions are schematic.',
};

const ehRayTowers: Vec[] = [[-20, -24], [22, -24], [0, 4], [-20, 28], [22, 28]];
const ehRayStart: Vec[] = [
  [-30, -18], [-30, 18], [-34, -8], [-34, 8],
  [-24, -14], [-24, 14], [-22, -4], [-22, 4],
];
const ehRayPush: Vec[] = ehRayStart.map(([x, y]) => [x + 36, y]);
const ehRaySoak: Vec[] = [
  [0, -24],      // t1 clear
  [22, -24],     // t2 tower 1
  [-20, -24],    // h1 tower 0
  [0, 4],        // h2 tower 2
  [-20, 28],     // d1 tower 3
  [22, 28],      // d2 tower 4
  [-8, 16],      // d3 clear
  [10, 16],      // d4 clear
];
const emptyHatePunishingRay: DiagramDef = {
  arena,
  steps: [
    { caption: 'Empty Hate prepares before Punishing Ray drops', duration: 1900 },
    { caption: 'Resolve knockback onto the platform as towers appear', duration: 2200 },
    { caption: 'Five players take and hold the five puddles to impact', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -12], facing: 180 },
    { kind: 'add', id: 'hand', pos: [-46, 0], label: 'Hand', size: 4.2, steps: [0, 1] },
    ...players(FULL_PARTY, pairPos(FULL_PARTY.map((_, i) => [ehRayStart[i]!, ehRayPush[i]!, ehRaySoak[i]!]))),
  ],
  effects: [
    { kind: 'tether', from: 'boss', to: 'hand', tone: 'poison', steps: [0, 1] },
    { kind: 'knockback', at: 'hand', r: 13, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [-30, 0], to: [10, 0], steps: [0, 1] },
    ...ehRayTowers.map((at): Effect => ({ kind: 'tower', at, r: 6.5, tone: 'warn', resolve: 2, steps: [1, 2] })),
  ],
  keyStep: 2,
  alt: 'Empty Hate pushes the party across the platform right before five Punishing Ray puddles resolve. Survive the push first, then put one player inside each of the five puddles until impact.',
  note: 'Tower layout and knockback distance are illustrative.',
};

const punishingRay = soakTowers({
  arena,
  bossAt: [0, -34],
  towers: [
    { at: [-26, -24], r: 6.5 },
    { at: [26, -24], r: 6.5 },
    { at: [0, 8], r: 6.5 },
    { at: [-24, 28], r: 6.5 },
    { at: [24, 28], r: 6.5 },
  ],
  assign: { h1: 0, t2: 1, h2: 2, d1: 3, d2: 4 },
  captions: [
    'Punishing Ray: five meteor puddles appear on the floor',
    'Put one player in each puddle and hold until impact',
  ],
  alt: 'Punishing Ray places five glowing puddles across the arena in Normal. At least one player stands inside each puddle until impact while healers heal the resulting Bleeding.',
  note: 'Five Normal puddles shown; exact positions illustrative.',
});

const guilStart = staging(FULL_PARTY);
const guilFlank: Vec[] = [
  [-22, -16], [22, -16], [-26, -4], [26, 4],
  [-22, 16], [22, 16], [-32, 24], [32, -24],
];
const guilSafe: Vec[] = [
  [-24, -8],   // t1 west safe gap (west lanes at -22, 8, 36)
  [24, -22],   // t2 east safe gap (east lanes at -36, -8, 22)
  [-34, -8],   // h1 west safe gap
  [34, -22],   // h2 east safe gap
  [-24, 22],   // d1 west safe gap
  [24, 8],     // d2 east safe gap
  [-34, 22],   // d3 west safe gap
  [34, 8],     // d4 east safe gap
];
const doomvoidGuillotine: DiagramDef = {
  arena,
  steps: [
    { caption: 'Doomvoid Guillotine: wide line through front and back', duration: 1900 },
    { caption: 'Step off the center line; alternating Nyx spawn', duration: 2200 },
    { caption: 'Stand in open gaps as Nyx sweep outward to sides', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'nyx1', pos: [[0, -36], [0, -36], [38, -36]], label: 'Nyx', size: 3, steps: [1, 2] },
    { kind: 'add', id: 'nyx2', pos: [[0, -22], [0, -22], [-38, -22]], size: 3, steps: [1, 2] },
    { kind: 'add', id: 'nyx3', pos: [[0, -8], [0, -8], [38, -8]], size: 3, steps: [1, 2] },
    { kind: 'add', id: 'nyx4', pos: [[0, 8], [0, 8], [-38, 8]], size: 3, steps: [1, 2] },
    { kind: 'add', id: 'nyx5', pos: [[0, 22], [0, 22], [38, 22]], size: 3, steps: [1, 2] },
    { kind: 'add', id: 'nyx6', pos: [[0, 36], [0, 36], [-38, 36]], size: 3, steps: [1, 2] },
    ...players(FULL_PARTY, pairPos(FULL_PARTY.map((m, i) => [guilStart[m.id]!, guilFlank[i]!, guilSafe[i]!]))),
  ],
  effects: [
    { kind: 'line', from: [0, -50], dir: 180, width: 18, length: 100, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'line', from: [0, -36], dir: 90, width: 7, length: 50, tone: 'danger', resolve: 2, steps: [1, 2] },
    { kind: 'line', from: [0, -22], dir: 270, width: 7, length: 50, tone: 'danger', resolve: 2, steps: [1, 2] },
    { kind: 'line', from: [0, -8], dir: 90, width: 7, length: 50, tone: 'danger', resolve: 2, steps: [1, 2] },
    { kind: 'line', from: [0, 8], dir: 270, width: 7, length: 50, tone: 'danger', resolve: 2, steps: [1, 2] },
    { kind: 'line', from: [0, 22], dir: 90, width: 7, length: 50, tone: 'danger', resolve: 2, steps: [1, 2] },
    { kind: 'line', from: [0, 36], dir: 270, width: 7, length: 50, tone: 'danger', resolve: 2, steps: [1, 2] },
  ],
  keyStep: 2,
  alt: 'Doomvoid Guillotine fires a wide straight line through Voidwalker’s front and back, then spawns alternating Nyx that sweep outward to each side. Step off the line first, then stand in open gaps between the moving Nyx.',
  note: 'Six alternating lanes drawn schematically; Normal spawns seven Nyx along the line.',
};

const slicerOuter = ring(8, 28, 22.5);
const slicerInner = ring(8, 10, 22.5);
const slicerDiags: Vec[] = [
  [-14, -14], [14, -14], [-14, 14], [14, 14],
  [-24, -24], [24, -24], [-24, 24], [24, 24],
];
const doomvoidSlicer: DiagramDef = {
  arena,
  steps: [
    { caption: 'Doomvoid Slicer: outer donut telegraph appears', duration: 1900 },
    { caption: 'Move inside the boss ring; Nyx appear on four sides', duration: 2200 },
    { caption: 'Step off cardinal axes as Nyx converge inward', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'nyxN', pos: [[0, -46], [0, -46], [0, -8]], label: 'Nyx', size: 3.2, steps: [1, 2] },
    { kind: 'add', id: 'nyxS', pos: [[0, 46], [0, 46], [0, 8]], size: 3.2, steps: [1, 2] },
    { kind: 'add', id: 'nyxE', pos: [[46, 0], [46, 0], [8, 0]], size: 3.2, steps: [1, 2] },
    { kind: 'add', id: 'nyxW', pos: [[-46, 0], [-46, 0], [-8, 0]], size: 3.2, steps: [1, 2] },
    ...players(FULL_PARTY, pairPos(FULL_PARTY.map((_, i) => [slicerOuter[i]!, slicerInner[i]!, slicerDiags[i]!]))),
  ],
  effects: [
    { kind: 'donut', at: 'boss', inner: 15, outer: 72, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'line', from: [0, -48], dir: 180, width: 8, length: 48, tone: 'danger', resolve: 2, steps: [1, 2] },
    { kind: 'line', from: [0, 48], dir: 0, width: 8, length: 48, tone: 'danger', resolve: 2, steps: [1, 2] },
    { kind: 'line', from: [48, 0], dir: 270, width: 8, length: 48, tone: 'danger', resolve: 2, steps: [1, 2] },
    { kind: 'line', from: [-48, 0], dir: 90, width: 8, length: 48, tone: 'danger', resolve: 2, steps: [1, 2] },
  ],
  keyStep: 2,
  alt: 'Doomvoid Slicer covers the outer platform in a donut while Nyx fly inward from four sides. Move tightly inside the boss hitbox for the donut, then sidestep onto diagonals to clear the inward Nyx.',
  note: 'Donut radius and inward Nyx lanes are schematic.',
};

const eyeSlicerStart = ring(8, 28, 22.5);
const eyeSlicerIn: Vec[] = [
  [-10, -5],  // t1
  [10, -5],   // t2
  [0, -11],   // h1 (Shadoweye target)
  [0, 12],    // h2
  [-11, 4],   // d1
  [11, 4],    // d2
  [-7, 10],   // d3
  [7, 10],    // d4
];
const delayedShadoweyeSlicer: DiagramDef = {
  arena,
  steps: [
    { caption: 'Delayed Shadoweye counts down during Doomvoid Slicer', duration: 1900 },
    { caption: 'Stack inside the donut while looking away from gaze', duration: 2400 },
    { caption: 'Step onto diagonals as inward Nyx converge', duration: 2200 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'nyxN', pos: [[0, -46], [0, -46], [0, -8]], label: 'Nyx', size: 3.2, steps: [1, 2] },
    { kind: 'add', id: 'nyxS', pos: [[0, 46], [0, 46], [0, 8]], size: 3.2, steps: [1, 2] },
    { kind: 'add', id: 'nyxE', pos: [[46, 0], [46, 0], [8, 0]], size: 3.2, steps: [1, 2] },
    { kind: 'add', id: 'nyxW', pos: [[-46, 0], [-46, 0], [-8, 0]], size: 3.2, steps: [1, 2] },
    ...players(FULL_PARTY, pairPos(FULL_PARTY.map((_, i) => [eyeSlicerStart[i]!, eyeSlicerIn[i]!, slicerDiags[i]!]))),
  ],
  effects: [
    { kind: 'donut', at: 'boss', inner: 16, outer: 72, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'marker', marker: 'gaze', on: 'h1', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [-10, -5], to: [-18, -2], steps: [1, 1] },
    { kind: 'arrow', from: [10, -5], to: [18, -2], steps: [1, 1] },
    { kind: 'arrow', from: [0, 12], to: [0, 20], steps: [1, 1] },
    { kind: 'arrow', from: [-7, 10], to: [-12, 18], steps: [1, 1] },
    { kind: 'arrow', from: [7, 10], to: [12, 18], steps: [1, 1] },
    { kind: 'line', from: [0, -48], dir: 180, width: 8, length: 48, tone: 'danger', resolve: 2, steps: [1, 2] },
    { kind: 'line', from: [0, 48], dir: 0, width: 8, length: 48, tone: 'danger', resolve: 2, steps: [1, 2] },
    { kind: 'line', from: [48, 0], dir: 270, width: 8, length: 48, tone: 'danger', resolve: 2, steps: [1, 2] },
    { kind: 'line', from: [-48, 0], dir: 90, width: 8, length: 48, tone: 'danger', resolve: 2, steps: [1, 2] },
  ],
  keyStep: 1,
  alt: 'A delayed Shadoweye gaze resolves during Doomvoid Slicer. Move inside the donut safe circle while facing away from the gaze-marked player, then step clear of the inward Nyx.',
  note: 'Shadoweye target (H1) is illustrative; look away from whichever player holds the eye.',
};

const simStart = staging(FULL_PARTY);
const simStack = cluster(4, [0, 16], 3.5);
const simSpread: Vec[] = [[-34, -24], [34, -24], [-34, 24], [34, 24]];
const spellInWaitingSimultaneous: DiagramDef = {
  arena,
  steps: [
    { caption: 'Spell-in-Waiting: fire spreads and stack count down', duration: 1900 },
    { caption: 'Fire holders spread out; unmarked four share stack', duration: 2200 },
    { caption: 'Spreads and stack resolve together without overlap', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -6], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [simStart.t1!, simStack[0]!, simStack[0]!],
      t2: [simStart.t2!, simStack[1]!, simStack[1]!],
      h1: [simStart.h1!, simStack[2]!, simStack[2]!],
      h2: [simStart.h2!, simStack[3]!, simStack[3]!],
      d1: [simStart.d1!, simSpread[0]!, simSpread[0]!],
      d2: [simStart.d2!, simSpread[1]!, simSpread[1]!],
      d3: [simStart.d3!, simSpread[2]!, simSpread[2]!],
      d4: [simStart.d4!, simSpread[3]!, simSpread[3]!],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'stack', on: 'h1', r: 8, resolve: 2, steps: [0, 2] },
    ...(['d1', 'd2', 'd3', 'd4'] as const).map(
      (id): Effect => ({ kind: 'marker', marker: 'spread', on: id, r: 10, resolve: 2, steps: [0, 2] }),
    ),
    { kind: 'arrow', from: [-14, -8], to: [-28, -20], steps: [1, 1] },
    { kind: 'arrow', from: [14, -8], to: [28, -20], steps: [1, 1] },
    { kind: 'arrow', from: [-14, 18], to: [-28, 23], steps: [1, 1] },
    { kind: 'arrow', from: [14, 18], to: [28, 23], steps: [1, 1] },
  ],
  keyStep: 2,
  alt: 'When delayed Dark Fire III spreads and Unholy Darkness stack finish at the same time, the four fire-marked players spread away while the four unmarked players share the stack.',
  note: 'Role selection for spreads and stack is random; example assignment shown.',
};

const seqStart = staging(FULL_PARTY);
const seqStack = cluster(8, [0, 16], 4.5);
const spellInWaitingSequential: DiagramDef = {
  arena,
  steps: [
    { caption: 'Delayed stack timer ends before delayed fire timers', duration: 1900 },
    { caption: 'Group up first to share Unholy Darkness stack', duration: 2200 },
    { caption: 'Spread marked Dark Fire III players before second hit', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -6], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [seqStart.t1!, seqStack[0]!, [0, -22]],
      t2: [seqStart.t2!, seqStack[1]!, [0, 8]],
      h1: [seqStart.h1!, [0, 16], [-10, 16]],
      h2: [seqStart.h2!, seqStack[3]!, [10, 16]],
      d1: [seqStart.d1!, seqStack[4]!, simSpread[0]!],
      d2: [seqStart.d2!, seqStack[5]!, simSpread[1]!],
      d3: [seqStart.d3!, seqStack[6]!, simSpread[2]!],
      d4: [seqStart.d4!, seqStack[7]!, simSpread[3]!],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'stack', on: 'h1', r: 8, resolve: 1, steps: [0, 1] },
    ...(['d1', 'd2', 'd3', 'd4'] as const).map(
      (id): Effect => ({ kind: 'marker', marker: 'spread', on: id, r: 10, resolve: 2, steps: [0, 2] }),
    ),
    { kind: 'arrow', from: [-8, 10], to: [-26, -16], steps: [2, 2] },
    { kind: 'arrow', from: [8, 10], to: [26, -16], steps: [2, 2] },
    { kind: 'arrow', from: [-8, 18], to: [-26, 23], steps: [2, 2] },
    { kind: 'arrow', from: [8, 18], to: [26, 23], steps: [2, 2] },
  ],
  keyStep: 2,
  alt: 'When Unholy Darkness expires before Dark Fire III, the whole party stacks for Unholy Darkness first, then the four fire-marked players spread apart before their delayed circles detonate.',
  note: 'Role selection is random; example assignment shown.',
};

const coreStart = staging(FULL_PARTY);
const coreStack = cluster(8, [0, 16], 4.5);
const darkFireUnholyDarkness: DiagramDef = {
  arena,
  steps: [
    { caption: 'Watch for Dark Fire III spreads or Unholy Darkness stack', duration: 1900 },
    { caption: 'Dark Fire III: four marked players spread apart', duration: 2300 },
    { caption: 'Unholy Darkness: gather tightly on the stack marker', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -6], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [coreStart.t1!, [0, -20], coreStack[0]!],
      t2: [coreStart.t2!, [0, 6], coreStack[1]!],
      h1: [coreStart.h1!, [-10, 16], [0, 16]],
      h2: [coreStart.h2!, [10, 16], coreStack[3]!],
      d1: [coreStart.d1!, simSpread[0]!, coreStack[4]!],
      d2: [coreStart.d2!, simSpread[1]!, coreStack[5]!],
      d3: [coreStart.d3!, simSpread[2]!, coreStack[6]!],
      d4: [coreStart.d4!, simSpread[3]!, coreStack[7]!],
    }),
  ],
  effects: [
    ...(['d1', 'd2', 'd3', 'd4'] as const).map(
      (id): Effect => ({ kind: 'marker', marker: 'spread', on: id, r: 10, resolve: 1, steps: [0, 1] }),
    ),
    { kind: 'marker', marker: 'stack', on: 'h1', r: 8, resolve: 2, steps: [1, 2] },
  ],
  keyStep: 1,
  alt: 'Dark Fire III marks four players to spread apart so their circles do not overlap. Unholy Darkness marks one player to stack with the party to share damage.',
  note: 'Shows both standalone marker responses; random targets illustrative.',
};

const shadowflame: DiagramDef = {
  arena,
  steps: [{ caption: 'Shadowflame: simultaneous tankbuster on both tanks' }],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [-12, -16],
      t2: [12, -16],
      h1: [-20, 14],
      h2: [20, 14],
      d1: [-12, 22],
      d2: [12, 22],
      d3: [-26, 26],
      d4: [26, 26],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 0 },
    { kind: 'marker', marker: 'tankbuster', on: 't2', resolve: 0 },
  ],
  alt: 'Shadowflame strikes both the main tank and off-tank simultaneously. Both tanks mitigate while the rest of the party stays clear.',
  note: 'Platform shape schematic.',
};

const entropy = raidwide({
  arena,
  caption: 'Entropy: mitigate and stay grouped for AoE healing',
  alt: 'Entropy hits the whole platform with unavoidable magic damage. Mitigate and group for healing.',
  note: 'Platform shape schematic.',
});

export const edensGateDescent: Guide = withVisuals(guide, {
  'empty-hate': emptyHate,
  'empty-hate-nyx': emptyHateNyx,
  'empty-hate-punishing-ray': emptyHatePunishingRay,
  'punishing-ray': punishingRay,
  'doomvoid-guillotine': doomvoidGuillotine,
  'doomvoid-slicer': doomvoidSlicer,
  'delayed-shadoweye-slicer': delayedShadoweyeSlicer,
  'spell-in-waiting-simultaneous': spellInWaitingSimultaneous,
  'spell-in-waiting-sequential': spellInWaitingSequential,
  'dark-fire-unholy-darkness': darkFireUnholyDarkness,
  shadowflame,
  entropy,
});
