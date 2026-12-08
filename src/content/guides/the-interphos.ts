import { FULL_PARTY, players } from '../../diagram/templates';
import type { DiagramDef } from '../../diagram/types';
import type { Guide } from '../types';
import { theInterphosMoveset } from '../movesets/the-interphos';
import { withVisuals } from './shared';

const aethertithe:DiagramDef={arena:{shape:'square'},steps:[{caption:'Aethertithe: a distorted grid sector marks one cone'},{caption:'Move to either flank of this illustrative center cone'}],entities:[{kind:'boss',id:'boss',pos:[0,-38],facing:0},...players(FULL_PARTY,{t1:[[-20,8],[-35,4]],t2:[[20,8],[35,4]],h1:[[-12,20],[-40,18]],h2:[[12,20],[40,18]],d1:[[-6,34],[-32,34]],d2:[[6,34],[32,34]],d3:[[-30,-4],[-45,-10]],d4:[[30,-4],[45,-10]]})],effects:[{kind:'cone',at:'boss',dir:180,angle:36,r:95,tone:'danger',steps:[0,1],resolve:1},{kind:'arrow',from:[-20,8],to:[-35,4],steps:[0,1]},{kind:'arrow',from:[20,8],to:[35,4],steps:[0,1]}],keyStep:1,alt:'One illustrative Aethertithe center-sector cone crosses the playable floor from the Queen Eternal. The party moves to the flanks outside that cone. The fight uses three cones across different sections; this drawing shows one cast only.',note:'Single illustrative center sector. Exact sector width, placement, and safe positions are not established by the cited written sources; read the distorted grid in the duty.'};
const authority: DiagramDef = {
  arena: {shape:'square'},
  steps: [{caption:'Four DPS receive flare markers'},{caption:'DPS take the flares away from the party'}],
  entities: [{kind:'boss',id:'boss',pos:[0,-40],facing:0}, ...players(FULL_PARTY,{
    t1:[-8,1], t2:[8,1], h1:[-8,13], h2:[8,13],
    d1:[[-17,18],[-36,34]], d2:[[17,18],[36,34]], d3:[[-17,-6],[-36,-26]], d4:[[17,-6],[36,-26]],
  })],
  effects: ['d1','d2','d3','d4'].map((id)=>({kind:'marker',marker:'flare',on:id,steps:[0,1]})),
  keyStep: 1,
  alt: 'All four marked DPS move away from the rest of the party and each other. This example illustrates only the flares, not the later stack, ground circles, movement stop, or gaze.',
};
const guide:Guide={dutyId:'the-interphos',difficulty:'normal',sources:theInterphosMoveset.sources,encounters:[{id:'queen-eternal',name:'Queen Eternal',coverage:{summary:'partial',detailed:'none'},overview:'The arena changes shape and height. Read which platform state is active, avoid lethal suction cones, and use the wall openings that match your elevation.',mechanics:[
{id:'aethertithe',name:'Aethertithe',tell:'Distorted grid sections accelerate toward the boss and identify lethal cones.',categories:['cone','raidwide'],severity:'lethal',summary:true,action:'Track each distorted grid section and leave its cone; later, combine this dodge with the marked donut.',consequence:'Being caught is lethal.',roles:{healer:'Heal through the sustained party damage.'}},
{id:'absolute-authority',name:'Absolute Authority: flares',tell:'Flares, shared stacks, circles, a movement-stop debuff, then healer gaze resolve in sequence.',categories:['spread','debuff'],severity:'high',summary:true,action:'DPS take flares out; regroup to share stacks, dodge circles, stop moving for Authority’s Hold, then look away from marked healers.',roles:{healer:'Marked healers face away from the party during gaze.'},uncertain:'Authority’s Hold role assignment differs between sources; all players should be ready to stop when it resolves.'},
],}],validation:{status: 'approved', reviewedBy: 'Ranniery',aiAssisted:true,patchVerified:'7.0',researchedOn:'2026-12-07',notes:'Selective Normal Summary. Independent audit added vulnerability, petrification and interrupted Absolute Authority entries; named actions needing effect confirmation and status discrepancies remain in the inventory. No live gameplay verification.'}};
export const theInterphos = withVisuals(guide, {'queen-eternal/aethertithe':aethertithe, 'queen-eternal/absolute-authority':authority});
