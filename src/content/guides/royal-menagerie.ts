import { FULL_PARTY, raidwide, ring, stackOn, spreadOut, tankbuster } from '../../diagram/templates';
import type { Vec } from '../../diagram/types';
import { royalMenagerieMoveset as inventory } from '../movesets/royal-menagerie';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: {
    status: 'approved', reviewedBy: 'ValerIA', aiAssisted: true, researchedOn: inventory.researchedOn, patchVerified: null,
    notes: 'Story trial. Late ability order, green marker targeting and several action mappings remain uncertain.',
  },
  encounters: [{
    id: 'shinryu', name: 'Shinryu', coverage: { summary: 'partial', detailed: 'partial' },
    overview: 'Watch the platform edges and read each elemental cast as Corrupted Aether fills. After the cocoon waves, preserve your footing on the nine-tile arena.',
    mechanics: [
      {
        id: 'wave', name: 'Tidal Wave', categories: ['knockback'], severity: 'lethal', summary: true,
        tell: "A waterspout rises beside the platform.",
        action: "Run toward the spout before the wave hits. Leave intact floor behind you for the knockback.",
      },
      {
        id: 'water', name: 'Hellfire / Judgment Bolt', categories: ['raidwide'], severity: 'high', summary: true,
        tell: "Read the elemental cast when Corrupted Aether fills.",
        action: "For Hellfire, step into a water pool if available. For Judgment Bolt, get onto dry ground before the hit.",
      },
      {
        id: 'morn', name: 'Akh Morn', categories: ['tankbuster'], severity: 'high', summary: true,
        tell: "Repeated blasts strike the tanks.",
        action: "Both tanks stack together through the last hit. Everyone else stays clear.",
        roles: {"tank": "Share every hit with your co-tank and use mitigation.", "healer": "Keep both tanks healthy through successive hits."},
      },
      {
        id: 'nova', name: 'Hypernova', categories: ['stack'], severity: 'high', summary: true,
        tell: "One player receives a party stack marker.",
        action: "Gather on the marked player to share the damage.",
      },
      {
        id: 'eggs', name: 'Meteor Impact / cocoon waves', categories: ['adds'], severity: 'high', summary: true,
        tell: "Proximity markers appear where cocoons will land.",
        action: "Maximize distance from the marked landings, then kill the hatching dragons. Recheck each wave: the third has four landings.",
        roles: {"tank": "Collect the hatching dragons. Prepare for Death Sentence from the larger Hakkinryu in the first two waves.", "dps": "Switch to the dragons and dodge Fireball if a ground telegraph appears."},
      },
      {
        id: 'escape', name: 'Protostar / Active Time Maneuver', categories: ['raidwide'], severity: 'lethal', summary: true,
        tell: "After the dragons die, Protostar hits the party and chains appear.",
        action: "Heal through Protostar. When the input prompt appears, press inputs repeatedly until the gauge fills.",
        roles: {"healer": "Restore the party after Protostar before the chains take control."},
      },
      {
        id: 'charge', name: 'Gyre Charge', categories: ['line'], severity: 'high', summary: true,
        tell: "A broad diagonal lane lights up on the new platform.",
        action: "Move into an unmarked corner before Shinryu rushes across.",
      },
      {
        id: 'tail', name: 'Tail Slap', categories: ['arena'], severity: 'lethal', summary: true,
        tell: "A lane lights up across the tiled floor.",
        action: "Leave the lane for an intact tile. Attack the exposed tail, then return to Shinryu when it disappears.",
        roles: {"dps": "Prioritize the exposed tail to damage Shinryu."},
        details: ['Outer tiles crack and can break on a later strike. The grey center tile cannot break, but Dragonfist can still hit it.'],
      },
      {
        id: 'ice', name: 'Diamond Dust', categories: ['arena'], severity: 'lethal', summary: true,
        tell: "Shinryu begins freezing the platform.",
        action: "Stop moving before the ice forms. Hold position until the slippery floor clears.",
      },
      {
        id: 'wind', name: 'Aerial Blast', categories: ['knockback'], severity: 'lethal', summary: true,
        tell: "A whirlwind forms in the center of the grid.",
        action: "Move back toward the center between pushes. Keep intact floor behind you for the final knockback.",
      },
      {
        id: 'chains', name: 'Burning Chains', categories: ['tether'], severity: 'high', summary: true,
        tell: "Two players are linked by a chain.",
        action: "Run apart across intact tiles until the tether breaks.",
      },
      {
        id: 'fist', name: 'Dragonfist', categories: ['aoe'], severity: 'high', summary: true,
        tell: "A large circle covers the center.",
        action: "Leave the marked center for intact floor before the blow lands.",
      },
      {
        id: 'earth', name: 'Earthen Fury', categories: ['raidwide'], severity: 'high', summary: false,
        tell: "Shinryu casts Earthen Fury on the final platform.",
        action: "Prepare for party damage. Look for a newly cracked or missing tile before you move.",
      },
      {
        id: 'lightning', name: 'Levinbolt', categories: ['spread'], severity: 'high', summary: false,
        tell: "Purple lightning markers appear over players.",
        action: "Spread the marked players across intact floor and keep clear of allies.",
      },
      {
        id: 'breath', name: 'Earth Breath', categories: ['cone'], severity: 'high', summary: true,
        tell: 'Two players are marked before Shinryu aims two cones.',
        action: 'Carry both markers to one side, away from allies. Once the cones appear on the floor, step out of them.',
      },
      {
        id: 'icicles', name: 'Spikesicle', categories: ['line'], severity: 'high', summary: false,
        tell: 'Icicles line up at the edge and mark lanes across the floor.',
        action: 'Avoid the first lanes, then check the next set and move into a lane that has already resolved.',
      },
      {
        id: 'storm', name: 'Ice Storm', categories: ['raidwide'], severity: 'moderate', summary: false,
        tell: "The wing unleashes party-wide ice damage.",
        action: "Heal the group after the hit.",
      },
    ],
    phases: [
      { id: 'landing', name: 'Airship landing', order: 'variable', sequence: [
        { mechanic: 'wave' }, { mechanic: 'nova' }, { mechanic: 'morn' }, { mechanic: 'storm' }, { mechanic: 'breath' }, { mechanic: 'icicles' }, { mechanic: 'water' },
      ] },
      { id: 'cocoons', name: 'Three cocoon waves', order: 'fixed', sequence: [{ mechanic: 'eggs' }, { mechanic: 'escape' }] },
      { id: 'grid', name: 'Nine-tile arena', order: 'variable', sequence: [
        { mechanic: 'charge' }, { mechanic: 'tail' }, { mechanic: 'chains' }, { mechanic: 'lightning' },
        { mechanic: 'fist' }, { mechanic: 'ice' }, { mechanic: 'earth' }, { mechanic: 'wind' },
        { mechanic: 'wave' }, { mechanic: 'morn' }, { mechanic: 'water' },
      ] },
    ],
  }],
};

