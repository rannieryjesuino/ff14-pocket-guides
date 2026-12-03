import { addsAppear, frontalCone, lookAway, proximityAway, raidwide, ring, soakTowers, spreadOut } from '../../diagram/templates';
import type { Effect, Vec } from '../../diagram/types';
import { add, boss, schematic, trialSequence, wholeParty } from './arr-trial-visuals';
import { singularityReactorMoveset } from '../movesets/singularity-reactor';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const safeLeftRight = wholeParty([[-21,-16],[22,-16],[-23,-3],[24,-3],[-23,11],[23,11],[-24,24],[24,24]]);
const straightStart = wholeParty([[-7,-17],[7,-17],[-6,-3],[6,-3],[-6,11],[6,11],[-6,25],[6,25]]);
const knockbackStart = wholeParty(ring(8, 12));
const staggeredRows = wholeParty([[-26,16],[-12,17],[0,16],[13,17],[25,16],[-21,27],[-1,29],[21,27]]);
const openingCircles: Vec[] = [[-16,11],[16,11],[-10,24],[10,24]];
const cometPositions: Vec[] = [[0,-31],[31,0],[0,31],[-31,0]];
const spreadingTargets = { t2: [-28,-19], h1: [28,-19], d1: [-27,25], d3: [28,25] } satisfies Record<string, Vec>;

