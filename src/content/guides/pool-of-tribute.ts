import { FULL_PARTY, raidwide, ring, staging, tankbuster } from '../../diagram/templates';
import { poolOfTributeMoveset as inventory } from '../movesets/pool-of-tribute';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: {
    status: 'approved', reviewedBy: 'ValerIA', aiAssisted: true, researchedOn: inventory.researchedOn, patchVerified: null,
    notes: 'Documentary review of the level 63 story trial. Stormsplitter footprint and debuff, internal actions and the final rotation remain uncertain.',
  },
  encounters: [{
    id: 'susano', name: 'Susano', coverage: { summary: 'partial', detailed: 'partial' },
    overview: 'Enter the narrow opening for Seasplitter. During the sword clashes, protect the blocking tank and destroy both blades. Leave the red center line after the second clash.',
    mechanics: [
      {
        id: 'clash', name: "Blade’s Shadow / Ame-no-Murakumo", categories: ['adds', 'arena'], severity: 'lethal', summary: true,
        tell: 'Susano grows huge and an interactable marker appears near the center.',
        action: 'Have one tank take the marker and keep pressing inputs. Destroy the sword before the cast finishes. Repeat when the second marker appears.',
        roles: { tank: 'One tank holds the blade. The free tank intercepts the incoming Dark Levin orbs away from the group.',
          healer: 'Sustain the blocker through Flesh Wound and heal the party through repeated Sheer Force damage.',
          dps: 'Switch to each blade immediately. Both have a cast deadline.' },
        consequence: 'Losing the blocker or missing the blade deadline wipes the group.',
      },
      {
        id: 'strike', name: 'Final sword strike', categories: ['line', 'raidwide'], severity: 'lethal', summary: true,
        tell: 'After the two clashes, a red line marks the middle of the arena.',
        action: 'Step sideways out of the red line. The blade kills players inside it.',
        roles: { healer: 'Prepare party healing even when everyone clears the line.' },
      },
      {
        id: 'sea', name: 'Seasplitter', categories: ['knockback', 'arena'], severity: 'high', summary: true,
        tell: 'On the next red marker after the first, the knockback sets the axis of two broad attacks.',
        action: 'Enter the narrow opening along the knockback path. Both sides of this corridor are dangerous.',
        consequence: 'A hit launches you and applies Lightning Resistance Down.',
      },
      {
        id: 'rocks', name: 'Ama-no-iwato / The Sealed Gate', categories: ['adds', 'debuff'], severity: 'high', summary: true,
        tell: 'One player is bound inside a marked rock. Two decoys appear and the rocks change places.',
        action: 'Follow the occupied rock as it moves. Break it before The Sealed Gate finishes.',
        roles: { dps: 'Switch to the rock you tracked as soon as it becomes targetable.' },
        consequence: 'A completed cast can kill the captive.',
      },
      {
        id: 'stack', name: 'Yata-no-Kagami / Brightstorm', categories: ['knockback', 'stack'], severity: 'high', summary: true,
        tell: 'A red marker appears over one player, who is pushed away from Susano.',
        action: 'After the opening knockback, regroup on the displaced player when the stack marker appears to share Brightstorm.',
      },
      {
        id: 'cloud', name: 'Dark Cloud / The Parting Clouds', categories: ['line'], severity: 'high', summary: true,
        tell: 'A cloud at the edge marks a wide line through a player.',
        action: 'Sidestep each marked line. If repeated lines follow you, lead them away from the group.',
        consequence: 'A hit can inflict Paralysis and interrupt your actions.',
      },
      {
        id: 'rasen', name: 'Rasen Kaikyo', categories: ['aoe'], severity: 'high', summary: true,
        tell: 'Ground circles appear beneath party members.', action: 'Move clear of every circle before impact.',
        consequence: 'A hit can add Lightning Resistance Down.',
      },
      {
        id: 'storm', name: 'Stormsplitter', categories: ['tankbuster'], severity: 'high', summary: true,
        tell: 'Susano uses Stormsplitter after returning to normal size.',
        action: 'Mitigate on the main tank and keep allies out of the direction of the blow.',
        roles: { tank: 'Face Susano away from the group and use a defensive cooldown.', healer: 'Restore the main tank after the hit.' },
      },
      {
        id: 'assail', name: 'Assail', categories: ['tankbuster'], severity: 'high', summary: false,
        tell: 'A heavy tank hit lands between mechanic sets without a cast bar.',
        action: 'Keep the main tank healthy between sets.', roles: { healer: 'Allow for a sudden hit while healing the group.' },
      },
      {
        id: 'ukehi', name: 'Ukehi', categories: ['raidwide'], severity: 'high', summary: false,
        tell: 'Susano casts Ukehi in the final phase.', action: 'Mitigate party damage and heal through a possible follow-up hit.',
      },
    ],
    phases: [
      { id: 'opening', name: 'Opening exchanges', order: 'variable', sequence: [
        { mechanic: 'assail' }, { mechanic: 'rasen' }, { mechanic: 'stack' }, { mechanic: 'cloud' }, { mechanic: 'sea' },
      ] },
      { id: 'swords', name: 'Two sword clashes', order: 'fixed', sequence: [
        { mechanic: 'clash' }, { mechanic: 'strike' },
      ] },
      { id: 'return', name: 'Susano returns', trigger: 'After the final sword strike', order: 'variable', sequence: [
        { mechanic: 'storm' }, { mechanic: 'rocks' }, { mechanic: 'ukehi' }, { mechanic: 'stack' },
        { mechanic: 'rasen' }, { mechanic: 'cloud' }, { mechanic: 'sea' }, { mechanic: 'assail' },
      ] },
    ],
  }],
};

