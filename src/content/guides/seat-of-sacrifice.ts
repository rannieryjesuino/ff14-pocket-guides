import { FULL_PARTY, inOrOut, raidwide, ring, soakTowers, spreadOut, tankbuster } from '../../diagram/templates';
import type { Vec } from '../../diagram/types';
import { seatOfSacrificeMoveset as inventory } from '../movesets/seat-of-sacrifice';
import type { Guide } from '../types';
import { add, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: inventory.dutyId, difficulty: 'normal', sources: inventory.sources,
  validation: { status: 'approved', reviewedBy: 'ValerIA', aiAssisted: true, researchedOn: inventory.researchedOn, patchVerified: null,
    notes: 'Story trial. Timing and late-phase ordering remain partial and require in-game verification.' },
  encounters: [{
    id: 'warrior-of-light', name: 'Warrior of Light', coverage: { summary: 'partial', detailed: 'partial' },
    overview: 'Heal the party to full after Terror Unleashed. Everyone must survive the rift maneuver, then a tank uses Limit Break 3 at the system cue.',
    mechanics: [
      { id: 'terror', name: "Terror Unleashed", categories: ['raidwide'], severity: 'lethal', summary: true, tell: "Everyone drops to 1 HP and receives True Walking Dead.", action: "Heal every player to full HP before the debuff expires.", roles: { healer: "Restore every player to full HP before True Walking Dead expires." } },
      { id: 'atm', name: "Aetherial Rift / Active Time Maneuver", categories: ['arena'], severity: 'lethal', summary: true, tell: "The entire party is bound and sent into the rift.", action: "All eight players, including anyone downed, repeatedly press inputs to keep the meter above zero through the countdown. One failure wipes the party." },
      { id: 'lb', name: "Ultimate Crossover", categories: ['raidwide'], severity: 'lethal', summary: true, tell: "The boss prepares a level 4 Limit Break after the rift.", action: "Save the bars. A tank uses Limit Break 3 at the late system cue \u201cTranscend your limits and weather the gathering storm!\u201d", roles: { tank: "Save the three bars and activate tank LB3 at the late system cue." } },
      { id: 'saberin', name: "Coruscant Saber \u2014 rings", categories: ['donut'], severity: 'high', summary: true, tell: "Rings surround the sword.", action: "Move inside the boss hitbox to avoid the ring." },
      { id: 'saberout', name: "Coruscant Saber \u2014 no rings", categories: ['aoe'], severity: 'high', summary: true, tell: "The sword has no rings.", action: "Move out of the circle centered on the boss." },
      { id: 'fire', name: "Absolute Fire III", categories: ['debuff'], severity: 'high', summary: true, tell: "A pause marker or stored fire effect appears.", action: "Stop moving and using actions through Pyretic. Turn off auto-attacks." },
      { id: 'ice', name: "Absolute Blizzard III", categories: ['debuff'], severity: 'high', summary: true, tell: "A play marker or stored ice effect appears.", action: "Keep moving as the effect resolves to avoid Deep Freeze." },
      { id: 'imbued', name: "Imbued Coruscant", categories: ['debuff'], severity: 'high', summary: true, tell: "The boss stores fire or ice before the next sword attack.", action: "Dodge the sword circle or ring and simultaneously obey the stored fire or ice movement rule." },
      { id: 'triangle', name: "Sword of Light", categories: ['arena'], severity: 'high', summary: true, tell: "One sword traces a triangle across the arena.", action: "Leave the triangle interior and watch for the wyrm attacking one side." },
      { id: 'triangles', name: "Sword of Light \u2014 two swords", categories: ['arena'], severity: 'high', summary: true, tell: "Two swords trace overlapping triangles in the later phase.", action: "Find ground outside both triangle interiors before they resolve." },
      { id: 'wyrm', name: "Summon Wyrm / Dive Bomb", categories: ['line'], severity: 'high', summary: true, tell: "Bahamut appears at an edge.", action: "Leave the half of the arena in front of the wyrm, while avoiding other markers." },
      { id: 'towers', name: "Twincast", categories: ['tower'], severity: 'high', summary: true, tell: "Four meteor towers appear.", action: "Follow the tower indicators and place two players in each circle. Failed soaks damage the party and apply Vulnerability Up." },
      { id: 'holy', name: "Absolute Holy / Deluge of Death", categories: ['stack'], severity: 'high', summary: true, tell: "A stack marker and a separate proximity marker appear together.", action: "Stack on the marked player. The proximity target moves far away from the stack." },
      { id: 'domes', name: "Brimstone Earth", categories: ['aoe'], severity: 'high', summary: true, tell: "Expanding circles appear as Bahamut arrives.", action: "Avoid the growing circles and remaining domes, then stay out of the wyrm\u2019s path." },
      { id: 'braver', name: "Radiant Braver", categories: ['cone'], severity: 'high', summary: true, tell: "One Limit Break bar and three red markers appear.", action: "Marked players separate and aim away from allies. Others avoid their directions." },
      { id: 'desperado', name: "Radiant Desperado", categories: ['stack'], severity: 'high', summary: true, tell: "Two Limit Break bars and line stacks on both healers appear.", action: "Separate the healer lines and split the party between them. Each player takes only one hit.", roles: { healer: "Take your line away from the other healer and hold it while the party splits." } },
      { id: 'meteor', name: "Radiant Meteor", categories: ['spread'], severity: 'high', summary: true, tell: "Three bars and four large circles mark players.", action: "Separate the four marked players, leaving a safe area for others." },
      { id: 'ninja', name: "Suiton: San / Katon: San", categories: ['knockback'], severity: 'high', summary: true, tell: "A spectral ninja prepares a water knockback and a stack.", action: "Approach the knockback source and share the stack without being pushed into danger." },
      { id: 'egi', name: "Flare Breath", categories: ['tether'], severity: 'high', summary: true, tell: "Four spectral Egis tether to players.", action: "Tethered players aim the Egis away from allies before the cones resolve." },
      { id: 'warrior', name: "Perfect Decimation", categories: ['cone'], severity: 'high', summary: true, tell: "A spectral warrior telegraphs alternating cones.", action: "Wait in a safe sector for the first cones, then move into the area they just hit." },
      { id: 'circles', name: "Solemn Confiteor", categories: ['aoe'], severity: 'high', summary: true, tell: "Circles appear under players.", action: "Leave the marked ground before impact." },
      { id: 'buster', name: "The Bitter End", categories: ['tankbuster'], severity: 'high', summary: true, tell: "The boss targets the main tank.", action: "Mitigate and heal the tank." },
      { id: 'dive', name: "Elddragon Dive", categories: ['raidwide'], severity: 'high', summary: true, tell: "The boss casts Elddragon Dive.", action: "Mitigate party damage and heal afterward." },
    ],
    phases: [
      { id: 'opening', name: 'Warrior of Light', order: 'variable', sequence: [
        { mechanic: 'terror' }, { mechanic: 'circles' }, { mechanic: 'saberin' }, { mechanic: 'saberout' },
        { mechanic: 'fire' }, { mechanic: 'ice' }, { mechanic: 'imbued' }, { mechanic: 'triangle' },
        { mechanic: 'wyrm' }, { mechanic: 'buster' }, { mechanic: 'dive' },
      ] },
      { id: 'rift', name: 'Aetherial Rift', order: 'fixed', sequence: [{ mechanic: 'atm' }, { mechanic: 'lb' }] },
      { id: 'specters', name: 'Specters of Light', order: 'variable', sequence: [
        { mechanic: 'towers' }, { mechanic: 'domes' }, { mechanic: 'holy' }, { mechanic: 'braver' },
        { mechanic: 'desperado' }, { mechanic: 'meteor' }, { mechanic: 'triangles' }, { mechanic: 'ninja' },
        { mechanic: 'egi' }, { mechanic: 'warrior' },
      ] },
    ],
  }],
};
const party = (at: Vec, r = 8) => wholeParty(ring(8, r, 0, at));
const start = party([0,0], 24);
const left = party([-28,0], 8);
const towers: Vec[] = [[-22,-22],[22,-22],[-22,22],[22,22]];

