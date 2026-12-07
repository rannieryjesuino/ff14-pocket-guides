import { polar } from '../../diagram/geometry';
import { ring, spreadOut } from '../../diagram/templates';
import type { Effect } from '../../diagram/types';
import type { Guide } from '../types';
import { abyssos6Moveset as inventory } from '../movesets/abyssos-6';
import { trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena = { shape: 'square', edge: 'deadly' } as const;
const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: inventory.researchedOn,
    notes: 'Partial P6 Normal guide from written sources and an independent pre-card audit. No footage, combat log or in-game verification. Polyominoid Sigma and later overlaps remain gaps.' },
  encounters: [{ id: 'hegemone', name: 'Hegemone', coverage: { summary: 'partial', detailed: 'none' },
    overview: 'Read Hegemone’s hands for Choros Ixou. Face outward before Transmission resolves, and separate tankbusters and player circles.',
    mechanics: [
      { id: 'choros', name: 'Choros Ixou', categories: ['cone'], severity: 'high', summary: true,
        tell: 'Hegemone points her hands toward the directions struck by paired cones.',
        action: 'Move away from the directions of her hands; read the next tell before moving again.',
        consequence: 'Standing in a marked cone deals avoidable damage.',
        details: ['Later hand cleaves overlap dangerous floor tiles.'] },
      { id: 'transmission', name: 'Transmission / Glossomorph', categories: ['tether', 'cone', 'debuff'], severity: 'high', summary: true,
        tell: 'Tethered players receive a timer and will be locked in place when it expires.',
        action: 'Before your timer expires, face outward so your cone fires away from the party.',
        consequence: 'A cone aimed through other players damages and debuffs them.',
        details: ['Later all players receive staggered timers; avoid cleaves and spread markers while maintaining a safe facing.'] },
      { id: 'synergy', name: 'Synergy', categories: ['tankbuster', 'spread'], severity: 'high', summary: true,
        tell: 'Both tanks receive area tankbusters.',
        action: 'Tanks separate from each other and the party and mitigate.',
        consequence: 'Overlapping the tankbusters can kill other players.' },
      { id: 'ashes', name: 'Dark Ashes', categories: ['spread', 'aoe'], severity: 'high', summary: true,
        tell: 'An area appears under each player.',
        action: 'Spread so the areas do not overlap; keep a safe facing if Transmission is active.',
        consequence: 'Overlapping areas cause additional damage.' },
    ],
  }],
};
const northSouth = wholeParty([[-10, -30], [-3, -30], [3, -30], [10, -30], [-10, 30], [-3, 30], [3, 30], [10, 30]]);
const eastWest = wholeParty([[-30, -10], [-30, -3], [-30, 3], [-30, 10], [30, -10], [30, -3], [30, 3], [30, 10]]);
const ids = ['t1', 't2', 'h1', 'h2', 'd1', 'd2', 'd3', 'd4'];
const spots = wholeParty(ring(8, 32, 22.5));
export const abyssos6 = withVisuals(guide, {
  'hegemone/choros': trialSequence({ arena,
    captions: ['Choros Ixou: hands point to the first cones', 'Avoid the first pair', 'Read and avoid the next pair'],
    frames: [northSouth, northSouth, eastWest],
    effects: [90, 270].map((dir): Effect => ({ kind: 'cone', at: [0, 0], dir, angle: 80, r: 75, resolve: 1, steps: [0, 1] })).concat(
      [0, 180].map((dir): Effect => ({ kind: 'cone', at: [0, 0], dir, angle: 80, r: 75, resolve: 2, steps: [1, 2] }))),
    note: 'One representative order; floor tiles are not shown.',
    alt: 'Move away from the directions indicated by Hegemone’s hands. Read each subsequent pair and also watch floor tiles when they overlap.',
  }),
  'hegemone/transmission': trialSequence({ arena,
    captions: ['Transmission: timed cones follow player facing', 'Face outward before your timer expires'],
    frames: [spots, spots],
    effects: ids.flatMap((on, i): Effect[] => [
      { kind: 'cone', at: on, dir: i * 45 + 22.5, angle: 24, r: 30, resolve: 1 },
      { kind: 'arrow', from: polar(i * 45 + 22.5, 32), to: polar(i * 45 + 22.5, 44) },
    ]),
    note: 'Cone length illustrative; aim away from all players. Timers may be staggered.',
    alt: 'Before the Transmission timer expires, each marked player faces outward so their forced cone does not hit the party.',
  }),
  'hegemone/synergy': spreadOut({ arena, targets: ['t1', 't2'], r: 6,
    captions: ['Synergy: both tanks are targeted', 'Separate the tanks from each other and the party'],
    alt: 'Both tanks separate their Synergy area tankbusters from each other and from the rest of the party.',
  }),
  'hegemone/ashes': spreadOut({ arena,
    captions: ['Dark Ashes: each player is targeted', 'Spread the areas apart'],
    alt: 'Every player spreads their Dark Ashes area away from the other players.',
  }),
});
