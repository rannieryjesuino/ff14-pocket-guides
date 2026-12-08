import { FULL_PARTY, players, ring } from '../../diagram/templates';
import type { DiagramDef } from '../../diagram/types';
import type { Guide } from '../types';
import { everkeepMoveset } from '../movesets/everkeep';
import { withVisuals } from './shared';

const sync: DiagramDef = {
  arena: {shape:'square', edge:'deadly', noCompass:true},
  steps:[{caption:'Vollok: read the marked outside tile'},{caption:'Sync: its matching central tile is hit'}],
  entities:players(FULL_PARTY,{
    t1:[[8,4],[5,0]], t2:[[32,4],[33,0]],
    h1:[[18,0],[17,12]], h2:[[43,6],[43,12]],
    d1:[[4,19],[7,25]], d2:[[18,19],[18,23]], d3:[[31,19],[31,23]], d4:[[43,19],[43,23]],
  }),
  effects:[], custom:{id:'everkeep-sync'}, keyStep:1,
  alt:'Compare the left, outside platform with the right central platform. A blade placed in the second column and second row of the outside platform strikes the same cell on the central platform. Keep the party on the unmarked cells.',
  note:'One illustrative match shown; the live blade pattern determines the safe cells.',
};
const trail: DiagramDef = {arena:{shape:'square',edge:'deadly'},steps:[{caption:'Vorpal Trail: lines converge toward the center'},{caption:'Move out, then back in after they pass'}],entities:[{kind:'boss',id:'boss',pos:[0,-40],facing:0},...players(FULL_PARTY,{t1:[[-32,-10],[-32,-18]],t2:[[-12,-10],[-12,-18]],h1:[[12,-10],[12,-18]],h2:[[32,-10],[32,-18]],d1:[[-32,10],[-32,24]],d2:[[-12,10],[-12,24]],d3:[[12,10],[12,24]],d4:[[32,10],[32,24]]})],effects:[{kind:'line',from:[-50,0],dir:90,width:7,length:100,steps:[0,1],resolve:1},{kind:'arrow',from:[0,12],to:[0,26],steps:[0,1]}],keyStep:1,alt:'Edge lines converge at the middle and fan back out. Leave the center as they pass, then return; one central pass is illustrated.'};
const dutyEdge: DiagramDef = {
  arena:{shape:'square'}, steps:[{caption:"Duty’s Edge: line stack on a player"},{caption:'Share and heal through four hits'}],
  entities:[{kind:'boss',id:'boss',pos:[0,-39],facing:180},...players(FULL_PARTY,{
    t1:[[-36,0],[-7,-9]], t2:[[35,0],[7,-9]],
    h1:[[-35,14],[-7,4]], h2:[[35,14],[7,4]],
    d1:[[0,34],[0,34]], d2:[[-34,28],[-7,17]], d3:[[34,28],[7,17]], d4:[[14,35],[13,31]],
  })],
  effects:[{kind:'marker',marker:'line-stack',on:'d1',steps:[0,1],resolve:1},{kind:'line',from:'boss',dir:180,width:32,length:81,steps:[0,1],resolve:1,tone:'warn'}],
  keyStep:1,alt:'Line up in the marked lane with the group to share the four hits. The diagram shows the shared formation schematically.',
};
const smitingCircuit: DiagramDef = {
  arena:{shape:'square'},
  steps:[{caption:'Smiting Circuit: blades appear inside'},{caption:'Move out of this point-blank strike'}],
  entities:[{kind:'boss',id:'boss',pos:[0,0]},...players(FULL_PARTY,Object.fromEntries(FULL_PARTY.map(({id},i)=>[id,[ring(8,18)[i]!,ring(8,34)[i]!]])))],
  effects:[{kind:'circle',at:'boss',r:25,steps:[0,1],resolve:1,tone:'danger'}],keyStep:1,
  alt:'This example shows blades inside the hitbox: move away for the point-blank strike. If the blades appear outside, reverse and move in.',
  note:'One illustrative point-blank example.',
};
const guide:Guide={dutyId:'everkeep',difficulty:'normal',sources:everkeepMoveset.sources,encounters:[{id:'zoraal-ja',name:'Zoraal Ja',coverage:{summary:'partial',detailed:'none'},overview:'The first arena uses paired cleaves and moving edge lines. After the transformation, read the square grid and mirror blade patterns from the surrounding platforms.',mechanics:[
{id:'vorpal-trail',name:'Vorpal Trail',tell:'Lines travel between the edges and center of the arena.',categories:['line','cleave'],severity:'high',summary:true,action:'Leave the center as lines converge, then return after they move outward.',details:['Later repeats combine the pattern with ground circles.']},
{id:'duty-edge',name:'Duty’s Edge',tell:'A four-hit line stack marker targets a player.',categories:['stack'],severity:'high',summary:true,action:'Stack together and mitigate all four hits.',roles:{healer:'Heal through the repeated stack hits.'}},
{id:'smiting-circuit',name:'Smiting Circuit',tell:'Blades appear inside or outside the boss hitbox.',categories:['aoe','donut'],severity:'high',summary:true,action:'Blades inside mean move out; blades outside mean move in.',details:['Half Circuit also adds a half-room cleave; later spreads may follow.']},
{id:'platform-sync',name:'Dawn of an Age: Sync and Vollok',tell:'A 4×4 platform appears with matching outer platforms; blades mark tiles.',categories:['arena','aoe'],severity:'lethal',summary:true,action:'Copy the outer platform blade pattern to identify tiles that will be struck on your platform; keep clear of the edge.',consequence:'Wrong tiles explode; falling is fatal.',uncertain:'Exact grid coverage varies by Vollok pattern; use live markers rather than a fixed safe tile.'},
],}],validation:{status: 'approved', reviewedBy: 'Ranniery',aiAssisted:true,patchVerified:'7.0',researchedOn:'2026-12-07',notes:'Selective Normal Summary; inventory audit added Soul Overflow damage up and Duty Support Willful statuses. Cast naming and late sequence require review; no live verification.'}};
export const everkeep=withVisuals(guide,{'zoraal-ja/vorpal-trail':trail,'zoraal-ja/duty-edge':dutyEdge,'zoraal-ja/smiting-circuit':smitingCircuit,'zoraal-ja/platform-sync':sync});