export const seatOfSacrifice = withVisuals(guide, {
  terror: raidwide({ caption: 'Heal every player to full HP', alt: 'All eight players must be restored to full health before True Walking Dead expires.' }),
  atm: trialSequence({ captions:['All players are bound','Keep pressing inputs through the countdown'], alt:'All eight players participate, including anyone downed. Keep each gauge above zero until time expires.',
    frames:[start,start], entities:[], effects:FULL_PARTY.map(({id})=>({kind:'circle' as const,at:id,r:5,tone:'warn' as const,steps:[0,1] as [number,number]})) }),
  lb: trialSequence({ captions:['Save three Limit Break bars','Use tank LB3 at the system cue'], alt:'The party gathers while a tank uses level three Limit Break at the late system cue.', frames:[start,party([0,12])],
    effects:[{kind:'raidwide',resolve:1}], note:'The circle represents party protection. Timing follows the system message.' }),
  saberin: inOrOut({shape:'donut',r:12,captions:['Rings on the sword','Move inside the boss hitbox'],alt:'The party moves into the boss hitbox to avoid the donut.'}),
  saberout: inOrOut({shape:'circle',r:17,captions:['No rings on the sword','Move outside the circle'],alt:'The party moves out of the boss-centered circle.'}),
  fire: trialSequence({ captions:['Pause marker or stored fire','Stop through Pyretic'], alt:'All players stop moving and using actions until Pyretic expires.', frames:[start,start], effects:[] }),
  ice: trialSequence({ captions:['Play marker or stored ice','Keep moving as ice resolves'], alt:'All players continue moving when the ice resolves.', frames:[start,wholeParty(ring(8,28,20))],
    effects:[{kind:'arrow',from:[0,-24],to:[10,-25]}] }),
  imbued: trialSequence({ captions:['Remember the stored element','Dodge the sword and obey fire or ice'], alt:'Example: move out of a circle before stopping for stored fire. The alternate ring and ice combinations also occur.',
    frames:[start,wholeParty(ring(8,35,0))], effects:[{kind:'circle',at:[0,0],r:17,resolve:1}], note:'Example shows circle plus fire. Sword shape and stored element vary.' }),


  triangle: trialSequence({ arena:{shape:'square'}, captions:['Follow the sword’s triangular path','Move outside the marked triangle'],
    alt:'The sword traces a triangle. The party moves into a corner outside its path.', frames:[start,party([-37,-35],5)],
    entities:[add('sword','Sword',[0,-48])], effects:[{kind:'line',from:[0,-48],dir:153.4,width:3,length:108,resolve:1},{kind:'line',from:[48,48],dir:270,width:3,length:96,resolve:1},{kind:'line',from:[-48,48],dir:26.6,width:3,length:108,resolve:1}], note:'Outlined shape and sword starting side are illustrative. The triangle interior is dangerous.' }),
  triangles: trialSequence({arena:{shape:'square'},captions:['Two swords trace triangles','Stay outside both interiors'],
    alt:'Two example triangles share an edge. The group moves beyond the traced regions.',frames:[start,party([-38,-35],3)],
    entities:[add('s1','Sword',[-48,0]),add('s2','Sword',[48,0])],
    effects:[{kind:'line',from:[-48,0],dir:45,width:2,length:68},{kind:'line',from:[-48,0],dir:135,width:2,length:68},{kind:'line',from:[48,0],dir:225,width:2,length:68},{kind:'line',from:[48,0],dir:315,width:2,length:68},{kind:'line',from:[0,-48],dir:180,width:2,length:96}],
    note:'Swords and triangle boundaries are illustrative. Both interiors are dangerous.'}),
  wyrm: trialSequence({ captions:['Bahamut appears at an edge','Leave the half in front of it'], alt:'The wyrm attacks the eastern half in this example. All players move west.',
    frames:[start,left],entities:[add('wyrm','Wyrm',[45,0])],effects:[{kind:'half',at:[0,0],dir:90,resolve:1}] }),
  towers: soakTowers({ towers:towers.map(at=>({at,r:8})), assign:{t1:0,t2:0,h1:1,h2:1,d1:2,d2:2,d3:3,d4:3},
    captions:['Four towers appear','Two players in each tower'], alt:'Assign pairs to all four towers. Follow the indicators.' }),
  holy: trialSequence({ captions:['Stack and proximity markers appear','Stack together away from the proximity target'], alt:'D4 takes the proximity marker away while the other seven players stack with H1.',
    frames:[start,{...left,d4:[33,0]}],effects:[{kind:'marker',marker:'stack',on:'h1',steps:[0,1]},{kind:'marker',marker:'proximity',on:'d4',steps:[0,1]}] }),
  domes: trialSequence({ captions:['Growing circles and a wyrm appear','Avoid circles and the wyrm’s half'], alt:'The party avoids two example growing circles and moves away from the wyrm.',
    frames:[start,party([-28,0],6)],entities:[add('wyrm','Wyrm',[45,0])],effects:[{kind:'circle',at:[-20,-28],r:12,resolve:1},{kind:'circle',at:[20,28],r:12,resolve:1},{kind:'half',at:[0,0],dir:90,resolve:1}] }),

  braver: spreadOut({targets:['d1','d2','d3'],captions:['Three players are marked','Separate and aim cones away'],alt:'Three marked players spread and aim away from allies.',note:'Markers and player positions are illustrative. Avoid the marked players’ directions.'}),
  desperado: trialSequence({ captions:['Both healers get line stacks','Split into two groups; take one line'], alt:'H1 and H2 lead separate groups of four. Each player stands in just one line.',
    frames:[start,wholeParty([[-7,7],[7,7],[-28,28],[28,28],[-14,14],[-21,21],[14,14],[21,21]])],
    effects:[{kind:'line',from:[0,0],dir:225,width:6,length:40,tone:'safe',resolve:1},{kind:'line',from:[0,0],dir:135,width:6,length:40,tone:'safe',resolve:1},{kind:'marker',marker:'line-stack',on:'h1',resolve:1},{kind:'marker',marker:'line-stack',on:'h2',resolve:1}] }),
  meteor: spreadOut({targets:['d1','d2','d3','d4'],captions:['Four players get large circles','Separate the marked players'],alt:'Four marked players spread away from everyone else.',note:'Targets and circle size are illustrative.'}),
  ninja: trialSequence({ captions:['The water knockback and stack appear','Approach the source and share the hit'], alt:'The party gathers near the water source to share the stack and survive the knockback.',
    frames:[start,party([-30,0])],entities:[add('water','Water',[-45,0])],effects:[{kind:'marker',marker:'stack',on:'h1',resolve:1},{kind:'arrow',from:[-30,0],to:[12,0],steps:[1,1]}] }),


  egi: trialSequence({captions:['Four Egis tether to players','Aim their cones away from the group'],alt:'The four tethered players draw the Egi attacks outward while the other players stay in the middle.',
    frames:[start,wholeParty([[0,-4],[4,0],[-4,0],[0,4],[-33,-33],[33,-33],[-33,33],[33,33]])],
    entities:[add('e1','Egi',[-20,-20]),add('e2','Egi',[20,-20]),add('e3','Egi',[-20,20]),add('e4','Egi',[20,20])],
    effects:[{kind:'tether',from:'e1',to:'d1'},{kind:'tether',from:'e2',to:'d2'},{kind:'tether',from:'e3',to:'d3'},{kind:'tether',from:'e4',to:'d4'}],note:'Tethers show illustrative assignments. Each Egi fires a wide cone along its tether.'}),
  warrior: trialSequence({captions:['Avoid the first cones','Move into the sectors that were just hit'],alt:'The group dodges the first four alternating cones and then moves into the sectors that resolved.',
    frames:[party([0,-25],5),party([18,-18],5)],effects:[{kind:'cone',at:[0,0],dir:45,angle:40,r:50,resolve:0,steps:[0,0]},{kind:'cone',at:[0,0],dir:135,angle:40,r:50,resolve:0,steps:[0,0]},{kind:'cone',at:[0,0],dir:225,angle:40,r:50,resolve:0,steps:[0,0]},{kind:'cone',at:[0,0],dir:315,angle:40,r:50,resolve:0,steps:[0,0]},{kind:'cone',at:[0,0],dir:0,angle:40,r:50,resolve:1,steps:[1,1]},{kind:'cone',at:[0,0],dir:90,angle:40,r:50,resolve:1,steps:[1,1]},{kind:'cone',at:[0,0],dir:180,angle:40,r:50,resolve:1,steps:[1,1]},{kind:'cone',at:[0,0],dir:270,angle:40,r:50,resolve:1,steps:[1,1]}],note:'Sector widths and starting orientation are illustrative.'}),
  circles: trialSequence({captions:['Circles appear under players','Leave the circles'],alt:'Players leave example ground circles.',frames:[start,wholeParty(ring(8,36,20))],effects:[{kind:'circle',at:[0,-24],r:7,resolve:1},{kind:'circle',at:[24,0],r:7,resolve:1}]}),
  buster: tankbuster({caption:'Mitigate and heal the tank',alt:'The tank takes The Bitter End.',note:'Tank symbol identifies the target, not a confirmed overhead marker.'}),
  dive: raidwide({caption:'Mitigate and heal Elddragon Dive',alt:'All eight players take raidwide damage.'}),
});
