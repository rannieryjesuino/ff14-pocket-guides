import { FULL_PARTY, inOrOut, players, stackOn } from '../../diagram/templates';
import type { DiagramDef } from '../../diagram/types';
import type { Guide } from '../types';
import { worqorLarDorMoveset } from '../movesets/worqor-lar-dor';
import { withVisuals } from './shared';

const edge = { shape: 'circle' as const, edge: 'deadly' as const };
const elemental: DiagramDef = {
  arena: { shape: 'square' }, steps: [{ caption: 'Thunderous Breath: find a glowing tile' }, { caption: 'Levitate to avoid the arena-wide strike' }],
  entities: [{ kind: 'boss', id: 'boss', pos: [0, -38], facing: 0 }, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((p, i) => [p.id, [[-24+i*7, 20],[-24+i*7, -35]]])))],
  effects: [{ kind: 'circle', at: 'boss', r: 90, tone: 'danger', resolve: 1 }, { kind: 'circle', at: [0,-35], r: 8, tone: 'safe', steps: [0,0] }], keyStep: 1,
  alt: 'Stand on a glowing tile to gain Levitation before Thunderous Breath resolves. Tile placement is schematic.', note: 'Tile positions are illustrative; use any glowing tile.'
};
const freeze: DiagramDef = {
  arena: { shape: 'square' }, steps: [{ caption: 'Freezing Dust: countdown begins' }, { caption: 'Keep moving until it ends' }],
  entities: [{ kind: 'boss', id: 'boss', pos: [0,-40], facing: 0 }, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((p,i)=>[p.id, [[-24+i*7,0],[-26+i*7,8]]])))],
  effects: [{ kind:'marker',marker:'target',on:'d1',steps:[0,1] },{kind:'arrow',from:[-20,0],to:[-14,8],steps:[0,1]}], keyStep:1,
  alt:'Keep moving throughout Freezing Up or Deep Freeze incapacitates you. Other party positions are illustrative.'
};
const ruinfall: DiagramDef = {
  arena:{shape:'square',edge:'deadly'},steps:[{caption:'Ruinfall: tanks take the central tower'},{caption:'Prepare for northward knockback; avoid south circles'}],
  entities:[{kind:'boss',id:'boss',pos:[0,-40],facing:0},...players(FULL_PARTY,{t1:[[0,-18],[0,-18]],t2:[[8,-18],[8,-18]],h1:[[-20,10],[-20,10]],h2:[[20,10],[20,10]],d1:[[-10,18],[-10,18]],d2:[[0,22],[0,22]],d3:[[10,18],[10,18]],d4:[[28,15],[28,15]]})],
  effects:[{kind:'tower',at:[4,0],r:12,steps:[0,0]},{kind:'knockback',at:[0,-40],r:20,steps:[0,1]},{kind:'circle',at:[-24,32],r:12,tone:'danger',resolve:1}],keyStep:1,
  alt:'Both tanks soak the central tower. Everyone else prepares for the north-origin knockback and avoids the southern circles. Geometry schematic.'
};
const cry = stackOn({arena:edge,target:'d1',at:[-16,0],captions:['Calamitous Cry: line stack targets a player','Stack together in a safe lane between cones'],alt:'Share Calamitous Cry on its marked player while moving through the safe lanes between alternating cones.'});

const guide: Guide = {
  dutyId:'worqor-lar-dor',difficulty:'normal',sources:worqorLarDorMoveset.sources,
  encounters:[{id:'valigarmanda',name:'Valigarmanda',coverage:{summary:'partial',detailed:'none'},overview:'An open-edged arena cycles through ice and thunder. Read the element, then solve its floor pattern; after the beacon intermission, the elements return with overlaps.',mechanics:[
    {id:'elemental-breath',name:'Thunderous Breath',tell:'Skyruin changes the arena; glowing tiles grant Levitation.',categories:['arena','aoe'],severity:'lethal',summary:true,action:'Stand on a glowing tile for Thunderous Breath; leave tiles before Blighted Bolt resolves.',consequence:'The arena-wide breath hits players without Levitation; late feather and sphere attacks punish staying on a tile.',details:['Later thunder repeats may overlap Thunderous Breath with Arcane Sphere lines; find a tile inside a safe lane.'],roles:{healer:'Heal through Hail of Feathers and Disaster Zone.'}},
    {id:'ice-patterns',name:'Ice phase hazards',tell:'Skyruin snows the arena; arrows mark avalanche lanes and Freezing Dust applies a countdown.',categories:['line','arena','debuff'],severity:'high',summary:true,action:'Avoid the arrow-marked avalanche and keep moving through Freezing Up; find gaps between both ice spheres’ lines.',consequence:'A hit may knock you toward the edge; stopping during Freezing Up freezes you.',details:['If a player is trapped in an ice block, break it.'],roles:{healer:'Free trapped players from ice blocks.'}},
    {id:'ruinfall',name:'Ruinfall',tell:'A central tower appears with a north-origin knockback and southern circles.',categories:['tower','knockback'],severity:'lethal',summary:true,action:'Both tanks soak the tower; everyone else braces for the knockback and avoids the south circles.',consequence:'A missed soak or knockback into hazards can kill.',roles:{tank:'Both tanks mitigate and share the central tower.'}},
    {id:'beacons',name:'Ruin Foretold',tell:'Three beacons appear as Ruinous Power rises; cones alternate while Calamitous Cry marks a line stack.',categories:['adds','enrage','stack','cone'],severity:'lethal',summary:true,action:'Destroy all three beacons before Ruinous Power fills; share each Calamitous Cry in a safe lane.',consequence:'A full Ruinous Power gauge wipes the party; Tulidisaster follows the phase.',roles:{tank:'Keep attacking the beacons; no fixed tank assignment is sourced.'},uncertain:'Sources vary on beacon labels and Calamitous Cry details; the inventory records the discrepancy.'},
    {id:'open-edge',name:'Stay on the platform',tell:'The arena has open edges throughout the fight.',categories:['arena'],severity:'lethal',summary:true,action:'Keep a safe margin from the edge when dodging knockbacks and line attacks.',consequence:'Falling off kills.',
    },
  ]}],
  validation:{status:'pending-review',aiAssisted:true,patchVerified:'7.0',researchedOn:'2026-12-07',notes:'Summary is selective. Source audit: 0 additional entries; unconfirmed audit details and source discrepancies are recorded in the moveset inventory. No live gameplay verification.'}
};
export const worqorLarDor = withVisuals(guide,{'valigarmanda/elemental-breath':elemental,'valigarmanda/ice-patterns':freeze,'valigarmanda/ruinfall':ruinfall,'valigarmanda/beacons':cry,'valigarmanda/open-edge':inOrOut({arena:edge,shape:'donut',r:0,captions:['Open edges are deadly','Stay well inside the platform'],alt:'The arena edge is open and falling off is fatal. The safe zone is the interior.'})});
