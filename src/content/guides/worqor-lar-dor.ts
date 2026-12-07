import { FULL_PARTY, inOrOut, players } from '../../diagram/templates';
import type { DiagramDef } from '../../diagram/types';
import type { Guide } from '../types';
import { worqorLarDorMoveset } from '../movesets/worqor-lar-dor';
import { withVisuals } from './shared';

const elemental: DiagramDef = {
  arena: { shape: 'square', grid: true }, steps: [{ caption: 'Thunderous Breath: six tiles glow' }, { caption: 'Stand on the tiles to levitate above the strike' }],
  entities: [{ kind: 'boss', id: 'boss', pos: [0, -42], facing: 0 }, ...players(FULL_PARTY, {t1:[[-32,30],[-32,30]],t2:[[0,30],[0,30]],h1:[[32,30],[32,30]],h2:[[-32,0],[-32,0]],d1:[[0,0],[0,0]],d2:[[32,0],[32,0]],d3:[[-32,-30],[-32,-30]],d4:[[0,-30],[0,-30]]})],
  effects: [[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]].map((cell) => ({ kind:'cell' as const, cell:cell as [number,number], tone:'safe' as const, steps:[0,1] as [number,number] })), keyStep: 1,
  alt: 'The glowing Levitation tiles are highlighted and all eight party members stand on them for Thunderous Breath. Tile arrangement is schematic; use the tiles glowing in the duty.'
};
const freeze: DiagramDef = {
  arena: { shape: 'square' }, steps: [{ caption: 'Freezing Dust: countdown begins' }, { caption: 'Keep moving until it ends' }],
  entities: [{ kind: 'boss', id: 'boss', pos: [0,-40], facing: 0 }, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((p,i)=>[p.id, [[-24+i*7,0],[-26+i*7,8]]])))],
  effects: [{ kind:'marker',marker:'target',on:'d1',steps:[0,1] },{kind:'arrow',from:[-20,0],to:[-14,8],steps:[0,1]}], keyStep:1,
  alt:'Keep moving throughout Freezing Up or Deep Freeze incapacitates you. Other party positions are illustrative.'
};
const ruinfall: DiagramDef = {
  arena:{shape:'square',edge:'deadly'},steps:[{caption:'Ruinfall: both tanks take the center tower'},{caption:'Both tanks soak the tower'}],
  entities:[{kind:'boss',id:'boss',pos:[0,-42],facing:0},...players(FULL_PARTY,{t1:[[0,0],[0,-28]],t2:[[8,0],[8,-28]],h1:[[-30,14],[-30,14]],h2:[[30,14],[30,14]],d1:[[-20,28],[-20,28]],d2:[[0,32],[0,32]],d3:[[20,28],[20,28]],d4:[[36,8],[36,8]]})],
  effects:[{kind:'tower',at:[4,0],r:12,steps:[0,1]}],keyStep:1,
  alt:'Both tanks are visibly in the central tower when it resolves. This diagram is limited to the tank soak; it does not depict the separate north-origin knockback or southern circles.'
};
const beacons: DiagramDef = {arena:{shape:'square'},steps:[{caption:'Ruin Foretold: three beacons appear'},{caption:'Calamitous Cry: party shares the line stack'}],entities:[{kind:'boss',id:'boss',pos:[0,-42],facing:0},{kind:'add',id:'flame',label:'Flame',pos:[-28,0]},{kind:'add',id:'thunder',label:'Thunder',pos:[0,0]},{kind:'add',id:'glacial',label:'Glacial',pos:[28,0]},...players(FULL_PARTY,{t1:[[-12,18],[-6,22]],t2:[[12,18],[6,22]],h1:[[-28,28],[-12,28]],h2:[[28,28],[12,28]],d1:[[-8,30],[0,30]],d2:[[8,30],[-6,34]],d3:[[-20,38],[6,34]],d4:[[20,38],[0,38]]})],effects:[{kind:'marker',marker:'line-stack',on:'d1',steps:[0,1]}],keyStep:1,alt:'All three beacon adds are shown. At step two, all party tokens gather around the line-stack target. Beacon locations and stack geometry are schematic.'};

