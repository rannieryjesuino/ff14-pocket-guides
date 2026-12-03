import { addsAppear, circlesUnder, frontalCone, proximityAway, raidwide, ring, stackOn } from '../../diagram/templates';
import { add, boss, schematic, trialSequence, wholeParty } from './arr-trial-visuals';
import { finalStepsOfFaithMoveset } from '../movesets/final-steps-of-faith';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const bridge = { shape: 'square', edge: 'wall' } as const;
const centerLane = wholeParty([[-7, -26], [7, -26], [-7, -8], [7, -8], [-7, 11], [7, 11], [-7, 29], [7, 29]]);
const sideLanes = wholeParty([[-28, -21], [27, -21], [-31, -6], [31, -6], [-29, 9], [29, 9], [-26, 27], [26, 27]]);

const guide: Guide = {
  dutyId: 'final-steps-of-faith',
  difficulty: 'normal',
  sources: finalStepsOfFaithMoveset.sources,
  validation: {
    status: 'approved', aiAssisted: true, patchVerified: null, reviewedBy: 'ValerIA',
    researchedOn: finalStepsOfFaithMoveset.researchedOn,
    notes: "Four phases of the roulette encounter are documented. Touchdown and Volley Fire remain unverified as separate player-facing actions.",
  },
  encounters: [{
    id: 'nidhogg', name: "Nidhogg",
    coverage: { summary: 'partial', detailed: 'partial' },
    overview: "Clear all three shadows before Final Chorus. In the last phase, stay stacked until Akh Morn ends and move from the middle strip to the sides after Hot Wing.",
    mechanics: [
      {
        id: "adds", name: "Shadow Falak / Shadow Brobinyak / Shadow Dragon", categories: ["adds", "enrage"],
        severity: 'lethal', summary: true,
        tell: "Nidhogg leaves the arena and summons three adds.",
        action: "Kill all three shadows before Final Chorus. Tank Falak and Brobinyak apart and dodge the untankable dragon's swipes.",
        roles: { tank: "Each tank holds one outer add and points Electric Predation or The Serpent's Apple away." },
        details: [
          "The Shadow Dragon ignores enmity. Leave its front when it winds up Ripper Claw, and watch for its fireballs. Ripper Claw applies Damage Down.",
        ],
      },
      {
        id: "chorus", name: "Mortal Chorus / Final Chorus", categories: ["knockback", "raidwide"],
        severity: 'lethal', summary: true,
        tell: "Nidhogg returns with a knockback followed by a heavy raidwide.",
        action: "Finish the add check, regroup after Mortal Chorus and mitigate Final Chorus.",
        details: [
          "The floor effects in the transition are not soak towers. Living adds are the danger.",
        ],
      },
      {
        id: "akh", name: "Akh Morn", categories: ["stack", "raidwide"],
        severity: 'lethal', summary: true,
        tell: "In dragon form, Nidhogg marks a player for a multi-hit stack.",
        action: "Stack on the marked player and stay together through the last hit.",
        roles: { healer: "Mitigate and heal through the entire series." },
      },
      {
        id: "wings", name: "Hot Wing / Hot Tail", categories: ["line", "aoe"],
        severity: 'high', summary: true,
        tell: "Hot Wing leaves a strip along Nidhogg's body. In the last phase Hot Tail follows.",
        action: "Stand in the head-to-tail strip for Hot Wing. When Hot Tail starts, move to either side.",
      },
      {
        id: "cauterize", name: "Cauterize", categories: ["line"],
        severity: 'high', summary: true,
        tell: "Nidhogg flies away and appears at the rim.",
        action: "Locate him at the edge and move out of the lane directly in front of him.",
      },
      {
        id: "flame", name: "The Scarlet Price / Flame Blast", categories: ["line", "arena"],
        severity: 'high', summary: true,
        tell: "Fireballs appear and will explode in north–south and east–west lines.",
        action: "Stand off the row and column of every fireball. Read the next cast before returning to center.",
      },
      {
        id: "jump", name: "High Jump", categories: ["spread", "puddle"],
        severity: 'high', summary: true,
        tell: "Large circles mark players in Nidhogg's humanoid form.",
        action: "Drop the circles apart near the edge, then step out of the lingering puddles.",
        consequence: "Remaining in a puddle applies Bleeding.",
      },
      {
        id: "superjump", name: "Super Jump", categories: ["proximity", "line"],
        severity: 'high', summary: true,
        tell: "A jump proximity marker appears while High Jump copies line up Geirskogul.",
        action: "Move far from the proximity marker and adjust sideways around any line telegraphs.",
      },
      {
        id: "ala", name: "Ala Morn / Drachenlance", categories: ["cleave", "tankbuster"],
        severity: 'high', summary: true,
        tell: "The humanoid form delivers heavy frontal tank hits.",
        action: "Keep the boss facing away and leave the front to the main tank.",
        roles: { tank: "Mitigate Ala Morn and turn the boss away again after targeted lines." },
      },
      {
        id: "roar", name: "Horrid Roar", categories: ["aoe", "debuff"],
        severity: 'moderate', summary: false,
        tell: "A bright slash appears beneath a player before a ground circle.",
        action: "Leave the circle before it hits and inflicts Fear.",
      },
      {
        id: "geirskogul", name: "Geirskogul", categories: ["line"],
        severity: 'moderate', summary: false,
        tell: "Nidhogg or a copy marks a straight lane through the platform.",
        action: "Sidestep out of every marked lane.",
      },
      {
        id: "whisper", name: "The Scarlet Whisper", categories: ["cleave"],
        severity: 'moderate', summary: false,
        tell: "Nidhogg breathes toward the main tank.",
        action: "Keep the boss facing away from the party.",
      },
      {
        id: "bellow", name: "Deafening Bellow", categories: ["raidwide"],
        severity: 'moderate', summary: false,
        tell: "Nidhogg lets out a party-wide roar.",
        action: "Stay nearby for heals and expect another hit if the cast repeats.",
      },
      {
        id: "bloodrage", name: "Bloodrage", categories: ["raidwide"],
        severity: 'moderate', summary: false,
        tell: "Nidhogg abandons his humanoid form and damages the party.",
        action: "Heal and regroup for his final dragon phase.",
      },
    ],
    phases: [
      {
        id: "dragon", name: "Dragon form", order: 'variable',
        sequence: [
          { mechanic: "whisper" }, { mechanic: "bellow" }, { mechanic: "roar" }, { mechanic: "wings" },
          { mechanic: "cauterize" },
        ],
      },
      {
        id: "shadows", name: "The shadow adds", order: 'variable',
        sequence: [
          { mechanic: "adds" }, { mechanic: "chorus" },
        ],
      },
      {
        id: "humanoid", name: "Humanoid form", order: 'variable',
        sequence: [
          { mechanic: "ala" }, { mechanic: "geirskogul" }, { mechanic: "jump" }, { mechanic: "superjump" },
          { mechanic: "bloodrage" },
        ],
      },
      {
        id: "final", name: "Final dragon form", order: 'variable',
        sequence: [
          { mechanic: "akh" }, { mechanic: "flame" }, { mechanic: "wings" }, { mechanic: "roar" },
          { mechanic: "cauterize" }, { mechanic: "bellow" },
        ],
      },
    ],
  }],
};

