import { ring, sideCleave } from '../../diagram/templates';
import type { Effect } from '../../diagram/types';
import type { Guide } from '../types';
import { asphodelos3Moveset as inventory } from '../movesets/asphodelos-3';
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
    patchVerified: null,
    researchedOn: inventory.researchedOn,
    notes:
      'Partial Normal guide (Summary only) built from local FFXIV Wiki, Cactbot p3n timeline/triggers, and Lodestone metadata after independent pre-card inventory audit. No footage, raw combat logs, or in-game verification. Savage excluded; raidwides, tankbusters, Trail/Flare of Condemnation, Experimental Charplume, Searing Breeze, and phase-loop overlaps remain inventory gaps.',
  },
  encounters: [
    {
      id: 'phoinix',
      name: 'Phoinix',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Avoid the lethal outer edge. Read Experimental Fireplume orb size (large orb out, small rotating orbs start middle then step out), dodge Left/Right Cinderwing to the opposite boss flank, put one Brightened Fire splash on each Darkened Fire, keep Sunbird green circles apart on death before the Phoinix Fire gauge fills, and move into cleared Ashen Eye sectors while splitting intercardinals for Devouring Brand.',
      mechanics: [
        {
          id: 'sunbirds',
          name: 'Sunbirds & Dead Rebirth',
          categories: ['adds', 'raidwide', 'enrage'],
          severity: 'lethal',
          summary: true,
          tell: 'After Trail of Condemnation ("A storm sweeps through, pouring burning rain!"), two pairs of Sunbirds spawn with green circles while the Phoinix Fire gauge fills.',
          action:
            'Tanks pull the Sunbirds apart so their green circles do not heavily overlap on death; defeat all four before the Phoinix Fire gauge reaches 100%, then mitigate and heal Dead Rebirth.',
          consequence:
            'Excessive green-circle overlap on death or letting Phoinix Fire reach 100% makes Dead Rebirth lethal to the party.',
          roles: {
            tank: 'Pull Sunbirds apart so their green circles do not overlap when they die; dodge Rear/Fore Carve cones.',
            healer: 'Heal continuous Blazing Rain pulses during adds, then prepare for Flames of Undeath and Dead Rebirth.',
            dps: 'Kill all four Sunbirds before the Phoinix Fire gauge fills, avoiding front/back cones.',
          },
          details: [
            'Dodge telegraphed Sunbird Rear/Fore Carve cones.',
            'Once all Sunbirds die, Flames of Undeath raises them into untargetable Sparkfledgeds before Dead Rebirth starts Phase 3.',
          ],
          uncertain: 'Exact green-circle overlap threshold and Joint Pyre (66A5) trigger condition are not verified in gameplay.',
        },
        {
          id: 'fireplume',
          name: 'Experimental Fireplume',
          categories: ['aoe'],
          severity: 'high',
          summary: true,
          tell: 'Orbs around Phoinix show the pattern: one large orb means a giant center AoE; small rotating orbs mean rotating edge AoEs followed by a center AoE.',
          action:
            'Move out of the middle for the large orb; for small rotating orbs, start in the middle and step out into a cleared edge spot before the center explodes.',
          consequence: 'Being struck deals heavy damage and inflicts Vulnerability Up.',
          uncertain: 'Exact AoE radii, rotation order/speed, and follow-up Fireplume timing were not verified in gameplay.',
        },
        {
          id: 'cinderwing',
          name: 'Left / Right Cinderwing',
          categories: ['cleave'],
          severity: 'high',
          summary: true,
          tell: 'Cast bar reads Left Cinderwing or Right Cinderwing.',
          action:
            "Move to Phoinix's opposite side: stand on the boss's left for Right Cinderwing and on the boss's right for Left Cinderwing.",
          consequence: 'Cleaves the named boss-relative half and inflicts Vulnerability Up.',
          uncertain: 'Visual wing-glow tell and boss facing orientation were not verified in gameplay.',
        },
        {
          id: 'darkened-fire',
          name: 'Darkened Fire & Brightened Fire',
          categories: ['aoe', 'debuff'],
          severity: 'high',
          summary: true,
          tell: 'Four Darkened Fires appear on the floor and four players receive sequential Brightened Fire headmarkers.',
          action:
            'Each marked player stands on a separate Darkened Fire so one Brightened Fire splash clears each fire; unmarked players stay clear.',
          consequence:
            'Any remaining unsoaked Darkened Fire triggers Darkened Blaze raid-wide damage; mistakes risk extra hits and Vulnerability Up.',
          uncertain:
            'Cactbot tracks four sequential headmarkers (010C–010F) resolving ~1.1s apart; visual marker numbering and strict order/overlap rules in Normal were not verified in gameplay.',
        },
        {
          id: 'ashen-eye',
          name: 'Fledgling Flight & Ashen Eye',
          categories: ['cone', 'arena'],
          severity: 'high',
          summary: true,
          tell: 'In Phase 3, four Sparkfledgeds detach from Phoinix and telegraph sequential Ashen Eye blasts covering over a quarter of the arena each.',
          action:
            'Read the first two Sparkfledged headings: start opposite the second blast, then move into the sector cleared by the first blast as the remaining eyes resolve.',
          consequence: 'Being hit by an Ashen Eye blast deals avoidable damage and inflicts Vulnerability Up.',
          details: [
            'Four Ashen Eye blasts resolve ~2 seconds apart.',
            'In the first Phase 3 sequence, Experimental Charplume spread markers overlap the later blasts.',
          ],
          uncertain: 'Exact Ashen Eye cone angle beyond "more than a quarter of the platform" was not verified in gameplay.',
        },
        {
          id: 'devouring-brand',
          name: 'Devouring Brand',
          categories: ['line', 'arena'],
          severity: 'high',
          summary: true,
          tell: '"Fire is consuming the field!" warns that fire columns are advancing from all four cardinals to form a burning cross.',
          action: 'Move out of the cardinal lanes and split into the four intercardinal quadrants while the cross burns.',
          consequence: 'Touching the expanding fire cross deals avoidable damage and inflicts Vulnerability Up.',
          details: ['In Phase 3, baited Searing Breeze circles or Darkened Fire can overlap while the cross divides the arena.'],
          uncertain: 'Wiki and Cactbot differ slightly on the Phase 3 repeat boundary around Devouring Brand and Searing Breeze.',
        },
      ],
    },
  ],
};

