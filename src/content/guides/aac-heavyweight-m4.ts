import { ring } from '../../diagram/templates';
import type { Vec } from '../../diagram/types';
import { aacHeavyweightM4Moveset as inventory } from '../movesets/aac-heavyweight-m4';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: inventory.researchedOn,
    notes: 'Selected Normal mechanics after independent inventory audit. No in-game or combat-log verification; arena orientation, proportions and marked geometry are illustrative. Other mechanics remain gaps.' },
  encounters: [{ id: 'lindwurm', name: 'Lindwurm', coverage: { summary: 'partial', detailed: 'none' },
    overview: 'Watch the transformed arm and the moving head. The arena later breaks apart; the guide covers selected mechanics only.',
    mechanics: [
      { id: 'scourge', name: 'Serpentine Scourge', categories: ['cleave'], severity: 'high', summary: true,
        tell: 'Bloodshed transforms one arm into a dragon head.', action: 'Move to the half away from the transformed arm.', consequence: 'The transformed-arm side is cleaved.' },
      { id: 'reach', name: 'Ravenous Reach', categories: ['cone'], severity: 'high', summary: true,
        tell: 'The transformed arm stretches over one side of the arena.', action: 'Move behind the extended dragon head, away from the direction it faces. Then avoid the growing flesh puddles.', consequence: 'The head fires a broad cone in front; the flesh puddles expand and explode.' },
      { id: 'coil', name: 'Cruel Coil', categories: ['arena'], severity: 'lethal', summary: true,
        tell: 'The boss pulls and binds everyone inside its coiled body.', action: 'When the bind ends, use the opening in the body to escape the center before it closes. The opening rotates counterclockwise.', consequence: 'Constrictor kills players still inside the marked center.', details: ['The body blocks movement; if the first opening has moved, use the next one.'] },
      { id: 'visceral', name: 'Visceral Burst', categories: ['tankbuster', 'spread'], severity: 'high', summary: true,
        tell: 'Both tanks receive tankbuster markers.', action: 'Tanks separate from each other and the party for the two tankbuster circles.', roles: { tank: 'Mitigate your own hit and keep the two circles apart.', healer: 'Prepare to heal both tanks.' }, consequence: 'Both tankbusters deal area damage.' },
    ] }],
};
// The east–west long axis and proportions are illustrative; exact arena dimensions and orientation are unverified.
const arena = { shape: 'rectangle', heightRatio: 0.8, edge: 'deadly' } as const;
const neutral = wholeParty([[-25,-12],[25,-12],[-16,8],[16,8],[-30,22],[-10,22],[10,22],[30,22]]);
const west = wholeParty([[-39,-27],[-27,-27],[-39,-10],[-27,-10],[-39,7],[-27,7],[-39,24],[-27,24]]);
const behindHead = wholeParty([[-44,-29],[-33,-29],[-44,-12],[-33,-12],[-44,5],[-33,5],[-44,23],[-33,23]]);
// Staggered only for legibility: each path crosses the NW opening.
const coilSpots: Vec[] = ring(8, 14, 22.5);
const coilFrames = [wholeParty(coilSpots)];
const coilExit: [number, Vec][] = [
  [6, [-32,-14]], [5, [-20,-35]], [7, [-41,-32]], [4, [-11,-35]],
  [3, [-32,-35]], [0, [-32,-26]], [1, [-23,-26]], [2, [-14,-26]],
];
for (const [index, target] of coilExit) {
  coilSpots[index] = target;
  coilFrames.push(wholeParty(coilSpots));
}

const tankSpread = wholeParty([[-36,0],[36,0],[-10,-22],[10,-22],[-10,-10],[10,-10],[-10,8],[10,8]]);
const wallBoss = [boss([0,-39],180)];
export const aacHeavyweightM4 = withVisuals(guide, {
  'lindwurm/scourge': trialSequence({ arena, captions: ['Bloodshed: one arm transforms', 'Serpentine Scourge cleaves that side'], frames: [neutral, west],
    entities: [...wallBoss, add('arm', 'arm', [26,-30])], effects: [{ kind: 'half', at: [0,0], dir: 90, resolve: 1 }, { kind: 'arrow', from: [18,0], to: [-18,0] }],
    note: 'Example: transformed arm on the east. Arena orientation, proportions and positions illustrative.', alt: 'One arm transforms. Move to the opposite half before Serpentine Scourge cleaves the arm side.' }),
  'lindwurm/reach': trialSequence({ arena, captions: ['Ravenous Reach: head extends over a side', 'Move behind the head, then avoid flesh'], frames: [neutral, behindHead],
    entities: [...wallBoss, add('head', 'head', [[-20,-30],[-25,0]])], effects: [{ kind: 'cone', at: [-25,0], dir: 90, angle: 120, r: 105, resolve: 1 }, { kind: 'arrow', from: [0,0], to: [-35,0] }],
    note: 'Example: head on the west facing east. Arena orientation and proportions and cone size illustrative; later flesh is not shown.', alt: 'The extended dragon head fires a broad cone in front of itself. Move behind it, then dodge the expanding flesh puddles.' }),
  'lindwurm/coil': { ...trialSequence({ arena, captions: ['Cruel Coil: bind, then opening rotates', ...coilExit.map((_, i) => `Exit through the opening (${i + 1}/8)`)], frames: coilFrames, entities: [], keyStep: 8,
    effects: [{ kind: 'circle', at: [0,0], r: 20, resolve: 8 }, { kind: 'arrow', from: [-9,-9], to: [-25,-25] }],
    note: 'Example: opening turns NE to NW. Staggered paths, timing and arena geometry illustrative.', alt: 'Lindwurm pulls and binds the party inside its coiled body. After the bind, escape through the counterclockwise rotating opening before the center is crushed.' }), custom: { id: 'lindwurm-coil' }, steps: [
      { caption: 'Cruel Coil: bind, then opening rotates', duration: 1600 },
      ...coilExit.map((_, i) => ({ caption: `Exit through the opening (${i + 1}/8)`, duration: 800 })),
    ] },
  'lindwurm/visceral': trialSequence({ arena, captions: ['Visceral Burst: both tanks are marked', 'Separate both tankbusters'], frames: [neutral, tankSpread], entities: wallBoss,
    effects: [{ kind: 'circle', at: 't1', r: 9, resolve: 1 }, { kind: 'circle', at: 't2', r: 9, resolve: 1 }, { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 1 }, { kind: 'marker', marker: 'tankbuster', on: 't2', resolve: 1 }],
    note: 'Arena orientation and proportions, tank positions and circle sizes illustrative.', alt: 'Both tanks are targeted with area tankbusters. Separate the two tanks and keep the rest of the party outside both circles.' }),
});
