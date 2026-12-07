import { sideCleave } from '../../diagram/templates';
import type { Effect } from '../../diagram/types';
import { voidcastDaisMoveset as inventory } from '../movesets/the-voidcast-dais';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena = { shape: 'square', edge: 'deadly' } as const;
const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: inventory.researchedOn,
    notes: 'Partial Normal guide from written sources and an independent pre-card inventory audit. No direct combat footage, log or in-game verification. Several opening and late mechanics remain uncovered.' },
  encounters: [{ id: 'golbez', name: 'Golbez', coverage: { summary: 'partial', detailed: 'none' },
    overview: 'Watch where Golbez faces for Crescent Blade. After empowerment, leave the following point-blank attack, then handle the markers. Position for the tower knockback, dodge the orb lanes in their spawn order, and split for the healer line stacks.',
    mechanics: [
      { id: 'crescent', name: 'Crescent Blade', categories: ['cleave'], severity: 'high', summary: true,
        tell: 'Golbez faces a player and prepares a frontal half-arena cleave.',
        action: 'Move behind him before the cleave resolves.',
        consequence: 'Players in front are hit by the cleave.',
      },
      { id: 'shadow', name: 'Shadow Crescent', categories: ['cleave', 'aoe', 'spread', 'stack'], severity: 'high', summary: true,
        tell: 'Azdaja’s Shadow empowers the next Crescent: a frontal cleave is followed quickly by a point-blank attack.',
        action: 'Get behind Golbez for the cleave, then move out of the point-blank area. Resolve the following spread or stack markers as shown.',
        consequence: 'The second attack follows quickly; spread circles or an unshared stack add further damage.',
        uncertain: 'Sources differ on exact marker timing; watch the live markers.',
      },
      { id: 'towers', name: 'Dragon’s Descent towers', categories: ['knockback', 'tower', 'arena'], severity: 'high', summary: true,
        tell: 'A player receives a knockback marker and two towers appear, marked with one and three spires.',
        action: 'Position for the push without falling; put at least one player in the one-spire tower and at least three in the three-spire tower.',
        consequence: 'An unsoaked tower damages the party, and the knockback can carry players off the platform.',
        details: ['A dragon then tethers a player and fires a line toward them; direct it away from the party.'],
        uncertain: 'Sources differ on precise marker positioning. The diagram shows tower occupancy only, not an exact knockback setup.',
      },
      { id: 'gale', name: 'Gale Sphere', categories: ['line', 'arena'], severity: 'high', summary: true,
        tell: 'Four phantoms appear around the arena in sequence and create orb lanes.',
        action: 'Remember their order and dodge each line in that order; move into a cleared lane when needed.',
        consequence: 'Standing in an active lane takes avoidable damage.',
        details: ['A later Gale Sphere leads into Shadow Crescent; be ready to move behind the boss and then out.'],
      },
      { id: 'eventide', name: 'Eventide Fall', categories: ['line', 'stack', 'debuff'], severity: 'high', summary: true,
        tell: 'Both healers receive line-stack markers.',
        action: 'Split into two groups, one per healer, and keep the two line stacks separate.',
        consequence: 'The first hit applies magic vulnerability, so taking both line attacks is dangerous.',
        details: ['A later Lingering Spark leads into this mechanic; dodge the baited circles before dividing.'],
      },
    ],
  }],
};

const behind = wholeParty([[-22, 12], [-10, 14], [2, 15], [14, 14], [-25, 25], [-12, 27], [2, 28], [16, 25]]);
const farBehind = wholeParty([[-30, 20], [-18, 20], [-6, 21], [8, 21], [-30, 32], [-18, 32], [-6, 33], [8, 33]]);
const towerPositions = wholeParty([[-26, 0], [21, -3], [30, -3], [26, 5], [-14, 20], [-4, 23], [8, 23], [19, 20]]);
const galeWait = wholeParty([[15, -20], [27, -20], [15, 0], [27, 0], [15, 20], [27, 20], [15, 40], [27, 40]]);
const galeSafe = wholeParty([[-20, -20], [-2, -20], [-20, 0], [-2, 0], [-20, 20], [-2, 20], [-20, 35], [-2, 35]]);
const twoGroups = wholeParty([[-25, 10], [25, 10], [-25, 18], [25, 18], [-31, 18], [-19, 18], [19, 18], [31, 18]]);
const effectsGale: Effect[] = [
  ...[-30, -10, 10, 30].map((y): Effect => ({ kind: 'line', from: [-50, y], dir: 90, width: 8, length: 100, resolve: 1, steps: [0, 1] })),
  ...[-30, -10, 10, 30].map((x): Effect => ({ kind: 'line', from: [x, 50], dir: 0, width: 8, length: 100, resolve: 2, steps: [1, 2] })),
];

export const voidcastDais = withVisuals(guide, {
  'golbez/crescent': sideCleave({ arena, dangerDir: 0,
    captions: ['Crescent Blade: Golbez faces a player', 'Move behind the boss'],
    alt: 'Golbez cleaves the half in front of him. Move behind him before the hit.',
    note: 'Facing and positions illustrative.',
  }),
  'golbez/shadow': trialSequence({ arena,
    captions: ['Shadow Crescent: frontal cleave', 'Get behind the boss', 'Move out of the point-blank follow-up'],
    frames: [behind, behind, farBehind],
    effects: [{ kind: 'half', at: [0, 0], dir: 0, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [0, 0], r: 16, resolve: 2, steps: [1, 2] }],
    note: 'Positions and size illustrative. Subsequent stack or spread markers are not shown.',
    alt: 'Get behind Golbez for the frontal cleave, then move out of the quick point-blank attack. Resolve the following stack or spread markers.',
  }),
  'golbez/towers': trialSequence({ arena,
    captions: ['Knockback and two meteor towers appear', 'Land safely: at least one and three players'],
    entities: [boss([0, -38]), add('one', '1', [-26, -10]), add('three', '3', [26, -10])],
    frames: [towerPositions, towerPositions],
    effects: [{ kind: 'tower', at: [-26, 0], r: 9, resolve: 1 }, { kind: 'tower', at: [26, 0], r: 9, resolve: 1 }],
    note: 'Occupancy example only; the knockback path and marker placement are not shown.',
    alt: 'Position for the knockback without falling. Soak the one-spire tower with at least one player and the three-spire tower with at least three.',
  }),
  'golbez/gale': trialSequence({ arena,
    captions: ['Gale Sphere: remember clone spawn order', 'Avoid the first orb lane', 'Move clear of the next lane'],
    entities: [boss(), add('first', '1', [-43, -20]), add('second', '2', [20, 43])],
    frames: [galeWait, galeWait, galeSafe], effects: effectsGale,
    note: 'Two of four clone waves illustrated; lane count, positions and widths are representative.',
    alt: 'Phantoms appear in sequence and their orbs attack in that order. Avoid each lane and move into cleared space for the next.',
  }),
  'golbez/eventide': trialSequence({ arena,
    captions: ['Eventide Fall: both healers are marked', 'Split into two separate groups'],
    frames: [twoGroups, twoGroups],
    effects: [{ kind: 'marker', marker: 'line-stack', on: 'h1', r: 8, resolve: 1 },
      { kind: 'marker', marker: 'line-stack', on: 'h2', r: 8, resolve: 1 }],
    note: 'Group positions are illustrative; keep the two lines separate.',
    alt: 'Each healer receives a line stack. Divide into two groups, one for each healer, and avoid taking both hits.',
  }),
});
