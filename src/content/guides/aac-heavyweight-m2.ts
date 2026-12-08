import { ring } from '../../diagram/templates';
import { aacHeavyweightM2Moveset as inventory } from '../movesets/aac-heavyweight-m2';
import type { Guide } from '../types';
import { boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: inventory.researchedOn,
    notes: 'Selected Normal mechanics after independent inventory audit; no live verification. Many mechanics remain uncovered.' },
  encounters: [{ id: 'the-xtremes', name: 'The Xtremes', coverage: { summary: 'partial', detailed: 'none' },
    overview: 'Fire persists until Divers’ Dare. Water can turn it into larger explosions; both bosses remain active later.',
    mechanics: [
      { id: 'takeoff-center', name: 'Sickest Take-off', categories: ['knockback', 'line'], severity: 'high', summary: true,
        tell: 'A wave forms at the arena edge and Deep Blue prepares to surf through the middle.', action: 'Stand to either side of the central charge and close enough to the wave that its knockback lands you inside the arena.', consequence: 'The charge hits the middle and the wave can push players into the lethal boundary.' },
      { id: 'takeoff-side', name: 'Sickest Take-off: later charge', categories: ['knockback', 'line'], severity: 'high', summary: true,
        tell: 'On later waves, Deep Blue can line up on a side instead of the middle.', action: 'Check his position and leave his charge path. Plan the knockback landing away from the boundary and any fire puddles.', consequence: 'The side he charges is dangerous; water can also trigger explosions over fire.' },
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
// North-wave examples; knockback distances and charge width are illustrative.
const centerStart = wholeParty([[-30,-32],[-20,-32],[20,-32],[30,-32],[-30,-18],[-20,-18],[20,-18],[30,-18]]);
const centerLand = wholeParty([[-36,-28.4],[-24,-28.4],[24,-28.4],[36,-28.4],[-36,-11.6],[-24,-11.6],[24,-11.6],[36,-11.6]]);
const sideStart = wholeParty([[8,-32],[18,-32],[28,-32],[38,-32],[8,-18],[18,-18],[28,-18],[38,-18]]);
const sideLand = wholeParty([[8.96,-29.84],[20.16,-29.84],[31.36,-29.84],[42.56,-29.84],[8.96,-14.16],[20.16,-14.16],[31.36,-14.16],[42.56,-14.16]]);
export const aacHeavyweightM2 = withVisuals(guide, {
  'the-xtremes/takeoff-center': trialSequence({ arena, captions: ['Sickest Take-off: wave and central charge', 'Wave pushes away; stay within the wall'], frames: [centerStart, centerLand], entities: [boss([0,-48],180)],
    effects: [{ kind: 'line', from: [0,-50], dir: 180, width: 33, length: 100, resolve: 1 }, { kind: 'knockback', at: [0,-50], r: 16, tone: 'warn', resolve: 1 }, { kind: 'arrow', from: [-30,-18], to: [-36,-11.6] }, { kind: 'arrow', from: [30,-18], to: [36,-11.6] }],
    note: 'Opening central-charge example: wave at north. Knockback distance and charge width illustrative.', alt: 'A wave at the north edge pushes players away while Deep Blue charges through the middle. Stand to a side and close enough to the wave to land inside the arena.' }),
  'the-xtremes/takeoff-side': trialSequence({ arena, captions: ['Later Take-off: check Deep Blue’s side', 'Avoid his lane and land clear of fire'], frames: [sideStart, sideLand], entities: [boss([-33,-48],180)],
    effects: [{ kind: 'line', from: [-33,-50], dir: 180, width: 33, length: 100, resolve: 1 }, { kind: 'knockback', at: [0,-50], r: 16, tone: 'warn', resolve: 1 }, { kind: 'puddle', at: [28,22], r: 7, tone: 'fire' }, { kind: 'arrow', from: [28,-18], to: [31.36,-14.16] }],
    note: 'Example: wave north, boss charges west. Positions and distance illustrative; later fire explosions not shown.', alt: 'A later wave can have Deep Blue charge a side rather than the middle. Identify his lane, then position so the wave pushes you onto safe floor away from the wall and fire.' }),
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
