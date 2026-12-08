import { ring } from '../../diagram/templates';
import type { Effect } from '../../diagram/types';
import { aacCruiserweightM2Moveset as inventory } from '../movesets/aac-cruiserweight-m2';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: inventory.researchedOn,
    notes: 'Selected Normal mechanics only after independent inventory audit; no live or combat-log verification. Other inventory entries remain uncovered.' },
  encounters: [{ id: 'sugar-riot', name: 'Sugar Riot', coverage: { summary: 'partial', detailed: 'none' },
    overview: 'Read the objects and landscape Sugar Riot paints. Her creations change the safe ground.',
    mechanics: [
      { id: 'winged-bombs', name: 'Single Style: Heaven Bomb', categories: ['aoe'], severity: 'high', summary: true,
        tell: 'Sugar Riot paints winged bombs and tethers them to landing spots.',
        action: 'Watch the direction the bombs face; they jump forward before exploding. Move towards the ground they leave.',
        consequence: 'Their large circle explosions strike the destination, not the initial landing spot.' },
      { id: 'quicksand', name: 'Layer: quicksand', categories: ['aoe'], severity: 'lethal', summary: true,
        tell: 'Sugar Riot adds a sand pit to the desert painting; a large pool appears in the centre.',
        action: 'Move to a corner outside the quicksand. Watch for a later pool and cacti elsewhere.',
        consequence: 'Lingering in quicksand causes Six Fulms Under and death.' },
    ] }],
};
const arena = { shape: 'square' as const, edge: 'deadly' as const };
const start = wholeParty([[-38,-38],[-26,-38],[-38,-24],[-26,-24],[-38,24],[-26,24],[-38,38],[-26,38]]);
const beforeJump = wholeParty([[15,-38],[28,-38],[15,-24],[28,-24],[15,24],[28,24],[15,38],[28,38]]);
const spots = wholeParty([[-38,-38],[-26,-38],[26,-38],[38,-38],[-38,38],[-26,38],[26,38],[38,38]]);
const spread = wholeParty(ring(8, 19, 22.5));
const bombs = [-30,0,30].map((y,i) => add(`bomb${i}`, 'B', [[-18,y],[20,y]]));
const bombEffects: Effect[] = [-30,0,30].map((_,i) => ({kind:'circle',at:`bomb${i}`,r:19,resolve:1}));
export const aacCruiserweightM2 = withVisuals(guide, {
  'sugar-riot/winged-bombs': trialSequence({ arena, captions: ['Heaven Bomb: winged bombs land', 'They jump forward, then explode'], frames: [beforeJump,start], entities: [boss([0,0]), ...bombs],
    effects: [...bombEffects, {kind:'arrow',from:[-18,0],to:[20,0]}, {kind:'arrow',from:[10,39],to:[-22,39]}],
    note: 'Example direction, positions and explosion sizes; follow each bomb’s facing.', alt: 'Three winged bombs jump forward before exploding. Move toward the ground they leave, away from their destinations.' }),
  'sugar-riot/quicksand': trialSequence({ arena, captions: ['Layer: a central quicksand pit forms', 'Move to the corners outside the pit'], frames: [spread,spots],
    effects: [{kind:'circle',at:[0,0],r:30,resolve:1},{kind:'arrow',from:[-20,-20],to:[-35,-35]}],
    note: 'First central pool shown; pool size and player positions are illustrative.', alt: 'The first quicksand pool covers the middle of the desert. Move into a corner outside it.' }),

});
