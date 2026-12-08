import { ring } from '../../diagram/templates';
import type { Effect } from '../../diagram/types';
import { aacLightHeavyweightM2Moveset as inventory } from '../movesets/aac-light-heavyweight-m2';
import type { Guide } from '../types';
import { boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: inventory.researchedOn,
    notes: 'Selective Normal coverage after independent inventory audit. No in-game or combat-log verification. Other inventory entries remain uncovered.' },
  encounters: [{ id: 'honey-b-lovely', name: 'Honey B. Lovely', coverage: { summary: 'partial', detailed: 'none' },
    overview: 'During Honey B. Live, mechanics fill a heart gauge. Three hearts charm you and leave you vulnerable; avoid unnecessary hits.',
    mechanics: [
      { id: 'twist', name: 'Tempting Twist', categories: ['aoe'], severity: 'high', summary: true,
        tell: 'Spears rotate around Honey B. Lovely.', action: 'Move close to the boss to avoid the donut.', consequence: 'The outer area is struck.' },
      { id: 'beeline', name: 'Honey Beeline', categories: ['aoe'], severity: 'high', summary: true,
        tell: 'Spears rotate vertically over the boss.', action: 'Move to either flank, away from the line through her front and back.', consequence: 'The line strikes through the boss.' },
      { id: 'spreads', name: 'Love Me Tender: spreads', categories: ['spread'], severity: 'high', summary: true,
        tell: 'Each player receives an individual area marker during the heart phase.',
        action: 'Spread so you take only your own marker; avoid overlapping other players.',
        consequence: 'Each hit fills a heart; overlapping markers add extra hearts.' },
      { id: 'towers', name: 'Fracture towers', categories: ['tower'], severity: 'high', summary: true,
        tell: 'Four towers appear during the heart gauge phase.', action: 'Have one player soak each tower; avoid taking unnecessary extra hearts.', consequence: 'Each soak adds a heart; a missed tower gives everyone a heart.', details: ['Three hearts charm and disable a player.'] },
      { id: 'heartsick', name: 'Love Me Tender: two stacks', categories: ['stack'], severity: 'lethal', summary: true,
        tell: 'Two players receive stack markers during the later heart phase.', action: 'Separate into two groups of four, one group per marker.', consequence: 'Overlapping stacks can kill; an undersized stack gives extra hearts.', details: ['Icy Veins calls the stack hit Heartsick.'] },
    ] }],
};
const outer = wholeParty(ring(8, 34, 22.5));
const inner = wholeParty(ring(8, 16, 22.5));
const sides = wholeParty([[-30,-24],[-20,-24],[20,-24],[30,-24],[-30,24],[-20,24],[20,24],[30,24]]);
const towerStart = wholeParty(ring(8, 20, 22.5));
const towerEnd = wholeParty([[-28,-28],[28,-28],[-28,28],[28,28],[-10,-12],[10,-12],[-10,12],[10,12]]);
const stackStart = wholeParty([[-27,-28],[27,-28],[-39,-24],[39,-24],[-15,-24],[15,-24],[-27,21],[27,21]]);
const stackEnd = wholeParty([[-27,-6],[27,-6],[-39,-13],[39,-13],[-15,-13],[15,-13],[-27,7],[27,7]]);
const towers: Effect[] = [[-28,-28],[28,-28],[-28,28],[28,28]].map((at) => ({ kind: 'tower', at: at as [number,number], r: 7, resolve: 1 }));
export const aacLightHeavyweightM2 = withVisuals(guide, {
  'honey-b-lovely/twist': trialSequence({ captions: ['Tempting Twist: spears circle the boss', 'Move inside the donut'], frames: [outer, inner],
    effects: [{ kind: 'donut', at: 'boss', inner: 22, outer: 60, resolve: 1 }, { kind: 'arrow', from: [26,26], to: [10,10] }],
    note: 'Donut size and positions are illustrative.', alt: 'Rotating spears indicate a donut. Move close to Honey B. Lovely.' }),
  'honey-b-lovely/beeline': trialSequence({ captions: ['Honey Beeline: spears rotate overhead', 'Move to either flank'], frames: [outer, sides], entities: [boss([0,0],0)],
    effects: [{ kind: 'line', from: [0,-50], dir: 180, width: 26, length: 100, resolve: 1 }, { kind: 'arrow', from: [0,32], to: [25,24] }],
    note: 'Line width and positions are illustrative.', alt: 'The attack crosses the front and back of the boss. Move to a flank.' }),
  'honey-b-lovely/spreads': trialSequence({ captions: ['Love Me Tender: every player is marked', 'Spread individual markers'], frames: [towerStart, outer],
    effects: ['t1','t2','h1','h2','d1','d2','d3','d4'].map((on) => ({ kind: 'marker', marker: 'spread', on, r: 6, resolve: 1 })),
    note: 'Marker size and positions are illustrative.', alt: 'Each player spreads their own marker to avoid gaining extra hearts from overlaps.' }),
  'honey-b-lovely/towers': trialSequence({ captions: ['Fracture: four towers appear', 'One player soaks each tower'], frames: [towerStart, towerEnd], effects: towers,
    note: 'Tower positions and assigned roles are illustrative.', alt: 'Four towers appear. One player enters each while the others avoid extra hearts.' }),
  'honey-b-lovely/heartsick': trialSequence({ captions: ['Two players receive stack markers', 'Separate into two groups of four'], frames: [stackStart, stackEnd],
    effects: [{ kind: 'marker', marker: 'stack', on: 't1', r: 20, resolve: 1 }, { kind: 'marker', marker: 'stack', on: 't2', r: 20, resolve: 1 }],
    note: 'Marked roles and positions are illustrative; each group has four.', alt: 'Two marked players separate. Four players share each stack to avoid excess hearts.' }),
});
