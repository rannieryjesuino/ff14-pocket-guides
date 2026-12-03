import { raidwide, ring, staging, tankbuster, FULL_PARTY } from '../../diagram/templates';
import type { Effect, Vec } from '../../diagram/types';
import { add, boss, schematic, trialSequence, wholeParty } from './arr-trial-visuals';
import { hellsKierMoveset } from '../movesets/hells-kier';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const phase1Arena = { shape: 'circle' } as const;
const ringArena = { shape: 'circle', edge: 'deadly' } as const;

const centerPit: Effect = { kind: 'circle', at: [0, 0], r: 11, tone: 'danger', steps: [0, 2] };
const centerPit2: Effect = { kind: 'circle', at: [0, 0], r: 11, tone: 'danger', steps: [0, 1] };
const centerPit1: Effect = { kind: 'circle', at: [0, 0], r: 11, tone: 'danger', steps: [0, 0] };

const baseStaging = staging(FULL_PARTY);
const ringOuter = wholeParty(ring(8, 30, 15));
const ringInner = wholeParty(ring(8, 19, 15));
const ringAfterKb = wholeParty(ring(8, 36, 15));

const outerPlumes: { id: string; pos: Vec }[] = [
  { id: 'plume-nw', pos: [-25, -23] },
  { id: 'plume-ne', pos: [25, -23] },
  { id: 'plume-sw', pos: [-25, 23] },
  { id: 'plume-se', pos: [25, 23] },
];

const dancePads: { id: string; pos: Vec; orbFrom: Vec; arrowTo: Vec }[] = [
  { id: 'orb-n', pos: [0, -24], orbFrom: [0, -44], arrowTo: [0, -33] },
  { id: 'orb-e', pos: [24, 0], orbFrom: [44, 0], arrowTo: [33, 0] },
  { id: 'orb-s', pos: [0, 24], orbFrom: [0, 44], arrowTo: [0, 33] },
  { id: 'orb-w', pos: [-24, 0], orbFrom: [-44, 0], arrowTo: [-33, 0] },
];

