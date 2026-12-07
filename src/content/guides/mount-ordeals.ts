import { addsAppear, ring } from '../../diagram/templates';
import type { Effect, Vec } from '../../diagram/types';
import { mountOrdealsMoveset as inventory } from '../movesets/mount-ordeals';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena = { shape: 'circle', edge: 'deadly' } as const;
const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: inventory.researchedOn,
    notes: 'Partial Normal guide based on written sources and an independent pre-card inventory audit. No direct footage, combat log or in-game verification. Several mechanics remain uncovered.' },
  encounters: [{ id: 'rubicante', name: 'Rubicante', coverage: { summary: 'partial', detailed: 'none' },
    overview: 'Trace the fuse after any ring rotation and move before Penance roots you. Defeat the adds before the gauge fills. Later, move into Flamerake’s first cleared line and avoid Soulscald’s returning lanes.',
    mechanics: [
      { id: 'purgation', name: 'Ordeal of Purgation', categories: ['arena', 'cone', 'debuff'], severity: 'high', summary: true,
        tell: 'A lit fuse points through rings toward an outer panel; a later version rotates the middle ring in the arrow direction.',
        action: 'Trace the connected fuse after the rotation, then stand to the side of the destination panel before Penance immobilizes you.',
        consequence: 'The destination panel fires a large cone across the arena while players are rooted.',
        details: ['Read the middle ring after it rotates one segment. The first version does not rotate.', 'Do not run off the arena edge while repositioning.'],
      },
      { id: 'adds', name: 'Flamesent / Rubicante’s Power', categories: ['adds', 'enrage', 'raidwide'], severity: 'lethal', summary: true,
        tell: 'Rubicante leaves and three Flamesent plus one Greater Flamesent appear while his power gauge fills.',
        action: 'Defeat all four adds before the gauge reaches 100%. Dodge their attacks and prepare to heal through Burns and Blazing Rapture.',
        consequence: 'A full gauge wipes the party; the transition attack grows stronger as the gauge fills.',
        roles: { tank: 'Pick up the adds.', healer: 'Heal the repeated damage and Burns, then prepare for Blazing Rapture.', dps: 'Destroy the adds promptly before the gauge fills.' },
      },
      { id: 'flamerake', name: 'Flamerake', categories: ['line'], severity: 'high', summary: true,
        tell: 'Spinning arrows stop to indicate a line through Rubicante.',
        action: 'Dodge the first line, then move into it as the next lines spread outward.',
        consequence: 'Remaining beside the first line is dangerous as the following lanes resolve.',
      },
      { id: 'soulscald', name: 'Soulscald / Scalding Fleet', categories: ['line', 'spread'], severity: 'high', summary: true,
        tell: 'Each player is targeted by a line aimed outward from the center.',
        action: 'Spread the initial lines, then move into the gaps: the lines return through the entire arena along those same directions.',
        consequence: 'Overlapping the initial targets or remaining in a returning lane causes avoidable damage.',
        details: ['Pairing opposite directions can reduce the number of distinct returning lanes.'],
      },
      { id: 'sweeping', name: 'Sweeping Immolation', categories: ['cleave', 'spread', 'stack'], severity: 'high', summary: true,
        tell: 'Half the arena is marked while players receive either spread circles or a stack marker.',
        action: 'Move to the safe half; spread for individual circles or group on the stack marker.',
        consequence: 'The marked half and overlapping individual circles deal avoidable damage.',
        uncertain: 'The stack variant is documented by Thonky and MP1st but omitted from the wiki summary.',
      },
    ],
  }],
};

