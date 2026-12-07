import { ring, sharedBuster } from '../../diagram/templates';
import type { Effect } from '../../diagram/types';
import type { Guide } from '../types';
import { asphodelos2Moveset as inventory } from '../movesets/asphodelos-2';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena = { shape: 'square', edge: 'deadly' } as const;
const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: inventory.researchedOn,
    notes: 'Partial P2 Normal guide based on documentary sources and an independent pre-card audit; no footage, combat log or in-game verification. Flood layout and later combinations remain inventory gaps.' },
  encounters: [{ id: 'hippokampos', name: 'Hippokampos', coverage: { summary: 'partial', detailed: 'none' },
    overview: 'For Spoken Cataract, stand behind the head cleave and beside the body line. Pair for Predatory Sight; watch the detached head’s delayed half and separate the tank flare from the line stack.',
    mechanics: [
      { id: 'cataract', name: 'Spoken Cataract', categories: ['cleave', 'line'], severity: 'high', summary: true,
        tell: 'The head’s red indicator marks a half-arena cleave; the body’s yellow indicator marks a line in both directions.',
        action: 'Stand behind the head’s red cleave and to the side of the body’s front-to-back line.',
        consequence: 'The two overlapping attacks resolve quickly; a position safe from only one can still be hit.',
        details: ['When flooded, choose a safe raised platform or grate that also avoids both attacks.'],
      },
      { id: 'predatory', name: 'Predatory Sight', categories: ['stack', 'debuff'], severity: 'high', summary: true,
        tell: 'Red triangular markers appear on all players.',
        action: 'Each player touches at least one other player when the markers resolve.',
        consequence: 'A player without a partner takes extra damage and vulnerability.',
        details: ['A later spread can resolve immediately before this pairing mechanic.'],
      },
      { id: 'dissociation', name: 'Dissociation', categories: ['cleave', 'arena'], severity: 'high', summary: true,
        tell: 'The detached head points toward one side of the arena and attacks after a delay.',
        action: 'Move to the half away from the direction the head faces, while handling any other active attack.',
        consequence: 'The indicated half is struck during another mechanic.',
        details: ['Later this can overlap Shockwave or baited circles and Coherence.'],
      },
      { id: 'coherence', name: 'Coherence', categories: ['stack', 'line', 'tankbuster', 'proximity'], severity: 'high', summary: true,
        tell: 'One tank receives a flare marker and a non-tank receives a line stack.',
        action: 'The flare tank moves away and mitigates; everyone else shares the line stack away from the flare.',
        consequence: 'A nearby flare deals more damage to the group, and too few players sharing the line stack take heavy damage.',
      },
      { id: 'doubled', name: 'Doubled Impact', categories: ['tankbuster', 'stack'], severity: 'high', summary: true,
        tell: 'A shared tankbuster targets the tanks.',
        action: 'Both tanks share and mitigate the hit; the rest of the party stays clear.',
        consequence: 'The shared attack threatens an isolated tank or other players caught in it.',
      },
    ],
  }],
};
const safeCorners = wholeParty([[-30, 20], [-19, 20], [19, 20], [30, 20], [-30, 32], [-19, 32], [19, 32], [30, 32]]);
const pairs = wholeParty([[-28, -25], [-22, -25], [22, -25], [28, -25], [-28, 25], [-22, 25], [22, 25], [28, 25]]);
const west = wholeParty([[-33, -24], [-20, -24], [-33, -10], [-20, -10], [-33, 5], [-20, 5], [-33, 20], [-20, 20]]);
const flareAndStack = wholeParty([[-35, 12], [4, -30], [32, 40], [8, -20], [12, -10], [16, 0], [20, 10], [24, 20]]);
const ids = ['t1', 't2', 'h1', 'h2', 'd1', 'd2', 'd3', 'd4'];
export const asphodelos2 = withVisuals(guide, {
  'hippokampos/cataract': trialSequence({ arena,
    captions: ['Spoken Cataract: head half and body line', 'Stand behind the head and beside the line'],
    frames: [wholeParty(ring(8, 20, 22.5)), safeCorners],
    effects: [{ kind: 'half', at: [0, 0], dir: 0, resolve: 1 },
      { kind: 'line', from: [0, -50], dir: 180, width: 24, length: 100, resolve: 1 }],
    note: 'One illustrative orientation; flooded platforms and grates are not shown.',
    alt: 'The head strikes its front half while the body strikes a line both forward and backward. Stand behind the head and beside the line.',
  }),
  'hippokampos/predatory': trialSequence({ arena,
    captions: ['Predatory Sight: every player is marked', 'Touch at least one partner'],
    frames: [wholeParty(ring(8, 32, 22.5)), pairs],
    effects: ids.map((on): Effect => ({ kind: 'marker', marker: 'target', on, resolve: 1 })),
    note: 'Pairs illustrate the requirement; in-game markers are red triangles.',
    alt: 'Each player must touch at least one other player when Predatory Sight resolves. Four pairs are one valid example.',
  }),
  'hippokampos/dissociation': trialSequence({ arena,
    captions: ['Dissociation: detached head faces one half', 'Stay in the opposite half'],
    entities: [boss(), add('head', 'Head', [0, -42])],
    frames: [wholeParty(ring(8, 24, 22.5)), west],
    effects: [{ kind: 'half', at: [0, 0], dir: 90, resolve: 1 }, { kind: 'arrow', from: [0, -42], to: [15, -42] }],
    note: 'Example facing; flooded platforms and overlapping attacks are not shown.',
    alt: 'The detached head attacks the half it faces after a delay. Stand in the opposite half while handling other mechanics.',
  }),
  'hippokampos/coherence': trialSequence({ arena,
    captions: ['Coherence: tank flare and line stack', 'Tank separates; others share the line'],
    entities: [boss([0, -40], 180)], frames: [wholeParty(ring(8, 22, 22.5)), flareAndStack],
    effects: [{ kind: 'line', from: 'boss', dir: 'h1', width: 8, length: 100, resolve: 1 },
      { kind: 'marker', marker: 'flare', on: 't1', r: 8, resolve: 1 },
      { kind: 'marker', marker: 'line-stack', on: 'h1', r: 8, resolve: 1 }],
    note: 'Positions illustrative; flooded platforms are not shown.',
    alt: 'The flare tank separates and mitigates while all other players share the line stack away from the flare.',
  }),
  'hippokampos/doubled': sharedBuster({ arena,
    captions: ['Doubled Impact: shared tankbuster', 'Both tanks share and mitigate'],
    alt: 'Both tanks share Doubled Impact away from the rest of the party.',
  }),
});