const guide: Guide = {
  dutyId: 'singularity-reactor',
  difficulty: 'normal',
  sources: singularityReactorMoveset.sources,
  validation: {
    status: 'approved', aiAssisted: true, patchVerified: null, reviewedBy: 'ValerIA',
    researchedOn: singularityReactorMoveset.researchedOn,
    notes: "The roulette phases and Knight intermission are documented. Some overlapping cast aliases lack Normal-mode confirmation. Unreal-only log records were excluded.",
  },
  encounters: [{
    id: 'king-thordan', name: "King Thordan",
    coverage: { summary: 'partial', detailed: 'partial' },
    overview: "Turn away for The Dragon’s Gaze, fill every tower, and switch to Zephirin and the targetable comet circles during the Knights’ intermission.",
    mechanics: [
      {
        id: "gaze", name: "The Dragon’s Eye / The Dragon’s Gaze", categories: ["gaze", "debuff"],
        severity: 'high', summary: true,
        tell: "The Dragon’s Eye empowers Thordan and enables a later gaze cast.",
        action: "Turn your character away from King Thordan until The Dragon’s Gaze resolves.",
        consequence: "Facing him inflicts Terror.",
      },
      {
        id: "towers", name: "Conviction", categories: ["tower", "debuff"],
        severity: 'high', summary: true,
        tell: "Hermenost creates three small towers.",
        action: "Put one player in each tower and cover any empty tower before it resolves.",
        details: [
          "An uncovered tower can apply Paralysis to everyone. The intermission version can overlap Heavensflame circles.",
        ],
      },
      {
        id: "cross", name: "Sacred Cross", categories: ["adds", "raidwide"],
        severity: 'high', summary: true,
        tell: "Ser Zephirin appears and starts an uninterruptible cast.",
        action: "Switch to Zephirin immediately and lower his HP to reduce Sacred Cross damage.",
      },
      {
        id: "end", name: "The Light of Ascalon / Ultimate End", categories: ["knockback", "raidwide"],
        severity: 'lethal', summary: true,
        tell: "Thordan and the Knights regroup as Light of Ascalon pushes the party.",
        action: "Recover from the knocks, gather for shields and heal through Ultimate End.",
        roles: { healer: "Top up the group before Ultimate End, especially after earlier hits." },
      },
      {
        id: "meteors", name: "Comet Circle / Meteor Circle", categories: ["adds", "aoe"],
        severity: 'high', summary: true,
        tell: "Noudenet spawns targetable Comet Circles and a central Meteor Circle.",
        action: "Destroy the circles before impact while dodging the expanding Heavy Impact waves.",
        roles: { dps: "Switch off other targets and finish the circles before the comets fall." },
      },
      {
        id: "impact", name: "Heavy Impact", categories: ["aoe", "donut"],
        severity: 'high', summary: true,
        tell: "Guerrique triggers a series of concentric ground strikes.",
        action: "Find the gap behind the knight or step into a ring after it has resolved.",
      },
      {
        id: "lightning", name: "Lightning Storm / Meteorain", categories: ["spread", "aoe"],
        severity: 'high', summary: true,
        tell: "Several players carry lightning circles while other spots are marked on the floor.",
        action: "Spread the marked players and move away from any ground circles.",
      },
      {
        id: "knights", name: "Knights of the Round / Shining Blade", categories: ["line", "aoe", "adds"],
        severity: 'high', summary: true,
        tell: "Ser Adelphel and Ser Janlenoux rush through the arena and leave light orbs.",
        action: "Clear their rush lanes, then get away from the Brightspheres before Bright Flare.",
        roles: { healer: "Use Esuna on Bleeding from a charge when needed." },
      },
      {
        id: "duo", name: "Ser Janlenoux / Ser Adelphel", categories: ["adds", "tankbuster", "raidwide"],
        severity: 'high', summary: true,
        tell: "The knight pair becomes targetable during the intermission.",
        action: "Have one tank take each knight and keep them separated. Heal through Holiest of Holy and their rapid tank strikes.",
        roles: { tank: "Use mitigation for the quick successive hits commonly called Rapid Sever." },
      },
      {
        id: "charge", name: "Ser Vellguine / Spiral Thrust", categories: ["line"],
        severity: 'high', summary: true,
        tell: "A knight sets up at the edge and points across the platform.",
        action: "Move sideways out of his charge lane.",
      },
      {
        id: "ice", name: "Hiemal Storm", categories: ["spread", "puddle"],
        severity: 'high', summary: true,
        tell: "Blue ice markers appear over players.",
        action: "Drop the circles apart near the edge, then leave the ice patches.",
        details: [
          "Frozen ground applies Heavy. Keep the paths to towers or targets open.",
        ],
      },
      {
        id: "pierce", name: "Spiral Pierce", categories: ["line", "proximity"],
        severity: 'high', summary: true,
        tell: "Paulecrain points a marked line at a player.",
        action: "If marked, move toward the knight along the line. Everyone else clears the path.",
      },
      {
        id: "collapse", name: "Dimensional Collapse", categories: ["aoe"],
        severity: 'high', summary: true,
        tell: "Grinnaux leaves dark circles that grow before exploding.",
        action: "Leave room around the circles as they expand and avoid the earlier ice.",
      },
      {
        id: "leap", name: "Skyward Leap", categories: ["proximity"],
        severity: 'high', summary: true,
        tell: "Ignasse marks a spot near the edge for a proximity strike.",
        action: "Move away from the impact point and heal the falloff damage.",
      },
      {
        id: "mercy", name: "Ascalon’s Mercy", categories: ["line"],
        severity: 'moderate', summary: false,
        tell: "Thordan marks several lanes in front of himself.",
        action: "Step into a visible gap and stay there through the hit.",
        consequence: "A hit can apply Windburn.",
      },
      {
        id: "heavensflame", name: "Heavensflame", categories: ["aoe"],
        severity: 'moderate', summary: false,
        tell: "Charibert marks multiple ground circles.",
        action: "Leave the circles while making sure the nearby towers are covered.",
      },
      {
        id: "might", name: "Ascalon’s Might", categories: ["cleave", "tankbuster"],
        severity: 'moderate', summary: false,
        tell: "Thordan swings hard toward the main tank.",
        action: "Keep Thordan facing away and leave the front clear.",
        roles: { tank: "Use a cooldown for the frontal hit." },
      },
      {
        id: "quaga", name: "Ancient Quaga", categories: ["raidwide"],
        severity: 'moderate', summary: false,
        tell: "Thordan casts unavoidable party damage.",
        action: "Stay within healing range and mitigate the hit.",
      },
      {
        id: "finish", name: "Thordan after Ultimate End", categories: ["debuff"],
        severity: 'low', summary: false,
        tell: "Thordan returns with Damage Down after the ultimate.",
        action: "Finish the weakened boss while healing his remaining attacks.",
      },
    ],
    phases: [
      {
        id: "thordan", name: "Thordan and the first Knights", order: 'variable',
        sequence: [
          { mechanic: "lightning" }, { mechanic: "mercy" }, { mechanic: "quaga" }, { mechanic: "might" },
          { mechanic: "knights" }, { mechanic: "charge" }, { mechanic: "towers" }, { mechanic: "gaze" },
        ],
      },
      {
        id: "intermission", name: "Heavens’ Ward intermission", order: 'variable',
        sequence: [
          { mechanic: "heavensflame" }, { mechanic: "towers" }, { mechanic: "cross" }, { mechanic: "charge" },
          { mechanic: "duo" }, { mechanic: "leap" }, { mechanic: "ice" }, { mechanic: "pierce" },
          { mechanic: "collapse" }, { mechanic: "meteors" }, { mechanic: "impact" }, { mechanic: "end" },
        ],
      },
      {
        id: "finish", name: "After Ultimate End", order: 'variable',
        sequence: [
          { mechanic: "finish" },
        ],
      },
    ],
  }],
};

