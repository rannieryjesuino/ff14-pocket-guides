import { addsAppear, inOrOut, lookAwayFrom, proximityAway, raidwide, ring } from '../../diagram/templates';
import type { Effect, Vec } from '../../diagram/types';
import { add, boss, schematic, trialSequence, wholeParty } from './arr-trial-visuals';
import { containmentBayP1T6Moveset } from '../movesets/containment-bay-p1t6';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const platform = { shape: 'square', edge: 'deadly' } as const;
const stage = { shape: 'square' } as const;
const laneStart = wholeParty([[-27,-6],[-20,6],[-11,-6],[-3,6],[7,-6],[15,6],[23,-6],[31,6]]);
const clearLane = wholeParty([[-24,-21],[-8,-21],[8,-21],[24,-21],[-24,21],[-8,21],[8,21],[24,21]]);
const positions = (x: number) => wholeParty([-27,-18,-9,0,9,18,27,36].map((y,i):Vec=>[x+(i%2)*5,y]));

const guide: Guide = {
  dutyId: 'containment-bay-p1t6',
  difficulty: 'normal',
  sources: containmentBayP1T6Moveset.sources,
  validation: {
    status: 'approved', aiAssisted: true, patchVerified: null, reviewedBy: 'ValerIA',
    researchedOn: containmentBayP1T6Moveset.researchedOn,
    notes: "The Normal add check and tilt phase are documented, including the repeated Cintamani. Gnostic Spear remains confirmed by name only.",
  },
  encounters: [{
    id: 'sophia', name: "Sophia",
    coverage: { summary: 'partial', detailed: 'partial' },
    overview: "Kill the healing Second Demiurge first. After the rails disappear, start Quasar on the lighter side and pair each light ring with one dark ring.",
    mechanics: [
      {
        id: "tilt", name: "Quasar / Scales", categories: ["knockback", "arena"],
        severity: 'lethal', summary: true,
        tell: "Tethers run to the scales on each side of the platform.",
        action: "Go to the lighter side before the slide. Start opposite a blue meteor when one appears and keep the slide path clear of ice.",
        consequence: "The open edge can send players off the platform.",
        details: [
          "An orange meteor counts as one and a blue meteor counts as three. The heavier side drops. Move toward the light-side edge before a large tilt.",
        ],
      },
      {
        id: "pairs", name: "Dischordant Cleansing", categories: ["stack", "spread", "debuff"],
        severity: 'high', summary: true,
        tell: "Two light and two dark rings appear over marked players.",
        action: "Form separate pairs with one light and one dark marker each. Keep unmarked players clear.",
        details: [
          "Some guides call this Sin and Punishment. Spread the two pairs so their rings do not touch.",
        ],
      },
      {
        id: "demiurges", name: "Cloudy Heavens / Eternal Doom", categories: ["adds", "debuff"],
        severity: 'high', summary: true,
        tell: "Sophia becomes invulnerable and summons three Demiurges.",
        action: "Focus the Second Demiurge first, then clear the other two to remove Eternal Doom.",
        consequence: "A player who dies with Eternal Doom may rise as a zombie and attack allies.",
        roles: { tank: "Control the First and Third Demiurges. Keep the Third away from the center." },
      },
      {
        id: "gaze", name: "Divine Spark", categories: ["gaze", "adds"],
        severity: 'high', summary: true,
        tell: "The Second Demiurge casts a gaze attack and may return late in the fight.",
        action: "Turn away from the Second Demiurge until the gaze resolves.",
        details: [
          "The early healer add also casts Cure II on its allies. Late in the fight an off-tank can hold the second spawn away if the group is finishing Sophia.",
        ],
      },
      {
        id: "aero", name: "Aero III", categories: ["aoe", "knockback"],
        severity: 'lethal', summary: true,
        tell: "A large circle appears around Sophia.",
        action: "Get out of the circle before the knockback, especially once the platform has open edges.",
      },
      {
        id: "light", name: "Barbelo / Light Dew", categories: ["line", "adds"],
        severity: 'high', summary: true,
        tell: "The Daughter appears at an edge and aims across the platform.",
        action: "Find the head and step sideways out of its beam.",
        consequence: "A hit can apply Vulnerability Up.",
      },
      {
        id: "rush", name: "Onrush", categories: ["line"],
        severity: 'high', summary: true,
        tell: "Sophia moves to an east or west edge and lines up a charge.",
        action: "Clear the broad lane across the platform.",
        consequence: "A hit can apply Vulnerability Up.",
      },
      {
        id: "proximity", name: "Quasar / Proximity markers", categories: ["proximity"],
        severity: 'high', summary: true,
        tell: "Quasar can also place floor proximity indicators before the tilt phase.",
        action: "Move away from the marked landing points to reduce the damage.",
      },
      {
        id: "thunder", name: "Thunder II", categories: ["cone"],
        severity: 'moderate', summary: false,
        tell: "Sophia faces the direction of a large cone.",
        action: "Move to her flank or behind her before the hit.",
      },
      {
        id: "donut", name: "Thunder III", categories: ["donut"],
        severity: 'moderate', summary: false,
        tell: "Sophia leaves a small safe space in a large donut.",
        action: "Move close to Sophia, into the center of the donut.",
      },
      {
        id: "parry", name: "Horizontal Kenoma / Vertical Kenoma", categories: ["adds", "debuff", "knockback"],
        severity: 'moderate', summary: false,
        tell: "The First Demiurge shows directional shields.",
        action: "Attack from a visibly open direction. Leave the defender for later if the healer add is still alive.",
        consequence: "Striking a shielded side triggers Revengeance and knocks the attacker away.",
      },
      {
        id: "ice", name: "Ring of Pain", categories: ["adds", "puddle"],
        severity: 'moderate', summary: false,
        tell: "The Third Demiurge leaves an ice patch where it stands.",
        action: "Keep the lancer near an edge and avoid its ice, including during later platform slides.",
        consequence: "The patch can apply Frostbite.",
      },
      {
        id: "scales", name: "The Scales of Wisdom", categories: ["raidwide", "arena"],
        severity: 'high', summary: true,
        tell: "After the Demiurges fall, the platform sways.",
        action: "Mitigate the transition raidwide and prepare for open edges.",
      },
      {
        id: "cintamani", name: "Cintamani", categories: ["raidwide"],
        severity: 'high', summary: true,
        tell: "Sophia begins an unavoidable party hit.",
        action: "Stay in healing range and prepare for repeated hits later in the fight.",
      },
    ],
    phases: [
      {
        id: "sophia", name: "Sophia and the Daughter", order: 'variable',
        sequence: [
          { mechanic: "thunder" }, { mechanic: "donut" }, { mechanic: "aero" }, { mechanic: "light" },
          { mechanic: "rush" }, { mechanic: "proximity" }, { mechanic: "cintamani" },
        ],
      },
      {
        id: "adds", name: "Eternal Doom and the Demiurges", order: 'variable',
        sequence: [
          { mechanic: "demiurges" }, { mechanic: "gaze" }, { mechanic: "parry" }, { mechanic: "ice" },
          { mechanic: "scales" },
        ],
      },
      {
        id: "tilt", name: "Open edges and the scales", order: 'variable',
        sequence: [
          { mechanic: "tilt" }, { mechanic: "pairs" }, { mechanic: "aero" }, { mechanic: "light" },
          { mechanic: "rush" }, { mechanic: "cintamani" }, { mechanic: "gaze" },
        ],
      },
    ],
  }],
};

