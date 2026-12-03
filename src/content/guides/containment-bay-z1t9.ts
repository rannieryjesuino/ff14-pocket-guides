import { polar } from '../../diagram/geometry';
import { addsAppear, circlesUnder, frontalCone, inOrOut, raidwide, ring, soakTowers, spreadOut, stackOn, tankbuster } from '../../diagram/templates';
import type { Effect, Vec } from '../../diagram/types';
import { add, boss, schematic, trialSequence, wholeParty } from './arr-trial-visuals';
import { containmentBayZ1T9Moveset } from '../movesets/containment-bay-z1t9';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const lower = { shape: 'circle', edge: 'deadly' } as const;
// Quadrants show the order at a representative rotation and size.
const upper = { ...lower, wedges: { colors: ['red','blue','red','blue'], inner: 23 } } as const;
const atQuarter = (dir: number) => wholeParty(ring(8, 9, 0, polar(dir, 29)));
const laneStart = wholeParty([[-20,-25],[-1,-25],[20,-25],[-20,-8],[0,-8],[20,-8],[-19,12],[20,12]]);
const laneSafe = wholeParty([[-34,-17],[-11,-22],[11,-21],[34,-17],[-34,9],[-10,19],[10,18],[34,9]]);
const towerSpots: Vec[] = [[-29,-7], [25,-13], [6,30]];
const crossBait = [0,18] satisfies Vec;