const guide: Guide = {
  dutyId: 'hells-kier',
  difficulty: 'normal',
  sources: hellsKierMoveset.sources,
  validation: {
    status: 'approved',
    reviewedBy: 'ValerIA',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: hellsKierMoveset.researchedOn,
    notes:
      "Normal-mode (Lv. 70, Patch 4.4) guide built from Console Games Wiki, FFXIV.wtf, and Akurosia Normal duty action data after ValerIA's independent pre-card audit (no video, raw combat log, or in-game check). Coverage is partial: Mesmerizing Melody (action record only), Rout, unconfirmed opening player AoE timing, Burns, Ashes to Ashes, Suppuration, and Vulnerability Up remain open gaps in the moveset inventory.",
  },
  encounters: [
    {
      id: 'suzaku',
      name: 'Suzaku',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Group and burn tethered Scarlet Ladies near the center, then destroy the central plume to create safety while keeping corpses out of outer blasts. During the intermission, stand in floor pads and face the arrows as orbs arrive. In Phase 2, stay out of the central hole and off the outer edge: start near the inner ring for Ruthless Refrain, keep behind Suzaku during Phantom Flurry, sidestep Well of Flame, move into just-cleared runes during Phoenix Says, and soak each Incandescent Interlude tower with one player while Rekindle spreads stay clear.',
      mechanics: [
        {
          id: 'ruthless-refrain',
          name: 'Ruthless Refrain',
          categories: ['knockback', 'arena'],
          severity: 'lethal',
          summary: true,
          tell: 'Suzaku casts Ruthless Refrain on the Phase 2 ring platform with a lethal center hole and open outer edge.',
          action: 'Stand close to the inner ring without stepping into the hole so the outward knockback keeps you on the platform.',
          consequence: 'Stepping into the central hole or being pushed off the outer edge kills the player.',
          details: [
            'Position by the inner lip rather than relying on blanket knockback-immunity assumptions.',
          ],
        },
        {
          id: 'eternal-flame-adds',
          name: 'Eternal Flame & Scarlet Ladies',
          categories: ['adds', 'tether', 'aoe'],
          severity: 'high',
          summary: true,
          tell: 'Eternal Flame revives four tethered Scarlet Ladies, followed by plumes (Phoenix Down) spawning around the arena.',
          action: 'Group and burn the Scarlet Ladies centrally, then destroy the central plume to open a safe spot and keep corpses clear of outer plume blasts.',
          consequence: 'Scarlet Lady corpses caught inside plume explosions can revive, prolonging the add phase.',
          details: [
            'In Normal mode, focus down the central plume together rather than assigning individual outer plumes.',
          ],
          roles: {
            tank: 'Help group the revived Scarlet Ladies near the center so corpses stay clear of outer plume blasts.',
            dps: 'Bring tethered Scarlet Ladies to the center for AoE damage, then switch immediately to break the central plume.',
            healer: 'Heal tether damage and assist in breaking the central plume once the adds fall.',
          },
          uncertain:
            'Exact Normal tether DoT (Burns) and surviving-add detonation (Ashes to Ashes / Suppuration) rules remain unconfirmed.',
        },
        {
          id: 'scarlet-melody',
          name: 'Scarlet Melody (Dance Intermission)',
          categories: ['arena', 'raidwide'],
          severity: 'high',
          summary: true,
          tell: 'Suzaku becomes untargetable and directional arrow pads appear as orbs travel inward toward them.',
          action: 'Stand inside a pad and face the arrow direction as each orb arrives; missed orbs empower Scarlet Fever.',
          consequence: 'Each missed orb increases the damage of the Scarlet Fever transition raidwide.',
          details: [
            'Turn your character inside the pad to match the arrow direction rather than running across rings.',
          ],
          roles: {
            healer: 'Mitigate and heal the party through Scarlet Fever when the pad sequence finishes.',
          },
        },
        {
          id: 'phantom-flurry',
          name: 'Phantom Flurry',
          categories: ['tankbuster', 'cleave'],
          severity: 'high',
          summary: true,
          tell: 'Suzaku delivers rapid repeated strikes to the main tank, ending in a wide frontal follow-up.',
          action: 'Main tank mitigates and faces Suzaku away; everyone else stays behind her until the frontal follow-up finishes.',
          consequence: 'Heavy multi-hit damage threatens an unmitigated tank, and players in front are hit by the follow-up.',
          details: [
            'No mandatory tank swap is required in Normal mode.',
          ],
          roles: {
            tank: 'Mitigate heavily and keep Suzaku aimed away from the group through the frontal follow-up; no mandatory swap in Normal.',
            healer: 'Focus-heal the main tank across the repeated strikes and follow-up.',
            dps: 'Stay behind Suzaku until the frontal follow-up resolves.',
          },
        },
        {
          id: 'phoenix-says',
          name: 'Phoenix Says (Floor Runes Sequence)',
          categories: ['arena', 'aoe'],
          severity: 'high',
          summary: true,
          tell: 'Colored floor runes around the Phase 2 ring light up in order before erupting in that same sequence.',
          action: 'Read the activation order, wait on a later rune, and step into a just-cleared rune as soon as it finishes erupting.',
          consequence: 'Standing on an erupting floor quadrant deals heavy damage.',
          details: [
            'Stay clear of the central hole and outer edge while shifting between quadrants.',
          ],
        },
        {
          id: 'incandescent-interlude',
          name: 'Incandescent Interlude & Rekindle',
          categories: ['tower', 'spread'],
          severity: 'high',
          summary: true,
          tell: 'Meteor towers appear around the ring at the same time Rekindle spread markers target players.',
          action: 'Put one player into each tower while players with Rekindle spread apart without clipping allies or towers.',
          consequence: 'Unsoaked towers or overlapping Rekindle circles cause heavy raid damage.',
          details: [
            'Normal wiki documents Incandescent Interlude towers resolving alongside Rekindle spreads in Phase 2.',
          ],
          uncertain:
            'Any separate opening-phase player AoE timing distinct from Phase 2 Incandescent Interlude + Rekindle remains unconfirmed.',
        },
        {
          id: 'well-of-flame',
          name: 'Well of Flame',
          categories: ['line'],
          severity: 'high',
          summary: true,
          tell: 'Suzaku telegraphs a wide column AoE across the Phase 2 ring platform.',
          action: 'Sidestep out of the wide column before it resolves, staying clear of the center hole and outer edge.',
        },
        {
          id: 'fleeting-summer',
          name: 'Fleeting Summer',
          categories: ['cone'],
          severity: 'high',
          summary: true,
          tell: 'Suzaku telegraphs a wide conal AoE toward a direction.',
          action: 'Step out of the cone before it resolves.',
          details: [
            'Console Games Wiki conflates this cone with Endless Summer; the Normal action record names it Fleeting Summer.',
          ],
        },
        {
          id: 'cremate',
          name: 'Cremate',
          categories: ['tankbuster'],
          severity: 'high',
          summary: true,
          tell: 'Suzaku casts Cremate on the main tank during Phase 1.',
          action: 'Mitigate the single-target tankbuster on the main tank and heal through it.',
          roles: {
            tank: 'Use personal mitigation for Cremate.',
            healer: 'Keep the main tank topped up before and after the strike.',
          },
        },
        {
          id: 'screams-of-the-damned',
          name: 'Screams of the Damned',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: true,
          tell: 'Suzaku casts an unavoidable Phase 1 raidwide.',
          action: 'Stay within healing range, mitigate, and heal the party through the damage.',
          roles: {
            healer: 'Mitigate and recover party HP after Screams of the Damned.',
          },
        },
        {
          id: 'southron-star',
          name: 'Southron Star',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: true,
          tell: 'Suzaku casts an unavoidable Phase 2 raidwide on the ring platform.',
          action: 'Stay on the ring within healing range while mitigating and recovering party HP.',
          roles: {
            healer: 'Mitigate and recover party HP after Southron Star.',
          },
        },
      ],
      phases: [
        {
          id: 'phase-1',
          name: 'Phase 1 — Opening & Scarlet Ladies',
          order: 'variable',
          sequence: [
            { mechanic: 'screams-of-the-damned' },
            { mechanic: 'cremate' },
            { mechanic: 'fleeting-summer' },
            { mechanic: 'eternal-flame-adds', note: 'Group Scarlet Ladies centrally, then destroy the central plume.' },
            {
              note: 'Rout, unconfirmed opening player AoE timing, Burns, Ashes to Ashes, and Suppuration remain open gaps pending Normal confirmation.',
            },
          ],
        },
        {
          id: 'intermission',
          name: 'Intermission — Scarlet Melody',
          trigger: 'Suzaku becomes untargetable and directional pads appear',
          order: 'fixed',
          sequence: [
            { mechanic: 'scarlet-melody', note: 'Face pad arrows as orbs arrive, then heal through Scarlet Fever.' },
          ],
        },
        {
          id: 'phase-2',
          name: 'Phase 2 — Ring Platform',
          trigger: 'Arena floor transforms with a lethal center hole and open outer edge',
          order: 'variable',
          sequence: [
            { mechanic: 'southron-star' },
            { mechanic: 'phantom-flurry', note: 'Face away from the party through the frontal follow-up; no mandatory swap.' },
            { mechanic: 'well-of-flame', note: 'Wide column AoE across the ring.' },
            { mechanic: 'ruthless-refrain', note: 'Start near the inner ring without stepping into the hole.' },
            { mechanic: 'phoenix-says', note: 'Read floor rune order and step into just-cleared tiles.' },
            { mechanic: 'incandescent-interlude', note: 'One player per tower while Rekindle spreads stay clear.' },
            {
              note: 'Mesmerizing Melody (inward action in Normal duty data without confirmed Normal walkthrough interpretation) and Vulnerability Up triggers remain open gaps.',
            },
          ],
        },
      ],
    },
  ],
};

