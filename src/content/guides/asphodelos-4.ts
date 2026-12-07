import { lineAt, ring, spreadOut, stackOn } from '../../diagram/templates';
import type { Guide } from '../types';
import { asphodelos4Moveset as inventory } from '../movesets/asphodelos-4';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena = { shape: 'square', edge: 'deadly' } as const;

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
      'Partial P4 Normal guide based on documentary sources (ConsoleGamesWiki, Cactbot p4n, Lodestone) and an independent pre-card inventory audit; no real gameplay, footage, or current-patch combat log inspected. ' +
      'Source conflicts preserved: Cactbot logs "Setting the Scene" and elemental "* Pinax" casts while ConsoleGamesWiki writes "Setting the Stage" and "* Mekhane"; Cactbot flags Elegant Evisceration as a tank cleave while the wiki lists only "Tankbuster" and hardcodes Westerly Shift after the second Belone Bursts. ' +
      'Belone Bursts, raidwides, tankbuster, elemental well DoTs, and full phase timelines remain inventory gaps.',
  },
  encounters: [{
    id: 'hesperos',
    name: 'Hesperos',
    coverage: { summary: 'partial', detailed: 'none' },
    overview:
      'Read Setting the Scene (wiki: Setting the Stage) to anticipate each elemental Pinax—corner for lightning, center/immunity for water knockback, spread for poison, stack for lava. Soak Belone Coils towers whose crossed-out role icon is NOT yours, move to the named cardinal edge for Directional Shift, and stay out of Hell Skewer in front of Hesperos.',
    mechanics: [
      {
        id: 'levinstrike-pinax',
        name: 'Setting the Scene / Pinax: Levinstrike',
        categories: ['proximity', 'arena'],
        severity: 'high',
        summary: true,
        tell: 'Setting the Scene (wiki: Setting the Stage) reveals elemental floor wells; lightning flares for Levinstrike Pinax (Levinstrike Mekhane).',
        action: 'Move to an outer corner to minimize center proximity damage, staying off active elemental wells.',
        consequence: 'Standing near the center takes heavy proximity damage; touching an elemental well inflicts a DoT (Electrocution, Dropsy, Pollen, or Burns).',
        details: [
          'Always the first elemental Pinax introduced (single quadrant), then paired in 3-panel and 4-panel sequences.',
          'In the 4-panel cycle, all four Pinax elements resolve in random order while overlapping Hell Skewer and Belone Coils.',
        ],
        uncertain: 'Cactbot logs "Setting the Scene" / "* Pinax" while ConsoleGamesWiki writes "Setting the Stage" / "* Mekhane"; exact well footprints and falloff distance are unverified from gameplay.',
      },
      {
        id: 'well-pinax',
        name: 'Pinax: Well (Knockback)',
        categories: ['knockback', 'arena'],
        severity: 'lethal',
        summary: true,
        tell: 'The water well flares for Well Pinax (Well Mekhane).',
        action: 'Move close to the center (or use knockback immunity) and angle toward a corner so the center knockback stops short of the spikes.',
        consequence: 'Being pushed into the spiked arena perimeter kills the player.',
        details: [
          'Always the second Pinax element introduced, then mixed into the 3-panel and 4-panel sequences.',
        ],
        uncertain: 'Exact knockback distance is not documented in local sources.',
      },
      {
        id: 'acid-pinax',
        name: 'Pinax: Acid (Spread)',
        categories: ['spread'],
        severity: 'lethal',
        summary: true,
        tell: 'The poison well flares for Acid Pinax (Acid Mekhane), placing spread markers on all players.',
        action: 'Spread apart so no spread circles overlap.',
        consequence: 'Players cannot survive more than one overlapping Acid Mekhane hit.',
        details: [
          'Introduced as the third element during the 3-panel sequence (interleaved with Hell Skewer), then randomized in the 4-panel sequence.',
        ],
      },
      {
        id: 'lava-pinax',
        name: 'Pinax: Lava (Stack)',
        categories: ['stack'],
        severity: 'high',
        summary: true,
        tell: 'The lava well flares for Lava Pinax (Lava Mekhane), placing a stack marker on a random player.',
        action: 'Group on the marked player to share the stack damage.',
        consequence: 'Too few players sharing the stack causes heavy damage.',
        details: [
          'Appears only in the 4-panel Setting the Scene sequence alongside Bloodrake and Belone Coils.',
        ],
      },
      {
        id: 'belone-coils',
        name: 'Belone Coils (Forbidden-Role Towers & 4-Panel Combination)',
        categories: ['tower', 'debuff'],
        severity: 'lethal',
        summary: true,
        tell: 'After Bloodrake, four central meteor towers appear with crossed-out Tank, Healer, or DPS icons; resolves as Burst.',
        action: 'Soak each tower with at least one player whose role does NOT match its crossed-out icon.',
        consequence: 'Entering a tower showing your own role icon kills you; each unsoaked tower inflicts Vulnerability Up.',
        details: [
          'Hell Skewer follows the first Belone Coils Burst.',
          'Later, 4-panel Setting the Scene combines with Bloodrake so Belone Coils and Burst overlap between Pinax 2, 3, and 4—read both your tower role and the active Pinax.',
        ],
        uncertain: 'Exact overlap timings between Pinax 2-4 and Belone Coils are taken from Cactbot timeline offsets, not verified from live gameplay.',
      },
      {
        id: 'directional-shift',
        name: 'Directional Shift / Shifting Strike (Sword & Cloak)',
        categories: ['cleave', 'knockback', 'arena'],
        severity: 'lethal',
        summary: true,
        tell: 'Northerly, Southerly, Easterly, or Westerly Shift marks a cardinal edge with a sword or cloak icon before Shifting Strike.',
        action: 'Move to the named cardinal edge: stand in the safe sliver at the edge for sword, or directly in front of the marker for cloak knockback.',
        consequence: 'Sword deals extreme arena-wide cone damage (one-shotting anyone with Vulnerability Up); cloak pushes players not aligned in front of the marker into the lethal spikes.',
        details: [
          'The first triple shift sequence is always sword cleave first, cloak knockback second, and random third.',
          'Later shifts follow the 4-panel Pinax + Belone Coils cycle and the second Belone Bursts.',
        ],
        uncertain: 'Exact safe-sliver depth for sword and knockback distance for cloak are unverified from gameplay; Cactbot hardcodes Westerly Shift (cloak) after the second Belone Bursts.',
      },
      {
        id: 'hell-skewer',
        name: 'Hell Skewer',
        categories: ['line'],
        severity: 'high',
        summary: true,
        tell: 'Hesperos casts Hell Skewer, telegraphing a straight line directly in front of him.',
        action: 'Move out of Hesperos’s front line to either flank or behind him.',
        consequence: 'Standing in front takes avoidable line damage.',
        details: [
          'Also fires interleaved between Pinax resolutions (3-panel and 4-panel sequences) and right after the first Belone Coils Burst.',
        ],
      },
    ],
  }],
};

