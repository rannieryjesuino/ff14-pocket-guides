import { ring } from '../../diagram/templates';
import type { Effect } from '../../diagram/types';
import type { Guide } from '../types';
import { abyssalFractureMoveset as inventory } from '../movesets/the-abyssal-fracture';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena = { shape: 'square', edge: 'deadly' } as const;
const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: inventory.researchedOn,
    notes: 'Partial Normal guide from documentary sources and an independent pre-card inventory audit. No fight footage, raw log or in-game verification. Many later attacks and overlaps remain inventory gaps.' },
  encounters: [{ id: 'zeromus', name: 'Zeromus', coverage: { summary: 'partial', detailed: 'none' },
    overview: 'Heal Abyssal Nox Doom to full while avoiding the rays. Share the line stack and Flare tower. For Meteor Impact, stretch your tether and separate your line from the others.',
    mechanics: [
      { id: 'nox', name: 'Abyssal Nox', categories: ['raidwide', 'debuff', 'aoe'], severity: 'lethal', summary: true,
        tell: 'The party falls to 1 HP with Doom while rays point to circles that will explode.',
        action: 'Healers restore every player to full HP before Doom expires. Everyone avoids the ray endpoints.',
        consequence: 'Doom kills players who are not healed to full; the marked circles deal avoidable damage.',
        roles: { healer: 'Heal every affected player to full while staying clear of the ray endpoints.' },
        uncertain: 'Sources disagree on the Doom duration; the diagram uses representative ray endpoints.',
      },
      { id: 'meteor-impact', name: 'Meteor Impact', categories: ['tether', 'line'], severity: 'lethal', summary: true,
        tell: 'A central meteor tethers every player with a line that changes as it is stretched.',
        action: 'Spread around the arena and stretch each tether until it becomes thin. Keep your line separate from the others.',
        consequence: 'A tether that remains too short can kill; overlapping player lines also cause damage.',
        details: ['When cracked meteors are present later, also keep tether lines off them.'],
      },
      { id: 'flare', name: 'Flare', categories: ['tower', 'stack', 'line'], severity: 'high', summary: true,
        tell: 'A stack tower appears, followed by a fireball projecting radial lines.',
        action: 'Share the tower with the party, then move between the fireball’s projected lines.',
        consequence: 'The tower and subsequent lines deal damage if handled incorrectly.',
      },
      { id: 'sable', name: 'Sable Thread', categories: ['line', 'stack'], severity: 'high', summary: true,
        tell: 'A line stack hits the party repeatedly.',
        action: 'Share the line stack and heal through the repeated hits; the wiki says the two closest players take extra damage.',
        consequence: 'Too few players sharing the repeated attack can be overwhelmed.',
        uncertain: 'Written guides disagree on the number of hits.',
      },
    ],
  }],
};
const members = ['t1', 't2', 'h1', 'h2', 'd1', 'd2', 'd3', 'd4'];
const center = wholeParty(ring(8, 13, 22.5));
const tower = wholeParty(ring(8, 6, 22.5, [0, 18]));
const stack = wholeParty([[0, -10], [0, -2], [0, 7], [0, 15], [0, 23], [0, 31], [0, 39], [0, 46]]);
const tetherEffects: Effect[] = members.map((to) => ({ kind: 'tether', from: 'meteor', to, tone: 'danger' }));
export const abyssalFracture = withVisuals(guide, {
  'zeromus/nox': trialSequence({ arena,
    captions: ['Abyssal Nox: 1 HP and Doom on the party', 'Heal everyone to full and avoid ray endpoints'],
    frames: [center, center],
    effects: [
      ...members.map((on): Effect => ({ kind: 'marker', marker: 'doom', on, resolve: 1 })),
      ...([[0, -37], [37, 0], [0, 37], [-37, 0]] as [number, number][]).map((at): Effect => ({ kind: 'circle', at, r: 10, resolve: 1 })),
      ...([[0, -37], [37, 0], [0, 37], [-37, 0]] as [number, number][]).map((to): Effect => ({ kind: 'arrow', from: [0, 0], to })),
    ],
    note: 'Ray endpoints and safe positions are representative.',
    alt: 'Abyssal Nox leaves the party at one HP with Doom. Heal everyone to full before it expires while avoiding the exploding ray endpoints.',
  }),
  'zeromus/meteor-impact': trialSequence({ arena,
    captions: ['Meteor Impact: everyone is tethered', 'Spread and stretch each tether'],
    entities: [add('meteor', 'Meteor', [0, 0])],
    frames: [wholeParty(ring(8, 19, 22.5)), wholeParty(ring(8, 39, 22.5))], effects: tetherEffects,
    note: 'Distances illustrative. Later cracked meteors are not shown.',
    alt: 'All players spread to stretch their central meteor tethers until thin, keeping their lines apart. Later keep these lines off cracked meteors.',
  }),
  'zeromus/flare': trialSequence({ arena,
    captions: ['Flare: a stack tower appears', 'Share the tower', 'Move between the fireball lines'],
    entities: [boss(), add('flare', 'Flare', [0, 18], [1, 2])],
    frames: [wholeParty(ring(8, 28, 22.5)), tower, wholeParty(ring(8, 28, 22.5, [0, 18]))],
    effects: [{ kind: 'tower', at: [0, 18], r: 10, resolve: 1, steps: [0, 1] },
      ...[0, 90, 180, 270].map((dir): Effect => ({ kind: 'line', from: [0, 18], dir, width: 6, length: 80, resolve: 2, steps: [1, 2] }))],
    note: 'Tower, line count and spacing are representative.',
    alt: 'Share the Flare tower with the party, then move between the fireball’s radial lines.',
  }),
  'zeromus/sable': trialSequence({ arena,
    captions: ['Sable Thread: repeated line stack', 'Share the hits and heal through them'],
    entities: [boss([0, -40], 180)], frames: [stack, stack],
    effects: [{ kind: 'marker', marker: 'line-stack', on: 'h1', r: 8, resolve: 1 }],
    note: 'Alignment illustrative; sources differ on hit count.',
    alt: 'The party shares a repeated line stack and heals through it. The closest two players take additional damage according to the wiki.',
  }),
});
