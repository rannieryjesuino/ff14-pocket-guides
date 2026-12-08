import { ring } from '../../diagram/templates';
import type { Effect } from '../../diagram/types';
import { aacLightHeavyweightM3Moveset as inventory } from '../movesets/aac-light-heavyweight-m3';
import type { Guide } from '../types';
import { boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena = { shape: 'square' } as const;
const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: inventory.researchedOn,
    notes: 'Selective Normal coverage after an independent inventory audit. No in-game or combat-log verification; other mechanics remain uncovered.' },
  encounters: [{ id: 'brute-bomber', name: 'Brute Bomber', coverage: { summary: 'partial', detailed: 'none' },
    overview: 'Watch the raised arm, fuse lengths, and the fire at the edge. Later attacks combine mechanics and the boss gains damage.',
    mechanics: [
      { id: 'lariat', name: 'Brutal Lariat', categories: ['cleave'], severity: 'high', summary: true,
        tell: 'At the edge of the arena the boss raises one glowing arm.', action: 'Move to the opposite flank and stay outside the boss’s path.', consequence: 'He charges across the arena and cleaves the raised-arm side.' },
      { id: 'mist', name: 'Murderous Mist', categories: ['cleave'], severity: 'high', summary: true,
        tell: 'Green poison gathers around the boss.', action: 'Move behind the boss, outside the wide frontal cleave.', consequence: 'A hit inflicts poison that can be cleansed.' },
      { id: 'barrage', name: 'Barbarous Barrage', categories: ['tower', 'knockback'], severity: 'high', summary: true,
        tell: 'Four bomb towers appear.', action: 'One player enters each tower. Use knockback immunity or stand on the inner side to be knocked away from the fire boundary.', consequence: 'The towers knock players away from their centres.' },
      { id: 'sandwich', name: 'Knuckle Sandwich', categories: ['tankbuster', 'stack'], severity: 'high', summary: true,
        tell: 'A tank is targeted by a shared tankbuster.', action: 'Both tanks share the hit and use mitigation; everyone else stays clear.', roles: { tank: 'Share and mitigate.', healer: 'Prepare to heal both tanks.' }, consequence: 'The attack deals heavy physical damage.' },
    ] }],
};
// The border is a fire damage-over-time hazard, not a deadly drop.
const fireBorder: Effect[] = [
  { kind: 'line', from: [-49,-49], dir: 90, width: 2, length: 98, tone: 'fire' },
  { kind: 'line', from: [-49,49], dir: 90, width: 2, length: 98, tone: 'fire' },
  { kind: 'line', from: [-49,-49], dir: 180, width: 2, length: 98, tone: 'fire' },
  { kind: 'line', from: [49,-49], dir: 180, width: 2, length: 98, tone: 'fire' },
];
const start = wholeParty(ring(8, 25, 22.5));
const west = wholeParty([[-40,-32],[-28,-32],[-40,-18],[-28,-18],[-40,6],[-28,6],[-40,20],[-28,20]]);
const rear = wholeParty([[-18,-38],[-6,-38],[6,-38],[18,-38],[-15,-25],[-5,-25],[5,-25],[15,-25]]);
const towerStart = wholeParty([[-22,-22],[22,-22],[-22,22],[22,22],[-14,0],[14,0],[0,-14],[0,14]]);
const towerEnd = wholeParty([[-12,-12],[12,-12],[-12,12],[12,12],[-30,-5],[30,-5],[-30,5],[30,5]]);
const towers: Effect[] = [[-25,-25],[25,-25],[-25,25],[25,25]].map((at) => ({ kind: 'tower', at: at as [number,number], r: 7, resolve: 1 }));
export const aacLightHeavyweightM3 = withVisuals(guide, {
  'brute-bomber/lariat': trialSequence({ arena, captions: ['Brutal Lariat: one arm glows', 'Move to the opposite flank'], frames: [start,west], entities: [boss([[0,-40],[0,40]],180)],
    effects: [...fireBorder, { kind: 'half', at: [0,0], dir: 90, resolve: 1 }, { kind: 'line', from: [0,-50], dir: 180, width: 14, length: 100, resolve: 1 }, { kind: 'arrow', from: [20,0], to: [-28,0] }],
    note: 'Example raised side; follow the actual arm. The boss charges along the centre.', alt: 'The boss charges and cleaves his raised-arm side. Move to the other flank, away from his path.' }),
  'brute-bomber/mist': trialSequence({ arena, captions: ['Murderous Mist: poison gathers', 'Move behind the boss'], frames: [start,rear], entities: [boss([0,0],180)],
    effects: [...fireBorder, { kind: 'cone', at: 'boss', dir: 180, angle: 270, r: 80, resolve: 1 }, { kind: 'arrow', from: [28,10], to: [15,-25] }],
    note: 'Cone extent and positions are illustrative.', alt: 'A wide frontal poison cleave leaves the rear safe. Move behind the boss.' }),
  'brute-bomber/barrage': trialSequence({ arena, captions: ['Barbarous Barrage: four towers appear', 'One player soaks the inner side of each', 'Knockback sends the soakers inward'], frames: [towerStart,towerStart,towerEnd], effects: [...fireBorder, ...towers, { kind: 'arrow', from: [-22,-22], to: [-12,-12] }],
    note: 'Example positions; knockback distance is illustrative. Immunity also works.', alt: 'One player soaks each tower, standing on the inner side to be knocked inward, or uses immunity.' }),
  'brute-bomber/sandwich': trialSequence({ arena, captions: ['Knuckle Sandwich: both tanks share'],
    frames: [wholeParty([[-5,-20],[5,-20],[-25,20],[-15,30],[-5,20],[5,30],[15,20],[25,30]])],
    effects: [...fireBorder, { kind: 'marker', marker: 'tankbuster', on: 't2', r: 12, resolve: 0 }],
    note: 'Tank marker and positions illustrate the shared hit.', alt: 'Both tanks share and mitigate the tankbuster while the rest of the party stays clear.' }),
});
