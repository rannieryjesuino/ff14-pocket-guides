import { addsAppear, raidwide, ring, stackOn, staging, tankbuster, FULL_PARTY } from '../../diagram/templates';
import type { Effect, Vec } from '../../diagram/types';
import { add, boss, schematic, trialSequence, wholeParty } from './arr-trial-visuals';
import { emanationMoveset } from '../movesets/emanation';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const platform = { shape: 'circle', edge: 'deadly' } as const;

const crossDirs = [0, 90, 180, 270] as const;
const crossFrom = (on: string): Effect[] =>
  crossDirs.map((dir) => ({ kind: 'line', from: on, dir, width: 8, length: 75, resolve: 1 }));

const baseStaging = staging(FULL_PARTY);
const embraceSpots = wholeParty(ring(8, 15, 0, [0, 4]));
const denialOuter = wholeParty(ring(8, 30, 15));
const denialInner = wholeParty(ring(8, 12, 15));
const denialAfter = wholeParty(ring(8, 32, 15));

const vrilOrbs: { id: string; pos: Vec }[] = [
  { id: 'orb-nw', pos: [-24, -10] },
  { id: 'orb-ne', pos: [24, -10] },
  { id: 'orb-sw', pos: [-18, 22] },
  { id: 'orb-se', pos: [18, 22] },
];

