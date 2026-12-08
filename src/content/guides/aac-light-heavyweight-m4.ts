import { ring } from '../../diagram/templates';
import type { DiagramDef } from '../../diagram/types';
import { aacLightHeavyweightM4Moveset as inventory } from '../movesets/aac-light-heavyweight-m4';
import type { Guide } from '../types';
import { boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena = { shape: 'square', edge: 'deadly' } as const;
const grid = (d: DiagramDef, broken: number[][][] = []): DiagramDef => ({ ...d, custom: { id: 'm1-tiles', params: { broken } } });
const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: inventory.researchedOn,
    notes: 'Selective Normal coverage after independent inventory audit. No in-game or combat-log verification; other mechanics remain uncovered.' },
  encounters: [{ id: 'wicked-thunder', name: 'Wicked Thunder', coverage: { summary: 'partial', detailed: 'none' },
    overview: 'The 4×4 arena has an open edge. Watch for the cannon destroying three columns and for the boss and clones attacking in sequence.',
    mechanics: [
      { id: 'stampeding', name: 'Stampeding Thunder', categories: ['arena', 'aoe'], severity: 'lethal', summary: true,
        tell: 'The boss aims the cannon across three columns of the floor.', action: 'Move into the untouched outer column. After the cannon hits, stay off the three columns when the floor breaks.', consequence: 'Players on destroyed tiles fall to their deaths.', details: ['This is one example: the safe column may be on either side.'] },
      { id: 'hypercannon', name: 'Wicked Hypercannon', categories: ['stack', 'line'], severity: 'lethal', summary: true,
        tell: 'Below 20% health, the boss attacks repeatedly along the remaining column.', action: 'Stay together in the remaining column; heal and mitigate the repeated shared hits. Dodge the baited circles between casts.', consequence: 'The repeated damage acts as a soft enrage.' },
      { id: 'sidewise', name: 'Sidewise Spark', categories: ['cleave'], severity: 'high', summary: true,
        tell: 'Lightning gathers on one side of the boss.', action: 'Move to the opposite side of the boss before the half-arena cleave.', consequence: 'The charged side is struck.' },
      { id: 'jolt', name: 'Wicked Jolt', categories: ['tankbuster', 'line'], severity: 'high', summary: true,
        tell: 'The boss aims a line tankbuster at the tank.', action: 'The tank mitigates and keeps the line away from the party.', roles: { tank: 'Aim the line away and mitigate.', healer: 'Be ready to heal the tank.' }, consequence: 'The line deals heavy magical damage.' },
    ] }],
};
const start = wholeParty(ring(8, 25, 22.5));
const west = wholeParty([[-44,-38],[-32,-38],[-44,-13],[-32,-13],[-44,12],[-32,12],[-44,37],[-32,37]]);
const finalLine = wholeParty([[-44,-25],[-32,-25],[-44,-8],[-32,-8],[-44,9],[-32,9],[-44,26],[-32,26]]);
const left = wholeParty([[-40,-30],[-27,-30],[-40,-15],[-27,-15],[-40,10],[-27,10],[-40,25],[-27,25]]);
const tank = wholeParty([[0,-28],[-30,20],[-20,28],[-10,20],[0,28],[10,20],[20,28],[30,20]]);
const gone = [[1,0],[2,0],[3,0],[1,1],[2,1],[3,1],[1,2],[2,2],[3,2],[1,3],[2,3],[3,3]];
export const aacLightHeavyweightM4 = withVisuals(guide, {
  'wicked-thunder/stampeding': grid(trialSequence({ arena, captions: ['Stampeding Thunder: cannon covers three columns', 'Move to the untouched outer column', 'The marked columns break after the hits'],
    frames: [start,west,west], entities: [boss([12.5,-45],180)],
    effects: [{ kind: 'line', from: [12.5,-50], dir: 180, width: 75, length: 100, resolve: 1, steps: [0,1] }, { kind: 'arrow', from: [0,10], to: [-37,10] }],
    note: 'Example: the western column is safe. Crossed tiles are gone; the safe side can vary.', alt: 'The cannon hits three columns, then those tiles break. Move into the untouched outer column.' }), [[],[],gone]),
  'wicked-thunder/hypercannon': grid(trialSequence({ arena, captions: ['Wicked Hypercannon: share repeated hits'], frames: [finalLine], entities: [boss([-37.5,-45],180)],
    effects: [{ kind: 'line', from: [-37.5,-50], dir: 180, width: 25, length: 100, resolve: 0 }, { kind: 'marker', marker: 'line-stack', on: 't1', resolve: 0 }],
    note: 'Example remaining column; baited circles between casts are not shown.', alt: 'The full party shares repeated damage along the remaining column. Heal and mitigate, then dodge circles between casts.' }), [gone]),
  'wicked-thunder/sidewise': grid(trialSequence({ arena, captions: ['Sidewise Spark: one side charges', 'Move to the opposite side'], frames: [start,left], entities: [boss([0,0],0)],
    effects: [{ kind: 'half', at: [0,0], dir: 90, resolve: 1 }, { kind: 'arrow', from: [20,10], to: [-25,10] }],
    note: 'Example charged side; follow the boss’s actual tell.', alt: 'The boss cleaves the charged side. Move to the opposite side.' })),
  'wicked-thunder/jolt': grid(trialSequence({ arena, captions: ['Wicked Jolt: tank directs the line'], frames: [tank], entities: [boss([0,0],0)],
    effects: [{ kind: 'line', from: [0,0], dir: 0, width: 12, length: 50, resolve: 0 }, { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 0 }],
    note: 'Line width and positions are illustrative.', alt: 'The tank takes and mitigates the line tankbuster away from the rest of the party.' })),
});
