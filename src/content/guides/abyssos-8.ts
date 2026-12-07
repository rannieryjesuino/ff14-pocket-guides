import { ring } from '../../diagram/templates';
import type { Effect, Vec } from '../../diagram/types';
import type { Guide } from '../types';
import { abyssos8Moveset as inventory } from '../movesets/abyssos-8';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena = { shape: 'square', edge: 'wall' } as const;
const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: inventory.researchedOn,
    notes: 'Partial P8 Normal guide, using two written Normal guides and the independent pre-card inventory audit. No direct combat footage, log, or in-game verification. Footfalls and several late overlaps remain gaps; see the inventory.' },
  encounters: [{ id: 'hephaistos', name: 'Hephaistos', coverage: { summary: 'partial', detailed: 'none' },
    overview: 'Read Sunforge’s familiar: serpent means sides, phoenix means center. Look away from both Gorgon gazes and defeat the adds. Follow Cthonic Vent jumps, then find an untraced region for Torches and spread.',
    mechanics: [
      { id: 'sunforge', name: 'Sunforge', categories: ['line', 'cleave'], severity: 'high', summary: true,
        tell: 'Hephaistos summons either a serpent or a phoenix familiar.',
        action: 'Serpent: move to a side of the center line. Phoenix: move into the center, away from both sides.',
        consequence: 'The serpent strikes the middle; the phoenix strikes both sides.' },
      { id: 'gorgons', name: 'Into the Shadows / Gorgoneion', categories: ['gaze', 'adds', 'enrage'], severity: 'lethal', summary: true,
        tell: 'Two moving Gorgon gazes stop and emerge; the adds then begin a long cast.',
        action: 'Face away from both gazes as they emerge, then defeat both Gorgons before Gorgoneion finishes.',
        consequence: 'Looking at a gaze petrifies you. A completed Gorgoneion causes dangerous raid damage; the wiki is inconsistent on whether it always wipes.',
        roles: { tank: 'Pick up the Gorgons.', dps: 'Defeat both adds before their casts finish.', healer: 'Prepare for damage while the party handles the adds.' },
        details: ['Avoid the boss’s targeted Gorgospit line while attacking. Later illusions add edge lines.'] },
      { id: 'vent', name: 'Cthonic Vent', categories: ['tether', 'aoe'], severity: 'high', summary: true,
        tell: 'Hephaistos tethers to two puddles left by the corner proximity impacts.',
        action: 'Avoid the tethered puddles, then watch where the serpents jump and move away from the next eruptions.',
        consequence: 'Each active puddle erupts over a large area.',
        details: ['Later sequences can include additional jumps; follow the actual serpents.'] },
      { id: 'torches', name: 'Volcanic Torches + Hemitheos’s Flare', categories: ['arena', 'aoe', 'spread'], severity: 'lethal', summary: true,
        tell: 'Flames trace closed regions on the floor while players receive spread markers.',
        action: 'Find an untraced region, move there, and spread individual circles without crossing into the traced areas.',
        consequence: 'A closed region erupts; the wiki reports a lethal hit. Overlapping spreads add damage.',
        details: ['Later casts can use fewer flames; read the actual traced paths rather than a fixed safe side.'] },
      { id: 'flameviper', name: 'Flameviper', categories: ['tankbuster', 'line', 'debuff'], severity: 'high', summary: true,
        tell: 'Hephaistos targets the main tank with a heavy attack.',
        action: 'The tank mitigates and keeps the attack away from the party; others stay clear of the tank’s line.',
        consequence: 'The wiki describes a small line around the tank and a Bleeding effect.',
        roles: { tank: 'Mitigate and keep the line away from others.', healer: 'Heal the tank through the hit and Bleeding.' } },
    ],
  }],
};

// Coordinates, widths and spawn order below are representative examples, not assignments.
const sides = wholeParty([[-32, -30], [32, -30], [-32, -10], [32, -10], [-32, 10], [32, 10], [-32, 30], [32, 30]]);
const middle = wholeParty([[-8, -35], [8, -35], [-8, -15], [8, -15], [-8, 10], [8, 10], [-8, 30], [8, 30]]);
const south = wholeParty([[-14, 12], [-5, 12], [5, 12], [14, 12], [-14, 25], [-5, 25], [5, 25], [14, 25]]);
const north = wholeParty([[-14, -25], [-5, -25], [5, -25], [14, -25], [-14, -12], [-5, -12], [5, -12], [14, -12]]);
const safeQuadrant = wholeParty([[9, 9], [20, 9], [31, 9], [42, 9], [9, 21], [20, 21], [31, 21], [42, 21]]);
const tankLine = wholeParty([[0, -30], [-15, 14], [-5, 14], [5, 14], [15, 14], [-14, 27], [0, 28], [14, 27]]);
const ids = ['t1', 't2', 'h1', 'h2', 'd1', 'd2', 'd3', 'd4'];
const puddles: Vec[] = [[-30, -30], [30, -30], [-30, 30], [30, 30]];