const corners = wholeParty([
  [-39, -31], [-31, -39], [31, -39], [39, -31],
  [-39, 31], [-31, 39], [31, 39], [39, 31],
]);

// Non-forbidden roles soak each central tower: D1->No T, D2->No H, T1->No D, H1->No D.
const towerSoak = {
  t1: [-16, 16] as [number, number],
  t2: [0, -34] as [number, number],
  h1: [16, 16] as [number, number],
  h2: [34, 0] as [number, number],
  d1: [-16, -16] as [number, number],
  d2: [16, -16] as [number, number],
  d3: [-34, 0] as [number, number],
  d4: [0, 34] as [number, number],
};

const northStack = wholeParty([
  [-12, -32], [-4, -32], [4, -32], [12, -32],
  [-12, -24], [-4, -24], [4, -24], [12, -24],
]);

const southLand = wholeParty([
  [-14, 20], [-5, 20], [5, 20], [14, 20],
  [-14, 30], [-5, 30], [5, 30], [14, 30],
]);

export const asphodelos4 = withVisuals(guide, {
  'hesperos/levinstrike-pinax': trialSequence({
    arena,
    captions: ['Levinstrike Pinax: lightning center proximity', 'Move to an outer corner away from center'],
    frames: [wholeParty(ring(8, 16, 22.5)), corners],
    effects: [
      { kind: 'circle', at: [0, 0], r: 34, tone: 'danger', resolve: 1 },
      { kind: 'circle', at: [0, 0], r: 16, tone: 'fire', resolve: 1 },
      { kind: 'marker', marker: 'proximity', on: 'boss', resolve: 1 },
      { kind: 'arrow', from: [12, 12], to: [28, 28] },
    ],
    note: 'Proximity radius and elemental well positions are illustrative.',
    alt: 'Levinstrike Pinax triggers center-focused proximity damage. Move to an outer corner while avoiding elemental floor wells.',
  }),
  'hesperos/well-pinax': trialSequence({
    arena,
    captions: ['Well Pinax: water center knockback', 'Move close to center (or use immunity)', 'Knockback lands safely inside the spikes'],
    frames: [wholeParty(ring(8, 22, 22.5)), wholeParty(ring(8, 11, 22.5)), wholeParty(ring(8, 36, 22.5))],
    effects: [
      { kind: 'knockback', at: [0, 0], r: 30, tone: 'warn', resolve: 2, steps: [0, 2] },
      { kind: 'arrow', from: [10, 10], to: [26, 26], steps: [1, 2] },
      { kind: 'arrow', from: [-10, -10], to: [-26, -26], steps: [1, 2] },
    ],
    note: 'Knockback distance is illustrative; knockback immunity also prevents movement.',
    alt: 'Well Pinax pushes all players outward from the center. Stand close to center or use knockback immunity so you are not knocked into the lethal spikes.',
  }),
  'hesperos/acid-pinax': spreadOut({
    arena,
    captions: ['Acid Pinax: spread markers on all players', 'Spread apart so circles never overlap'],
    alt: 'Acid Pinax places lethal spread circles on every player. Spread out across the arena so no two circles overlap.',
    note: 'Spread circle size is illustrative; overlapping hits are lethal.',
  }),
  'hesperos/lava-pinax': stackOn({
    arena,
    target: 'h1',
    captions: ['Lava Pinax: stack marker on a random player', 'Group on the marked player to share damage'],
    alt: 'Lava Pinax places a stack marker on a random party member. Gather on the marked player to share the damage.',
    note: 'Target is random; overlapping 4-panel mechanics are not shown.',
  }),
  'hesperos/belone-coils': trialSequence({
    arena,
    captions: ['Belone Coils: four forbidden-role towers', 'Soak a tower not matching your own role'],
    entities: [
      boss([0, 0], 0),
      add('no-t', 'No T', [-16, -28]),
      add('no-h', 'No H', [16, -28]),
      add('no-d1', 'No D', [-16, 28]),
      add('no-d2', 'No D', [16, 28]),
    ],
    frames: [wholeParty(ring(8, 22, 22.5)), towerSoak],
    effects: [
      { kind: 'tower', at: [-16, -16], r: 9, tone: 'warn', resolve: 1 },
      { kind: 'tower', at: [16, -16], r: 9, tone: 'warn', resolve: 1 },
      { kind: 'tower', at: [-16, 16], r: 9, tone: 'warn', resolve: 1 },
      { kind: 'tower', at: [16, 16], r: 9, tone: 'warn', resolve: 1 },
    ],
    note: 'Forbidden-role icons are illustrative; never soak a tower showing your own role. Later overlaps 4-panel Pinax.',
    alt: 'Four central towers appear with crossed-out role icons. Have at least one player of a non-matching role stand in each tower until Burst resolves.',
  }),
  'hesperos/directional-shift': trialSequence({
    arena,
    captions: ['Northerly Shift (cloak): marker at north edge', 'Align in front of the marker (sword: edge sliver)', 'Knockback pushes across, short of spikes'],
    entities: [
      boss([[0, 0], [0, -44], [0, -44]], [0, 180, 180]),
      add('cloak', 'Cloak', [0, -44], [0, 1]),
    ],
    frames: [wholeParty(ring(8, 18, 22.5)), northStack, southLand],
    effects: [
      { kind: 'knockback', at: [0, -44], r: 30, tone: 'warn', resolve: 2, steps: [0, 2] },
      { kind: 'arrow', from: [0, -20], to: [0, 16], steps: [1, 2] },
    ],
    note: 'Illustrates Northerly Shift (cloak); for sword, stand in the safe sliver at the named cardinal edge. Knockback distance is illustrative.',
    alt: 'Hesperos shifts to a named cardinal edge. Stand directly in front of a cloak marker to avoid being knocked into the spikes, or stand at the safe edge sliver for a sword cleave.',
  }),
  'hesperos/hell-skewer': lineAt({
    arena,
    target: 't1',
    width: 14,
    captions: ['Hell Skewer: straight line in front of Hesperos', 'Sidestep away from the boss’s front'],
    alt: 'Hell Skewer fires a straight line AoE in front of Hesperos. Move to either flank or behind the boss.',
    note: 'Line width is illustrative; also fires between Pinax resolutions and after Belone Coils Burst.',
  }),
});
