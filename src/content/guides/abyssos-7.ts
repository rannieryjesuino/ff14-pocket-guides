import { inOrOut, spreadOut } from '../../diagram/templates';
import type { Guide } from '../types';
import { abyssos7Moveset as inventory } from '../movesets/abyssos-7';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena = { shape: 'circle', edge: 'deadly' } as const;
const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: inventory.researchedOn,
    notes: 'Partial P7 Normal guide from documentary sources and independent pre-card audit. No direct footage or log. Bough, bird charges, towers, knockback and later overlaps remain gaps.' },
  encounters: [{ id: 'agdistis', name: 'Agdistis', coverage: { summary: 'partial', detailed: 'none' },
    overview: 'Avoid the open edge. Io fills its platform, so use the bridges; return to the center for Glare only after the platform is restored.',
    mechanics: [
      { id: 'io', name: 'Static Moon', categories: ['adds', 'aoe', 'arena'], severity: 'high', summary: true,
        tell: 'Immature Io appears on a small platform during Forbidden Fruit.',
        action: 'Leave the Io’s platform before it attacks; the connecting bridges can be safe.',
        consequence: 'Static Moon covers the small platform and deals heavy damage.',
        details: ['Later adds can overlap other mechanics; check each platform and bridge before moving.'] },
      { id: 'glare', name: "Hemitheos's Glare III", categories: ['donut', 'arena'], severity: 'high', summary: true,
        tell: 'A large donut attack leaves the center safe.',
        action: 'Move into the safe center. If the arena is broken, wait until the platform is restored before crossing the gap.',
        consequence: 'The donut deals damage; crossing a missing floor section can cause a fatal fall.' },
      { id: 'aero', name: 'Hemitheos’s Aero (tankbusters)', categories: ['tankbuster', 'spread'], severity: 'high', summary: true,
        tell: 'Both tanks receive separate area tankbusters.',
        action: 'Tanks separate from each other and the party and mitigate.',
        consequence: 'The large areas can kill other players.', uncertain: 'Sources disagree on the cast suffix II versus III.' },
      { id: 'holy', name: "Hemitheos's Holy", categories: ['spread', 'aoe'], severity: 'high', summary: true,
        tell: 'Each player receives an area attack.',
        action: 'Spread so the areas do not overlap.', consequence: 'Overlapping areas cause additional damage.' },
    ],
  }],
};
const bridges = wholeParty([[-8, -11], [-12, -4], [-16, 3], [8, -11], [12, -4], [16, 3], [-5, 20], [5, 20]]);
const platforms = wholeParty([[0, -25], [5, -25], [-5, -25], [-25, 20], [-22, 20], [-28, 20], [22, 20], [28, 20]]);
export const abyssos7 = withVisuals(guide, {
  'agdistis/io': trialSequence({ arena,
    captions: ['Static Moon: Io occupies the platforms', 'Use a bridge outside the platform attacks'],
    entities: [boss([0, -47]), add('n', 'Io', [0, -25]), add('w', 'Io', [-25, 20]), add('e', 'Io', [25, 20])],
    frames: [platforms, bridges],
    effects: [
      { kind: 'line', from: [0, -25], dir: 209, width: 10, length: 52, tone: 'neutral' },
      { kind: 'line', from: [0, -25], dir: 151, width: 10, length: 52, tone: 'neutral' },
      { kind: 'line', from: [-25, 20], dir: 90, width: 10, length: 50, tone: 'neutral' },
      { kind: 'circle', at: 'n', r: 12, resolve: 1 }, { kind: 'circle', at: 'w', r: 12, resolve: 1 }, { kind: 'circle', at: 'e', r: 12, resolve: 1 },
    ],
    note: 'Three-Io example; the area outside the illustrated platforms and bridges is void. Dimensions schematic.',
    alt: 'When Io appears on a small platform, Static Moon covers that platform. Move onto a connecting bridge if it is safe from the other active attacks.',
  }),
  'agdistis/glare': inOrOut({ arena, shape: 'donut', r: 15,
    captions: ['Glare III: a large donut is marked', 'Move to the safe center when the floor returns'],
    note: 'Restored full arena shown; do not cross a gap before the platform returns.',
    alt: 'Move into the safe center of Glare III, waiting for the broken platform to be restored before crossing a gap.',
  }),
  'agdistis/aero': spreadOut({ arena, targets: ['t1', 't2'], r: 6,
    captions: ['Aero: both tanks are targeted', 'Tanks separate from the party and each other'],
    note: 'Full arena shown; use safe platforms when the arena is broken.',
    alt: 'Both tanks separate their area tankbusters from each other and the rest of the party.',
  }),
  'agdistis/holy': spreadOut({ arena,
    captions: ['Holy: each player is targeted', 'Spread the areas apart'],
    alt: 'All players spread their individual Holy areas apart.',
  }),
});
