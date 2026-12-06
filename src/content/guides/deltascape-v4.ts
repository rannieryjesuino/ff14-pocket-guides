import { cleanse, circlesUnder, inOrOut, raidwide, spreadOut, stackOn, tankbuster, FULL_PARTY, players, ring } from '../../diagram/templates';
import type { DiagramDef, Vec } from '../../diagram/types';
import type { Guide } from '../types';
import { deltascapeV4Moveset } from '../movesets/deltascape-v4';
import { withVisuals } from './shared';

const arena = { shape: 'circle' as const };
const guide: Guide = {
  dutyId: 'deltascape-v4', difficulty: 'normal',
  encounters: [{ id: 'exdeath', name: 'Exdeath', coverage: { summary: 'partial', detailed: 'partial' },
    overview: 'Watch for the boss channeling the void: Fire, Blizzard and Thunder change effects without changing names.',
    mechanics: [
      { id: 'doom', name: 'Doom', categories: ['cleanse', 'debuff'], severity: 'lethal', summary: true, tell: 'Two players receive Doom.', action: 'Healers dispel Doom before it expires.', consequence: 'The affected player dies if the debuff expires.' },
      { id: 'blizzard', name: 'Blizzard III', categories: ['aoe'], severity: 'high', summary: true, tell: 'Without a void tether, circles appear under players.', action: 'Move out of the circles before they resolve.' },
      { id: 'blizzard-void', name: 'Blizzard III — Void', categories: ['raidwide', 'debuff'], severity: 'high', summary: true, tell: 'Exdeath channels the void while casting Blizzard III.', action: 'Keep moving as the cast resolves to avoid freezing.', consequence: 'Standing still causes Deep Freeze and Vulnerability Up.' },
      { id: 'thunder', name: 'Thunder III', categories: ['tankbuster', 'debuff'], severity: 'high', summary: true, tell: 'Without the void tether, Thunder III targets the main tank.', action: 'Mitigate the tankbuster; other players stay clear of the tank.', details: ['Lightning Resistance Down is applied. Sources disagree on whether a tank swap is needed; coordinate if stacks build.'], uncertain: 'Tank swap requirement has not been verified in synchronized Normal footage.' },
      { id: 'thunder-void', name: 'Thunder III — Void', categories: ['aoe', 'debuff'], severity: 'high', summary: true, tell: 'Exdeath channels the void while casting Thunder III.', action: 'Move away from the boss to avoid the large point-blank attack.', consequence: 'A hit inflicts Paralysis and Vulnerability Up.' },
      { id: 'fire', name: 'Fire III', categories: ['spread'], severity: 'high', summary: true, tell: 'Without the void tether, red markers appear on several players.', action: 'Spread marked players away from each other and the party.' },
      { id: 'fire-void', name: 'Fire III — Void', categories: ['raidwide', 'debuff'], severity: 'high', summary: true, tell: 'Exdeath channels the void while casting Fire III.', action: 'Stop moving and attacking while Pyretic is active.', consequence: 'Movement, abilities and auto-attacks cause damage.' },
      { id: 'vacuum', name: 'Vacuum Wave', categories: ['knockback', 'raidwide'], severity: 'high', summary: true, tell: 'Exdeath casts Vacuum Wave.', action: 'Position near the center before the knockback; avoid the open edge after the first transition.', consequence: 'The later knockback can push players off the arena.' },
      { id: 'holy', name: 'Holy', categories: ['stack'], severity: 'high', summary: true, tell: 'A player receives a stack marker.', action: 'Gather on the marked player to share damage.' },
      { id: 'decisive', name: 'The Decisive Battle', categories: ['proximity', 'cone', 'arena'], severity: 'high', summary: true, tell: 'Exdeath disappears and a proximity marker appears in the center.', action: 'Move away from the center, then quickly move behind the giant head.', details: ['Avoid the damaging area directly on the head and its frontal cone.', 'The later occurrence adds vine cones: find the gap while staying away from the center, then move behind the head.'], consequence: 'The head’s frontal attack causes Zombification.' },
      { id: 'flare', name: 'Flare', categories: ['spread', 'proximity'], severity: 'high', summary: true, tell: 'Three players receive outward-pointing white markers.', action: 'Marked players move away from the party and one another.' },
      { id: 'black-hole', name: 'Black Hole', categories: ['raidwide', 'arena'], severity: 'high', summary: true, tell: 'Black Hole deals raidwide damage and creates hazardous orbs.', action: 'Heal the raid and avoid the black hole orbs.', consequence: 'Contact deals high damage and can apply Vulnerability Up.' },
      { id: 'meteor', name: 'Meteor', categories: ['raidwide'], severity: 'high', summary: true, tell: 'Exdeath casts Meteor.', action: 'Mitigate and heal the heavy raidwide damage.' },
    ], phases: [{ id: 'fight', name: 'Encounter', order: 'variable', sequence: [{ note: 'The exact late order and enrage have not been verified.' }, { mechanic: 'doom' }, { mechanic: 'decisive' }, { mechanic: 'flare' }] }],
  }], sources: deltascapeV4Moveset.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: '2026-12-05', notes: 'Independent inventory audit before cards. Normal synchronized footage, tank swap requirement and late order remain unverified.' },
};
const spots = ring(8, 31);
const still: DiagramDef = { arena, steps: [{ caption: 'Void Fire III: stop while Pyretic is active' }], entities: [{ kind: 'boss', id: 'boss', pos: [0, 0] }, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((p, i) => [p.id, spots[i]!])))], effects: [{ kind: 'raidwide', tone: 'fire' }], alt: 'Void Fire III applies Pyretic. Stop moving and attacking until it ends.', note: 'Positions illustrative.' };
const movement: DiagramDef = { arena, steps: [{ caption: 'Void Blizzard III: start moving' }, { caption: 'Keep moving until the damage resolves' }], entities: [{ kind: 'boss', id: 'boss', pos: [0, 0] }, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((p, i) => [p.id, [spots[i]!, ring(8, 31, 25)[i]!]])))], effects: [{ kind: 'raidwide', tone: 'ice', resolve: 1 }], keyStep: 1, alt: 'Move through the resolution of Void Blizzard III to avoid Deep Freeze.', note: 'Movement paths illustrative.' };
const vacuum: DiagramDef = { arena: { ...arena, edge: 'deadly' }, steps: [{ caption: 'Vacuum Wave: prepare for knockback' }, { caption: 'The push carries the party outward' }], entities: [{ kind: 'boss', id: 'boss', pos: [0, 0] }, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((p, i) => [p.id, [ring(8, 18)[i]!, ring(8, 34)[i]!]])))], effects: [{ kind: 'knockback', at: [0, 0], r: 25, tone: 'warn', resolve: 1 }], keyStep: 1, alt: 'Position near the center before Vacuum Wave pushes the party outward. Later in the fight the arena edge is lethal.', note: 'Later arena shown; knockback distance illustrative.' };
const holes: DiagramDef = { arena, steps: [{ caption: 'Black Hole: raid damage and hazardous orbs' }, { caption: 'Avoid the orbs and heal the party' }], entities: [{ kind: 'boss', id: 'boss', pos: [0, 0] }, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((p, i) => [p.id, [ring(8, 21)[i]!, ring(8, 21)[i]!]])))], effects: [{ kind: 'circle', at: [-34, 0], r: 6, tone: 'danger' }, { kind: 'circle', at: [34, 0], r: 6, tone: 'danger' }], keyStep: 1, alt: 'Black Hole deals raid damage and creates dangerous orbs. Avoid touching them and heal the party.', note: 'Orb number and positions illustrative.' };
// Positions and sizes are schematic rather than measured.
const flareEnd: Vec[] = [[-8,16],[-4,23],[32,-27],[2,16],[-32,-27],[0,-42],[9,20],[4,27]];
const flare: DiagramDef = {arena,steps:[{caption:'Flare: three players receive markers'},{caption:'Marked players move far from each other and the party'}],entities:[{kind:'boss',id:'boss',pos:[0,0]},...players(FULL_PARTY,Object.fromEntries(FULL_PARTY.map((p,i)=>[p.id,[ring(8,18)[i]!,flareEnd[i]!]])))],effects:['h1','d1','d2'].map(id=>({kind:'marker' as const,marker:'flare' as const,on:id,r:7,resolve:1})),keyStep:1,alt:'Three Flare targets move away from each other and from the party because damage falls with distance.',note:'Targets and positions illustrative.'};
const decisive: DiagramDef = {
  arena, steps: [{ caption: 'The Decisive Battle: center proximity marker' }, { caption: 'Move away from the center impact' }, { caption: 'Move behind the head; avoid its frontal cone' }],
  entities: [{ kind: 'boss', id: 'boss', pos: [0, 0], facing: 0, steps: [2, 2] }, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((p, i) => [p.id, [ring(8, 18)[i]!, ring(8, 38, 110)[i]!, ring(8, 8, 0, [0, 30])[i]!]])))],
  effects: [{ kind: 'circle', at: [0, 0], r: 22, tone: 'danger', steps: [0, 1], resolve: 1 }, { kind: 'circle', at: [0, 0], r: 10, tone: 'danger', steps: [2, 2] }, { kind: 'cone', at: [0, 0], dir: 0, angle: 150, r: 48, tone: 'danger', steps: [2, 2], resolve: 2 }],
  keyStep: 2, alt: 'Move away from the central proximity marker, then move behind the head. In the later occurrence first find a gap between the vine cones.', note: 'Vines not shown; head facing and cone size illustrative.',
};