const guide: Guide = {
  dutyId: 'emanation',
  difficulty: 'normal',
  sources: emanationMoveset.sources,
  validation: {
    status: 'approved',
    reviewedBy: 'ValerIA',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: emanationMoveset.researchedOn,
    notes:
      'Normal-mode (Lv. 67) guide built from documentary sources and an independent pre-card audit by Codex and ValerIA (no video, raw combat log, or in-game verification). Coverage is partial: Tail Slap, Chanchala, Blissful Arrow, Blissful Spear, and Jagadishwari remain unconfirmed gaps in the moveset inventory.',
  },
  encounters: [
    {
      id: 'lakshmi',
      name: 'Lakshmi',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Focus one opening Dreaming Kshatriya at a time because Stotram heals them. Hold one Vril charge from glowing blue orbs, activate Vril on the visual cues for Alluring Embrace and Divine Denial, and move close to the center for Divine Denial so the push stays on the platform.',
      mechanics: [
        {
          id: 'alluring-embrace',
          name: 'Alluring Embrace',
          categories: ['raidwide', 'debuff'],
          severity: 'lethal',
          summary: true,
          tell: 'Lakshmi becomes untargetable and moves away before the kiss cutscene.',
          action: 'Activate your Vril duty action before the kiss starts the cutscene.',
          consequence: 'Unprotected players die when Alluring Embrace resolves.',
          details: [
            'Use the visual cue (Lakshmi going untargetable and pulling away) rather than counting a fixed buff timer, as sources disagree on Vril duration.',
            'Console Games Wiki describes Alluring Embrace occurring once in Normal mode.',
          ],
        },
        {
          id: 'divine-denial',
          name: 'Divine Denial',
          categories: ['knockback', 'raidwide', 'arena'],
          severity: 'lethal',
          summary: true,
          tell: 'After Alluring Embrace, Lakshmi moves to the center and the entire platform glows.',
          action: 'Move close to the center and activate Vril before the hit resolves.',
          consequence: 'Heavy magical damage and an outward knockback that can send players off the open platform edge.',
          details: [
            'Vril still allows outward displacement; standing near the edge can still knock you off the platform even with Vril active.',
            'Thonky notes that standard knockback immunities do not prevent this push.',
          ],
          roles: {
            healer: 'Top off the party for the magical raidwide damage after the knockback.',
          },
        },
        {
          id: 'vril',
          name: 'Vril (Duty Action)',
          categories: ['arena', 'debuff'],
          severity: 'high',
          summary: true,
          tell: 'Glowing blue Vril orbs appear around the platform, including around Stotram.',
          action: 'Walk through one orb when empty to hold a single charge; stay clear of orbs while already charged.',
          consequence: 'Walking into an orb while full consumes it without granting extra charges, potentially leaving an ally without Vril.',
          details: [
            'Normal mode holds one Vril charge at a time. Keep it ready for Alluring Embrace and Divine Denial.',
            'Sources differ on active Vril buff duration; activate by the visual cues instead of pre-popping early.',
          ],
        },
        {
          id: 'alluring-arm',
          name: 'Alluring Arm',
          categories: ['spread', 'line', 'puddle'],
          severity: 'high',
          summary: true,
          tell: 'Two players receive cross markers (Hand of Grace) and two receive circle markers (Hand of Beauty) together.',
          action: 'Marked players separate toward the edges without overlapping and hold still so unmarked players can find open floor.',
          details: [
            'Cross-marked players should avoid aiming their lines through circle-marked players or the party center.',
            'Circle-marked players drop expanding puddles; step away once they land.',
          ],
        },
        {
          id: 'path-of-light',
          name: 'The Path of Light',
          categories: ['cone'],
          severity: 'high',
          summary: true,
          tell: 'After the cutscene, a spinning blue marker appears on the player second in enmity.',
          action: 'Move to an open side away from the party while Lakshmi turns to fire a wide magical cone.',
          consequence: 'Aiming the cone across the group hits allies with wide magical AoE damage.',
          roles: {
            tank: 'Off-tank should hold second enmity and take the marker to an open flank.',
            healer: 'If you are second in enmity and get the blue marker, move to an open side away from the party.',
            dps: 'If you are second in enmity and get the blue marker, move to an open side away from the party.',
          },
        },
        {
          id: 'pall-of-light',
          name: 'The Pall of Light',
          categories: ['stack'],
          severity: 'high',
          summary: true,
          tell: 'A stack marker appears over one player.',
          action: 'Gather on the marked player to split the magical damage.',
          details: [
            'Players carrying conflicting spread or cross markers should stay clear instead of stacking.',
          ],
        },
        {
          id: 'pull-of-light',
          name: 'The Pull of Light',
          categories: ['tankbuster'],
          severity: 'high',
          summary: true,
          tell: 'Lakshmi winds up a heavy hit on the player highest in enmity.',
          action: 'Mitigate the tankbuster on the main tank and heal through the hit.',
          roles: {
            tank: 'Use personal mitigation on the main tank.',
            healer: 'Keep the main tank topped up before and after the strike.',
          },
        },
        {
          id: 'hand-of-grace',
          name: 'Hand of Grace',
          categories: ['line', 'spread'],
          severity: 'high',
          summary: true,
          tell: 'Cross-shaped AoE markers appear on targeted players.',
          action: 'Separate toward the edges without overlapping and hold position so allies can stand in the gaps.',
        },
        {
          id: 'hand-of-beauty',
          name: 'Hand of Beauty',
          categories: ['spread', 'puddle'],
          severity: 'high',
          summary: true,
          tell: 'Circle AoE markers track targeted players.',
          action: 'Carry the circles near the edge away from the group without overlapping, then step away from the expanding puddles.',
        },
        {
          id: 'opening-adds',
          name: 'Dreaming Kshatriya',
          categories: ['adds'],
          severity: 'high',
          summary: true,
          tell: 'Two Dreaming Kshatriya spawn at the start while Lakshmi stays shielded.',
          action: 'Focus down one add at a time before Stotram heals them, then burn the second.',
          roles: {
            tank: 'Pick up both Dreaming Kshatriya so DPS can focus one down cleanly.',
            dps: 'Single-target one add first so Stotram healing does not reset split damage.',
          },
          uncertain:
            'Tail Slap (0x258C) is logged as a physical cone AoE in game data and duty records while Gamer Escape describes an individual hit; its exact Normal tell remains unconfirmed.',
        },
        {
          id: 'stotram',
          name: 'Stotram',
          categories: ['raidwide'],
          severity: 'high',
          summary: true,
          tell: 'Lakshmi casts an unavoidable room-wide magical attack.',
          action: 'Stay in healing range, mitigate raidwide damage, and refill Vril if glowing blue orbs appear.',
          details: [
            'During the opening phase, Stotram also heals any living Dreaming Kshatriya.',
          ],
          roles: {
            healer: 'Mitigate and recover the party after each Stotram.',
          },
        },
        {
          id: 'inner-demons',
          name: 'Inner Demons',
          categories: ['aoe', 'adds', 'debuff'],
          severity: 'moderate',
          summary: false,
          tell: 'A Dreaming Kshatriya marks a circle AoE around itself.',
          action: 'Step out of the circle before it resolves (Gamer Escape also notes turning away if staying inside).',
          uncertain:
            'Terror is recorded under Dreaming Kshatriya in the duty log; confirm its exact trigger in play.',
        },
      ],
      phases: [
        {
          id: 'opening',
          name: 'Opening adds (Dreaming Kshatriya)',
          order: 'variable',
          sequence: [
            { mechanic: 'opening-adds' },
            { mechanic: 'inner-demons' },
            { mechanic: 'stotram', note: 'Damages the party and heals living adds.' },
            { note: 'Tail Slap (0x258C) is logged on Dreaming Kshatriya but remains unconfirmed in Normal.' },
          ],
        },
        {
          id: 'before-embrace',
          name: 'Lakshmi — before Alluring Embrace',
          trigger: 'Both Dreaming Kshatriya defeated',
          order: 'variable',
          sequence: [
            { mechanic: 'vril', note: 'Refill your single charge from orbs (including around Stotram).' },
            { mechanic: 'pull-of-light' },
            { mechanic: 'pall-of-light' },
            { mechanic: 'hand-of-grace' },
            { mechanic: 'hand-of-beauty' },
            { mechanic: 'alluring-arm' },
            { mechanic: 'stotram' },
          ],
        },
        {
          id: 'after-embrace',
          name: 'Alluring Embrace and after',
          trigger: 'Lakshmi becomes untargetable and pulls away',
          order: 'variable',
          sequence: [
            { mechanic: 'alluring-embrace', note: 'Use Vril before the kiss cutscene.' },
            { mechanic: 'divine-denial', note: 'Move inward and use Vril before impact.' },
            { mechanic: 'path-of-light', note: 'Blue spinning marker on second in enmity.' },
            { mechanic: 'alluring-arm' },
            { mechanic: 'pall-of-light' },
            { mechanic: 'pull-of-light' },
            { mechanic: 'stotram' },
            {
              note: 'Chanchala, Blissful Arrow, Blissful Spear, and Jagadishwari appear in the Normal duty log without confirmed Normal-mode behavior yet.',
            },
          ],
        },
      ],
    },
  ],
};

