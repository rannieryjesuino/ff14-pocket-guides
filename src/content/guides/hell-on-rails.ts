import { boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { hellOnRailsMoveset as inventory } from '../movesets/hell-on-rails';
import type { Guide } from '../types';
import type { ArenaDef } from '../../diagram/types';
import { withVisuals } from './shared';

const car: ArenaDef = { shape: 'square', hazardSides: ['e', 'w'] };
const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: inventory.researchedOn,
    notes: 'Selective Normal Summary based on an independently audited inventory. No in-game or raw combat-log verification. Other mechanics remain uncovered, including the add-phase check and the car escape.' },
  encounters: [{ id: 'doomtrain', name: 'Doomtrain', coverage: { summary: 'partial', detailed: 'none' },
    overview: 'Watch the train car and avoid its open sides. The add phase and several other mechanics are not yet covered.',
    mechanics: [
      { id: 'lightning-burst', name: 'Lightning Burst', categories: ['tankbuster', 'aoe'], severity: 'high', summary: true,
        tell: 'Both tanks are targeted with area tankbusters.',
        action: 'Tanks move apart from each other and the party, then mitigate.',
        roles: { tank: 'Separate and mitigate.', healer: 'Stay clear of both tanks and prepare to heal.' },
        consequence: 'Nearby players are hit by the tankbusters.' },
      { id: 'windpipe', name: 'Windpipe', categories: ['knockback', 'arena'], severity: 'lethal', summary: true,
        tell: 'The train draws in air at the front of the car.',
        action: 'Move toward the rear before the pull, or use knockback immunity; avoid the front two rows.',
        consequence: 'The pull can carry players into the front area attack.' },
      { id: 'derailment-siege', name: 'Derailment Siege', categories: ['tower', 'stack'], severity: 'high', summary: true,
        tell: 'A shared tower appears near the front of the car.',
        action: 'Gather in the tower and remain together for all three hits.',
        consequence: 'The tower shares damage across the party.',
        details: ['The car is destroyed afterward; the escape is not shown in this diagram.'] },
    ] }],
};
const spread = wholeParty([[-31, -12], [31, -12], [-20, 20], [-10, 28], [0, 20], [10, 28], [20, 20], [0, 36]]);
const middle = wholeParty([[-30, 2], [-20, 7], [-10, 2], [0, 7], [10, 2], [20, 7], [30, 2], [0, 17]]);
const rear = wholeParty([[-30, 25], [-20, 31], [-10, 25], [0, 31], [10, 25], [20, 31], [30, 25], [0, 40]]);
const pulled = wholeParty([[-30, 10], [-20, 16], [-10, 10], [0, 16], [10, 10], [20, 16], [30, 10], [0, 25]]);
const tower = wholeParty([[-15, -25], [-5, -25], [5, -25], [15, -25], [-15, -15], [-5, -15], [5, -15], [15, -15]]);
export const hellOnRails = withVisuals(guide, {
  'doomtrain/lightning-burst': trialSequence({ arena: car, captions: ['Lightning Burst: separate the two tankbusters'],
    entities: [boss([0, -48], 180)], frames: [spread],
    effects: [{ kind: 'marker', marker: 'tankbuster', on: 't1', r: 10, resolve: 0 }, { kind: 'marker', marker: 'tankbuster', on: 't2', r: 10, resolve: 0 }, { kind: 'circle', at: 't1', r: 10, resolve: 0 }, { kind: 'circle', at: 't2', r: 10, resolve: 0 }],
    note: 'Car proportions, tankbuster radii and positions are illustrative.', alt: 'Both tanks separate their area tankbusters from one another and from the rest of the party.' }),
  'doomtrain/windpipe': trialSequence({ arena: car,
    captions: ['Windpipe: the train begins drawing in air', 'Move toward the rear of the car', 'The pull precedes the front-row attack'],
    entities: [boss([0, -48], 180)], frames: [middle, rear, pulled],
    effects: [{ kind: 'line', from: [0, -50], dir: 180, width: 100, length: 33.33, resolve: 2 }, { kind: 'arrow', from: [0, 35], to: [0, 18], steps: [2, 2] }],
    note: 'Two front rows shown; car proportions, positions and pull distance are illustrative.',
    alt: 'Move toward the rear before Windpipe pulls the party toward the train; the front two rows are then struck.' }),
  'doomtrain/derailment-siege': trialSequence({ arena: car, captions: ['Derailment Siege: a tower appears at the front', 'Gather inside for all three hits'],
    entities: [boss([0, -48], 180)], frames: [rear, tower],
    effects: [{ kind: 'tower', at: [0, -20], r: 21, resolve: 1 }],
    note: 'Car proportions, tower size and positions are illustrative; the subsequent escape is not shown.',
    alt: 'The full party gathers in the front tower and stays for the three shared hits.' }),
});