export const asphodelos3 = withVisuals(guide, {
  'phoinix/sunbirds': trialSequence({
    arena,
    captions: [
      'Sunbirds spawn with overlapping green circles',
      'Tanks pull adds apart; kill all four before 100%',
    ],
    entities: [
      add('sb1', 'Sunbird', [[-10, -10], [-28, -22]]),
      add('sb2', 'Sunbird', [[10, -10], [28, -22]]),
      add('sb3', 'Sunbird', [[10, 10], [28, 22]]),
      add('sb4', 'Sunbird', [[-10, 10], [-28, 22]]),
    ],
    frames: [
      wholeParty(ring(8, 20, 22.5)),
      wholeParty([[-32, -26], [32, -26], [-4, -6], [4, 6], [-20, -16], [20, -16], [20, 16], [-20, 16]]),
    ],
    effects: ['sb1', 'sb2', 'sb3', 'sb4'].map((at): Effect => ({
      kind: 'circle',
      at,
      r: 13,
      tone: 'safe',
    })),
    note: 'Two Sunbird pairs shown separated; spawn spots and circle radius illustrative.',
    alt: 'Four Sunbirds spawn with green circles during Phase 2. Tanks pull them apart so the circles do not overlap on death while the party defeats them before the Phoinix Fire gauge reaches 100% and Dead Rebirth hits.',
  }),
  'phoinix/fireplume': trialSequence({
    arena,
    captions: [
      'Small orbs: start in middle as edge AoEs telegraph',
      'Edge AoEs hit; center AoE telegraphs next',
      'Step into a cleared edge spot (Large orb: stay out)',
    ],
    frames: [
      wholeParty(ring(8, 10, 22.5)),
      wholeParty(ring(8, 10, 22.5)),
      wholeParty(ring(8, 36, 22.5)),
    ],
    effects: [
      ...([[0, -32], [32, 0], [0, 32], [-32, 0]] as [number, number][]).map((at): Effect => ({
        kind: 'circle',
        at,
        r: 14,
        resolve: 1,
        steps: [0, 1],
      })),
      { kind: 'circle', at: [0, 0], r: 24, resolve: 2, steps: [1, 2] },
    ],
    note: 'Small rotating orbs variant shown; Large Orb skips edge hits and blasts the center only. Radii and rotation order illustrative.',
    alt: 'For Experimental Fireplume with small rotating orbs, start in the center while edge AoEs hit, then step into a cleared edge spot before the center explodes. For a single large orb, move out of the center immediately.',
  }),
  'phoinix/cinderwing': sideCleave({
    arena,
    dangerDir: 90,
    captions: ['Right Cinderwing: right half of boss telegraphs', "Move to Phoinix's left side"],
    alt: 'Right Cinderwing cleaves the right half of the arena relative to Phoinix facing north. Move to the boss’s left side; Left Cinderwing mirrors to the boss’s right.',
    note: 'Right Cinderwing shown with Phoinix facing north; Left Cinderwing hits the opposite half.',
  }),
  'phoinix/darkened-fire': trialSequence({
    arena,
    captions: [
      'Darkened Fire: 4 fires and 4 marked players',
      'One marked splash per fire; unmarked stay clear',
    ],
    entities: [
      boss([0, 0], 0),
      add('df1', 'Fire', [-24, -24]),
      add('df2', 'Fire', [24, -24]),
      add('df3', 'Fire', [24, 24]),
      add('df4', 'Fire', [-24, 24]),
    ],
    frames: [
      wholeParty(ring(8, 16, 22.5)),
      wholeParty([[-24, -24], [0, -10], [24, -24], [10, 0], [24, 24], [0, 10], [-24, 24], [-10, 0]]),
    ],
    effects: [
      ...([[-24, -24], [24, -24], [24, 24], [-24, 24]] as [number, number][]).map((at): Effect => ({
        kind: 'tower',
        at,
        r: 7,
        tone: 'warn',
        resolve: 1,
      })),
      ...(['t1', 'h1', 'd1', 'd3'] as const).map((on): Effect => ({
        kind: 'marker',
        marker: 'spread',
        on,
        r: 8,
        resolve: 1,
      })),
    ],
    note: 'Fire positions and marked roles illustrative; sequential 010C–010F order not shown.',
    alt: 'Four Darkened Fires spawn and four players are marked with Brightened Fire. Each marked player moves onto a separate Darkened Fire to soak it while unmarked players stay clear of the splashes.',
  }),
  'phoinix/ashen-eye': trialSequence({
    arena,
    captions: [
      'Fledgling Flight: Sparkfledgeds aim sequential blasts',
      'Eye 1 hits north; wait opposite Eye 2 in west',
      'Eye 2 hits east; move into cleared north sector',
    ],
    entities: [
      boss([0, 0], 0),
      add('eye1', '1', [0, -14]),
      add('eye2', '2', [14, 0]),
      add('eye3', '3', [0, 14]),
      add('eye4', '4', [-14, 0]),
    ],
    frames: [
      wholeParty(ring(8, 22, 22.5)),
      wholeParty([[-34, -4], [-28, -6], [-22, -4], [-34, 4], [-28, 6], [-22, 4], [-28, 0], [-22, 0]]),
      wholeParty([[-6, -34], [0, -34], [6, -34], [-6, -26], [0, -26], [6, -26], [-3, -30], [3, -30]]),
    ],
    effects: [
      { kind: 'cone', at: 'eye1', dir: 0, angle: 110, r: 55, resolve: 1, steps: [0, 1] },
      { kind: 'cone', at: 'eye2', dir: 90, angle: 110, r: 55, resolve: 2, steps: [1, 2] },
      { kind: 'arrow', from: [-24, -4], to: [-6, -24], steps: [1, 2] },
    ],
    note: 'First two of four sequential Ashen Eye blasts shown; cone width and Sparkfledged positions illustrative.',
    alt: 'Four detached Sparkfledgeds fire sequential Ashen Eye blasts covering over a quarter of the platform each. Start opposite the second blast, then move into the sector cleared by the first blast.',
  }),
  'phoinix/devouring-brand': trialSequence({
    arena,
    captions: [
      'Devouring Brand: cardinal fire grows into a cross',
      'Split into the four intercardinal quadrants',
    ],
    frames: [
      wholeParty(ring(8, 16, 22.5)),
      wholeParty([[-25, -20], [-19, -28], [25, -20], [19, -28], [25, 20], [19, 28], [-25, 20], [-19, 28]]),
    ],
    effects: [
      { kind: 'line', from: [0, -50], dir: 180, width: 16, length: 100, tone: 'fire', resolve: 1 },
      { kind: 'line', from: [-50, 0], dir: 90, width: 16, length: 100, tone: 'fire', resolve: 1 },
    ],
    note: 'Cross width and quadrant split illustrative; Searing Breeze or Darkened Fire can overlap.',
    alt: 'Growing fire columns advance from all four cardinal edges to split the arena into a burning cross. Move into the four intercardinal quadrants.',
  }),
});
