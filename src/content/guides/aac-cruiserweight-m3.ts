import { ring } from '../../diagram/templates';
import type { Effect } from '../../diagram/types';
import { aacCruiserweightM3Moveset as inventory } from '../movesets/aac-cruiserweight-m3';
import type { Guide } from '../types';
import { boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: inventory.researchedOn,
    notes: 'Selected Normal mechanics after independent inventory audit. No in-game or combat-log verification. Other mechanics remain gaps.' },
  encounters: [{ id: 'brute-abombinator', name: 'Brute Abombinator', coverage: { summary: 'partial', detailed: 'none' },
    overview: 'Watch the weapon and the boss’s destination. The fight moves across three arenas; many mechanics remain to be documented.',
    mechanics: [
      { id: 'club', name: 'Stoneringer: The Bludgeoning', categories: ['aoe'], severity: 'high', summary: true,
        tell: 'The boss forms a club before Brutish Swing.', action: 'Move away from the boss for the point-blank attack.', consequence: 'Brutish Swing strikes the area close to the boss.' },
      { id: 'sword', name: 'Stoneringer: The Stabbing', categories: ['aoe'], severity: 'high', summary: true,
        tell: 'The boss forms a sword before Brutish Swing.', action: 'Move close to the boss, inside the donut.', consequence: 'Brutish Swing strikes the outer area.' },
      { id: 'lariat', name: 'Lashing Lariat', categories: ['cleave'], severity: 'high', summary: true,
        tell: 'At a wall, the boss raises one arm.', action: 'Move to the opposite side of the arena, away from the raised arm and his path.', consequence: 'He cleaves that side while charging across the arena.' },
      { id: 'slaminator', name: 'Slaminator', categories: ['tower', 'stack'], severity: 'high', summary: true,
        tell: 'A large stack tower appears in the middle.', action: 'The whole party stacks inside the tower and mitigates.', roles: { healer: 'Prepare to heal the party after the shared hit.' }, consequence: 'The tower deals shared physical damage.' },
    ] }],
};
const arena = { shape: 'square', edge: 'deadly' } as const;
const initial = wholeParty(ring(8, 29, 22.5));
const outside = wholeParty(ring(8, 37, 22.5));
const inside = wholeParty(ring(8, 16, 22.5));
const safeSide = wholeParty([[-43,-32],[-30,-32],[-43,-12],[-30,-12],[-43,8],[-30,8],[-43,28],[-30,28]]);
const fireBorder: Effect[] = [
  { kind: 'line', from: [-49,-49], dir: 90, width: 2, length: 98, tone: 'fire' },
  { kind: 'line', from: [-49,49], dir: 90, width: 2, length: 98, tone: 'fire' },
  { kind: 'line', from: [-49,-49], dir: 180, width: 2, length: 98, tone: 'fire' },
  { kind: 'line', from: [49,-49], dir: 180, width: 2, length: 98, tone: 'fire' },
];
export const aacCruiserweightM3 = withVisuals(guide, {
  'brute-abombinator/club': trialSequence({ arena, captions: ['Club: Brutish Swing will strike close', 'Move out of the point-blank attack'], frames: [wholeParty(ring(8, 18, 22.5)), outside],
    effects: [{ kind: 'circle', at: 'boss', r: 25, resolve: 1 }, { kind: 'arrow', from: [20,20], to: [30,30] }],
    note: 'Opening arena example; radius and positions illustrative. Later the boss can move before the hit.', alt: 'The club signals a point-blank Brutish Swing. Move away from the boss before it resolves.' }),
  'brute-abombinator/sword': trialSequence({ arena, captions: ['Sword: Brutish Swing will strike outside', 'Move close inside the donut'], frames: [initial, inside],
    effects: [{ kind: 'donut', at: 'boss', inner: 22, outer: 75, resolve: 1 }, { kind: 'arrow', from: [26,26], to: [12,12] }],
    note: 'Opening arena example; radius and positions illustrative. Later the boss can move before the hit.', alt: 'The sword signals a donut Brutish Swing. Move close to the boss before it resolves.' }),
  'brute-abombinator/lariat': trialSequence({ arena: { shape: 'square' }, captions: ['Lashing Lariat: one arm rises', 'Move away from that side and the charge'], frames: [initial, safeSide], entities: [boss([[0,-43],[0,43]],180)],
    effects: [...fireBorder, { kind: 'line', from: [17,-50], dir: 180, width: 66, length: 100, resolve: 1 }, { kind: 'arrow', from: [15,0], to: [-30,0] }],
    note: 'Example: boss faces south and raises his left arm. Cleave width is illustrative; the edge is fire.', alt: 'The boss raises one arm and charges, cleaving that side. Move to the opposite flank, clear of his path and the fire boundary.' }),
  'brute-abombinator/slaminator': trialSequence({ arena: { shape: 'square' }, captions: ['Slaminator: a stack tower appears', 'The entire party shares the tower'], frames: [outside, inside], entities: [boss([0,-42],180)],
    effects: [...fireBorder, { kind: 'tower', at: [0,0], r: 24, resolve: 1 }, { kind: 'arrow', from: [27,27], to: [12,12] }],
    note: 'Tower size and positions illustrative.', alt: 'A large tower appears in the middle. All eight players enter it to share the damage.' }),
});