const guide: Guide = {
  dutyId: 'containment-bay-z1t9',
  difficulty: 'normal',
  sources: containmentBayZ1T9Moveset.sources,
  validation: {
    status: 'approved', aiAssisted: true, patchVerified: null, reviewedBy: 'ValerIA',
    researchedOn: containmentBayZ1T9Moveset.researchedOn,
    notes: "The Normal collapse, add waves and elemental soaks are documented. Some named actions still need corroboration. Meteor positions in the diagram are illustrative.",
  },
  encounters: [{
    id: 'zurvan', name: "Zurvan",
    coverage: { summary: 'partial', detailed: 'partial' },
    overview: "Move off the marked platform sections before they fall. Dodge the Soar lanes, spread the fire circles, then stack for Demonic Dive. Match your own element to an empty meteor.",
    mechanics: [
      {
        id: "floor", name: "Collapsing platform / The Purge", categories: ["arena"],
        severity: 'lethal', summary: true,
        tell: "An orange arc marks a quarter of the upper platform.",
        action: "Move to an intact section before the marked quarter falls. Follow the remaining floor until The Purge takes you down.",
        details: [
          "The collapse starts toward the east and moves counterclockwise. Watch the current orange tell before committing to a section.",
        ],
      },
      {
        id: "seal", name: "Broken Seal", categories: ["tower", "debuff"],
        severity: 'high', summary: true,
        tell: "Infinite Fire or Infinite Ice appears on players as colored meteors descend.",
        action: "Soak an empty meteor of your own color. Fire matches red or orange. Ice matches white or blue.",
        consequence: "A missed or incorrect soak adds Vulnerability Up to the party.",
      },
      {
        id: "soar", name: "Soar", categories: ["line"],
        severity: 'high', summary: true,
        tell: "Zurvan marks lanes, leaps and sends copies across the platform.",
        action: "Find an open lane between the charges and leave room for Flaming Halberd.",
      },
      {
        id: "halberd", name: "Flaming Halberd", categories: ["spread", "puddle"],
        severity: 'high', summary: true,
        tell: "Players get moving fire circles during Soar.",
        action: "Separate marked players and stay off the fire left behind. Return when Demonic Dive marks the stack.",
      },
      {
        id: "dive", name: "Demonic Dive", categories: ["stack"],
        severity: 'high', summary: true,
        tell: "A stack marker appears shortly after the fire spreads.",
        action: "Gather on the marked player to share the impact.",
      },
      {
        id: "meteor", name: "Execrated Wit / Meracydian Meteor", categories: ["adds", "aoe", "raidwide"],
        severity: 'high', summary: true,
        tell: "The Wit appears and begins a long meteor cast.",
        action: "Switch to the Wit, dodge Comet circles and kill it before Meracydian Meteor.",
        consequence: "The meteor damages the raid and adds to the intermission gauge.",
      },
      {
        id: "ahura", name: "Ahura Mazda", categories: ["raidwide"],
        severity: 'high', summary: true,
        tell: "Zurvan returns after the Execrated waves.",
        action: "Finish the adds quickly to limit the gauge and mitigate the raidwide.",
      },
      {
        id: "edge", name: "Lower arena fire rim", categories: ["arena"],
        severity: 'lethal', summary: true,
        tell: "Fire encircles the lower arena.",
        action: "Leave a margin before the rim when spreading or dodging out.",
      },
      {
        id: "tyrfing", name: "Tyrfing / Fire III", categories: ["tankbuster"],
        severity: 'high', summary: true,
        tell: "Zurvan starts a series of strikes on the main tank.",
        action: "Mitigate the full Tyrfing sequence and the Fire III follow-up.",
        roles: { tank: "Use a cooldown that lasts through the whole sequence." },
        details: [
          "Later Tyrfing casts can add strikes. Healers should keep watching until Fire III resolves.",
        ],
      },
      {
        id: "biting", name: "Biting Halberd", categories: ["cone", "puddle"],
        severity: 'high', summary: true,
        tell: "Zurvan stands in ice before facing a direction for a wide cone.",
        action: "Get behind Zurvan while staying outside the ice puddle.",
      },
      {
        id: "cross", name: "Southern Cross", categories: ["aoe", "puddle"],
        severity: 'high', summary: true,
        tell: "Southern Cross drops ice circles at player positions.",
        action: "Bait the circles together, then move out as soon as they appear. Leave space near Zurvan for Ciclicle.",
      },
      {
        id: "ciclicle", name: "Ciclicle", categories: ["donut"],
        severity: 'high', summary: true,
        tell: "Zurvan surrounds himself with a large donut.",
        action: "Move close to him for the safe inner area.",
      },
      {
        id: "tail", name: "Tail End", categories: ["aoe"],
        severity: 'high', summary: true,
        tell: "Zurvan marks a large circle around himself.",
        action: "Move out of the circle and stop short of the fire rim.",
      },
      {
        id: "wave", name: "Wave Cannon", categories: ["line"],
        severity: 'moderate', summary: false,
        tell: "Zurvan turns to face a player before firing a straight beam.",
        action: "Sidestep out of his line of fire.",
      },
      {
        id: "cutter", name: "Metal Cutter", categories: ["cleave"],
        severity: 'moderate', summary: false,
        tell: "Zurvan periodically cleaves the main tank on either platform.",
        action: "Face him away and keep the rest of the party out of the front.",
      },
      {
        id: "flare", name: "Flare Star", categories: ["aoe"],
        severity: 'moderate', summary: false,
        tell: "Ground circles appear underneath players during the floor collapse.",
        action: "Move out without stepping onto the marked collapsing section.",
      },
      {
        id: "adds", name: "Execrated Thew / Execrated Will", categories: ["adds", "tankbuster"],
        severity: 'moderate', summary: false,
        tell: "Small Thews and larger Wills spawn in successive waves.",
        action: "Pick up each wave and kill the adds. Mitigate the Wills’ Hard Thrusts.",
        details: [
          "Wills can buff themselves with Berserk. Switch immediately if an Execrated Wit appears.",
        ],
      },
    ],
    phases: [
      {
        id: "bound", name: "Collapsing upper platform", order: 'variable',
        sequence: [
          { mechanic: "floor" }, { mechanic: "cutter" }, { mechanic: "flare" },
        ],
      },
      {
        id: "lower", name: "Lower arena", order: 'variable',
        sequence: [
          { mechanic: "edge" }, { mechanic: "soar" }, { mechanic: "halberd" }, { mechanic: "dive" },
          { mechanic: "wave" }, { mechanic: "biting" }, { mechanic: "cross" }, { mechanic: "ciclicle" },
          { mechanic: "tail" }, { mechanic: "cutter" },
        ],
      },
      {
        id: "adds", name: "The Execrated waves", order: 'variable',
        sequence: [
          { mechanic: "adds" }, { mechanic: "meteor" }, { mechanic: "ahura" },
        ],
      },
      {
        id: "seal", name: "Elemental meteors", order: 'variable',
        sequence: [
          { mechanic: "seal" }, { mechanic: "tyrfing" }, { mechanic: "wave" }, { mechanic: "biting" },
          { mechanic: "cross" }, { mechanic: "ciclicle" }, { mechanic: "tail" },
        ],
      },
    ],
  }],
};