export const emanation = withVisuals(guide, {
  'alluring-embrace': trialSequence({
    arena: platform,
    captions: [
      'Alluring Embrace: Lakshmi leaves before the kiss',
      'Activate Vril before the kiss starts the cutscene',
    ],
    alt: 'Lakshmi becomes untargetable and moves away before the kiss cutscene. Every player activates Vril before the kiss starts the cutscene to survive.',
    entities: [boss([[0, 0], [0, -44]], 180)],
    frames: [baseStaging, embraceSpots],
    effects: [
      { kind: 'raidwide', tone: 'danger', resolve: 1, steps: [0, 1] },
      ...FULL_PARTY.map(
        ({ id }): Effect => ({ kind: 'circle', at: id, r: 5.5, tone: 'safe', steps: [1, 1] }),
      ),
    ],
    keyStep: 1,
    note: 'Green bubbles represent active Vril protection triggered on the visual cue.',
  }),

  'divine-denial': trialSequence({
    arena: platform,
    captions: [
      'Divine Denial: Lakshmi centers and platform glows',
      'Move close to center and activate Vril before hit',
      'Knockback still pushes outward; stay off the edge',
    ],
    alt: 'Lakshmi moves to the center and the entire platform glows. Players move close to the center and activate Vril before impact so the remaining knockback keeps them on the platform.',
    entities: [boss([0, 0], 180)],
    frames: [denialOuter, denialInner, denialAfter],
    effects: [
      { kind: 'raidwide', tone: 'warn', resolve: 2, steps: [0, 2] },
      { kind: 'knockback', at: 'boss', r: 34, tone: 'warn', resolve: 2, steps: [0, 2] },
      { kind: 'arrow', from: denialOuter.t1!, to: denialInner.t1!, steps: [1, 1] },
      { kind: 'arrow', from: denialOuter.h1!, to: denialInner.h1!, steps: [1, 1] },
      { kind: 'arrow', from: denialOuter.d2!, to: denialInner.d2!, steps: [1, 1] },
      ...FULL_PARTY.map(
        ({ id }): Effect => ({ kind: 'circle', at: id, r: 5.5, tone: 'safe', steps: [1, 2] }),
      ),
    ],
    keyStep: 1,
    note: 'Knockback distance is illustrative. Vril still permits displacement, so start inward.',
  }),

  vril: trialSequence({
    arena: platform,
    captions: [
      'Vril orbs appear around the platform (1 charge max)',
      'Walk through one orb when empty; avoid when full',
    ],
    alt: 'Blue Vril orbs spawn on the platform. Uncharged players walk through one orb to gain a charge while players who already hold Vril stay clear so orbs are not wasted.',
    entities: [
      boss([0, 0], 0),
      ...vrilOrbs.map((o) => add(o.id, 'Vril', o.pos, [0, 0])),
    ],
    frames: [
      baseStaging,
      {
        ...baseStaging,
        t1: [0, -14],
        d1: [-24, -10],
        d2: [24, -10],
        h1: [-18, 22],
        h2: [18, 22],
      },
    ],
    effects: [
      ...vrilOrbs.map(
        (o): Effect => ({ kind: 'circle', at: o.pos, r: 5, tone: 'ice', steps: [0, 0] }),
      ),
      { kind: 'circle', at: 't1', r: 5.5, tone: 'safe', steps: [0, 1] },
      { kind: 'arrow', from: baseStaging.d1!, to: [-24, -10], steps: [1, 1] },
      { kind: 'arrow', from: baseStaging.h1!, to: [-18, 22], steps: [1, 1] },
      ...(['d1', 'd2', 'h1', 'h2'] as const).map(
        (id): Effect => ({ kind: 'circle', at: id, r: 5.5, tone: 'safe', steps: [1, 1] }),
      ),
    ],
    keyStep: 1,
    note: 'Orb count and layout are illustrative. T1 starts charged and stays clear of orbs.',
  }),

  'alluring-arm': trialSequence({
    arena: platform,
    captions: [
      'Alluring Arm: two cross marks and two circle marks',
      'Marked players spread and hold; others stay clear',
    ],
    alt: 'Two players get cross markers and two get circle markers at the same time. All four marked players separate toward the edges without overlapping and hold still so the remaining four stand safely in the open center.',
    entities: [boss([0, 0], 0)],
    frames: [
      baseStaging,
      {
        t1: [0, -14],
        t2: [10, -12],
        h1: [38, -6],
        h2: [-38, 6],
        d1: [-24, -26],
        d2: [24, 26],
        d3: [-10, 12],
        d4: [10, 12],
      },
    ],
    effects: [
      ...crossFrom('d1'),
      ...crossFrom('d2'),
      { kind: 'marker', marker: 'spread', on: 'h1', r: 9, resolve: 1 },
      { kind: 'marker', marker: 'spread', on: 'h2', r: 9, resolve: 1 },
      { kind: 'puddle', at: [38, -6], r: 9, tone: 'poison', steps: [1, 1], resolve: 1 },
      { kind: 'puddle', at: [-38, 6], r: 9, tone: 'poison', steps: [1, 1], resolve: 1 },
    ],
    keyStep: 1,
    note: 'D1 and D2 hold crosses; H1 and H2 hold circles. Positions and sizes are illustrative.',
  }),

  'path-of-light': trialSequence({
    arena: platform,
    captions: [
      'The Path of Light: blue mark on second in enmity',
      'Marked player moves to an open side away from group',
    ],
    alt: 'The player second in enmity receives a spinning blue marker and moves to an open side of the platform so Lakshmi aims her wide magical cone away from the rest of the party.',
    entities: [boss([0, 0], [0, 90])],
    frames: [
      baseStaging,
      {
        t1: [0, -16],
        t2: [34, 0],
        h1: [-26, -12],
        h2: [-26, 12],
        d1: [-16, 22],
        d2: [-4, 24],
        d3: [10, 24],
        d4: [-14, -22],
      },
    ],
    effects: [
      { kind: 'marker', marker: 'target', on: 't2', resolve: 1 },
      { kind: 'cone', at: 'boss', dir: 't2', angle: 70, r: 52, resolve: 1 },
      { kind: 'arrow', from: baseStaging.t2!, to: [30, 0], steps: [1, 1] },
    ],
    keyStep: 1,
    note: 'Cone width is illustrative; second in enmity is shown as T2 (can be any role).',
  }),

  'pall-of-light': stackOn({
    arena: platform,
    target: 'h1',
    captions: [
      'The Pall of Light: stack marker on one player',
      'Group on the marked player to share damage',
    ],
    alt: 'The party gathers on the player marked by The Pall of Light to split the magical damage.',
  }),

  'pull-of-light': tankbuster({
    arena: platform,
    caption: 'The Pull of Light: mitigate the hit on the main tank',
    alt: 'Lakshmi hits the main tank with The Pull of Light. Mitigate the tankbuster and keep the main tank healed.',
  }),

  'hand-of-grace': trialSequence({
    arena: platform,
    captions: [
      'Hand of Grace: cross markers appear on players',
      'Spread marks without overlapping and hold still',
    ],
    alt: 'Players with cross-shaped AoE markers move apart toward the edges and hold position so unmarked allies can stand in the open gaps.',
    entities: [boss([0, 0], 0)],
    frames: [
      baseStaging,
      {
        t1: [0, -13],
        t2: [10, -11],
        h1: [-10, 10],
        h2: [10, 10],
        d1: [-26, -24],
        d2: [26, 24],
        d3: [-11, -9],
        d4: [0, 13],
      },
    ],
    effects: [...crossFrom('d1'), ...crossFrom('d2')],
    keyStep: 1,
    note: 'Two representative cross markers; line width and spacing are illustrative.',
  }),

  'hand-of-beauty': trialSequence({
    arena: platform,
    captions: [
      'Hand of Beauty: circle markers follow two players',
      'Carry circles toward the edge without overlapping',
      'Step away from the expanding puddles after impact',
    ],
    alt: 'Marked players carry tracking circles toward the outer edge away from the group without overlapping, then move away as the puddles expand.',
    entities: [boss([0, 0], 0)],
    frames: [
      baseStaging,
      {
        t1: [0, -14],
        t2: [11, -12],
        h1: [-35, 16],
        h2: [35, 16],
        d1: [-12, -6],
        d2: [-6, 12],
        d3: [6, 12],
        d4: [12, -6],
      },
      {
        t1: [0, -14],
        t2: [11, -12],
        h1: [-18, 8],
        h2: [18, 8],
        d1: [-12, -6],
        d2: [-6, 12],
        d3: [6, 12],
        d4: [12, -6],
      },
    ],
    effects: [
      { kind: 'marker', marker: 'spread', on: 'h1', r: 9, resolve: 1, steps: [0, 1] },
      { kind: 'marker', marker: 'spread', on: 'h2', r: 9, resolve: 1, steps: [0, 1] },
      { kind: 'puddle', at: [-35, 16], r: 13, tone: 'poison', steps: [2, 2] },
      { kind: 'puddle', at: [35, 16], r: 13, tone: 'poison', steps: [2, 2] },
      { kind: 'arrow', from: [-35, 16], to: [-21, 9], steps: [2, 2] },
      { kind: 'arrow', from: [35, 16], to: [21, 9], steps: [2, 2] },
    ],
    keyStep: 1,
    note: 'Two representative circle marks; puddle size is illustrative.',
  }),

  'opening-adds': addsAppear({
    arena: platform,
    bossAt: [0, -34],
    adds: [
      { id: 'kshatriya-w', pos: [-18, -2], label: 'Kshatriya 1' },
      { id: 'kshatriya-e', pos: [18, -2], label: 'Kshatriya 2' },
    ],
    moves: {
      t1: [-24, -10],
      t2: [24, -10],
      d1: [-21, 7],
      d2: [-14, 9],
      d3: [-11, 4],
      d4: [-24, 3],
      h1: [-4, 18],
      h2: [6, 18],
    },
    extra: [{ kind: 'marker', marker: 'target', on: 'kshatriya-w', steps: [1, 1] }],
    captions: [
      'Two Dreaming Kshatriya spawn while Lakshmi is shielded',
      'Focus one add at a time before Stotram heals them',
    ],
    alt: 'Tanks pick up both Dreaming Kshatriya while all DPS focus one add down first so Stotram healing does not prolong the opening phase.',
    note: schematic,
  }),

  stotram: raidwide({
    arena: platform,
    caption: 'Stotram: heal raidwide and look for Vril orbs',
    alt: 'Stotram strikes the whole party with magical raidwide damage. In the opening phase it also heals living Dreaming Kshatriya, and later provides an opportunity to refill Vril orbs.',
  }),

  'inner-demons': trialSequence({
    arena: platform,
    captions: [
      'Inner Demons: circle AoE centered on the add',
      'Step out of the circle (or face away if inside)',
    ],
    alt: 'A Dreaming Kshatriya telegraphs a circle AoE around itself. Nearby players step out of the circle before Inner Demons resolves.',
    entities: [
      boss([0, -36], 180),
      add('k1', 'Dreaming Kshatriya', [-12, 0]),
      add('k2', 'Kshatriya', [22, -4]),
    ],
    frames: [
      {
        t1: [-18, -8],
        t2: [28, -12],
        h1: [-14, 22],
        h2: [10, 22],
        d1: [-18, 6],
        d2: [-6, 8],
        d3: [-4, -6],
        d4: [-20, 0],
      },
      {
        t1: [-28, -14],
        t2: [28, -12],
        h1: [-14, 22],
        h2: [10, 22],
        d1: [-26, 12],
        d2: [-4, 18],
        d3: [4, -12],
        d4: [-30, 0],
      },
    ],
    effects: [{ kind: 'circle', at: 'k1', r: 14, resolve: 1 }],
    keyStep: 1,
    note: 'Circle radius is illustrative.',
  }),
});
