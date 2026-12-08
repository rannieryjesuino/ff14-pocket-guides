import { ring } from '../../diagram/templates';
import { aacHeavyweightM2Moveset as inventory } from '../movesets/aac-heavyweight-m2';
import type { Guide } from '../types';
import { boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: { status: 'pending-review', aiAssisted: true, patchVerified: null, researchedOn: inventory.researchedOn,
    notes: 'Selected Normal mechanics after independent inventory audit; no live verification. Many mechanics remain uncovered.' },
  encounters: [{ id: 'the-xtremes', name: 'The Xtremes', coverage: { summary: 'partial', detailed: 'none' },
    overview: 'Fire persists until Divers’ Dare. Water can turn it into larger explosions; both bosses remain active later.',
    mechanics: [
      { id: 'varial', name: 'Deep Varial', categories: ['cleave'], severity: 'high', summary: true,
        tell: 'Deep Blue points an arrow toward an arena edge.', action: 'Follow him to that edge and stand beside or behind him, away from the wide cone aimed across the arena.', consequence: 'The cone covers most of the arena.' },
      { id: 'aerial', name: 'Hot Aerial', categories: ['tower'], severity: 'high', summary: true,
        tell: 'Four towers appear in sequence.', action: 'At least one player takes each tower. Move out of the fire left behind and watch for the following wave.', consequence: 'An unoccupied tower explodes; the fire can later become a larger water-triggered explosion.' },
      { id: 'wave-fire', name: 'Water triggers fire', categories: ['aoe'], severity: 'high', summary: true,
        tell: 'Fire puddles remain when Deep Blue uses a wave or water attack.', action: 'After the wave, move beyond the larger explosions that form over the fire.', consequence: 'Water turns the puddles into exploding orbs with a larger area.' },
    ] }],
};
const arena = { shape: 'square', edge: 'deadly' } as const;
const initial = wholeParty(ring(8, 24, 22.5));
const safeEdge = wholeParty([[-43,-37],[-31,-37],[-43,-27],[-31,-27],[31,-37],[43,-37],[31,-27],[43,-27]]);
const tower = wholeParty([[-28,-28],[28,-28],[-28,28],[28,28],[-10,-10],[10,-10],[-10,10],[10,10]]);
const escape = wholeParty([[-40,-40],[40,-40],[-40,40],[40,40],[-15,-15],[15,-15],[-15,15],[15,15]]);
export const aacHeavyweightM2 = withVisuals(guide, {
  'the-xtremes/varial': trialSequence({ arena, captions: ['Deep Varial: arrow points to an edge', 'Move to the edge beside Deep Blue'], frames: [initial, safeEdge],
    entities: [boss([[0,0],[0,-45]],180)], effects: [{ kind: 'cone', at: [0,-45], dir: 180, angle: 90, r: 120, resolve: 1 }, { kind: 'arrow', from: [0,0], to: [0,-42] }],
    note: 'North-edge example; cone dimensions and positions illustrative.', alt: 'Deep Blue moves to the indicated edge and fires a broad cone across the arena. Follow him and stand beside or behind him.' }),
  'the-xtremes/aerial': trialSequence({ arena, captions: ['Hot Aerial: towers appear in sequence', 'A player occupies each tower'], frames: [initial, tower], entities: [boss([0,0],0)],
    effects: [{ kind: 'tower', at: [-28,-28], r: 9, resolve: 1 }, { kind: 'tower', at: [28,-28], r: 9, resolve: 1 }, { kind: 'tower', at: [-28,28], r: 9, resolve: 1 }, { kind: 'tower', at: [28,28], r: 9, resolve: 1 }],
    note: 'All four locations shown together to clarify assignments; they resolve sequentially. Positions and sizes illustrative.', alt: 'Each of four sequential Hot Aerial towers needs a player. Leave the resulting fire and watch the incoming wave.' }),
  'the-xtremes/wave-fire': trialSequence({ arena, captions: ['Water reaches the lingering fire', 'Leave the larger orb explosions'], frames: [tower, escape], entities: [boss([0,-44],180)],
    effects: [{ kind: 'puddle', at: [-28,-28], r: 7, tone: 'fire' }, { kind: 'puddle', at: [28,28], r: 7, tone: 'fire' }, { kind: 'circle', at: [-28,-28], r: 12, resolve: 1 }, { kind: 'circle', at: [28,28], r: 12, resolve: 1 }, { kind: 'arrow', from: [-28,-28], to: [-40,-40] }],
    note: 'Two puddles shown as an example; explosion sizes illustrative.', alt: 'Water attacks turn fire puddles into larger exploding orbs. Move outside their blast areas.' }),
});
