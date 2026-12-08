import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { theUnmakingMoveset as inventory } from '../movesets/the-unmaking';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const arena = { shape: 'circle', edge: 'deadly' } as const;
const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: inventory.researchedOn,
    notes: 'Selective Normal Summary; the independent inventory audit preceded the cards. No direct in-game or combat-log verification. Other mechanics remain uncovered.' },
  encounters: [{ id: 'enuo', name: 'Enuo', coverage: { summary: 'partial', detailed: 'none' },
    overview: 'Read the direction of the portal arrows, protect the party from the tank markers, and defeat the adds before the gauge fills.',
    mechanics: [
      { id: 'naught-grows', name: 'Naught Grows', categories: ['arena', 'aoe'], severity: 'high', summary: true,
        tell: 'Blue arrows link the boss and one or more voidgates.',
        action: 'Move away from each destination indicated by the arrows. Later patterns can also hit the boss or both portals.',
        consequence: 'Large circles explode at the indicated destinations.',
        details: ['Watch for portals being repositioned before the next cast. The diagram shows the first portal-targeted pattern only.'] },
      { id: 'deep-freeze', name: 'Deep Freeze', categories: ['tankbuster', 'proximity'], severity: 'high', summary: true,
        tell: 'Both tanks receive large proximity markers.',
        action: 'Tanks separate from each other; everyone else moves far away from both.',
        roles: { tank: 'Move apart and use mitigation.', healer: 'Stay away from the tanks and prepare to heal.' },
        consequence: 'The attacks deal greater damage to nearby players.', uncertain: 'Sources use different terms for the markers.' },
      { id: 'shrouded-holy', name: 'Shrouded Holy', categories: ['stack'], severity: 'high', summary: true,
        tell: 'A healer is marked to share damage.', action: 'Gather on the marked player until the hit resolves.',
        consequence: 'Too few players sharing the hit can be fatal.' },
      { id: 'adds', name: 'Power of the Void', categories: ['adds', 'enrage'], severity: 'lethal', summary: true,
        tell: 'The arena darkens and enemies appear as the duty gauge fills.',
        action: 'Defeat the shadows, then follow the light and defeat the Beacon in the Dark before the gauge fills.',
        roles: { tank: 'Pick up the large shadow.', healer: 'Heal through the damage over time.', dps: 'Switch promptly to the adds and then the beacon.' },
        consequence: 'The party wipes if the gauge reaches 100%.',
        details: ['Move away from the opening proximity marker and dodge the shadowsâ€™ line attacks.'] },
      { id: 'lightless-world', name: 'Lightless World', categories: ['raidwide'], severity: 'lethal', summary: true,
        tell: 'After the add phase, Zero raises a protective Passage of Arms.',
        action: 'Stand behind Zero inside the protection for all six hits.',
        roles: { healer: 'Prepare to heal through the repeated damage.' },
        consequence: 'Standing outside the protection can kill players.' },
    ] }],
};
const group = wholeParty([[-18, 12], [-9, 13], [0, 14], [9, 13], [18, 12], [-12, 23], [0, 24], [12, 23]]);
const gateStart = wholeParty([[-18, -7], [-9, -10], [0, -7], [9, -10], [18, -7], [-12, 5], [0, 7], [12, 5]]);
const tankSpots = wholeParty([[-28, -28], [28, -28], [-16, 22], [-6, 29], [6, 29], [16, 22], [-6, 17], [6, 17]]);
const beaconSpots = wholeParty([[-15, -6], [-5, -6], [5, -6], [15, -6], [-15, 5], [-5, 5], [5, 5], [15, 5]]);
const shieldSpots = wholeParty([[-12, 12], [-4, 12], [4, 12], [12, 12], [-12, 22], [-4, 22], [4, 22], [12, 22]]);
export const theUnmaking = withVisuals(guide, {
  'enuo/naught-grows': trialSequence({ arena, captions: ['Naught Grows: arrows point to a voidgate', 'Move away from the indicated gate'],
    entities: [boss(), add('gate', 'Gate', [0, -50])], frames: [gateStart, group],
    effects: [{ kind: 'arrow', from: [0, -8], to: [0, -44] }, { kind: 'circle', at: 'gate', r: 50, resolve: 1 }],
    note: 'First portal-targeted version shown; circle size is illustrative.',
    alt: 'The arrows indicate the gate, and the party moves away from its large circle. Later casts can target the boss or multiple gates.' }),
  'enuo/deep-freeze': trialSequence({ arena, captions: ['Deep Freeze marks both tanks', 'Tanks separate; the party keeps its distance'], frames: [tankSpots, tankSpots],
    effects: [{ kind: 'marker', marker: 'proximity', on: 't1', r: 12, resolve: 1 }, { kind: 'marker', marker: 'proximity', on: 't2', r: 12, resolve: 1 }],
    note: 'Marker sizes and positions are illustrative.', alt: 'Both tanks separate while the rest of the party stays far away from their proximity attacks.' }),
  'enuo/shrouded-holy': trialSequence({ arena, captions: ['Shrouded Holy marks a healer', 'Gather on the marked healer'],
    entities: [boss([0, -10])], frames: [group, wholeParty([[-10, 16], [10, 16], [0, 22], [-9, 28], [9, 28], [0, 10], [-15, 23], [15, 23]])],
    effects: [{ kind: 'marker', marker: 'stack', on: 'h1', r: 17, resolve: 1 }],
    note: 'Tokens are spaced for legibility within the schematic stack marker.',
    alt: 'The party shares Shrouded Holy by gathering on the marked healer.' }),
  'enuo/adds': trialSequence({ arena: { shape: 'circle' },
    captions: ['Defeat the shadows before the gauge fills', 'Follow the light and defeat the beacon'],
    entities: [add('large', 'Shadow', [0, -22], [0, 0]), add('small', 'Shadow', [20, 0], [0, 0]), add('beacon', 'Beacon', [0, -22], [1, 1])],
    frames: [group, beaconSpots], effects: [{ kind: 'arrow', from: [0, 26], to: [0, -10], steps: [1, 1] }], note: 'Add positions and small-add count are illustrative; line attacks are not shown.',
    alt: 'Defeat the shadows, then follow the light and defeat the beacon before the duty gauge fills.' }),
  'enuo/lightless-world': trialSequence({ arena: { shape: 'circle' }, captions: ['Lightless World: Zero raises protection', 'Stay behind Zero for all six hits'],
    entities: [add('zero', 'Zero', [0, 0])], frames: [shieldSpots, shieldSpots],
    effects: [{ kind: 'cone', at: 'zero', dir: 180, angle: 100, r: 38, tone: 'safe' }, { kind: 'raidwide', resolve: 1 }],
    note: 'Protective area and player positions are schematic.', alt: 'Stand behind Zero inside Passage of Arms throughout the six hits of Lightless World.' }),
});