const safeFuse = wholeParty([[-28, -20], [-18, -28], [-8, -36], [3, -38], [34, -10], [31, 2], [29, 14], [21, 22]]);
const waitLines = wholeParty([[-31, -20], [-31, -7], [-31, 7], [-31, 20], [31, -20], [31, -7], [31, 7], [31, 20]]);
const cleared = wholeParty([[-5, -26], [5, -26], [-5, -9], [5, -9], [-5, 9], [5, 9], [-5, 26], [5, 26]]);
const safeHalf = wholeParty([[12, -30], [24, -25], [34, -15], [12, -10], [25, 0], [35, 10], [12, 15], [23, 27]]);
const lineEffects: Effect[] = [
  { kind: 'line', from: [0, -50], dir: 180, width: 14, length: 100, resolve: 1, steps: [0, 1] },
  ...[-22, 22].map((x): Effect => ({ kind: 'line', from: [x, -50], dir: 180, width: 22, length: 100, resolve: 2, steps: [1, 2] })),
];
const soulLines: Effect[] = [
  ...Array.from({ length: 8 }, (_, i): Effect => ({ kind: 'line', from: [0, 0], dir: i * 45, width: 5, length: 50, resolve: 1, steps: [0, 1] })),
  ...Array.from({ length: 4 }, (_, i): Effect => ({ kind: 'line', from: [0, 0], dir: i * 45, width: 5, length: 60, resolve: 2, steps: [1, 2] })),
  ...Array.from({ length: 4 }, (_, i): Effect => ({ kind: 'line', from: [0, 0], dir: i * 45 + 180, width: 5, length: 60, resolve: 2, steps: [1, 2] })),
];
const panel: Vec = [30, -30];

export const mountOrdeals = withVisuals(guide, {
  'rubicante/purgation': trialSequence({ arena,
    captions: ['Purgation: example after the ring has rotated', 'Follow the connected path to its panel', 'Stand aside before the panel fires'],
    entities: [boss(), add('panel', 'Panel', panel)], frames: [safeFuse, safeFuse, safeFuse],
    effects: [
      { kind: 'arrow', from: [0, 0], to: [0, -14], steps: [0, 1] },
      { kind: 'arrow', from: [0, -14], to: [12, -25], steps: [1, 2] },
      { kind: 'arrow', from: [12, -25], to: panel, steps: [1, 2] },
      { kind: 'cone', at: 'panel', dir: 225, angle: 45, r: 100, resolve: 2, steps: [1, 2] },
    ],
    note: 'Post-rotation example only; rotation itself is not shown. Follow the actual fuse and arrow.',
    alt: 'Trace the lit fuse through the rotated middle ring to its outer panel. Reach a safe area to the side before Penance immobilizes the party and the panel fires its cone.',
  }),
  'rubicante/adds': addsAppear({ arena, bossAt: null,
    adds: [{ id: 'greater', label: 'Greater', pos: [0, -20] }, { id: 'a', label: 'Flame', pos: [-22, 0] }, { id: 'b', label: 'Flame', pos: [22, 0] }, { id: 'c', label: 'Flame', pos: [0, 22] }],
    captions: ['Flamesent appear as the power gauge fills', 'Defeat all four before the gauge fills'],
    note: 'Positions illustrative. Heal Burns and prepare for Blazing Rapture.',
    alt: 'Three Flamesent and one Greater Flamesent appear. The party defeats them before Rubicante’s Power fills to prevent a wipe, then heals through Blazing Rapture.',
  }),
  'rubicante/flamerake': trialSequence({ arena,
    captions: ['Flamerake: arrows point to the first line', 'Wait beside the first line', 'Move into the first cleared lane'],
    frames: [waitLines, waitLines, cleared], effects: lineEffects,
    note: 'Line widths and positions illustrative.',
    alt: 'Wait beside the first Flamerake line and move into the cleared center lane as subsequent lines travel outward.',
  }),
  'rubicante/soulscald': trialSequence({ arena,
    captions: ['Soulscald: spread the player-targeted lines', 'The initial lines resolve', 'Move between the returning full-length lines'],
    frames: [wholeParty(ring(8, 35, 0)), wholeParty(ring(8, 35, 0)), wholeParty(ring(8, 35, 22.5))], effects: soulLines,
    note: 'Evenly spaced example; line width and player positions are illustrative.',
    alt: 'Spread player-targeted lines outward. After they resolve, move into gaps because the same directions are struck again across the whole arena.',
  }),
  'rubicante/sweeping': trialSequence({ arena,
    captions: ['Sweeping Immolation: half the arena is marked', 'Use the safe half and resolve your marker'],
    frames: [safeHalf, safeHalf],
    effects: [{ kind: 'half', at: [0, 0], dir: 270, resolve: 1 },
      ...['t1', 't2', 'h1', 'h2', 'd1', 'd2', 'd3', 'd4'].map((on): Effect => ({ kind: 'marker', marker: 'spread', on, r: 4, resolve: 1 }))],
    note: 'Spread variant shown; for a stack marker, group on the safe half instead.',
    alt: 'Move to the safe half and spread individual markers. If the stack variant appears instead, group on the marked player on the safe half.',
  }),
});