export const containmentBayP1T6 = withVisuals(guide, {
  tilt: trialSequence({
    arena:platform, captions:['Quasar: meteors weigh down the scales','Start on the lighter side, away from the blue','The floor slides the party toward the heavy side'],
    alt:'In this example a blue meteor weighs down the west side. The party starts near the east edge and slides west without falling.',
    entities:[boss(),add('blue','Blue ×3',[-43,-31]),add('orange','Orange ×1',[43,-31])],
    frames:[positions(-2),positions(33),positions(-18)],
    effects:[
      {kind:'tether',from:'boss',to:'blue',tone:'ice',steps:[0,1]},
      {kind:'tether',from:'boss',to:'orange',tone:'warn',steps:[0,1]},
      {kind:'line',from:[39,-45],dir:180,width:15,length:90,tone:'safe',steps:[1,1]},
      {kind:'arrow',from:[33,6],to:[-18,6],steps:[2,2]},
    ],
    keyStep:1,note:'Example weights and slide distance. Use the lighter side shown by the live pattern.',
  }),
  pairs: trialSequence({
    arena:platform,captions:['Dischordant Cleansing: light and dark rings','Pair one player of each color'],
    alt:'Two separate pairs form, with a light player and a dark player in each pair. Unmarked players stay outside the circles.',
    frames:[
      wholeParty([[-8,-20],[12,-20],[-32,5],[32,5],[-34,24],[34,24],[-8,25],[8,25]]),
      wholeParty([[-8,-20],[12,-20],[-25,12],[25,12],[-31,12],[31,12],[-8,29],[8,29]]),
    ],
    effects:[
      ...['h1','h2'].map((on):Effect=>({kind:'marker',marker:'stack',on,r:9,resolve:1})),
      ...['d1','d2'].map((on):Effect=>({kind:'circle',at:on,r:8,tone:'ice',resolve:1})),
    ],
    note:'Yellow stands for light and blue for dark in this diagram.',
  }),
  demiurges: addsAppear({
    arena:stage,bossAt:null,
    adds:[{id:'first',pos:[-24,1],label:'First'},{id:'second',pos:[0,2],label:'Second'},{id:'third',pos:[[22,1],[34,-22]],label:'Third'}],
    moves:{t1:[-32,-5],t2:[42,-24],d1:[-9,10],d2:[-5,16],d3:[5,16],d4:[10,9]},
    captions:['Cloudy Heavens: three Demiurges appear','Kill the healer add, then clear the other two'],
    alt:'The DPS focus the healing Second Demiurge while the tanks separate the other two adds and keep the Third at the edge.',
  }),
  gaze: lookAwayFrom({ arena:stage,from:[0,-19],label:'Second Demiurge',addGaze:true,caption:'Divine Spark: turn away from the Second Demiurge',alt:'All players turn their characters away from the healer add when its gaze resolves.' }),
  aero: inOrOut({ arena:platform,shape:'circle',r:27,captions:['Aero III: a circle surrounds Sophia','Leave the circle to avoid the outward push'],alt:'Players move out of the point-blank circle before the knockback can push them over an edge.', note:schematic }),
  light: trialSequence({
    arena:platform,captions:['Light Dew: the Daughter lines up at the edge','Sidestep the beam'],
    alt:'Look for the Daughter at the edge of the arena and move sideways out of the beam.',
    entities:[add('daughter','Daughter',[-45,0])],frames:[laneStart,clearLane],
    effects:[{kind:'line',from:'daughter',dir:90,width:19,length:95,resolve:1}],
  }),
  rush: trialSequence({
    arena:platform,captions:['Onrush: Sophia faces across the platform','Step outside her charge lane'],
    alt:'Sophia charges straight across the platform. The party stands clear on either side.',
    entities:[boss([-45,0],90)],frames:[laneStart,clearLane],
    effects:[{kind:'line',from:'boss',dir:90,width:27,length:95,resolve:1}],
  }),
  proximity: proximityAway({arena:stage,at:[-27,-23],captions:['Quasar: a proximity marker appears on the floor','Run far from the marked impact'],alt:'The party runs away from the proximity indicator to reduce the damage. Read all indicators when several appear.',note:'One proximity marker is shown.'}),
  thunder: trialSequence({
    arena:stage,captions:['Thunder II: Sophia faces a wide cone','Move around the sides or behind her'],
    alt:'The party leaves the area in front of Sophia to avoid the lightning cone.',
    frames:[wholeParty(ring(8,19)),wholeParty([[-23,-4],[23,-4],[-25,7],[25,7],[-21,19],[21,19],[-7,27],[7,27]])],
    entities:[boss([0,0],0)],effects:[{kind:'cone',at:'boss',dir:0,angle:130,r:64,resolve:1}],
  }),
  donut: inOrOut({arena:stage,shape:'donut',r:17,captions:['Thunder III: lightning surrounds Sophia','Move close into the center of the donut'],alt:'Players move into the small safe area at Sophia’s hitbox before Thunder III resolves.',note:schematic}),
  parry: trialSequence({
    arena:stage,captions:['Kenoma: the First Demiurge raises shields','Use an unguarded side'],
    alt:'The party shifts into an unshielded direction. The live shield placement determines which sides are open.',
    entities:[add('first','First Demiurge',[0,0])],
    frames:[wholeParty(ring(8,21)),wholeParty([[-10,-16],[0,-19],[10,-16],[-12,17],[-4,20],[4,20],[12,17],[0,12]])],
    effects:[
      {kind:'cone',at:'first',dir:90,angle:50,r:36,tone:'warn'},
      {kind:'cone',at:'first',dir:270,angle:50,r:36,tone:'warn'},
    ],
    note:'One shield orientation is shown. Read the shields in game.',
  }),
  ice: trialSequence({
    arena:platform,captions:['Ring of Pain: the lancer starts an ice attack','Leave its ice patch by the edge'],
    alt:'The off-tank pulls the Third Demiurge far from the center and leaves its final ice patch at the edge.',
    entities:[add('third','Third Demiurge',[[15,-9],[33,-23]])],frames:[{t2:[24,-9]},{t2:[31,-8]}],
    effects:[{kind:'puddle',at:'third',r:11,tone:'ice',steps:[1,1]}],
  }),
  scales: raidwide({arena:platform,caption:'The Scales of Wisdom: shield the transition',alt:'After the adds are cleared, Sophia hits the entire party. The platform edges are now open.'}),
  cintamani: raidwide({arena:platform,caption:'Cintamani: heal and watch for repeated hits'}),
});
