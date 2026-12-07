import { ring, sharedBuster } from '../../diagram/templates';
import { polar } from '../../diagram/geometry';
import type { Effect, Vec } from '../../diagram/types';
import type { Guide } from '../types';
import { stormsCrownMoveset as inventory } from '../movesets/storms-crown';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: inventory.dutyId,
  difficulty: 'normal',
  sources: inventory.sources,
  validation: {
    status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null,
    researchedOn: inventory.researchedOn,
    notes: 'Partial Normal guide. Independent inventory audit precedes cards; written sources only, with no direct footage, combat log or in-game verification. Many mechanics and late overlaps remain uncovered in the inventory.',
  },
  encounters: [{
    id: 'barbariccia', name: 'Barbariccia',
    coverage: { summary: 'partial', detailed: 'none' },
    overview: 'Read the swords for a line or donut, then move beside the thrown blade for Hair Raid. Stay inside your hair circle during Teasing Tangles and watch the shrinking safe spaces later.',
    mechanics: [
      {
        id: 'barbery', name: 'Savage Barbery', categories: ['line', 'donut', 'aoe'], severity: 'high', summary: true,
        tell: 'Rotating swords signal a donut; a flashing semicircle signals a line. The sword also travels to the edge.',
        action: 'Avoid the sword impact. For the donut move close to the boss; for the line move to either side of it.',
        consequence: 'The impact or the line or donut damages anyone caught inside.',
        details: ['After this, prepare for Hair Raid from the thrown sword.'],
        uncertain: 'Sources differ on the order of the throw and the initial area attack.',
      },
      {
        id: 'hair-raid', name: 'Hair Raid', categories: ['cleave'], severity: 'high', summary: true,
        tell: 'After Savage Barbery, Barbariccia dashes to the sword at the wall.',
        action: 'Move to either side of the sword at the wall, away from the cleave directed into the arena.',
        consequence: 'The wide cleave hits players remaining in front of her.',
        details: ['A later Hair Raid also overlaps player spread markers.'],
      },
      {
        id: 'tangles', name: 'Teasing Tangles + Secret Breeze', categories: ['tether', 'cone', 'debuff'], severity: 'high', summary: true,
        tell: 'Two players are pulled into each hair circle and slowed. Secret Breeze sends two sets of cones across the arena.',
        action: 'Stay inside your own tether circle, dodge the first cones, then move into the cleared space for the second set.',
        consequence: 'Crossing the boundary pulls you back and applies damage over time; the cones also hurt.',
        details: ['Later tethers overlap Tornado Chain, knockback or moving tornadoes. Find room within your circle and keep clear of the outer wind.'],
      },
      {
        id: 'tornado-chain', name: 'Tornado Chain', categories: ['aoe', 'donut'], severity: 'high', summary: true,
        tell: 'A large center attack is followed by a donut around it.',
        action: 'Start outside the central area, then move into the area that just resolved before the donut hits.',
        consequence: 'Staying in either active area deals avoidable damage.',
        details: ['Later this overlaps Teasing Tangles and either Touchdown or Tousle. Stay inside your tether circle while finding a safe spot.'],
      },
      {
        id: 'impact', name: 'Impact', categories: ['knockback', 'arena'], severity: 'high', summary: true,
        tell: 'A knockback appears from the arena center in the second phase.',
        action: 'Stand close to the center, but avoid standing directly under it, to avoid being pushed into the outer wind.',
        consequence: 'Being pushed into the boundary is dangerous; one guide warns that standing under the center may kill.',
        uncertain: 'Icy Veins reports a lethal center, while the wiki describes light damage. Center radius and knockback distance have not been measured in game.',
      },
      {
        id: 'void-aero-iii', name: 'Void Aero III', categories: ['tankbuster', 'stack'], severity: 'high', summary: true,
        tell: 'Barbariccia targets the tanks with a shared tankbuster.',
        action: 'Both tanks share the hit and mitigate; the rest of the party stays clear.',
        consequence: 'A tank taking the shared hit alone risks heavy damage.',
      },
    ],
  }],
};

