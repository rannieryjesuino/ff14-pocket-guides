import { ring, tankbuster } from '../../diagram/templates';
import type { DiagramDef, Effect, Vec } from '../../diagram/types';
import { aacLightHeavyweightM1Moveset as inventory } from '../movesets/aac-light-heavyweight-m1';
import type { Guide } from '../types';
import { boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena = { shape: 'square', edge: 'deadly' } as const;
const grid = (d: DiagramDef, cracked: number[][][] = [], broken: number[][][] = [], clawOrder = false): DiagramDef => ({
  ...d, custom: { id: 'm1-tiles', params: { cracked, broken, clawOrder } },
});
const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: inventory.researchedOn,
    notes: 'Selective Normal Summary after independent pre-card inventory audit. No in-game or combat-log verification. The illustrative tile sequences are not a full timeline; other mechanics remain uncovered.' },
  encounters: [{ id: 'black-cat', name: 'Black Cat', coverage: { summary: 'partial', detailed: 'none' },
    overview: 'Watch the order of the boss’s tells and the condition of the 4×4 floor. Falling through a broken tile or off the edge is fatal.',
    mechanics: [
      { id: 'mouser', name: 'Mouser', categories: ['arena', 'aoe'], severity: 'lethal', summary: true,
        tell: 'Pairs of tiles are marked to be struck in sequence.',
        action: 'Find tiles that will remain intact and dodge the hits. A second hit breaks a damaged tile; never stand on a tile as it breaks.',
        consequence: 'A broken tile drops players to their deaths.',
        details: ['Watch all nine pairs; the diagram shows only two illustrative sets with intermediate sets omitted.', 'Cracked tiles have already been hit once; some tiles recover after the sequence. The outer edge is also a fatal fall.'] },
      { id: 'elevate', name: 'Elevate and Eviscerate', categories: ['arena', 'knockback'], severity: 'lethal', summary: true,
        tell: 'A tether selects a player and an arrow shows the landing direction.',
        action: 'If targeted, aim your landing arrow onto an undamaged tile. Landing damages it; a damaged tile breaks.',
        consequence: 'Landing on a damaged tile breaks it and causes a fatal fall.',
        details: ['Four players from one role group are targeted in sequence. The later set targets the other group.', 'The diagram illustrates one target, not a fixed role assignment.'] },
      { id: 'shockwave', name: 'Shockwave', categories: ['arena', 'knockback'], severity: 'lethal', summary: true,
        tell: 'A radial knockback is telegraphed from the centre while tiles are missing.',
        action: 'Stand near the centre and aim your landing onto intact floor, or use knockback immunity.',
        consequence: 'The knockback can send you through a gap or off the edge.' },
      { id: 'one-two-paw', name: 'One-two Paw', categories: ['cleave'], severity: 'high', summary: true,
        tell: 'One claw glows, followed by the other.',
        action: 'Dodge the first half-room cleave, then move into the cleared half for the second.',
        consequence: 'Both sides are struck in the order indicated by the claws.' },
      { id: 'biscuit-maker', name: 'Biscuit Maker', categories: ['tankbuster'], severity: 'high', summary: true,
        tell: 'The boss targets the main tank.', action: 'The tank mitigates the tankbuster.',
        roles: { tank: 'Use mitigation.', healer: 'Prepare to recover the tank.' }, consequence: 'The tank takes heavy damage.' },
      { id: 'grimalkin-gale', name: 'Grimalkin Gale', categories: ['spread'], severity: 'high', summary: true,
        tell: 'Every player receives an individual area marker.', action: 'Spread out so markers do not overlap other players.',
        consequence: 'Overlapping markers deal additional damage.' },
    ] }],
};
const bottom = wholeParty([[-37.5, 12.5], [-12.5, 12.5], [12.5, 12.5], [37.5, 12.5], [-37.5, 37.5], [-12.5, 37.5], [12.5, 37.5], [37.5, 37.5]]);
const west = wholeParty([[-39, -30], [-27, -30], [-15, -30], [-39, -15], [-27, -15], [-15, -15], [-35, 5], [-20, 5]]);
const east = wholeParty([[39, -30], [27, -30], [15, -30], [39, -15], [27, -15], [15, -15], [35, 5], [20, 5]]);
const liftStart = wholeParty([[-12.5, -12.5], [-37.5, -12.5], [12.5, -12.5], [37.5, -12.5], [-37.5, 12.5], [37.5, 12.5], [-37.5, 37.5], [12.5, 37.5]]);
const liftEnd = { ...liftStart, t1: [-12.5, 12.5] as Vec };
const near = wholeParty(ring(8, 16, 0));
const far = wholeParty(ring(8, 32, 0));
const tileHit = (col: number, resolve: number, steps: [number, number]): Effect => ({ kind: 'line', from: [-37.5 + col * 25, -50], dir: 180, width: 25, length: 25, resolve, steps });
export const aacLightHeavyweightM1 = withVisuals(guide, {
  'black-cat/mouser': grid(trialSequence({ arena,
    captions: ['Mouser: the first pair of tiles is marked', 'The first pair is hit and cracks', 'A later pair includes a damaged tile', 'That tile breaks on its second hit'],
    frames: [bottom, bottom, bottom, bottom], effects: [tileHit(0, 1, [0, 1]), tileHit(3, 1, [0, 1]), tileHit(0, 3, [2, 3]), tileHit(2, 3, [2, 3])],
    note: 'Two illustrative pairs only; intervening pairs are omitted. Cracks mean one hit; crossed tiles are missing.',
    alt: 'Two example tile pairs strike. A tile hit once cracks; a later hit breaks it. The party stays on intact tiles.' }),
    [[], [[0, 0], [3, 0]], [[0, 0], [3, 0]], [[3, 0], [2, 0]]], [[], [], [], [[0, 0]]]),
  'black-cat/elevate': grid(trialSequence({ arena, captions: ['Elevate and Eviscerate marks one player', 'Aim the landing onto an undamaged tile'],
    entities: [boss([-12.5, -37.5], 180)], frames: [liftStart, liftEnd],
    effects: [{ kind: 'tether', from: 'boss', to: 't1', steps: [0, 0] }, { kind: 'marker', marker: 'target', on: 't1', resolve: 1 }, { kind: 'arrow', from: [-12.5, -12.5], to: [-12.5, 12.5] }],
    note: 'One of four targets shown; T1 is illustrative. Cracks mark damaged tiles.',
    alt: 'The marked player aims the arrow onto an undamaged tile; the landing damages it. A cracked tile would break.' }),
    [[[2, 2]], [[2, 2], [1, 2]]]),
  'black-cat/shockwave': grid(trialSequence({ arena, captions: ['Shockwave: centre knockback with missing tiles', 'Land on intact floor or use immunity'],
    frames: [near, far], effects: [{ kind: 'knockback', at: [0, 0], r: 28, resolve: 1 }],
    note: 'Example missing tiles and knockback distance are illustrative; crossed tiles are gaps.',
    alt: 'Stand near the centre and aim the knockback onto intact floor, or prevent the knockback with immunity.' }), [], [[[3, 0], [0, 3]], [[3, 0], [0, 3]]]),
  'black-cat/one-two-paw': grid(trialSequence({ arena, captions: ['One-two Paw: the first claw glows', 'Dodge the first half', 'Move into the cleared half'],
    frames: [west, west, east], effects: [{ kind: 'half', at: [0, 0], dir: 90, resolve: 1, steps: [0, 1] }, { kind: 'half', at: [0, 0], dir: 270, resolve: 2, steps: [1, 2] }],
    note: 'Numbered lights show one example order; follow the actual glowing claws.',
    alt: 'Dodge the first half-room cleave and then move into that cleared half before the opposite side is struck.' }), [], [], true),
  'black-cat/biscuit-maker': grid(tankbuster({ arena, caption: 'Biscuit Maker: tank mitigates', alt: 'Biscuit Maker hits the main tank, who mitigates the attack.' })),
  'black-cat/grimalkin-gale': grid(trialSequence({ arena,
    captions: ['Grimalkin Gale marks every player', 'Spread individual markers'],
    frames: [wholeParty([[-14, 5], [-5, 5], [5, 5], [14, 5], [-14, 15], [-5, 15], [5, 15], [14, 15]]), wholeParty(ring(8, 36, 0))],
    effects: ['t1','t2','h1','h2','d1','d2','d3','d4'].map((on)=>({kind:'marker',marker:'spread',on,r:6,resolve:1})),
    note: 'Intact floor example; marker sizes are illustrative.',
    alt: 'All eight players spread their individual markers so they do not overlap.' })),
});