export const singularityReactor = withVisuals(guide, {
  gaze: lookAway({ caption: 'The Dragon’s Gaze: turn away from Thordan', alt: 'All party members turn their characters away from King Thordan to avoid Terror.' }),
  towers: soakTowers({
    towers: [{ at: [-22,0] },{ at: [0,-13] },{ at: [22,0] }], assign: { t2: 0, h1: 1, d1: 2 },
    captions: ['Conviction: Hermenost places three towers', 'One player stands in each tower'],
    alt: 'Three volunteers cover the three towers while the other players stay clear.',
    note: schematic,
  }),
  cross: addsAppear({
    bossAt: null, adds: [{ id:'zephirin', label: 'Zephirin', pos: [0,0] }],
    moves: { t1:[0,-12], d1:[-10,6], d2:[-4,13], d3:[4,13], d4:[10,6] },
    captions: ['Sacred Cross begins when Zephirin appears', 'Damage Zephirin to weaken the incoming hit'],
    alt: 'All DPS switch to targetable Zephirin immediately to reduce his raidwide damage.',
  }),
  end: trialSequence({
    captions: ['The Light of Ascalon pushes the party', 'Regroup and mitigate Ultimate End'],
    alt: 'After the attempted knockbacks, all eight players gather in healing range for Thordan’s final raidwide.',
    frames: [knockbackStart, wholeParty(ring(8,9,0,[0,20]))],
    effects: [{ kind: 'knockback', at:'boss',r:27,tone:'warn',steps:[0,0] },{ kind:'raidwide',steps:[1,1],resolve:1 }],
  }),
  meteors: addsAppear({
    bossAt: null,
    adds: [
      { id:'meteor', pos:[0,0], label:'Meteor' },
      ...cometPositions.map((pos,i)=>({ id: 'comet-'+i, pos, label: 'Comet' })),
    ],
    moves: { d1:[0,-21],d2:[20,0],d3:[0,20],d4:[-20,0],t1:[-6,-7],t2:[6,-7] },
    captions: ['Noudenet summons Comet and Meteor Circles', 'Destroy each target before impact'],
    alt: 'The party switches to the targetable meteor in the center and the comet circles around the sides.',
    note: schematic,
  }),
  impact: trialSequence({
    captions: ['Heavy Impact: successive rings move outward', 'Stay clear of the inner impact', 'Move onto a ring that already resolved'],
    alt: 'Avoid the first circle, then move into it before the outward ring passes through your previous spot.',
    entities: [add('guerrique','Guerrique',[0,0])],
    frames: [wholeParty(ring(8,21,15)), wholeParty(ring(8,21,15)), wholeParty(ring(8,9,15))],
    effects: [
      {kind:'circle',at:'guerrique',r:14,resolve:1,steps:[0,1]},
      {kind:'donut',at:'guerrique',inner:14,outer:33,resolve:2,steps:[1,2]},
    ],
    note: 'Two waves illustrate the timing. Read each next ring in game.',
  }),
  lightning: trialSequence({
    captions: ['Lightning Storm: personal and ground circles', 'Spread the marked targets and leave ground AoEs'],
    alt: 'Four marked players separate their lightning circles. The other players leave the ground circles without moving into a marked player.',
    frames: [wholeParty([openingCircles[0]!,[-11,-5],openingCircles[1]!,[11,-5],[-11,5],openingCircles[2]!,[11,5],openingCircles[3]!]),
      { ...wholeParty([[-7,-22],[-28,-19],[7,-22],[28,-19],[-27,25],[-9,7],[28,25],[9,7]]), ...spreadingTargets }],
    effects: [
      ...openingCircles.map((at):Effect=>({kind:'circle',at,r:6,resolve:1})),
      ...Object.keys(spreadingTargets).map((on):Effect=>({kind:'marker',marker:'spread',on,r:8,resolve:1})),
    ],
  }),
  knights: trialSequence({
    captions: ['Shining Blade: knights charge across the floor', 'Clear the lane and the exploding Brightspheres'],
    alt: 'Side-step the charge and move away from the orbs left in its wake.',
    entities: [add('knight','Knight',[0,-44]),add('orb-w','Orb',[-11,1],[1,1]),add('orb-e','Orb',[11,16],[1,1])],
    frames: [straightStart,safeLeftRight],
    effects: [
      {kind:'line',from:'knight',dir:180,width:13,length:90,resolve:1},
      {kind:'circle',at:'orb-w',r:7,steps:[1,1],resolve:1},
      {kind:'circle',at:'orb-e',r:7,steps:[1,1],resolve:1},
    ],
    note: 'One charge and two orbs illustrate the hazards.',
  }),
  duo: addsAppear({
    bossAt: null,
    adds: [{ id:'jan', label:'Janlenoux', pos:[[-9,-5],[-25,-3]] },{ id:'ad', label:'Adelphel', pos:[[9,-5],[25,-3]] }],
    moves: {t1:[-37,-3],t2:[37,-3],h1:[-13,6],h2:[13,6]},
    extra: [{kind:'marker',marker:'tankbuster',on:'t1',steps:[1,1]},{kind:'marker',marker:'tankbuster',on:'t2',steps:[1,1]}],
    captions: ['Janlenoux and Adelphel become targetable', 'Split the knights and protect both tanks'],
    alt: 'The two tanks separate the knights on opposite sides of the platform and prepare for heavy tank hits.',
  }),
  charge: trialSequence({
    captions: ['Spiral Thrust: a knight lines up at the edge','Sidestep out of the charge lane'],
    alt: 'Vellguine charges from the edge along a straight path. The party sidesteps into the open space.',
    entities: [add('vellguine','Vellguine',[0,-45])],frames:[straightStart,safeLeftRight],
    effects: [{kind:'line',from:'vellguine',dir:180,width:20,length:91,resolve:1}],
  }),
  ice: spreadOut({
    targets: ['t2','h1','d1','d3'],r:9,captions:['Hiemal Storm: players get ice marks','Separate and leave ice near the edge'],
    alt:'Players with ice circles spread out at the edge and immediately leave the ice when their markers resolve.',
    note: 'Representative marks. The ice patches persist after impact.',
  }),
  pierce: trialSequence({
    captions: ['Spiral Pierce: a line marks one player','The target moves toward Paulecrain'],
    alt: 'The marked player advances toward the edge knight to reduce damage. Everyone else moves off the line.',
    entities: [add('paulecrain','Paulecrain',[0,-44])],frames:[{d1:[0,18]},{...safeLeftRight,d1:[0,-31]}],
    effects:[{kind:'marker',marker:'target',on:'d1',resolve:1},{kind:'line',from:'paulecrain',dir:180,width:12,length:64,resolve:1}],
  }),
  collapse: trialSequence({
    captions: ['Dimensional Collapse: dark circles grow','Leave the growing circles early'],
    alt: 'The group leaves the expanding dark circles before they explode.',
    entities: [add('grinnaux','Grinnaux',[0,-34])],frames:[{},staggeredRows],
    effects: [[-25,0],[-8,-13],[9,-13],[24,0]].flatMap((point):Effect[]=>[
      {kind:'circle',at:point as Vec,r:4,steps:[0,0]},
      {kind:'circle',at:point as Vec,r:10,steps:[1,1],resolve:1},
    ]),
    note: 'Representative circle count and placement.',
  }),
  leap: proximityAway({ at:[24,-26], captions:['Skyward Leap: an edge impact is marked','Move far from the impact point'],alt:'The group moves away from Ignasse’s proximity impact to reduce damage.',note:schematic }),
  mercy: trialSequence({
    captions: ['Ascalon’s Mercy: lanes open in front of Thordan','Move into the gaps between lanes'],
    alt: 'Several lanes from Thordan leave narrow gaps. Players step into the gaps rather than trying to outrun the attack.',
    entities: [boss([0,-35],180)],frames:[straightStart,wholeParty([[-33,-2],[-39,8],[-9,-2],[-13,14],[10,-2],[13,14],[32,-2],[39,11]])],
    effects: [150,180,210].map((dir):Effect=>({kind:'line',from:'boss',dir,width:7,length:78,resolve:1})),
    note: 'The lane count and spread are illustrative.',
  }),
  heavensflame: trialSequence({
    captions: ['Heavensflame: ground circles appear','Step out without leaving a tower empty'],
    alt: 'Avoid Charibert’s ground circles and preserve tower coverage if they appear together.',
    entities: [add('charibert','Charibert',[0,0])],frames:[{},staggeredRows],
    effects: openingCircles.slice(0,2).map((at):Effect=>({kind:'circle',at,r:5,resolve:1,tone:'fire'})),
  }),
  might: frontalCone({ captions:['Ascalon’s Might: a heavy frontal strike','Give the tank room in front'],tankbuster:true,alt:'The main tank mitigates the frontal strike and keeps the boss pointed away.',note:schematic }),
  quaga: raidwide({ caption:'Ancient Quaga: prepare for party-wide damage' }),
  finish: trialSequence({
    captions:['Thordan is weakened after Ultimate End'],
    alt:'Thordan remains in the arena with Damage Down. The party continues attacking and heals the remaining hits.',
    effects: [{kind:'marker',marker:'target',on:'boss',tone:'neutral'}],
  }),
});