const start = staging(FULL_PARTY);
const corridor = wholeParty([[-3,-29],[3,-19],[-3,-9],[3,5],[-3,14],[3,23],[-3,32],[3,40]]);
const offCenter = wholeParty([[-19,-20],[-27,-12],[-19,0],[-27,8],[18,0],[26,8],[18,17],[26,25]]);
const swordParty = wholeParty([[0,-8],[30,-15],[-15,0],[-18,11],[-8,12],[4,13],[12,7],[13,-3]]);
const bait = ring(8, 24);
const captive = { ...start, d4: [-22,8] as [number, number] };
const rockEnd = wholeParty([[-4,0],[10,-3],[0,17],[10,23],[-5,10],[5,5],[14,13],[5,14]]);
const busterNote = 'The tank symbol identifies the recipient. It does not depict an in-game marker or attack footprint.';

export const poolOfTribute = withVisuals(guide, {
  clash: trialSequence({
    captions: ['A tank takes the marker', 'Hold the blade, heal and intercept orbs', 'Repeat for the second blade'],
    alt: 'T1 blocks at the marker while the damage dealers attack the sword. T2 meets an incoming orb away from the group and healers sustain T1. Repeat the assignments for the second blade.',
    entities: [boss([0,-40]), add('blade','Blade',[0,0]), add('orb','Orb',[36,-17],[1,1])],
    frames: [start,swordParty,swordParty], keyStep: 1,
    effects: [{ kind:'circle',at:[0,-8],r:5,tone:'warn',steps:[0,0] }, { kind:'arrow',from:[22,0],to:[32,-16],steps:[1,1] }],
  }),
  strike: trialSequence({
    captions: ['Red line after the second blade', 'Clear the middle before impact'],
    alt: 'The red center line is lethal. All eight players move sideways onto unmarked floor.',
    frames:[corridor,offCenter], entities:[boss([0,-43])],
    effects:[{kind:'line',from:[0,-50],dir:180,width:15,length:100,resolve:1}],
  }),
  sea: trialSequence({
    captions:['The later marked player is pushed back','Stand between the two attacks'],
    alt:'The narrow corridor follows the knockback axis. All eight players enter it as the attacks hit both sides.',
    frames:[{...start,d4:[0,37]},corridor], entities:[boss([0,-40])],
    effects:[{kind:'half',at:[-9,0],dir:270,resolve:1},{kind:'half',at:[9,0],dir:90,resolve:1},
      {kind:'line',from:[0,-49],dir:180,width:16,length:98,tone:'safe',resolve:1}],
  }),
  rocks: trialSequence({
    captions:['Track the marked rock','Watch it change places','Attack the occupied rock'],
    alt:'The marked rock begins on the left. In this example it moves to the lower middle. Allies converge there to free D4.',
    frames:[captive,rockEnd,rockEnd], keyStep:2,
    entities:[boss([0,-29]),add('real','Rock',[[-22,8],[5,14],[5,14]]),add('a','Rock',[[5,14],[23,0],[23,0]]),add('b','Rock',[[23,0],[-22,8],[-22,8]])],
    effects:[{kind:'marker',marker:'target',on:'real',steps:[0,0]},{kind:'circle',at:'real',r:6,tone:'safe',steps:[2,2]}],
  }),
  stack: trialSequence({
    captions:['Red marker on one player','Knockback displaces the target','Share Brightstorm on the stack marker'],
    alt:'D4 is pushed south. The target rejoins allies and they group together for the stack.',
    frames:[{...start,d4:[0,12]},{...start,d4:[0,38]},wholeParty(ring(8,6,0,[0,20]))],
    effects:[{kind:'marker',on:'d4',marker:'target',steps:[0,0]},{kind:'arrow',from:[0,13],to:[0,37],steps:[1,1]},
      {kind:'marker',on:'d4',marker:'stack',steps:[2,2]}],
  }),
  cloud: trialSequence({
    captions:['The cloud aims a line','Sidestep the line and watch the next tell'],
    alt:'A cloud at the edge aims through D4. D4 moves sideways and keeps subsequent lines away from allies.',
    frames:[{...offCenter,d4:[0,25]},offCenter], entities:[boss([-12,-18]),add('cloud','Cloud',[0,-44])],
    effects:[{kind:'line',from:[0,-44],dir:180,width:12,length:96,resolve:1}],
  }),
  rasen: trialSequence({
    captions:['Circles appear under the party','Leave the marked ground'],
    alt:'Eight players leave the ground circles where they were standing. Positions and radii are illustrative.',
    frames:[wholeParty(bait),wholeParty(ring(8,35,15))],
    effects:bait.map(at => ({kind:'circle',at,r:6,resolve:1})),
  }),
  storm: tankbuster({caption:'Mitigate and face away from allies',alt:'T1 takes Stormsplitter away from the group. Healers restore T1.',note:busterNote}),
  assail: tankbuster({caption:'Keep the tank healthy between sets',alt:'T1 takes Assail without a cast bar.',note:busterNote}),
  ukehi: raidwide({caption:'Heal the group through Ukehi',alt:'All eight players take party-wide damage.'}),
});