const guide: Guide = {
  dutyId:'worqor-lar-dor',difficulty:'normal',sources:worqorLarDorMoveset.sources,
  encounters:[{id:'valigarmanda',name:'Valigarmanda',coverage:{summary:'partial',detailed:'none'},overview:'An open-edged arena cycles through ice and thunder. Read the element, then solve its floor pattern; after the beacon intermission, the elements return with overlaps.',mechanics:[
    {id:'elemental-breath',name:'Thunderous Breath',tell:'Skyruin changes the arena; glowing tiles grant Levitation.',categories:['arena','aoe'],severity:'lethal',summary:true,action:'Stand on a glowing tile for Thunderous Breath; leave tiles before Blighted Bolt resolves.',consequence:'The arena-wide breath hits players without Levitation; late feather and sphere attacks punish staying on a tile.',details:['Later thunder repeats may overlap Thunderous Breath with Arcane Sphere lines; find a tile inside a safe lane.'],roles:{healer:'Heal through Hail of Feathers and Disaster Zone.'}},
    {id:'ice-patterns',name:'Ice phase hazards',tell:'Skyruin snows the arena; arrows mark avalanche lanes and Freezing Dust applies a countdown.',categories:['line','arena','debuff'],severity:'high',summary:true,action:'Avoid the arrow-marked avalanche and keep moving through Freezing Up; find gaps between both ice spheres’ lines.',consequence:'A hit may knock you toward the edge; stopping during Freezing Up freezes you.',details:['If a player is trapped in an ice block, break it.'],roles:{healer:'Free trapped players from ice blocks.'}},
    {id:'ruinfall',name:'Ruinfall',tell:'A central tower appears with a north-origin knockback and southern circles.',categories:['tower','knockback'],severity:'lethal',summary:true,action:'Both tanks soak the tower; everyone else braces for the knockback and avoids the south circles.',consequence:'A missed soak or knockback into hazards can kill.',roles:{tank:'Both tanks mitigate and share the central tower.'}},
    {id:'beacons',name:'Beacons and Calamitous Cry',tell:'Ruin Foretold summons three beacons as Ruinous Power rises; Calamitous Cry marks a line stack.',categories:['adds','enrage','stack'],severity:'lethal',summary:true,action:'Destroy all three beacons before Ruinous Power fills; stack together to share Calamitous Cry.',consequence:'A full Ruinous Power gauge wipes the party; Tulidisaster follows the phase.',roles:{tank:'Keep attacking the beacons; no fixed tank assignment is sourced.'},uncertain:'The three distinct beacon names and Calamitous Cry damage pattern need in-game confirmation.'},
    {id:'open-edge',name:'Stay on the platform',tell:'The arena has open edges throughout the fight.',categories:['arena'],severity:'lethal',summary:true,action:'Keep a safe margin from the edge when dodging knockbacks and line attacks.',consequence:'Falling off kills.',
    },
  ]}],
  validation:{status:'pending-review',aiAssisted:true,patchVerified:'7.0',researchedOn:'2026-12-07',notes:'Summary is selective. Source audit: 0 additional entries; unconfirmed audit details and source discrepancies are recorded in the moveset inventory. No live gameplay verification.'}
};
export const worqorLarDor = withVisuals(guide,{'valigarmanda/elemental-breath':elemental,'valigarmanda/ice-patterns':freeze,'valigarmanda/ruinfall':ruinfall,'valigarmanda/beacons':beacons,'valigarmanda/open-edge':inOrOut({arena:{shape:'circle',edge:'deadly'},shape:'donut',r:0,captions:['Open edges are deadly','Stay well inside the platform'],alt:'The arena edge is open and falling off is fatal. The safe zone is the interior.'})});