export const abyssos8 = withVisuals(guide, {
  'hephaistos/sunforge': trialSequence({ arena,
    captions: ['Sunforge: serpent signals the middle line', 'Serpent: move to either side', 'Phoenix signals both sides', 'Phoenix: move to the center'],
    entities: [boss(), add('serpent', 'Serpent', [0, -43], [0, 1]), add('phoenix', 'Phoenix', [0, -43], [2, 3])],
    frames: [middle, sides, sides, middle], keyStep: 1,
    effects: [{ kind: 'line', from: [0, -50], dir: 180, width: 32, length: 100, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [-33, -50], dir: 180, width: 34, length: 100, resolve: 3, steps: [2, 3] },
      { kind: 'line', from: [33, -50], dir: 180, width: 34, length: 100, resolve: 3, steps: [2, 3] }],
    note: 'Alternative tells; widths and positions illustrative.',
    alt: 'For the serpent, leave the center line for either side. For the phoenix, leave both sides and stand in the center.',
  }),
  'hephaistos/gorgons': trialSequence({ arena,
    captions: ['Into the Shadows: two gazes move', 'Face away as both Gorgons emerge', 'Defeat both before Gorgoneion finishes'],
    entities: [boss([0, -42]), add('g1', 'Gorgon', [-20, -20]), add('g2', 'Gorgon', [20, -20])],
    frames: [south, south, south],
    effects: [{ kind: 'marker', marker: 'gaze', on: 'g1', resolve: 1, steps: [0, 1] },
      { kind: 'marker', marker: 'gaze', on: 'g2', resolve: 1, steps: [0, 1] },
      ...[[-14, 12], [-5, 12], [5, 12], [14, 12], [-14, 25], [-5, 25], [5, 25], [14, 25]].map((p): Effect => ({ kind: 'arrow', from: p as Vec, to: [p[0]!, p[1]! + 8], steps: [0, 1] }))],
    note: 'One illustrative spawn arrangement; boss line and later edge attacks are not shown.',
    alt: 'Turn away from both Gorgon gazes as they emerge, then defeat both adds before Gorgoneion finishes.',
  }),
  'hephaistos/vent': trialSequence({ arena,
    captions: ['Cthonic Vent: two puddles are tethered', 'Avoid the tethered puddles', 'Avoid the puddles the serpents jump to'],
    entities: [boss(), ...puddles.map((p, i) => add(`p${i}`, 'Puddle', p))],
    frames: [south, south, north],
    effects: [{ kind: 'tether', from: 'boss', to: 'p0', steps: [0, 1] }, { kind: 'tether', from: 'boss', to: 'p1', steps: [0, 1] },
      { kind: 'circle', at: 'p0', r: 22, resolve: 1, steps: [0, 1] }, { kind: 'circle', at: 'p1', r: 22, resolve: 1, steps: [0, 1] },
      { kind: 'arrow', from: puddles[0]!, to: puddles[2]!, steps: [1, 2] }, { kind: 'arrow', from: puddles[1]!, to: puddles[3]!, steps: [1, 2] },
      { kind: 'circle', at: 'p2', r: 22, resolve: 2, steps: [1, 2] }, { kind: 'circle', at: 'p3', r: 22, resolve: 2, steps: [1, 2] }],
    note: 'One representative jump; later sequences can have additional jumps.',
    alt: 'Avoid the two tethered puddles, then follow the serpents and avoid the puddles they land in. Continue watching for later jumps.',
  }),
  'hephaistos/torches': trialSequence({ arena,
    captions: ['Volcanic Torches: flames trace closed regions', 'Find an untraced region and spread'],
    frames: [wholeParty(ring(8, 15, 22.5)), safeQuadrant],
    effects: [
      ...([
        { from: [-50, -50], dir: 90, length: 100 }, { from: [-50, 0], dir: 90, length: 100 },
        { from: [-50, 50], dir: 90, length: 50 }, { from: [-50, -50], dir: 180, length: 100 },
        { from: [0, -50], dir: 180, length: 100 }, { from: [50, -50], dir: 180, length: 50 },
      ] as { from: Vec; dir: number; length: number }[]).map((line): Effect => ({ kind: 'line', ...line, width: 1, tone: 'ice' })),
      { kind: 'line', from: [-50, -25], dir: 90, width: 50, length: 50, resolve: 1 },
      { kind: 'line', from: [0, -25], dir: 90, width: 50, length: 50, resolve: 1 },
      { kind: 'line', from: [-50, 25], dir: 90, width: 50, length: 50, resolve: 1 },
      ...ids.map((on): Effect => ({ kind: 'marker', marker: 'spread', on, r: 3, resolve: 1 })),
    ],
    note: 'One schematic layout; blue traces are illustrative. Follow the live flame paths.',
    alt: 'Find a region not enclosed by the moving flames, then spread individual markers inside it. The safe region varies.',
  }),
  'hephaistos/flameviper': trialSequence({ arena,
    captions: ['Flameviper: a line tankbuster', 'Tank mitigates; everyone else stays clear'],
    frames: [tankLine, tankLine],
    effects: [{ kind: 'line', from: [0, 0], dir: 0, width: 10, length: 50, resolve: 1 },
      { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 1 }],
    note: 'Line width and positions illustrative.',
    alt: 'The main tank mitigates Flameviper while the rest of the party stays clear of the tank’s line.',
  }),
});
