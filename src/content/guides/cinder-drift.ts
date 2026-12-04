import {
  addsAppear,
  cluster,
  enrage,
  FULL_PARTY,
  raidwide,
  ring,
  spreadOut,
  staging,
  tankbuster,
} from '../../diagram/templates';
import { polar } from '../../diagram/geometry';
import type { DiagramDef, Effect, Vec } from '../../diagram/types';
import { cinderDriftMoveset } from '../movesets/cinder-drift';
import type { Guide } from '../types';
import { add, boss, schematic, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena = { shape: 'circle' } as const;
const baseStaging = staging(FULL_PARTY);
const crackAngles = [0, 45, 90, 135, 180, 225, 270, 315] as const;

const guide: Guide = {
  dutyId: 'cinder-drift',
  difficulty: 'normal',
  sources: cinderDriftMoveset.sources,
  validation: {
    status: 'approved',
    reviewedBy: 'ValerIA',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: cinderDriftMoveset.researchedOn,
    notes:
      'Normal-mode (Lv. 80, Patch 5.2) draft guide built from documentary sources and Astri’s independent 2026-12-04 pre-card moveset audit (no in-game patch verification, raw combat log, or video check). Summary and Detailed coverage remain partial: Homing Lasers (spread cast name), Spike of Flame, Ruby Claw, Negative Aura, Iron Chariot / Lunar Dynamo, and Bradamante are preserved as unconfirmed gaps in the moveset inventory.',
  },
  encounters: [
    {
      id: 'ruby-weapon',
      name: 'Ruby Weapon',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Phase 1 tests clue-based positioning around Flexiclaw cracks (Undermine: step OFF cracks; Liquefaction: stand ON cracks), moving inside Ruby Dynamics before splitting into two stack groups, dodging Helicoclaw and Ravensflight lanes, and finishing before the long Phase 1 Optimized Ultima hard enrage. Reaching Phase 2 sets a mid-fight checkpoint (wipes restart at Phase 2): separate the two Raven’s Image adds without Extreme color debuffs, start near center for Magitek Comet proximity then hide on the far side of a boulder from central Magitek Meteor, catch all four Mark II Magitek Comets only at their final stopped positions, and defeat the boss before the third Meteor Project timer wipes the party.',
      mechanics: [
        {
          id: 'optimized-ultima-enrage',
          name: 'Optimized Ultima (Phase 1 Hard Enrage)',
          categories: ['enrage', 'raidwide'],
          severity: 'lethal',
          summary: true,
          tell: 'After a prolonged Phase 1 fight, Ruby Weapon begins a separate long-cast Optimized Ultima.',
          action: 'Burn Ruby Weapon down before this long Phase 1 cast finishes to trigger the Phase 2 checkpoint.',
          consequence: 'Completing the long Phase 1 Optimized Ultima cast wipes the party.',
          details: [
            'Distinct from the ordinary moderate-to-heavy Optimized Ultima raidwide cast earlier in Phase 1.',
          ],
        },
        {
          id: 'mark-ii-magitek-comet',
          name: 'Mark II Magitek Comet',
          categories: ['tower', 'adds', 'enrage'],
          severity: 'lethal',
          summary: true,
          tell: 'Four circle markers with directional arrows slide across the Phase 2 arena before stopping.',
          action: 'Wait until the markers stop moving, then have one player stand in and hold each final circle while the rest of the party destroys the comets and heals.',
          consequence: 'Missing even one stopped comet lets it impact the arena and wipes the party.',
          roles: {
            tank: 'Each tank catches one stopped comet and holds position until it is destroyed.',
            healer: 'Keep the four comet catchers healed through continuous damage while they are locked in place.',
            dps: 'Two DPS catch the remaining two stopped comets; unpinned DPS burst every comet down immediately.',
          },
          details: [
            'Separate from the stationary Magitek Comet boulder + Magitek Meteor line-of-sight mechanic.',
            'Do not try to intercept a comet while it is still sliding—catch it only at its final stopped position and hold until finished.',
          ],
          uncertain:
            'Transcribed in some guides as Mark II Magitek Meteor; exact Normal debuff name while holding a comet (Atlas vs unnamed) remains unconfirmed.',
        },
        {
          id: 'magitek-comet-meteor',
          name: 'Magitek Comet & Magitek Meteor',
          categories: ['proximity', 'aoe', 'arena'],
          severity: 'lethal',
          summary: true,
          tell: 'Four outer proximity markers drop Magitek Comet boulders, followed by a massive central Magitek Meteor.',
          action: 'Start near the center (if safe) to reduce outer comet proximity damage, then hide on the far side of a fallen boulder relative to the falling central meteor.',
          consequence: 'Standing in line-of-sight of the central Magitek Meteor without boulder cover is lethal.',
          details: [
            'Separate from catching the four moving Mark II Magitek Comets.',
          ],
        },
        {
          id: 'meteor-project-enrage',
          name: 'Meteor Project — Dalamud Impact (Enrage)',
          categories: ['enrage', 'raidwide'],
          severity: 'lethal',
          summary: true,
          tell: 'Meteor Project advances Dalamud’s descent across Phase 2 toward its third and final timer.',
          action: 'Keep DPS uptime high through Outrage and Meteor Stream so the boss dies before the third Meteor Project timer completes.',
          consequence: 'When the third Meteor Project timer finishes, Dalamud crashes down and wipes the party.',
          details: [
            'Distinct from the softer repeated raid-wide pulses during the earlier Meteor Project timers.',
          ],
        },
        {
          id: 'undermine',
          name: 'Undermine',
          categories: ['aoe', 'arena'],
          severity: 'high',
          summary: true,
          tell: 'While claws are embedded from Flexiclaw, Ruby Weapon casts Undermine and the floor cracks glow.',
          action: 'Move OFF the crack lines and stand in the open floor wedges between them.',
          consequence: 'Standing on a crack when Undermine detonates deals heavy damage and adds Vulnerability Up.',
          details: [
            'Direct opposite of Liquefaction—check the cast bar name each time Flexiclaw places cracks.',
          ],
        },
        {
          id: 'liquefaction',
          name: 'Liquefaction',
          categories: ['aoe', 'arena'],
          severity: 'high',
          summary: true,
          tell: 'While claws are embedded from Flexiclaw, Ruby Weapon casts Liquefaction and the floor turns to quicksand.',
          action: 'Stand ON the solid crack lines carved by Flexiclaw until the mechanic resolves.',
          consequence: 'Standing off the cracks in the quicksand inflicts sinking/heavy damage.',
          details: [
            'Direct opposite of Undermine—always read whether the cast says Liquefaction (on cracks) or Undermine (off cracks).',
          ],
          uncertain:
            'Exact Normal-mode failure severity (heavy damage vs instant death / Six Fulms Under) remains unconfirmed.',
        },
        {
          id: 'flexiclaw-ravensclaw',
          name: 'Flexiclaw & Ravensclaw',
          categories: ['aoe', 'arena'],
          severity: 'high',
          summary: true,
          tell: 'Ruby Weapon plunges its claws into the floor (Flexiclaw), carving eight alternating long and short cracks before casting Ravensclaw.',
          action: 'Move out of the circular AoE under the boss and away from the outer ends of all eight cracks, then read Undermine vs Liquefaction before Retract.',
          consequence: 'Getting caught under Ruby Weapon or at a crack tip deals heavy AoE damage.',
          details: [
            'Long cracks reach toward the outer edge along cardinals while short cracks end closer in on intercardinals (or vice versa per orientation); watch the visible endpoints.',
            'Ruby Weapon follows up with Undermine or Liquefaction, then finishes the sequence with Retract.',
          ],
          uncertain:
            'Whether Retract appears as a named cast bar or only as a stance animation in Normal remains unconfirmed.',
        },
        {
          id: 'ruby-dynamics-stacks',
          name: 'Ruby Dynamics & Split Stacks',
          categories: ['donut', 'stack'],
          severity: 'high',
          summary: true,
          tell: 'Ruby Weapon prepares a massive arena-wide Ruby Dynamics donut AoE, followed by two stack markers.',
          action: 'Move directly inside Ruby Weapon’s hitbox for Ruby Dynamics, then split into two stack groups to share each follow-up marker.',
          consequence: 'Standing outside the hitbox takes heavy donut damage; stacking both markers together or leaving one unshared can kill players.',
          roles: {
            healer: 'Top the raid quickly after Ruby Dynamics and heal both split stack groups.',
          },
          uncertain:
            'FFXIV.wtf supports the dual split stacks after Ruby Dynamics; Normal Console Games Wiki does not name this cast, so High-Powered Homing Lasers is not claimed as a definitive Normal cast name.',
        },
        {
          id: 'helicoclaw',
          name: 'Helicoclaw',
          categories: ['aoe'],
          severity: 'high',
          summary: true,
          tell: 'Ruby Weapon hovers and carves radiating spiral claw lines while circle AoEs travel outward along them.',
          action: 'Start in a safe pocket between the radiating lines, wait for the initial blasts to pass outward, then step inward toward the boss.',
          consequence: 'Standing along the traveling circle paths inflicts heavy AoE damage.',
          uncertain:
            'Console Games Wiki spells this mechanic Helioclaw, whereas FFXIV.wtf and community guides spell it Helicoclaw.',
        },
        {
          id: 'ravensflight',
          name: 'Ravensflight',
          categories: ['line'],
          severity: 'high',
          summary: true,
          tell: 'Ruby Weapon leaps to the edge and marks directional dash lanes across the arena floor.',
          action: 'Stand in a lane safe from the initial edge dashes, then step clear of the final dash cutting through the center.',
          consequence: 'Being struck by a dash inflicts heavy damage and Vulnerability Up.',
        },
        {
          id: 'ruby-ray',
          name: 'Ruby Ray',
          categories: ['line'],
          severity: 'high',
          summary: true,
          tell: 'Ruby Weapon turns toward a random player and charges a wide straight-line laser.',
          action: 'Step laterally out of the laser path to the sides or behind Ruby Weapon.',
          consequence: 'Standing in the beam deals heavy linear damage.',
        },
        {
          id: 'negative-personae',
          name: 'Negative Personae (Phase 2 Checkpoint & Adds)',
          categories: ['adds', 'arena'],
          severity: 'high',
          summary: true,
          tell: 'Phase 2 opens with the boss untargetable and two Raven’s Image adds spawning in the simulated Carteneau Flats.',
          action: 'Each tank pulls one Raven’s Image add apart from the other while DPS defeat both adds quickly.',
          consequence: 'Leaving the two Raven’s Image adds close together buffs them.',
          roles: {
            tank: 'Grab one Raven’s Image each and keep them separated on opposite sides.',
            healer: 'Heal tanks and spread DPS during Meteor Stream while adds are active.',
            dps: 'Burn down both adds cleanly while spreading for Meteor Stream.',
          },
          details: [
            'Depleting Phase 1 HP triggers the Oversoul cutscene and sets a mid-fight checkpoint: wiping anywhere in Phase 2 restarts directly at Phase 2.',
            'Unlike Extreme, Normal mode does NOT apply color-matching debuffs (Pall of Rage / Pall of Grief) on the Raven’s Image adds.',
          ],
          uncertain:
            'Whether Phase 2 Normal features an outer fall-off/death wall as in Extreme remains unconfirmed.',
        },
        {
          id: 'meteor-stream',
          name: 'Meteor Stream',
          categories: ['spread'],
          severity: 'high',
          summary: true,
          tell: 'Blue circular AoE spread markers appear on DPS (or random party members) during Phase 2.',
          action: 'Spread apart so marked players do not overlap their circles on allies.',
          consequence: 'Overlapping Meteor Stream markers causes heavy spike damage or deaths.',
        },
        {
          id: 'stamp',
          name: 'Stamp',
          categories: ['tankbuster'],
          severity: 'high',
          summary: true,
          tell: 'Ruby Weapon casts Stamp on the highest-enmity tank.',
          action: 'Main tank mitigates Stamp and healers recover HP afterward.',
          roles: {
            tank: 'Use personal defensive mitigation before Stamp lands.',
            healer: 'Heal the main tank right after Stamp.',
          },
          uncertain:
            'Extreme inflicts Blunt Resistance Down forcing a tank swap; no forced tank-swap debuff is confirmed in Normal.',
        },
        {
          id: 'optimized-ultima',
          name: 'Optimized Ultima',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: true,
          tell: 'Ruby Weapon casts a standard-speed Optimized Ultima in Phase 1.',
          action: 'Stay in healing range and mitigate/heal through the unavoidable raid-wide magic damage.',
          roles: {
            healer: 'Top the party up after the raid-wide hit.',
          },
          details: [
            'This ordinary raidwide is separate from the long-cast Phase 1 Optimized Ultima hard enrage.',
          ],
        },
        {
          id: 'meteor-project-outrage',
          name: 'Meteor Project Raidwides & Outrage',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: true,
          tell: 'Phase 2 triggers repeated Meteor Project pulses and Outrage casts, accelerating alongside Meteor Stream at low HP.',
          action: 'Stay grouped for AoE healing and mitigation while burning the boss down.',
          roles: {
            healer: 'Prepare heavy sustained AoE healing and shields as Outrage repeats near low HP.',
            tank: 'Layer party mitigation during repeated Outrage windows.',
          },
          details: [
            'Soft repeated raid-wide damage pulses from Meteor Project and Outrage are distinct from the third-timer Meteor Project hard wipe.',
          ],
        },
      ],
      phases: [
        {
          id: 'phase-1',
          name: 'Phase 1 — Ruby Weapon',
          order: 'variable',
          sequence: [
            { mechanic: 'optimized-ultima' },
            { mechanic: 'stamp' },
            { mechanic: 'flexiclaw-ravensclaw', note: 'Dodge boss circle and crack tips, then watch the next cast.' },
            { mechanic: 'undermine', note: 'Cracks explode — move OFF the cracks.' },
            { mechanic: 'liquefaction', note: 'Quicksand floor — stand ON the solid cracks.' },
            { mechanic: 'helicoclaw' },
            { mechanic: 'ruby-ray' },
            { mechanic: 'ravensflight' },
            { mechanic: 'ruby-dynamics-stacks', note: 'Inside hitbox first, then split into two stack groups.' },
            { mechanic: 'optimized-ultima-enrage', note: 'Separate long-cast hard enrage if Phase 1 runs too long.' },
          ],
        },
        {
          id: 'phase-2-checkpoint',
          name: 'Phase 2 Transition — Oversoul Checkpoint',
          trigger: 'Phase 1 HP reaches 0%',
          order: 'fixed',
          sequence: [
            {
              note: 'Mid-fight checkpoint: wiping during Phase 2 restarts directly at the start of Phase 2 without repeating Phase 1.',
            },
            {
              mechanic: 'negative-personae',
              note: 'Tanks pull the two Raven’s Image adds apart (no Extreme color debuffs in Normal).',
            },
            { mechanic: 'meteor-stream', note: 'DPS spread while adds are active.' },
          ],
        },
        {
          id: 'phase-2-comets-enrage',
          name: 'Phase 2 — Comets, Outrage & Meteor Project',
          trigger: 'After both Raven’s Image adds are defeated',
          order: 'variable',
          sequence: [
            { mechanic: 'meteor-project-outrage', note: 'Soft repeated raidwide pulses begin as Dalamud descends.' },
            { mechanic: 'magitek-comet-meteor', note: 'Start near center for outer drops, then hide behind a boulder.' },
            { mechanic: 'mark-ii-magitek-comet', note: 'Catch all 4 comets ONLY at their final stopped circles and burn.' },
            { mechanic: 'meteor-stream', note: 'Repeats alongside Outrage near low HP (~20%).' },
            { mechanic: 'meteor-project-enrage', note: 'Kill the boss before the third Meteor Project timer wipes the party.' },
          ],
        },
      ],
    },
  ],
};

// ── Diagrams (full 8-player party in every frame) ──

const crackEffects = (tone: Effect['tone'], resolve?: number): Effect[] =>
  crackAngles.map((dir, i): Effect => ({
    kind: 'line',
    from: [0, 0],
    dir,
    width: 5,
    length: i % 2 === 0 ? 44 : 30,
    tone,
    resolve,
  }));

const flexiTargets: Vec[] = [
  ...([0, 90, 180, 270] as const).map((a) => polar(a, 40)),
  ...([45, 135, 225, 315] as const).map((a) => polar(a, 23)),
];
const flexiSafe: Vec[] = [32, 58, 122, 148, 212, 238, 302, 328].map((a) => polar(a, 37));

const undermineStart = ring(8, 20, 0);
const undermineSafe = ring(8, 30, 22.5);

const liquefactionStart = ring(8, 25, 22.5);
const liquefactionCracks: Vec[] = [
  [0, -20],
  [0, -34],
  [20, 0],
  [34, 0],
  [0, 20],
  [0, 34],
  [-20, 0],
  [-34, 0],
];

const dynamicsInside = ring(8, 8.5, 22.5);
const dynamicsSplit = wholeParty([
  [-24, 6],
  [24, 6],
  [-20, 10],
  [20, 10],
  [-16, 6],
  [16, 6],
  [-20, 14],
  [20, 14],
]);

const helicoAngles = [0, 120, 240] as const;
const helicoOuterSafe = wholeParty([
  [24, -18],
  [30, -12],
  [-6, 32],
  [6, 32],
  [0, 38],
  [-24, -18],
  [-30, -12],
  [-26, -24],
]);
const helicoInnerSafe = wholeParty([
  [12, -8],
  [16, -5],
  [-4, 15],
  [4, 15],
  [0, 21],
  [-12, -8],
  [-16, -5],
  [-10, -14],
]);

const cometBoulderPos = [45, 135, 225, 315].map((a) => polar(a, 24));
const cometCenter = cluster(8, [0, 0], 6);
const cometBehind = wholeParty([
  polar(42, 33),
  polar(312, 33),
  polar(132, 33),
  polar(222, 33),
  polar(48, 37),
  polar(138, 37),
  polar(228, 37),
  polar(318, 37),
]);

const markIiStart: Vec[] = [[0, -14], [14, 0], [0, 14], [-14, 0]];
const markIiEnd: Vec[] = [[0, -32], [32, 0], [0, 32], [-32, 0]];

const visuals: Record<string, DiagramDef> = {
  'optimized-ultima-enrage': enrage({
    arena,
    caption: 'Optimized Ultima (Enrage): kill Ruby Weapon before the long cast finishes',
    alt: 'All eight players are defeated across the arena if the separate long-cast Phase 1 Optimized Ultima enrage completes.',
  }),
  'mark-ii-magitek-comet': trialSequence({
    arena,
    captions: [
      'Mark II Magitek Comet: 4 markers slide along arrows',
      '1 player catches each ONLY at its final stopped circle',
      'Hold position while allies burn comets and heal',
    ],
    entities: [
      boss([0, 0], 0),
      ...markIiStart.map((startPos, i) =>
        add(`m${i + 1}`, 'Comet', [startPos, markIiEnd[i]!, markIiEnd[i]!]),
      ),
    ],
    frames: [
      baseStaging,
      wholeParty([
        markIiEnd[0]!,
        markIiEnd[1]!,
        [-10, -10],
        [10, 10],
        markIiEnd[2]!,
        markIiEnd[3]!,
        [12, -16],
        [-12, 16],
      ]),
      wholeParty([
        markIiEnd[0]!,
        markIiEnd[1]!,
        [-10, -10],
        [10, 10],
        markIiEnd[2]!,
        markIiEnd[3]!,
        [12, -16],
        [-12, 16],
      ]),
    ],
    effects: [
      ...markIiStart.map((from, i): Effect => ({
        kind: 'arrow',
        from,
        to: polar(i * 90, 29),
        tone: 'warn',
        steps: [0, 0],
      })),
      ...markIiStart.map((_, i): Effect => ({
        kind: 'circle',
        at: `m${i + 1}`,
        r: 6,
        tone: 'warn',
        steps: [0, 0],
      })),
      ...markIiEnd.map((at): Effect => ({
        kind: 'tower',
        at,
        r: 7,
        tone: 'warn',
        steps: [1, 2],
        resolve: 2,
      })),
    ],
    keyStep: 1,
    alt: 'Four Mark II Magitek Comet markers slide outward along arrow paths to final stopped positions. Four players—both tanks and two DPS—stand inside the stopped circles and hold them while healers keep them alive and the other DPS destroy the comets before any unsoaked comet wipes the raid.',
    note: `${schematic} Final positions and catcher roles are illustrative; any missed comet wipes the raid.`,
  }),
  'magitek-comet-meteor': trialSequence({
    arena,
    captions: [
      'Magitek Comet: stay near center as outer comets fall',
      'Magitek Meteor: move behind the far side of a boulder',
      'Stay out of central blast line-of-sight until impact',
    ],
    entities: [
      boss([0, 0], 0),
      ...cometBoulderPos.map((pos, i) => add(`c${i + 1}`, 'Comet', pos, [1, 2])),
    ],
    frames: [
      wholeParty(cometCenter),
      wholeParty(cometCenter),
      cometBehind,
    ],
    effects: [
      ...cometBoulderPos.map((at): Effect => ({
        kind: 'circle',
        at,
        r: 14,
        tone: 'warn',
        steps: [0, 1],
        resolve: 1,
      })),
      { kind: 'circle', at: [0, 0], r: 22, tone: 'fire', steps: [1, 2], resolve: 2 },
      ...[0, 90, 180, 270].map((dir): Effect => ({
        kind: 'cone',
        at: [0, 0],
        dir,
        angle: 50,
        r: 48,
        tone: 'danger',
        steps: [1, 2],
        resolve: 2,
      })),
      ...[45, 135, 225, 315].map((a): Effect => ({
        kind: 'circle',
        at: polar(a, 34),
        r: 6,
        tone: 'safe',
        steps: [1, 2],
      })),
    ],
    keyStep: 2,
    alt: 'Four Magitek Comet proximity markers drop boulders around the outer ring while the party groups near the center to soften proximity damage, then everyone hides on the far side of a fallen boulder relative to the central Magitek Meteor to break line-of-sight.',
  }),
  'meteor-project-enrage': enrage({
    arena,
    caption: 'Meteor Project (3rd timer): defeat the boss before Dalamud hits',
    alt: 'Dalamud Impact wipes all eight players across the arena if the boss survives past the third Meteor Project timer.',
  }),
  undermine: trialSequence({
    arena,
    captions: [
      'Undermine: floor cracks glow to explode',
      'Step OFF the cracks and stand between them',
    ],
    frames: [wholeParty(undermineStart), wholeParty(undermineSafe)],
    effects: crackEffects('danger', 1),
    alt: 'Under Undermine, all eight Flexiclaw cracks detonate; the party moves off the glowing crack lines into the open floor spaces between them.',
  }),
  liquefaction: trialSequence({
    arena,
    captions: [
      'Liquefaction: floor turns to sinking quicksand',
      'Stand ON the solid Flexiclaw crack lines',
    ],
    frames: [wholeParty(liquefactionStart), wholeParty(liquefactionCracks)],
    effects: [
      ...crackEffects('safe'),
      ...liquefactionStart.map((_, i): Effect => ({
        kind: 'puddle',
        at: polar(22.5 + 45 * i, 29),
        r: 9,
        tone: 'danger',
        resolve: 1,
      })),
    ],
    alt: 'Under Liquefaction, the arena floor turns to dangerous quicksand; all eight players step onto the solid Flexiclaw crack lines until it ends.',
  }),
  'flexiclaw-ravensclaw': trialSequence({
    arena,
    captions: [
      'Flexiclaw: 8 cracks extend; Ravensclaw marks center & tips',
      'Dodge boss circle & crack tips, then read next cast',
    ],
    frames: [baseStaging, wholeParty(flexiSafe)],
    effects: [
      ...crackEffects('warn'),
      { kind: 'circle', at: [0, 0], r: 11, tone: 'danger', resolve: 1 },
      ...flexiTargets.map((at, i): Effect => ({
        kind: 'circle',
        at,
        r: i < 4 ? 8 : 7,
        tone: 'danger',
        resolve: 1,
      })),
    ],
    alt: 'Ruby Weapon plants its claws to carve eight alternating long and short floor cracks, then triggers Ravensclaw under the boss and at all eight crack tips while players wait in outer spaces between them.',
  }),
  'ruby-dynamics-stacks': trialSequence({
    arena,
    captions: [
      'Ruby Dynamics: huge outer donut AoE',
      'Move inside the boss hitbox, then two stack markers appear',
      'Split into two groups to soak each stack',
    ],
    frames: [baseStaging, wholeParty(dynamicsInside), dynamicsSplit],
    effects: [
      { kind: 'donut', at: 'boss', inner: 13, outer: 55, tone: 'danger', steps: [0, 1], resolve: 1 },
      { kind: 'marker', marker: 'stack', on: 'h1', r: 9, steps: [1, 2], resolve: 2 },
      { kind: 'marker', marker: 'stack', on: 'h2', r: 9, steps: [1, 2], resolve: 2 },
    ],
    keyStep: 2,
    alt: 'All eight players move inside Ruby Weapon’s hitbox to avoid the Ruby Dynamics donut AoE, then split into two four-player groups to share the two follow-up stack markers.',
    note: `${schematic} Post-donut split stacks are supported by FFXIV.wtf; exact stack cast name is unconfirmed on Normal wiki.`,
  }),
  helicoclaw: trialSequence({
    arena,
    captions: [
      'Helicoclaw: stand between radiating claw lines',
      'Wait in outer pockets as inner blasts pass outward',
      'Step inward toward boss as outer blasts explode',
    ],
    frames: [helicoOuterSafe, helicoOuterSafe, helicoInnerSafe],
    effects: [
      ...helicoAngles.map((dir): Effect => ({
        kind: 'line',
        from: [0, 0],
        dir,
        width: 4,
        length: 44,
        tone: 'warn',
      })),
      ...helicoAngles.map((a): Effect => ({
        kind: 'circle',
        at: polar(a, 15),
        r: 10,
        tone: 'danger',
        steps: [0, 1],
        resolve: 1,
      })),
      ...helicoAngles.map((a): Effect => ({
        kind: 'circle',
        at: polar(a, 33),
        r: 11,
        tone: 'danger',
        steps: [1, 2],
        resolve: 2,
      })),
    ],
    keyStep: 2,
    alt: 'Under Helicoclaw (Helioclaw on wiki), players start in safe pockets between the radiating paths as initial blasts travel outward, then step inward toward the boss as the outer rings erupt.',
    note: `${schematic} Path count and spiral curvature are illustrative.`,
  }),
  ravensflight: trialSequence({
    arena,
    captions: [
      'Ravensflight: read edge dash lane telegraphs',
      'Hold center safe lane during initial side dashes',
      'Step into a cleared side lane before final center dash',
    ],
    entities: [boss([[-24, -40], [0, -40], [0, 40]], 180)],
    frames: [
      wholeParty([[-4, -14], [4, -14], [-5, -4], [5, -4], [-4, 6], [4, 6], [-5, 16], [5, 16]]),
      wholeParty([[-4, -14], [4, -14], [-5, -4], [5, -4], [-4, 6], [4, 6], [-5, 16], [5, 16]]),
      wholeParty([[-22, -14], [22, -14], [-24, -4], [24, -4], [-20, 6], [20, 6], [-24, 16], [24, 16]]),
    ],
    effects: [
      { kind: 'line', from: [-24, -46], dir: 180, width: 16, length: 92, tone: 'danger', steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [24, -46], dir: 180, width: 16, length: 92, tone: 'danger', steps: [0, 1], resolve: 1 },
      { kind: 'arrow', from: [-24, -36], to: [-24, 34], tone: 'warn', steps: [0, 0] },
      { kind: 'arrow', from: [24, -36], to: [24, 34], tone: 'warn', steps: [0, 0] },
      { kind: 'line', from: [0, -46], dir: 180, width: 16, length: 92, tone: 'danger', steps: [1, 2], resolve: 2 },
      { kind: 'arrow', from: [0, -36], to: [0, 34], tone: 'warn', steps: [1, 1] },
    ],
    keyStep: 2,
    alt: 'Ruby Weapon dashes along telegraphed lanes across the arena; the party holds a safe central lane during the outer dashes, then steps into a cleared side lane before the final center dash.',
    note: `${schematic} Dash lane count and orientations vary per pattern.`,
  }),
  'ruby-ray': trialSequence({
    arena,
    captions: [
      'Ruby Ray: wide laser targets a random player',
      'Sidestep out of the frontal beam',
    ],
    entities: [boss([0, 0], 180)],
    frames: [
      baseStaging,
      wholeParty([[0, -14], [16, 0], [-20, 8], [20, 8], [-24, 16], [24, 16], [-18, 22], [18, 22]]),
    ],
    effects: [{ kind: 'line', from: 'boss', dir: 180, width: 16, length: 55, tone: 'danger', resolve: 1 }],
    alt: 'Ruby Weapon aims a wide straight-line Ruby Ray laser toward a player while the whole party steps laterally out of its path.',
  }),
  'negative-personae': addsAppear({
    arena,
    bossAt: null,
    adds: [
      { id: 'ri1', pos: [[-12, 0], [-30, -10]], label: "Raven's Image" },
      { id: 'ri2', pos: [[12, 0], [30, -10]], label: "Raven's Image" },
    ],
    moves: {
      t1: [-30, -22],
      t2: [30, -22],
      d1: [-22, -6],
      d2: [-22, 2],
      d3: [22, -6],
      d4: [22, 2],
      h1: [-8, 16],
      h2: [8, 16],
    },
    captions: [
      'Negative Personae: two Raven’s Image adds spawn',
      'Tanks pull adds apart; DPS burn them down',
    ],
    alt: 'At the Phase 2 checkpoint, two Raven’s Image adds spawn while the boss is untargetable; each tank pulls one add to opposite sides while healers stay centered and DPS burn them down.',
    note: 'Phase 2 checkpoint: wiping here restarts at Phase 2. Extreme color debuffs do not apply in Normal.',
  }),
  'meteor-stream': spreadOut({
    arena,
    targets: ['d1', 'd2', 'd3', 'd4'],
    r: 9,
    captions: [
      'Meteor Stream: spread markers target players',
      'Spread apart so circles do not overlap',
    ],
    alt: 'Four players receive blue Meteor Stream spread markers and fan out around the arena so AoE circles do not overlap allies.',
  }),
  stamp: tankbuster({
    arena,
    caption: 'Stamp: heavy single-target tankbuster on the main tank',
    alt: 'Ruby Weapon hits the main tank with Stamp while the off-tank and rest of the party remain clear.',
  }),
  'optimized-ultima': raidwide({
    arena,
    caption: 'Optimized Ultima: unavoidable Phase 1 raid-wide magic damage',
    alt: 'Unavoidable Phase 1 Optimized Ultima raid-wide damage hits the full party; stay grouped for healing and mitigation.',
  }),
  'meteor-project-outrage': raidwide({
    arena,
    caption: 'Meteor Project & Outrage: heal through Phase 2 raid-wides',
    alt: 'Repeated Phase 2 raid-wide pulses from Meteor Project and Outrage hit the party; stay in healing range while burning the boss down.',
  }),
};

export const cinderDrift: Guide = withVisuals(guide, visuals);