export const finalStepsOfFaith = withVisuals(guide, {
  adds: addsAppear({
    arena: bridge, bossAt: null,
    adds: [{ id: 'falak', label: 'Falak', pos: [-31, -7] }, { id: 'brobinyak', label: 'Brobinyak', pos: [31, -7] }, { id: 'dragon', label: 'Shadow Dragon', pos: [0, -12] }],
    moves: { t1: [-41, -7], t2: [41, -7], h1: [-25, 16], h2: [25, 16] },
    captions: ['Three shadows land on the bridge', 'Split the tanked adds and kill all three'],
    alt: 'The two tanks separate the outer adds and point them away from the party. The untankable Shadow Dragon remains a priority kill.',
    note: schematic,
  }),
  chorus: raidwide({ arena: bridge, caption: 'Final Chorus: clear all adds before the raidwide', alt: 'After Mortal Chorus pushes the party back, regroup and heal through Final Chorus. Finish the three shadow adds before this attack.' }),
  akh: stackOn({ arena: bridge, target: 'h1', captions: ['Akh Morn: a player gets a stack marker', 'Hold the stack through every hit'], alt: 'All eight players share the stack damage and stay together until the final impact.' }),
  wings: trialSequence({
    arena: bridge, captions: ['Hot Wing: the sides are marked', 'Stay in the safe middle strip', 'Hot Tail: leave the middle strip'],
    alt: 'For Hot Wing, move into the strip along Nidhogg. In the final phase, fan out to the sides for the following Hot Tail.',
    frames: [sideLanes, centerLane, sideLanes],
    effects: [
      { kind: 'line', from: [-31, -50], dir: 180, width: 38, length: 100, steps: [0, 1], resolve: 1, tone: 'fire' },
      { kind: 'line', from: [31, -50], dir: 180, width: 38, length: 100, steps: [0, 1], resolve: 1, tone: 'fire' },
      { kind: 'line', from: [0, -50], dir: 180, width: 24, length: 100, steps: [2, 2], resolve: 2, tone: 'fire' },
    ],
  }),
  cauterize: trialSequence({
    arena: bridge, captions: ['Cauterize: Nidhogg flies to the edge', 'Sidestep the flyover lane'], alt: 'Find the dragon near the edge and stand outside the lane in front of him.',
    entities: [boss([0, -46], 180)], frames: [centerLane, sideLanes],
    effects: [{ kind: 'line', from: 'boss', dir: 180, width: 31, length: 99, resolve: 1, tone: 'fire' }],
  }),
  flame: trialSequence({
    arena: bridge, captions: ['Flame Blast: fireballs cover rows and columns', 'Stand diagonally clear of all crosses'],
    alt: 'Fireballs blast along both cardinal axes. Move to gaps between the rows and columns containing them.',
    entities: [add('a', 'Fireball', [-22, -21]), add('b', 'Fireball', [22, -4]), add('c', 'Fireball', [-2, 24])],
    frames: [centerLane, wholeParty([[-39, -37], [38, -35], [-38, 5], [38, 9], [-38, 38], [39, 37], [12, -37], [-39, -12]])],
    effects: [
      { kind: 'line', from: [-22, -50], dir: 180, width: 9, length: 100, tone: 'fire', resolve: 1 },
      { kind: 'line', from: [22, -50], dir: 180, width: 9, length: 100, tone: 'fire', resolve: 1 },
      { kind: 'line', from: [-2, -50], dir: 180, width: 9, length: 100, tone: 'fire', resolve: 1 },
      { kind: 'line', from: [-50, -21], dir: 90, width: 9, length: 100, tone: 'fire', resolve: 1 },
      { kind: 'line', from: [-50, -4], dir: 90, width: 9, length: 100, tone: 'fire', resolve: 1 },
      { kind: 'line', from: [-50, 24], dir: 90, width: 9, length: 100, tone: 'fire', resolve: 1 },
    ],
  }),
  jump: trialSequence({
    arena: bridge, captions: ['High Jump: circles mark several players', 'Drop the markers apart near the edge', 'Get out of the landing puddles'],
    alt: 'Marked players drop their High Jump circles apart at the edge, then move off the resulting puddles.',
    frames: [{}, { d1: [-37, 12], d4: [37, 12] }, { d1: [-23, 3], d4: [23, 3] }],
    effects: [
      { kind: 'marker', marker: 'spread', on: 'd1', r: 10, steps: [0, 1], resolve: 1 },
      { kind: 'marker', marker: 'spread', on: 'd4', r: 10, steps: [0, 1], resolve: 1 },
      { kind: 'puddle', at: [-37, 12], r: 10, steps: [2, 2] },
      { kind: 'puddle', at: [37, 12], r: 10, steps: [2, 2] },
    ],
    note: 'Two of the landing circles are shown.',
  }),
  superjump: proximityAway({ arena: bridge, at: [0, -32], captions: ['Super Jump: a proximity marker appears', 'Move far away and dodge the line telegraphs'], alt: 'The party moves to the opposite end of the arena from the proximity marker and leaves any Geirskogul lanes clear.', note: 'Proximity location illustrated. Follow the lines shown in game.' }),
  ala: frontalCone({ arena: bridge, tankbuster: true, captions: ['Ala Morn: a heavy frontal tank strike', 'Only the main tank stays in front'], alt: 'The boss strikes the main tank and can hit players beside them. Other players stay behind.', note: schematic }),
  roar: circlesUnder({ arena: bridge, targets: ['d1','d4'], captions: ['Horrid Roar: slashes mark positions', 'Step out before the circles resolve'], alt: 'The party moves away from the circles beneath the marked positions.', note: 'Representative targets and circle sizes.' }),
  geirskogul: trialSequence({
    arena: bridge, captions: ['Geirskogul: a straight lane lights up', 'Move across the lane into a gap'],
    alt: 'Sidestep the line from Nidhogg or his clone.',
    entities: [boss([0, -25], 180)], frames: [centerLane, sideLanes],
    effects: [{ kind: 'line', from: 'boss', dir: 180, width: 17, length: 75, resolve: 1 }],
  }),
  whisper: frontalCone({ arena: bridge, captions: ['The Scarlet Whisper: frontal breath', 'Clear the area in front of Nidhogg'], alt: 'The main tank points Nidhogg away from the group; everyone else avoids his frontal breath.', note: schematic }),
  bellow: raidwide({ arena: bridge, caption: 'Deafening Bellow: prepare for repeated raidwides' }),
  bloodrage: trialSequence({
    arena: bridge, captions: ['Bloodrage: the dragon phase begins'],
    alt: 'Bloodrage hits everyone. Regroup to heal before the last phase.',
    frames: [wholeParty(ring(8, 10, 0, [0, 17]))],
    effects: [{ kind: 'raidwide', resolve: 0 }],
  }),
});
