import { ring } from '../../diagram/templates';
import { aacHeavyweightM3Moveset as inventory } from '../movesets/aac-heavyweight-m3';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: inventory.researchedOn,
    notes: 'Selected Normal mechanics after independent inventory audit; no live verification. Other mechanics remain uncovered.' },
  encounters: [{ id: 'the-tyrant', name: 'The Tyrant', coverage: { summary: 'partial', detailed: 'none' },
    overview: 'Read the weapon before Smashdown. Later, preserve the rocks and use them as cover.',
    mechanics: [
      { id: 'scythe', name: 'Scythe Smashdown', categories: ['aoe'], severity: 'high', summary: true,
        tell: 'Draw Steel equips a scythe.', action: 'Move close to the boss for Smashdown.', consequence: 'The scythe resolves as a donut around the boss.' },
      { id: 'axe', name: 'Axe Smashdown', categories: ['aoe'], severity: 'high', summary: true,
        tell: 'Draw Steel equips an axe.', action: 'Move away from the boss for Smashdown.', consequence: 'The axe resolves as a point-blank attack.' },
      { id: 'sword', name: 'Sword Smashdown', categories: ['aoe'], severity: 'high', summary: true,
        tell: 'Draw Steel equips a sword.', action: 'Move diagonally relative to the boss’s facing; do not stand in the cross.', consequence: 'The sword strikes in a plus shape aligned to the boss.' },
      { id: 'double', name: 'Double Tyrannihilation', categories: ['arena'], severity: 'high', summary: true,
        tell: 'The Tyrant casts two roomwide blasts after the rock towers.', action: 'Hide behind a rock that has another rock directly between it and the boss. Stay behind the farther rock for both blasts.', consequence: 'The first blast destroys the closer rocks; the second destroys the next layer.' },
      { id: 'fatality', name: 'Foregone Fatality', categories: ['tankbuster', 'stack'], severity: 'high', summary: true,
        tell: 'Two portals tether rocks and a non-tank receives a stack marker.', action: 'Tanks intercept one tether each; the other six players share the stack.', roles: { tank: 'Take a portal tether before it hits its rock.', healer: 'Heal the stack and tanks.' }, consequence: 'A tether left on a rock destroys it and causes raidwide damage.' },
    ] }],
};
const arena = { shape: 'square', edge: 'deadly' } as const;
const initial = wholeParty(ring(8, 27, 22.5));
const close = wholeParty(ring(8, 15, 22.5));
const far = wholeParty(ring(8, 39, 22.5));
const corners = wholeParty([[-32,-32],[-22,-32],[22,-32],[32,-32],[-32,32],[-22,32],[22,32],[32,32]]);
const bait = wholeParty([[0,-35],[0,35],[-25,-4],[-17,-4],[-25,4],[-17,4],[-25,12],[-17,12]]);
const cover = wholeParty([[-15,24],[-5,24],[5,24],[15,24],[-15,36],[-5,36],[5,36],[15,36]]);
export const aacHeavyweightM3 = withVisuals(guide, {
  'the-tyrant/scythe': trialSequence({ arena, captions: ['Scythe: Smashdown is a donut', 'Move close inside the donut'], frames: [initial, close], effects: [{ kind: 'donut', at: 'boss', inner: 21, outer: 75, resolve: 1 }, { kind: 'arrow', from: [26,26], to: [11,11] }],
    note: 'Opening arena example; distances illustrative. Later the boss can jump before attacking.', alt: 'The scythe signals a donut Smashdown. Move close to the boss.' }),
  'the-tyrant/axe': trialSequence({ arena, captions: ['Axe: Smashdown strikes close', 'Move out of the point-blank attack'], frames: [initial, far], effects: [{ kind: 'circle', at: 'boss', r: 30, resolve: 1 }, { kind: 'arrow', from: [19,19], to: [29,29] }],
    note: 'Opening arena example; distances illustrative. Later the boss can jump before attacking.', alt: 'The axe signals a point-blank Smashdown. Move away from the boss.' }),
  'the-tyrant/sword': trialSequence({ arena, captions: ['Sword: Smashdown follows his facing', 'Move diagonally out of the cross'], frames: [initial, corners], effects: [{ kind: 'line', from: [0,-50], dir: 180, width: 26, length: 100, resolve: 1 }, { kind: 'line', from: [-50,0], dir: 90, width: 26, length: 100, resolve: 1 }, { kind: 'arrow', from: [0,25], to: [25,30] }],
    note: 'Boss faces north in this example; cross width and positions illustrative.', alt: 'The sword signals a plus-shaped attack aligned to the boss. Move diagonally relative to his facing.' }),
  'the-tyrant/double': trialSequence({ arena, captions: ['Double Tyrannihilation: line up two rocks', 'First hit destroys the closer rock', 'Second hit destroys the farther rock', 'Both rocks are gone after the hits'],
    frames: [initial, cover, cover, cover], entities: [boss([0,-43],180), add('near-rock', '1', [0,-23], [0,1]), add('far-rock', '2', [0,-5], [0,2])],
    effects: [
      { kind: 'raidwide', resolve: 1, steps: [1,1] }, { kind: 'raidwide', resolve: 2, steps: [2,2] },
      { kind: 'cone', at: [0,-5], dir: 180, angle: 70, r: 90, tone: 'safe', steps: [0,2] },
      { kind: 'arrow', from: [0,10], to: [0,19], steps: [0,0] },
    ], keyStep: 2,
    note: 'Only one aligned pair shown; other rocks omitted. Safe shadow, positions and sizes illustrative.',
    alt: 'Two blasts strike the arena. Stand behind two rocks aligned with the boss; the closer rock is destroyed first and the farther rock protects the party from the second blast.' }),
  'the-tyrant/fatality': trialSequence({ arena, captions: ['Foregone Fatality: portals tether rocks', 'Tanks intercept; other players stack'], frames: [initial, bait],
    entities: [boss([38,0],270), add('portal-n', 'P', [0,-47]), add('portal-s', 'P', [0,47]), add('rock-n', 'R', [0,-20]), add('rock-s', 'R', [0,20]), add('rock-w', 'R', [-38,-20]), add('rock-e', 'R', [32,20])],
    effects: [{ kind: 'tether', from: 'portal-n', to: 'rock-n', steps: [0,0] }, { kind: 'tether', from: 'portal-s', to: 'rock-s', steps: [0,0] }, { kind: 'tether', from: 'portal-n', to: 't1', steps: [1,1] }, { kind: 'tether', from: 'portal-s', to: 't2', steps: [1,1] }, { kind: 'marker', marker: 'stack', on: 'h1', resolve: 1 }],
    note: 'Four rocks shown after the first towers; portal and stack positions illustrative.', alt: 'Two portals tether rocks. Each tank intercepts one tether while the six non-tanks share the stack.' }),
});