const inner = wholeParty(ring(8, 9, 22.5));
const sides = wholeParty([[-24, -16], [24, -16], [-25, -5], [25, -5], [-24, 7], [24, 7], [-24, 19], [24, 19]]);
const wall = wholeParty([[-34, -19], [-32, -24], [-29, -28], [-26, -32], [34, -19], [32, -24], [29, -28], [26, -32]]);
const near = wholeParty(ring(8, 15, 22.5));
const pushed = wholeParty(ring(8, 32, 22.5));
const hairCenters: Vec[] = [[0, -28], [28, 0], [0, 28], [-28, 0]];
const hairIds = ['hair-n', 'hair-e', 'hair-s', 'hair-w'];
const partyIds = ['t1', 't2', 'h1', 'h2', 'd1', 'd2', 'd3', 'd4'];
const tangleFrame = (offset: number) => wholeParty(partyIds.map((_, i) => polar(Math.floor(i / 2) * 90 + offset + (i % 2 ? 10 : -10), 28)));
const hairEffects: Effect[] = [
  ...hairCenters.map((at): Effect => ({ kind: 'circle', at, r: 16, tone: 'safe' })),
  ...partyIds.map((id, i): Effect => ({ kind: 'tether', from: hairIds[Math.floor(i / 2)]!, to: id, tone: 'safe' })),
  ...hairCenters.map((_, i): Effect => ({ kind: 'cone', at: [0, 0], dir: i * 90, angle: 18, r: 48, resolve: 1, steps: [0, 1] })),
  ...hairCenters.map((_, i): Effect => ({ kind: 'cone', at: [0, 0], dir: i * 90 + 22, angle: 18, r: 48, resolve: 2, steps: [1, 2] })),
];

export const stormsCrown = withVisuals(guide, {
  'barbariccia/barbery': trialSequence({
    captions: ['Savage Barbery: rotating swords signal a donut', 'Move inside; avoid the sword impact', 'Flashing semicircle signals a line', 'Move to either side of the line'],
    entities: [boss()],
    frames: [sides, inner, inner, sides], keyStep: 1,
    effects: [
      { kind: 'donut', at: 'boss', inner: 14, outer: 60, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [0, -50], dir: 180, width: 18, length: 100, resolve: 3, steps: [2, 3] },
    ],
    note: 'Alternative tells; sizes illustrative. The sword impact is not shown.',
    alt: 'Rotating swords indicate a donut: move inside it. A flashing semicircle indicates a line: move to either side. Avoid the sword impact separately.',
  }),
  'barbariccia/hair-raid': trialSequence({
    captions: ['Hair Raid: Barbariccia dashes to her sword', 'Stand beside the blade at the wall'],
    entities: [boss([0, -42], 180), add('sword', 'Sword', [0, -42])],
    frames: [sides, wall],
    effects: [{ kind: 'cone', at: 'boss', dir: 180, angle: 110, r: 100, resolve: 1 }],
    note: 'Cleave angle and positions are illustrative.',
    alt: 'After the sword lands, Barbariccia dashes to it and cleaves the arena. Move beside the sword along the wall.',
  }),
  'barbariccia/tangles': trialSequence({
    captions: ['Teasing Tangles: two players in each circle', 'Secret Breeze: avoid the first cones', 'Move into the cleared space within your circle'],
    entities: [boss(), ...hairCenters.map((pos, i) => add(hairIds[i]!, 'Hair', pos))],
    frames: [tangleFrame(22), tangleFrame(22), tangleFrame(0)],
    effects: hairEffects,
    note: 'Cones and positions are representative; the tether boundary must be respected.',
    alt: 'Pairs are tethered to four hair circles. Stay within your circle while dodging the first cones, then move into a cleared space for the second set.',
  }),
  'barbariccia/tornado-chain': trialSequence({
    captions: ['Tornado Chain: the center strikes first', 'Move into the cleared center', 'The outer donut strikes'],
    frames: [wholeParty(ring(8, 36, 22.5)), wholeParty(ring(8, 36, 22.5)), wholeParty(ring(8, 15, 22.5))],
    effects: [
      { kind: 'circle', at: [0, 0], r: 23, resolve: 1, steps: [0, 1] },
      { kind: 'donut', at: [0, 0], inner: 23, outer: 60, resolve: 2, steps: [1, 2] },
    ],
    note: 'Sizes illustrative; later tethers and other overlapping hazards are not shown.',
    alt: 'Wait outside the central attack, then move into its cleared area before the outer donut hits. Later, also respect tether boundaries and other hazards.',
  }),
  'barbariccia/impact': trialSequence({
    captions: ['Impact: a knockback comes from the center', 'Stand close without standing directly under it', 'The knockback pushes the party outward'],
    frames: [wholeParty(ring(8, 28, 22.5)), near, pushed], keyStep: 1,
    effects: [
      { kind: 'circle', at: [0, 0], r: 8, resolve: 1, steps: [0, 1] },
      { kind: 'knockback', at: [0, 0], r: 30, resolve: 2, steps: [2, 2] },
    ],
    note: 'Center radius and knockback distance are illustrative.',
    alt: 'Avoid standing directly under the center and stand close enough that the outward knockback does not carry you into the outer wind.',
  }),
  'barbariccia/void-aero-iii': sharedBuster({
    captions: ['Void Aero III: shared tankbuster', 'Both tanks share and mitigate'],
    alt: 'Both tanks stand together to share Void Aero III while the rest of the party stays clear.',
  }),
});
