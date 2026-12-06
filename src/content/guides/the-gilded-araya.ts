import { ring } from '../../diagram/templates';
import type { Guide } from '../types';
import { gildedArayaMoveset as inventory } from '../movesets/the-gilded-araya';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena = { shape: 'circle', edge: 'deadly' } as const;
const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: inventory.researchedOn,
    notes: 'Partial Normal guide based on written sources and an independent pre-card inventory audit. No direct video, log or in-game verification. Later variants and other attacks remain uncovered.' },
  encounters: [{ id: 'asura', name: 'Asura', coverage: { summary: 'partial', detailed: 'none' },
    overview: 'Find the gaps between Asuri Chakra rings. For Iconography, resolve the boss attack, then read the larger repeat from the giant clone; later locate the clone again after it moves.',
    mechanics: [
      { id: 'chakra', name: 'Asuri Chakra', categories: ['aoe', 'donut'], severity: 'high', summary: true,
        tell: 'A center circle and concentric rings appear with narrow gaps between them.',
        action: 'Stand in a gap between the marked rings. On later casts, also separate any player-targeted circles.',
        consequence: 'A marked ring or overlapping player circle deals avoidable damage.',
      },
      { id: 'pedestal', name: 'Iconography: Pedestal Purge', categories: ['aoe'], severity: 'high', summary: true,
        tell: 'Asura marks a circle around herself while tethered to a giant clone.',
        action: 'Move out of the boss circle, then move away from the giant clone for its larger repeat.',
        consequence: 'The clone’s repeat covers a much larger area than the boss attack.',
        details: ['Later Iconic Transcendence moves the clone before its repeat; find its new location.'],
      },
      { id: 'wheel', name: 'Iconography: Wheel of Deincarnation', categories: ['donut'], severity: 'high', summary: true,
        tell: 'A donut surrounds Asura while a giant clone prepares the same attack.',
        action: 'Move into the boss’s safe center, then toward the giant clone for its larger donut.',
        consequence: 'Standing in either donut deals avoidable damage.',
        details: ['The clone can relocate before later repeats; use its current position.'],
      },
      { id: 'bladewise', name: 'Iconography: Bladewise', categories: ['line'], severity: 'high', summary: true,
        tell: 'Asura marks a line while a giant clone prepares a wider repeat.',
        action: 'Move to the side of the boss line, then to a safe side of the giant clone’s wider line.',
        consequence: 'The wider repeat can hit players who return to the middle too early.',
        details: ['After Iconic Transcendence, check where the clone moved before choosing a side.'],
      },
    ],
  }],
};
const clone = add('clone', 'Clone', [0, -43]);
const south = wholeParty([[-21, 18], [-8, 18], [5, 18], [18, 18], [-21, 30], [-8, 30], [5, 30], [18, 30]]);
const north = wholeParty([[-12, -26], [-4, -26], [4, -26], [12, -26], [-12, -16], [-4, -16], [4, -16], [12, -16]]);
const sides = wholeParty([[-30, -20], [30, -20], [-30, -8], [30, -8], [-30, 5], [30, 5], [-28, 18], [28, 18]]);
export const gildedAraya = withVisuals(guide, {
  'asura/chakra': trialSequence({ arena,
    captions: ['Asuri Chakra: center and rings light up', 'Stand in a gap between the rings'],
    frames: [wholeParty(ring(8, 27, 22.5)), wholeParty(ring(8, 14, 22.5))],
    effects: [{ kind: 'circle', at: [0, 0], r: 10, resolve: 1 },
      { kind: 'donut', at: [0, 0], inner: 18, outer: 24, resolve: 1 },
      { kind: 'donut', at: [0, 0], inner: 32, outer: 38, resolve: 1 }],
    note: 'Ring widths and positions illustrative; later player spreads are not shown.',
    alt: 'Avoid the center and marked concentric rings by standing in a gap. Later, separate marked player circles as well.',
  }),
  'asura/pedestal': trialSequence({ arena, entities: [boss(), clone],
    captions: ['Pedestal Purge: boss circle', 'Move out of the boss circle', 'Move away from the clone repeat'],
    frames: [wholeParty(ring(8, 9, 22.5)), wholeParty(ring(8, 20, 22.5)), south],
    effects: [{ kind: 'circle', at: 'boss', r: 12, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: 'clone', r: 40, resolve: 2, steps: [1, 2] }],
    note: 'Sizes illustrative; the clone can relocate on later casts.',
    alt: 'Move out of Asura’s circle, then away from the giant clone’s larger circle. Find the clone again if it relocates.',
  }),
  'asura/wheel': trialSequence({ arena, entities: [boss(), clone],
    captions: ['Wheel: boss donut', 'Move inside the boss donut', 'Move toward the clone’s safe center'],
    frames: [wholeParty(ring(8, 25, 22.5)), wholeParty(ring(8, 9, 22.5)), north],
    effects: [{ kind: 'donut', at: 'boss', inner: 14, outer: 70, resolve: 1, steps: [0, 1] },
      { kind: 'donut', at: 'clone', inner: 36, outer: 110, resolve: 2, steps: [1, 2] }],
    note: 'Sizes illustrative; the clone can relocate on later casts.',
    alt: 'Move inside the boss donut, then toward the giant clone to enter its donut’s safe center. Check its new location if it moves.',
  }),
  'asura/bladewise': trialSequence({ arena, entities: [boss(), clone],
    captions: ['Bladewise: boss line', 'Move beside the boss line', 'Stay aside of the wider clone line'],
    frames: [wholeParty(ring(8, 18, 22.5)), sides, sides],
    effects: [{ kind: 'line', from: [0, 0], dir: 180, width: 14, length: 50, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [0, -50], dir: 180, width: 32, length: 100, resolve: 2, steps: [1, 2] }],
    note: 'Line widths illustrative; the clone can relocate on later casts.',
    alt: 'Dodge the boss line, then stay beside the giant clone’s wider line. Recheck the clone position if it moves.',
  }),
});