export const containmentBayZ1T9 = withVisuals(guide, {
  floor: trialSequence({
    arena:{...upper,wedges:{...upper.wedges,colors:[...upper.wedges.colors]}},
    captions:['An orange arc marks the eastern quarter','Move off east before the floor gives way','Follow the remaining quarters toward the south','The Purge drops the last safe section'],
    alt:'Leave the marked eastern floor. As the next sections fall counterclockwise, keep moving onto intact ground until the last section drops to the lower arena.',
    frames:[atQuarter(90),atQuarter(0),atQuarter(180),atQuarter(180)],
    effects:[
      {kind:'wedge',indices:[1],ring:'both',resolve:1,steps:[0,1]},
      {kind:'wedge',indices:[0],ring:'both',resolve:2,steps:[1,2]},
      {kind:'wedge',indices:[3],ring:'both',resolve:2,steps:[2,3]},
    ],
    keyStep:1,note:'Quarter locations are schematic. Read the highlighted arc on the live platform.',
  }),
  seal: soakTowers({
    arena:lower,bossAt:[0,-39],
    towers:[{at:towerSpots[0]!,tone:'fire'},{at:towerSpots[1]!,tone:'ice'},{at:towerSpots[2]!,tone:'fire'}],
    assign:{t2:0,h1:1,d4:2},
    captions:['Broken Seal: check the element on your status','Fill each tower with one matching player'],
    alt:'Players with Infinite Fire step into red meteor circles. Players with Infinite Ice step into blue meteor circles.',
    note:'Example meteor count and layout. T2 and D4 have fire. H1 has ice.',
  }),
  soar: trialSequence({
    arena:lower,captions:['Soar: Zurvan and copies line up charges','Take a gap between the incoming lanes'],
    alt:'Players move into openings between the straight charge lanes. Use the current copies to read the pattern.',
    entities:[boss([0,-42],180),add('west','Copy',[-22,-39]),add('east','Copy',[22,-39])],
    frames:[laneStart,laneSafe],
    effects:[-22,0,22].map((x):Effect=>({kind:'line',from:[x,-45],dir:180,width:9,length:91,resolve:1})),
    note:'Representative charge lanes.',
  }),
  halberd: spreadOut({arena:lower,targets:['d1','d4'],r:11,captions:['Flaming Halberd: players carry fire circles','Separate the marks and leave lingering fire'],alt:'The fire targets separate from each other and the group. Avoid the residual fire after impact.',note:'Two representative marks.'}),
  dive: stackOn({arena:lower,target:'h1',captions:['Demonic Dive: the stack marker appears','Group on the marker to share the impact'],alt:'The full party collapses onto the stack marker after the fire circles resolve.'}),
  meteor: addsAppear({
    arena:lower,bossAt:null,adds:[{id:'wit',pos:[0,-17],label:'Execrated Wit'},{id:'will',pos:[25,5],label:'Will'}],
    moves:{t1:[36,5],h1:[-14,3],h2:[24,17],d1:[-12,-15],d2:[-6,-5],d3:[6,-5],d4:[12,-15]},
    extra:[{kind:'circle',at:[11,16],r:8,resolve:1}],
    captions:['The Execrated Wit starts Meracydian Meteor','Kill the Wit and sidestep Comet circles'],
    alt:'DPS switch to the Wit while a tank controls the Will. Keep out of Comet circles as the party stops the meteor.',
    note:schematic,
  }),
  ahura: raidwide({arena:lower,caption:'Ahura Mazda: clear adds fast and shield',alt:'Ahura Mazda strikes the entire party after the adds. Clear them quickly to reduce the gauge and heal through the hit.'}),
  edge: trialSequence({
    arena:lower,captions:['The lower platform has a lethal ring of fire'],
    alt:'Stay inside the fiery perimeter and leave a margin during movement.',
    frames:[wholeParty(ring(8,32,10))],effects:[{kind:'donut',at:[0,0],inner:45,outer:50,tone:'fire'}],
  }),
  tyrfing: tankbuster({arena:lower,caption:'Tyrfing: mitigate until Fire III has resolved',alt:'The main tank takes repeated strikes and a Fire III follow-up. Maintain mitigation and tank healing throughout.'}),
  biting: trialSequence({
    arena:lower,captions:['Biting Halberd: a wide frontal cone forms','Stand behind Zurvan, outside the ice'],
    alt:'The party moves into the narrow opening behind the boss without entering the ice under him.',
    frames:[wholeParty(ring(8,21)),wholeParty([[-7,19],[7,19],[-13,23],[13,23],[-7,29],[7,29],[-14,33],[14,33]])],
    effects:[{kind:'puddle',at:'boss',r:11,tone:'ice'},{kind:'cone',at:'boss',dir:0,angle:290,r:54,resolve:1}],
  }),
  cross: trialSequence({
    arena:lower,captions:['Southern Cross: bait the ice together','Leave the circles in one group'],
    alt:'The group baits overlapping ice circles at its current position, then moves out before damage. Keep an approach to the boss clear for Ciclicle.',
    frames:[wholeParty(ring(8,8,0,crossBait)),wholeParty(ring(8,9,0,[24,-7]))],
    effects:[{kind:'circle',at:crossBait,r:14,tone:'ice',resolve:1}],
    note:'Overlapping circles are represented as one area.',
  }),
  ciclicle: inOrOut({arena:lower,shape:'donut',r:17,captions:['Ciclicle: a donut covers the outer floor','Step close to Zurvan'],alt:'Move into the center of the donut, close to Zurvan.',note:schematic}),
  tail: inOrOut({arena:lower,shape:'circle',r:29,captions:['Tail End: Zurvan marks a large center circle','Move out but stop before the fire rim'],alt:'Players step far from the boss and stay inside the fiery outer wall.',note:schematic}),
  wave: trialSequence({
    arena:lower,captions:['Wave Cannon: Zurvan turns toward a player','Sidestep his line of fire'],
    alt:'Clear the path directly in front of Zurvan after he turns to face the target.',
    entities:[boss([0,-29],180)],frames:[laneStart,laneSafe],
    effects:[{kind:'line',from:'boss',dir:180,length:80,width:11,resolve:1}],
  }),
  cutter: frontalCone({arena:lower,captions:['Metal Cutter: Zurvan cleaves the main tank','Everyone else clears his front'],alt:'The main tank faces Zurvan away from the rest of the group to keep the cleave clear.',note:schematic}),
  flare: circlesUnder({arena:lower,targets:['d1','d4'],captions:['Flare Star: circles mark player positions','Dodge onto a section that is still intact'],alt:'Step out of the ground circles and keep to the unmarked, intact floor.',note:'Representative circles are shown independently of the collapse.'}),
  adds: addsAppear({
    arena:lower,bossAt:null,
    adds:[{id:'thew',pos:[-14,-9],label:'Thew'},{id:'will',pos:[17,-9],label:'Will'}],
    moves:{t1:[-22,-16],t2:[26,-15],d1:[-21,2],d2:[-7,1],d3:[11,1],d4:[21,1]},
    captions:['Execrated Thews and Wills spawn in waves','Pick up and defeat each wave'],
    alt:'Tanks pick up the smaller Thews and the harder-hitting Wills. The group defeats each wave.',
    note:'One representative add of each type.',
  }),
});
