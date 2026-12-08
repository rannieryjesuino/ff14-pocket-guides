import type { Vec } from '../../diagram/types';
import { aacCruiserweightM1Moveset as inventory } from '../movesets/aac-cruiserweight-m1';
import type { Guide } from '../types';
import { boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: inventory.researchedOn,
    notes: 'Selective Normal Summary following independent pre-card inventory audit. No in-game or combat-log verification. Other mechanics and later combinations remain uncovered.' },
  encounters: [{ id: 'dancing-green', name: 'Dancing Green', coverage: { summary: 'partial', detailed: 'none' },
    overview: 'Read the dance tells and moving floor hazards. The arena boundary is fatal.',
    mechanics: [
      { id: 'twist', name: '2-snap and 4-snap Twist', categories: ['cleave'], severity: 'high', summary: true,
        tell: 'A rainbow wave appears on one side; the cast names two or four snaps.',
        action: 'Stay on the opposite half for the named number of cleaves, then cross into the cleared half for the final cleave.',
        consequence: 'The last cleave hits the opposite half. Avoid the fatal arena boundary.',
        details: ['The diagram illustrates 2-snap Twist; 4-snap has four initial hits before the final opposite hit.', 'Later twists overlap with waves, tiles and spotlights.'] },
      { id: 'spotlight', name: 'Disco Infernal', categories: ['aoe'], severity: 'high', summary: true,
        tell: 'Raidwide damage applies two Burn Baby Burn timers and moving spotlights appear.',
        action: 'Stand inside a spotlight whenever your timer expires. Find a safe spotlight again for the second expiry.',
        consequence: 'Missing a spotlight causes heavy damage and a brief stun.',
        details: ['A successful spotlight briefly incapacitates you. Watch for a cleave between the two expiries.', 'Later spotlights overlap with dancers and cleaves; avoid unsafe floor.'] },
      { id: 'deep-cut', name: 'Deep Cut', categories: ['tankbuster'], severity: 'high', summary: true,
        tell: 'Both tanks receive telegraphed conal tankbusters.',
        action: 'Tanks separate their cones from each other and the party and mitigate. Everyone else avoids the cones.',
        roles: { tank: 'Separate and mitigate your cone.', healer: 'Prepare to heal both tanks.' },
        consequence: 'Each cone deals heavy damage.' },
    ] }],
};
const arena = { shape: 'square', edge: 'deadly' } as const;
const west = wholeParty([[-38,-30],[-26,-30],[-14,-30],[-38,-17],[-26,-17],[-14,-17],[-34,-4],[-19,-4]]);
const east = wholeParty([[38,-30],[26,-30],[14,-30],[38,-17],[26,-17],[14,-17],[34,-4],[19,-4]]);
const spread = wholeParty([[-34,-25],[34,-25],[-14,15],[0,15],[14,15],[-14,30],[0,30],[14,30]]);
const spotStart = wholeParty([[-36,-27],[-27,-27],[26,-27],[35,-27],[-36,22],[-27,22],[26,22],[35,22]]);
const spotEnd = wholeParty([[-36,-17],[-27,-17],[26,-17],[35,-17],[-36,32],[-27,32],[26,32],[35,32]]);
const spots = [[-31.5,-27],[30.5,-27],[-31.5,22],[30.5,22]] as Vec[];
export const aacCruiserweightM1 = withVisuals(guide, {
  'dancing-green/twist': trialSequence({ arena, entities: [boss([0,0],0)],
    captions: ['2-snap Twist: the east side flashes', 'First east cleave', 'Second east cleave', 'Cross for the opposite cleave'],
    frames: [west,west,west,east], effects: [
      { kind: 'half', at: [0,0], dir: 90, resolve: 1, steps: [0,1] },
      { kind: 'half', at: [0,0], dir: 90, resolve: 2, steps: [1,2] },
      { kind: 'half', at: [0,0], dir: 270, resolve: 3, steps: [2,3] },
    ], note: 'Example side shown; follow the actual rainbow tell.',
    alt: 'For 2-snap Twist stay opposite the indicated side for two hits, then cross into it for the final opposite cleave.' }),
  'dancing-green/spotlight': trialSequence({ arena, entities: [boss([0,0],0)],
    captions: ['Disco Infernal: follow moving spotlights', 'Stand inside as your timer expires'], frames: [spotStart,spotEnd],
    effects: spots.flatMap(([x,y]) => [
      { kind: 'circle' as const, at: [x,y] as Vec, r: 10, tone: 'safe' as const, steps: [0,0] as [number,number] },
      { kind: 'circle' as const, at: [x,y+10] as Vec, r: 10, tone: 'safe' as const, steps: [1,1] as [number,number] },
    ]), note: 'First set shown; spotlight positions and sizes are illustrative.',
    alt: 'Follow a moving spotlight and stand inside it when Burn Baby Burn expires. Find a safe spotlight again for the second timer.' }),
  'dancing-green/deep-cut': trialSequence({ arena, entities: [boss([0,0],0)],
    captions: ['Deep Cut: two tanks are targeted', 'Separate cones and mitigate'], frames: [spread,spread],
    effects: [{kind:'cone',at:[0,0],dir:'t1',angle:25,r:48,resolve:1}, {kind:'cone',at:[0,0],dir:'t2',angle:25,r:48,resolve:1}],
    note: 'Cone angles and positions are illustrative.', alt: 'Both tanks take conal tankbusters; separate them from each other and the rest of the party.' }),
});