export const deltascapeV4: Guide = withVisuals(guide, {
  doom: cleanse({ arena, targets: ['h1', 'd1'], marker: 'doom', captions: ['Doom: two players are marked', 'Healers dispel Doom before it expires'], alt: 'Healers dispel Doom from both marked players before it expires.', note: 'Targets illustrative.' }),
  blizzard: circlesUnder({ arena, targets: ['h1', 'd1', 'd2'], captions: ['Blizzard III: circles appear under players', 'Move out of the circles'], alt: 'Move out of the circles placed under players by Blizzard III.', note: 'Targets and radii illustrative.' }),
  'blizzard-void': movement, thunder: tankbuster({ arena, caption: 'Thunder III: mitigate the tankbuster', alt: 'Thunder III hits the main tank and applies Lightning Resistance Down. Mitigate and keep the party clear.', note: 'Tank swap need is disputed.' }),
  'thunder-void': inOrOut({ arena, shape: 'circle', r: 30, captions: ['Void Thunder III: large point-blank attack', 'Move away from Exdeath'], alt: 'Move out of the large point-blank Void Thunder III.', note: 'Radius illustrative.' }),
  fire: spreadOut({ arena, targets: ['h1', 'd1', 'd2'], captions: ['Fire III: red markers target players', 'Spread marked players apart'], alt: 'Players marked by Fire III spread away from each other and the party.', note: 'Targets and radii illustrative.' }),
  'fire-void': still, vacuum, holy: stackOn({ arena, target: 'h1', captions: ['Holy: stack marker on a player', 'Gather to share damage'], alt: 'Gather on the player marked by Holy to share damage.', note: 'Target illustrative.' }),
  decisive, flare,
  'black-hole': holes, meteor: raidwide({ arena, caption: 'Meteor: mitigate and heal raidwide damage', alt: 'Meteor deals heavy damage to the entire party.' }),
});