export const hellsKier = withVisuals(guide, {
  'ruthless-refrain': trialSequence({
    arena: ringArena,
    captions: [
      'Ruthless Refrain: knockback on ring with center hole',
      'Move close to the inner lip without entering the hole',
      'Outward push lands safely inside the outer drop-off',
    ],
    alt: 'On the Phase 2 ring platform with a lethal central hole and open outer edge, the party moves near the inner lip so Ruthless Refrain pushes everyone outward without knocking anyone off.',
    entities: [boss([0, -24], 180)],
    frames: [ringOuter, ringInner, ringAfterKb],
    effects: [
      centerPit,
      { kind: 'knockback', at: [0, 0], r: 34, tone: 'warn', resolve: 2, steps: [0, 2] },
      { kind: 'arrow', from: ringOuter.t1!, to: ringInner.t1!, steps: [1, 1] },
      { kind: 'arrow', from: ringOuter.h1!, to: ringInner.h1!, steps: [1, 1] },
      { kind: 'arrow', from: ringOuter.d2!, to: ringInner.d2!, steps: [1, 1] },
    ],
    keyStep: 1,
    note: 'Knockback distance is illustrative. Center red circle marks the lethal pit.',
  }),

  'eternal-flame-adds': trialSequence({
    arena: phase1Arena,
    captions: [
      'Eternal Flame: pull tethered Scarlet Ladies to center',
      'Phoenix Down: break central plume; keep corpses clear',
      'Stand in cleared center as outer plumes resolve',
    ],
    alt: 'Players group and defeat the four tethered Scarlet Ladies near the center, then destroy the central plume during Phoenix Down so the party stands safely in the middle while outer plume explosions miss the corpses.',
    entities: [
      boss([0, -36], 180),
      add('lady-1', 'Lady', [[-14, -10], [-6, -5], [-6, -5]], [0, 1]),
      add('lady-2', 'Lady', [[14, -10], [6, -5], [6, -5]], [0, 1]),
      add('lady-3', 'Lady', [[-14, 10], [-6, 5], [-6, 5]], [0, 1]),
      add('lady-4', 'Lady', [[14, 10], [6, 5], [6, 5]], [0, 1]),
      add('plume-c', 'Center Plume', [0, 0], [1, 1]),
      ...outerPlumes.map((p) => add(p.id, 'Plume', p.pos, [1, 2])),
    ],
    frames: [
      {
        t1: [0, -18],
        t2: [12, -16],
        h1: [-18, 22],
        h2: [18, 22],
        d1: [-22, -14],
        d2: [22, -14],
        d3: [-22, 14],
        d4: [22, 14],
      },
      {
        t1: [-4, -10],
        t2: [4, -10],
        h1: [-8, 8],
        h2: [8, 8],
        d1: [-10, -2],
        d2: [10, -2],
        d3: [-4, 10],
        d4: [4, 10],
      },
      {
        t1: [-4, -8],
        t2: [4, -8],
        h1: [-7, 6],
        h2: [7, 6],
        d1: [-8, -1],
        d2: [8, -1],
        d3: [-3, 8],
        d4: [3, 8],
      },
    ],
    effects: [
      { kind: 'tether', from: 'lady-1', to: 'd1', tone: 'danger', steps: [0, 0] },
      { kind: 'tether', from: 'lady-2', to: 'd2', tone: 'danger', steps: [0, 0] },
      { kind: 'tether', from: 'lady-3', to: 'd3', tone: 'danger', steps: [0, 0] },
      { kind: 'tether', from: 'lady-4', to: 'd4', tone: 'danger', steps: [0, 0] },
      { kind: 'marker', marker: 'target', on: 'plume-c', steps: [1, 1] },
      { kind: 'circle', at: [0, 0], r: 14, tone: 'safe', steps: [2, 2] },
      ...outerPlumes.map(
        (p): Effect => ({ kind: 'circle', at: p.pos, r: 19, tone: 'danger', steps: [1, 2], resolve: 2 }),
      ),
    ],
    keyStep: 2,
    note: 'Plume count and blast radii are illustrative; corpses inside blasts can revive.',
  }),

  'scarlet-melody': trialSequence({
    arena: phase1Arena,
    captions: [
      'Scarlet Melody: orbs travel toward directional pads',
      'Stand in pads facing each arrow; heal Scarlet Fever',
    ],
    alt: 'Orbs move inward toward directional floor pads. Players stand in the pads and face the arrow direction as each orb arrives, then heal through Scarlet Fever.',
    entities: [
      ...dancePads.map((p) => add(p.id, 'Orb', [p.orbFrom, p.pos])),
    ],
    frames: [
      wholeParty(ring(8, 16, 20)),
      {
        t1: [-4, -24],
        t2: [4, -24],
        h1: [24, -4],
        h2: [24, 4],
        d1: [-4, 24],
        d2: [4, 24],
        d3: [-24, -4],
        d4: [-24, 4],
      },
    ],
    effects: [
      ...dancePads.map((p): Effect => ({ kind: 'circle', at: p.pos, r: 9, tone: 'warn', steps: [0, 1] })),
      ...dancePads.map((p): Effect => ({ kind: 'arrow', from: p.pos, to: p.arrowTo, steps: [0, 1] })),
      { kind: 'raidwide', tone: 'danger', resolve: 1, steps: [1, 1] },
    ],
    keyStep: 1,
    note: 'Pad count and arrow directions are illustrative; face the arrow inside the pad.',
  }),

  'phantom-flurry': trialSequence({
    arena: ringArena,
    captions: [
      'Phantom Flurry: repeated strikes on the main tank',
      'Face Suzaku away; party stays behind through follow-up',
    ],
    alt: 'Suzaku channels repeated strikes on the main tank followed by a frontal cleave. The main tank mitigates and faces her away while everyone else stays behind her and clear of the central pit.',
    entities: [boss([0, -20], 0)],
    frames: [
      {
        t1: [0, -34],
        t2: [18, -22],
        h1: [-20, -18],
        h2: [22, -4],
        d1: [-22, -4],
        d2: [-18, 12],
        d3: [18, 12],
        d4: [0, 22],
      },
      {
        t1: [0, -34],
        t2: [18, -8],
        h1: [-22, 6],
        h2: [22, 6],
        d1: [-18, -8],
        d2: [-14, 18],
        d3: [14, 18],
        d4: [0, 24],
      },
    ],
    effects: [
      centerPit2,
      { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 1, steps: [0, 1] },
      { kind: 'cone', at: 'boss', dir: 0, angle: 150, r: 34, resolve: 1, steps: [0, 1] },
    ],
    keyStep: 1,
    note: 'Frontal follow-up arc is illustrative; no mandatory tank swap in Normal.',
  }),

  'phoenix-says': trialSequence({
    arena: ringArena,
    captions: [
      'Phoenix Says: floor runes light up in order (NE then SE)',
      'Wait on a later rune while the first rune erupts',
      'Step into the just-cleared rune before the next erupts',
    ],
    alt: 'Floor runes light up sequentially around the Phase 2 ring. Players wait on a later quadrant while the first erupts, then move immediately onto the just-cleared quadrant.',
    entities: [boss([0, -24], 180)],
    frames: [
      {
        t1: [16, 16],
        t2: [24, 10],
        h1: [12, 24],
        h2: [28, 18],
        d1: [20, 20],
        d2: [18, 28],
        d3: [30, 10],
        d4: [10, 30],
      },
      {
        t1: [16, 16],
        t2: [24, 10],
        h1: [12, 24],
        h2: [28, 18],
        d1: [20, 20],
        d2: [18, 28],
        d3: [30, 10],
        d4: [10, 30],
      },
      {
        t1: [16, -16],
        t2: [24, -10],
        h1: [12, -24],
        h2: [28, -18],
        d1: [20, -20],
        d2: [18, -28],
        d3: [30, -10],
        d4: [10, -30],
      },
    ],
    effects: [
      centerPit,
      { kind: 'cone', at: [0, 0], dir: 45, angle: 90, r: 49, tone: 'fire', steps: [0, 1], resolve: 1 },
      { kind: 'cone', at: [0, 0], dir: 135, angle: 90, r: 49, tone: 'danger', steps: [1, 2], resolve: 2 },
      { kind: 'arrow', from: [22, 16], to: [22, -14], steps: [2, 2] },
    ],
    keyStep: 2,
    note: 'Two-rune excerpt is illustrative; read the full activation order each time.',
  }),

  'incandescent-interlude': trialSequence({
    arena: ringArena,
    captions: [
      'Incandescent Interlude: 4 towers + Rekindle spreads',
      'One player soaks each tower; Rekindle spreads stay clear',
    ],
    alt: 'Four meteor towers spawn around the ring while Rekindle spread circles mark players. Four players step into one tower each while marked players spread into open spots without overlapping towers or allies.',
    entities: [boss([0, -20], 180)],
    frames: [
      ringInner,
      {
        t1: [0, -28],
        t2: [28, 0],
        h1: [0, 28],
        h2: [-28, 0],
        d1: [-25, -25],
        d2: [25, -25],
        d3: [25, 25],
        d4: [-25, 25],
      },
    ],
    effects: [
      centerPit2,
      { kind: 'tower', at: [0, -28], r: 6, resolve: 1 },
      { kind: 'tower', at: [28, 0], r: 6, resolve: 1 },
      { kind: 'tower', at: [0, 28], r: 6, resolve: 1 },
      { kind: 'tower', at: [-28, 0], r: 6, resolve: 1 },
      { kind: 'marker', marker: 'spread', on: 'd1', r: 8, resolve: 1 },
      { kind: 'marker', marker: 'spread', on: 'd2', r: 8, resolve: 1 },
      { kind: 'marker', marker: 'spread', on: 'd3', r: 8, resolve: 1 },
      { kind: 'marker', marker: 'spread', on: 'd4', r: 8, resolve: 1 },
    ],
    keyStep: 1,
    note: 'Role split and tower coordinates are illustrative; any four players can soak.',
  }),

  'well-of-flame': trialSequence({
    arena: ringArena,
    captions: [
      'Well of Flame: wide column AoE across the ring',
      'Sidestep out of the column; mind the pit and edge',
    ],
    alt: 'Suzaku telegraphs a wide column AoE across the Phase 2 ring platform. Players sidestep out of the column to either side while staying clear of the central pit and outer edge.',
    entities: [boss([0, -22], 180)],
    frames: [
      {
        t1: [0, -34],
        t2: [8, 22],
        h1: [-6, 28],
        h2: [6, 30],
        d1: [-22, 10],
        d2: [22, 10],
        d3: [-8, 20],
        d4: [0, 34],
      },
      {
        t1: [-24, -22],
        t2: [24, 20],
        h1: [-24, 22],
        h2: [26, 12],
        d1: [-28, 6],
        d2: [28, 0],
        d3: [-26, -8],
        d4: [22, -22],
      },
    ],
    effects: [
      centerPit2,
      { kind: 'line', from: [0, -24], dir: 180, width: 20, length: 76, resolve: 1 },
      { kind: 'arrow', from: [-6, 28], to: [-22, 22], steps: [1, 1] },
      { kind: 'arrow', from: [8, 22], to: [22, 20], steps: [1, 1] },
    ],
    keyStep: 1,
    note: 'Column width and orientation are illustrative.',
  }),

  'fleeting-summer': trialSequence({
    arena: phase1Arena,
    captions: [
      'Fleeting Summer: wide conal AoE from Suzaku',
      'Step out of the cone before it resolves',
    ],
    alt: 'Suzaku telegraphs a wide Fleeting Summer cone. Players in front of the cone step to the flanks or behind her before it resolves.',
    entities: [boss([0, 0], 180)],
    frames: [
      baseStaging,
      {
        t1: [0, -16],
        t2: [16, -12],
        h1: [-22, -6],
        h2: [22, -6],
        d1: [-18, -14],
        d2: [18, -2],
        d3: [-24, 4],
        d4: [24, 4],
      },
    ],
    effects: [
      { kind: 'cone', at: 'boss', dir: 180, angle: 90, r: 46, resolve: 1 },
      { kind: 'arrow', from: baseStaging.d1!, to: [-18, -12], steps: [1, 1] },
      { kind: 'arrow', from: baseStaging.h2!, to: [22, -6], steps: [1, 1] },
    ],
    keyStep: 1,
    note: schematic,
  }),

  cremate: tankbuster({
    arena: phase1Arena,
    caption: 'Cremate: mitigate and heal the tankbuster on the main tank',
    alt: 'Suzaku casts Cremate on the main tank. Mitigate the single-target tankbuster and heal the main tank.',
  }),

  'screams-of-the-damned': raidwide({
    arena: phase1Arena,
    caption: 'Screams of the Damned: heal through Phase 1 raidwide',
    alt: 'Screams of the Damned deals unavoidable Phase 1 raidwide damage. Stay grouped for heals and mitigation.',
  }),

  'southron-star': trialSequence({
    arena: ringArena,
    captions: ['Southron Star: heal through Phase 2 raidwide on the ring'],
    alt: 'Southron Star deals unavoidable Phase 2 raidwide damage while players fight on the ring platform around the central pit.',
    entities: [boss([0, -20], 180)],
    frames: [wholeParty(ring(8, 26, 15))],
    effects: [
      centerPit1,
      { kind: 'raidwide', tone: 'danger', resolve: 0, steps: [0, 0] },
    ],
    keyStep: 0,
    note: 'Center red circle marks the lethal Phase 2 pit.',
  }),
});