const platform = { shape: 'square', edge: 'deadly' } as const;
const grid = { ...platform, grid: true };
const groupAt = (at: Vec, radius = 9) => wholeParty(ring(8, radius, 0, at));
const middle = groupAt([0,0]);
const entry = [boss([0,-46])];
const pool: Vec = [-22,5];

export const royalMenagerie = withVisuals(guide, {
  wave: trialSequence({
    arena: platform, captions: ['Find the spout', 'Approach its edge', 'Land on the platform'], keyStep: 1,
    alt: 'A western spout pushes east. Start beside it with clear landing space. The actual side varies.',
    frames: [middle, groupAt([-34,0]), groupAt([19,0])], entities: [...entry,add('spout','Wave',[-48,0])],
    effects: [{kind:'arrow',from:[-32,15],to:[19,15],steps:[1,2]}],
  }),
  water: trialSequence({
    arena: platform, captions:['Hellfire: enter available water','Judgment Bolt: leave the water'],
    alt:'Two alternative casts. The party occupies a water pool for fire and dry ground for lightning.',
    note:'Each step illustrates a different cast. Pool placement is illustrative.',
    entities:entry, frames:[groupAt(pool,7),groupAt([15,6])],
    effects:[{kind:'circle',at:pool,r:13,tone:'safe',steps:[0,0]},{kind:'circle',at:pool,r:13,tone:'danger',steps:[1,1]}],
  }),
  morn: tankbuster({arena:platform,shared:true,caption:'Both tanks share every hit; allies stay clear',alt:'Both tanks stay together and mitigate while healers sustain them. The rest of the party remains apart.'}),
  nova: stackOn({arena:platform,target:'d2',captions:['Identify the stack marker','Share the hit with the marked player'],alt:'The full party gathers on the Hypernova target.'}),
  eggs: trialSequence({
    arena:platform, captions:['Read the proximity markers','Move far from the landings','Pick up and kill the new adds'],
    alt:'Example first wave. Players move toward the distant corner while three cocoons land. The tanks then approach the hatching dragons.',
    entities:[add('large','Hakkinryu',[-27,-27],[2,2]),add('small1','Ginryu',[27,-27],[2,2]),add('small2','Ginryu',[-27,27],[2,2])],
    frames:[middle,groupAt([32,32]),{...middle,t1:[-20,-20],t2:[1,-14]}],
    effects:([[-35,-35],[35,-35],[-35,35]] as Vec[]).map(at=>({kind:'circle',at,r:8,tone:'warn',steps:[0,1],resolve:1})),
  }),
  escape: trialSequence({
    arena:platform,captions:['Heal the raidwide','All eight players are bound','Fill your input gauge to escape'],
    alt:'After the party takes Protostar, each player must complete the active time maneuver. The rings disappear on success.',
    entities:[],frames:[middle,middle,middle],effects:[{kind:'raidwide',resolve:0,steps:[0,0]},
      ...FULL_PARTY.map(({id})=>({kind:'circle' as const,at:id,r:5,tone:'warn' as const,steps:[1,1] as [number,number]}))],
  }),
  charge: trialSequence({
    arena:grid,captions:['Locate the charge lane','Move into an unmarked corner'],
    alt:'An example diagonal charge crosses from northwest to southeast. The group dodges to the southwest.',
    entities:[boss([-43,-43])],frames:[middle,groupAt([-33,33],7)],
    effects:[{kind:'line',from:[-50,-50],dir:135,width:55,length:150,resolve:1}],
  }),
  tail: trialSequence({
    arena:grid,captions:['Find the marked lane','Dodge onto intact tiles','Attack the exposed tail'],
    alt:'A representative tail strike hits the east column. The group clears the telegraph before turning to the tail.',
    entities:[...entry,add('tail','Tail',[25,0],[2,2])],frames:[groupAt([23,4]),groupAt([-5,4]),groupAt([10,1])],
    effects:[{kind:'line',from:[32,-50],dir:180,width:32,length:100,resolve:1,steps:[0,1]}],
  }),
  ice: trialSequence({
    arena:grid,captions:['Stop before the freeze','Hold still on the ice'],
    alt:'All eight tokens remain on the same intact tiles as the floor freezes.',
    frames:[middle,middle],entities:entry,effects:[{kind:'circle',at:[0,0],r:80,tone:'ice',resolve:1}],
  }),
  wind: trialSequence({
    arena:grid,captions:['Start near the whirlwind','The pulse pushes outward','Move back in before the next push'],
    alt:'The group is pushed radially outward and then returns toward center between pulses.',
    entities:[add('wind','Wind',[0,0])],frames:[middle,groupAt([0,0],30),middle],
    effects:[{kind:'knockback',at:[0,0],r:29,resolve:1,steps:[0,1]}],
  }),
  chains: trialSequence({
    arena:grid,captions:['Identify the linked pair','Separate until the chain breaks'],
    alt:'D1 and H1 move apart along intact floor. The other six players hold position.',
    frames:[middle,{...middle,d1:[-34,10],h1:[33,-10]}], entities:entry,
    effects:[{kind:'tether',from:'d1',to:'h1',steps:[0,0]}],
  }),
  fist: trialSequence({
    arena:grid,captions:['See the circle on the grey center','Leave for intact floor'],
    alt:'Even the unbreakable center tile is dangerous during Dragonfist. Players leave the circle.',
    entities:entry,frames:[middle,groupAt([30,8],7)],effects:[{kind:'circle',at:[0,0],r:17,resolve:1}],
  }),
  earth: trialSequence({
    arena:grid,captions:['Prepare for raidwide damage','Check the tiles for new damage'],
    alt:'The party takes Earthen Fury. One outer tile is highlighted as an example of floor damage to check afterward.',
    entities:entry,frames:[middle,middle],effects:[{kind:'raidwide',steps:[0,0],resolve:0},{kind:'cell',cell:[2,0],tone:'warn',steps:[1,1]}],
  }),
  lightning: spreadOut({arena:grid,targets:['h1','d1','d2'],captions:['Find the purple markers','Give each marked player room'],alt:'Marked players separate on intact floor. Target selection is illustrative.'}),
  breath: trialSequence({
    arena:platform,captions:['Two players carry their markers to one side','Leave the cones after their aim locks'],
    alt:'The marked pair baits both cones toward the east. Once the footprints lock, the pair moves west to join the others.',
    frames:[{...groupAt([-23,0]),d1:[26,-4],h1:[31,3]},groupAt([-23,0])],entities:entry,
    effects:[{kind:'marker',marker:'target',on:'d1',steps:[0,0]},{kind:'marker',marker:'target',on:'h1',steps:[0,0]},
      {kind:'cone',at:'boss',dir:148,angle:36,r:110,resolve:1},{kind:'cone',at:'boss',dir:145,angle:36,r:110,resolve:1}],
  }),
  icicles: trialSequence({
    arena:platform,captions:['Identify the first lanes','Wait for them to resolve','Step out of the next set'],
    alt:'The first icicles cross the western lanes. The example party waits to the east and moves west after the first hits.',
    entities:[],frames:[middle,groupAt([24,0]),groupAt([-24,0])],
    effects:[{kind:'line',from:[-30,-50],dir:180,length:100,width:20,resolve:1,steps:[0,1]},
      {kind:'line',from:[-8,-50],dir:180,length:100,width:20,resolve:1,steps:[0,1]},
      {kind:'line',from:[15,-50],dir:180,length:100,width:20,resolve:2,steps:[2,2]},
      {kind:'line',from:[37,-50],dir:180,length:100,width:20,resolve:2,steps:[2,2]}],
  }),
  storm: raidwide({arena:platform,caption:'Heal the party after Ice Storm',alt:'Ice damage strikes all eight players.'}),
});
