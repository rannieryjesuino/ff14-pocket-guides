import {
  FULL_PARTY,
  addsAppear,
  cluster,
  linesPattern,
  players,
  ring,
  sideCleave,
  staging,
  tankbuster,
} from '../../diagram/templates';
import type { DiagramDef, Vec } from '../../diagram/types';
import { alphascapeV1Moveset } from '../movesets/alphascape-v1';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const arena = { shape: 'square' as const, edge: 'deadly' as const };

const guide: Guide = {
  dutyId: 'alphascape-v1',
  difficulty: 'normal',
  encounters: [
    {
      id: 'chaos',
      name: 'Chaos',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Chaos branches between Tsunami & Earthquake or Inferno & Cyclone before the Dark Crystal intermission, then swaps to the other elemental pair. Watch the open square arena edges.',
      mechanics: [
        {
          id: 'dark-crystal',
          name: 'Dark Crystal / Soul of Chaos',
          tell: 'Chaos leaps away, a Dark Crystal spawns in the center, and the Dark Aether gauge fills.',
          categories: ['adds', 'enrage', 'raidwide'],
          severity: 'lethal',
          summary: true,
          action: 'Destroy the Dark Crystal before Chaos reaches 100 Dark Aether, then heal after Soul of Chaos.',
          consequence: 'Reaching 100 Dark Aether causes Soul of Chaos to wipe the party.',
          roles: {
            dps: 'Focus the Dark Crystal immediately to keep the Dark Aether gauge low.',
            healer: 'Restore the party after Soul of Chaos resolves.',
          },
          details: ['Soul of Chaos deals raidwide damage proportional to the accumulated Dark Aether gauge when the phase ends.'],
        },
        {
          id: 'bowels-of-agony',
          name: 'Bowels of Agony',
          tell: 'Interlude cast drops everyone to 1 HP and applies Dynamic Fluid to tanks/healers and Entropy to DPS.',
          categories: ['raidwide', 'debuff', 'donut', 'spread'],
          severity: 'lethal',
          summary: true,
          action: 'Tanks and healers stack together for Stray Spray donuts while DPS spread for Stray Flames; healers top the party.',
          consequence: 'Players left at 1 HP or hit by overlapping Stray Flames or donut rings risk dying.',
          roles: {
            tank: 'Stack tightly with the other tank and healers inside each other’s Stray Spray donut safe centers.',
            healer: 'Stack with tanks for Stray Spray and heal the party immediately from 1 HP.',
            dps: 'Spread apart away from the tank/healer stack so Stray Flames circles do not overlap.',
          },
        },
        {
          id: 'cyclone',
          name: 'Cyclone',
          tell: 'A central circular telegraph becomes a raging tornado, followed by an outward knockback (316D).',
          categories: ['arena', 'knockback', 'raidwide'],
          severity: 'lethal',
          summary: true,
          action: 'Stay outside the center tornado and position near it angled toward a corner (or use knockback immunity) before the push.',
          consequence: 'The outward push can throw players off the open square arena edges.',
          details: [
            'Cyclone restores the arena edges after Inferno.',
            'Aiming the center-to-corners push toward a corner gives the longest runway inside the open square edges.',
          ],
        },
        {
          id: 'earthquake',
          name: 'Earthquake',
          tell: 'Earthquake damages the party, locks off the southern floor, and triggers a north-to-south knockback (3148).',
          categories: ['arena', 'knockback', 'raidwide'],
          severity: 'high',
          summary: true,
          action: 'Move close to the northern edge before the knockback so the push stops clear of the southern hazard.',
          consequence: 'Starting too far south pushes players into the hazardous southern area.',
          roles: { healer: 'Heal after the Earthquake raidwide.' },
        },
        {
          id: 'tsunami',
          name: 'Tsunami / Dynamic Fluid',
          tell: 'Tsunami floods the east and west edges and inflicts Dynamic Fluid (tanks/healers first, then DPS).',
          categories: ['arena', 'debuff', 'donut', 'raidwide'],
          severity: 'high',
          summary: true,
          action: 'Stay in the narrow center lane and stack tightly together for both Stray Spray donut waves.',
          consequence: 'Standing in the outer ring of a Stray Spray donut deals heavy damage; stepping into flooded sides is hazardous.',
          roles: { healer: 'Restore the party after Tsunami.' },
          details: ['Tanks and healers resolve Stray Spray first, followed shortly by DPS.'],
        },
        {
          id: 'inferno',
          name: 'Inferno / Entropy',
          tell: 'Outer arena burns leaving one center safe circle, and Entropy marks four players at a time.',
          categories: ['arena', 'spread', 'raidwide'],
          severity: 'high',
          summary: true,
          action: 'Remain inside the central safe circle and spread out in two waves of four as Stray Flames circles resolve.',
          consequence: 'Stepping into the outer fire or overlapping Stray Flames circles deals heavy damage.',
          roles: { healer: 'Heal after the initial Inferno raidwide.' },
          details: [
            'Four random players receive Entropy first, followed by the remaining four.',
            'Inferno was named Blaze prior to Patch 5.4.',
          ],
        },
        {
          id: 'knock-down-proximity',
          name: 'Knock Down / Big Bang — healer proximity',
          tell: 'During Tsunami or Cyclone, both healers are marked with proximity tethers/markers, followed by Big Bang.',
          categories: ['proximity', 'puddle', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Healers drop markers at the north/south ends in Tsunami or far corners in Cyclone, then everyone moves out of persistent Big Bang circles.',
          consequence: 'Dropping proximity near the party or standing in the lingering Big Bang circles deals heavy damage.',
          roles: { healer: 'Place proximity markers at N/S lane ends (Tsunami) or opposite corners (Cyclone), then move clear of Big Bang.' },
        },
        {
          id: 'knock-down-stacks',
          name: 'Knock Down / Big Bang — two stacks',
          tell: 'During Earthquake or Inferno, two stack markers appear, followed by persistent Big Bang circles.',
          categories: ['stack', 'puddle', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Split into two groups to soak the two stack markers, then immediately move out of the resulting Big Bang circles.',
          consequence: 'Unshared stacks or standing inside the persistent Big Bang puddles can kill players.',
        },
        {
          id: 'fiendish-orbs-tethers',
          name: 'Fiendish Orbs — tank tethers',
          tell: 'During Tsunami or Cyclone, untargetable orbs tether to players.',
          categories: ['adds', 'tether'],
          severity: 'high',
          summary: true,
          action: 'Both tanks intercept one orb tether each and mitigate away from the party.',
          consequence: 'Unintercepted tethers hit non-tank targets for heavy damage.',
          roles: {
            tank: 'Walk through a tether to take it from a party member and mitigate.',
            healer: 'Heal both tanks after tether hits resolve.',
          },
        },
        {
          id: 'fiendish-orbs-lines',
          name: 'Fiendish Orbs — line AoEs',
          tell: 'During Earthquake or Inferno, untargetable orbs appear along the arena and telegraph straight lines.',
          categories: ['adds', 'line'],
          severity: 'high',
          summary: true,
          action: 'Move into an open lane between the orb line telegraphs.',
          consequence: 'Standing in an orb line deals avoidable damage.',
        },
        {
          id: 'damning-edict',
          name: 'Damning Edict',
          tell: 'Chaos winds up a 180-degree frontal cleave with no ground telegraph.',
          categories: ['cleave', 'cone'],
          severity: 'high',
          summary: true,
          action: 'Move behind Chaos to avoid the entire front half of the arena.',
          consequence: 'Being in front deals heavy cleave damage.',
          details: [
            'In the opening sequence, an early Damning Edict signals Tsunami & Earthquake first; skipping it signals Inferno & Cyclone first.',
            'After the Dark Crystal intermission, Chaos switches to the other elemental pair.',
          ],
        },
        {
          id: 'implosions',
          name: 'Longitudinal / Latitudinal Implosion',
          tell: 'Chaos casts Longitudinal (front/back first) or Latitudinal (flanks first) Implosion.',
          categories: ['cone', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Dodge the first pair of 90-degree cones, then immediately move into the freshly cleared quadrants for the second pair.',
          consequence: 'Getting clipped by either cone wave deals heavy damage.',
          details: [
            'Longitudinal Implosion: stand on the flanks first, then move front or back.',
            'Latitudinal Implosion: stand front or back first, then move to the flanks.',
          ],
        },
        {
          id: 'chaotic-dispersion',
          name: 'Chaotic Dispersion',
          tell: 'A tankbuster marker/cast targets the main tank.',
          categories: ['tankbuster'],
          severity: 'moderate',
          summary: true,
          action: 'Main tank mitigates the hit and healers restore them.',
          roles: {
            tank: 'Use defensive mitigation for the single-target hit.',
            healer: 'Top off the main tank before and after the hit.',
          },
          uncertain: 'Console Games Wiki notes Physical Vulnerability Up / tank swap as Savage-specific; whether any debuff applies in Normal is unverified.',
        },
      ],
      phases: [
        {
          id: 'opening',
          name: 'Opening & First Elemental Pair',
          order: 'variable',
          sequence: [
            { mechanic: 'chaotic-dispersion' },
            {
              mechanic: 'damning-edict',
              note: 'Early Damning Edict leads into Tsunami & Earthquake; omitting it leads into Inferno & Cyclone.',
            },
            { mechanic: 'implosions' },
            { mechanic: 'tsunami' },
            { mechanic: 'earthquake' },
            { mechanic: 'inferno' },
            { mechanic: 'cyclone' },
            { mechanic: 'knock-down-proximity' },
            { mechanic: 'knock-down-stacks' },
            { mechanic: 'fiendish-orbs-tethers' },
            { mechanic: 'fiendish-orbs-lines' },
          ],
        },
        {
          id: 'intermission',
          name: 'Intermission & Dark Crystal',
          order: 'fixed',
          sequence: [
            { mechanic: 'bowels-of-agony' },
            { mechanic: 'dark-crystal' },
          ],
        },
        {
          id: 'post-crystal',
          name: 'Post-Crystal Elemental Pair',
          order: 'variable',
          sequence: [
            {
              note: 'After Soul of Chaos, Chaos switches to the elemental pair not seen before the crystal; exact late repeat order and timings are unverified.',
            },
            { mechanic: 'damning-edict' },
            { mechanic: 'implosions' },
            { mechanic: 'tsunami' },
            { mechanic: 'earthquake' },
            { mechanic: 'inferno' },
            { mechanic: 'cyclone' },
          ],
        },
      ],
    },
  ],
  sources: alphascapeV1Moveset.sources,
  validation: {
    status: 'approved', reviewedBy: 'Ranniery',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: '2026-12-05',
    notes:
      'Independently audited by Astri before cards using Console Games Wiki and cactbot o9n data. No in-game or current-patch verification; Chaosphere (3155/3156), unconfirmed Headwind/Tailwind, exact late loop order, and separate hard enrage remain open inventory gaps.',
  },
};

// All positions, radii, and timings are schematic representations rather than measured footage.
const pairPos = (stepsPerMember: Vec[][]) =>
  Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, stepsPerMember[i]!]));

const darkCrystal = addsAppear({
  arena,
  adds: [{ id: 'crystal', pos: [0, 0], label: 'Crystal' }],
  bossAt: null,
  moves: Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, ring(8, 11)[i]!])),
  captions: [
    'Dark Crystal spawns; Dark Aether gauge starts filling',
    'Focus the Dark Crystal down before 100 Dark Aether',
  ],
  alt: 'Chaos leaps away and a Dark Crystal spawns in the center. All players focus the crystal before the Dark Aether gauge reaches 100 and wipes the party.',
  note: 'Gauge check; Soul of Chaos damage scales with remaining Dark Aether.',
});

const bowelsStart = ring(8, 20);
const bowelsStack = cluster(4, [0, 14], 3);
const bowelsSpread: Vec[] = [[-34, -28], [34, -28], [-34, 28], [34, 28]];
const bowelsOfAgony: DiagramDef = {
  arena,
  steps: [
    { caption: 'Bowels of Agony drops the party to 1 HP', duration: 1900 },
    { caption: 'Tanks/healers stack center; DPS spread out', duration: 2200 },
    { caption: 'Stray Spray and Stray Flames resolve; heal up', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -14], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [bowelsStart[0]!, bowelsStack[0]!, bowelsStack[0]!],
      t2: [bowelsStart[1]!, bowelsStack[1]!, bowelsStack[1]!],
      h1: [bowelsStart[2]!, bowelsStack[2]!, bowelsStack[2]!],
      h2: [bowelsStart[3]!, bowelsStack[3]!, bowelsStack[3]!],
      d1: [bowelsStart[4]!, bowelsSpread[0]!, bowelsSpread[0]!],
      d2: [bowelsStart[5]!, bowelsSpread[1]!, bowelsSpread[1]!],
      d3: [bowelsStart[6]!, bowelsSpread[2]!, bowelsSpread[2]!],
      d4: [bowelsStart[7]!, bowelsSpread[3]!, bowelsSpread[3]!],
    }),
  ],
  effects: [
    { kind: 'raidwide', tone: 'danger', resolve: 0, steps: [0, 0] },
    { kind: 'donut', at: [0, 14], inner: 7, outer: 24, tone: 'danger', resolve: 2, steps: [1, 2] },
    ...(['d1', 'd2', 'd3', 'd4'] as const).map((id) => ({
      kind: 'marker' as const,
      marker: 'spread' as const,
      on: id,
      r: 9,
      resolve: 2,
      steps: [1, 2] as [number, number],
    })),
  ],
  keyStep: 2,
  alt: 'Bowels of Agony drops the raid to 1 HP. Tanks and healers stack tightly for Stray Spray donuts while DPS spread apart for Stray Flames circles, and healers restore the party.',
  note: 'Donut and spread radii are schematic.',
};

const cycloneNear: Vec[] = [
  [-13, -13], [13, -13], [-15, 11], [15, 11],
  [-11, -15], [11, -15], [-13, 13], [13, 13],
];
const cycloneCorners: Vec[] = [
  [-34, -34], [34, -34], [-36, 28], [36, 28],
  [-28, -36], [28, -36], [-34, 34], [34, 34],
];
const cyclone: DiagramDef = {
  arena,
  steps: [
    { caption: 'Cyclone: stand near the tornado aimed at a corner', duration: 2000 },
    { caption: 'Knockback pushes players safely toward the corners', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -24], facing: 180 },
    ...players(FULL_PARTY, pairPos(FULL_PARTY.map((_, i) => [cycloneNear[i]!, cycloneCorners[i]!]))),
  ],
  effects: [
    { kind: 'circle', at: [0, 0], r: 14, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'knockback', at: [0, 0], r: 16, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [-14, -14], to: [-30, -30], steps: [0, 1] },
    { kind: 'arrow', from: [14, -14], to: [30, -30], steps: [0, 1] },
    { kind: 'arrow', from: [-14, 14], to: [-30, 30], steps: [0, 1] },
    { kind: 'arrow', from: [14, 14], to: [30, 30], steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'A tornado fills the center during Cyclone and knocks players outward. Stand near the edge of the tornado angled toward a corner so the push keeps you inside the open square platform.',
  note: 'Tornado radius and knockback distance schematic.',
};

const eqNorth: Vec[] = [
  [-30, -38], [-14, -38], [14, -38], [30, -38],
  [-30, -28], [-14, -28], [14, -28], [30, -28],
];
const eqLanded: Vec[] = eqNorth.map(([x, y]) => [x, y + 28]);
const earthquake: DiagramDef = {
  arena,
  steps: [
    { caption: 'Earthquake blocks south; move to the north edge', duration: 2000 },
    { caption: 'North-to-south knockback stops clear of south', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -10], facing: 0 },
    ...players(FULL_PARTY, pairPos(FULL_PARTY.map((_, i) => [eqNorth[i]!, eqLanded[i]!]))),
  ],
  effects: [
    { kind: 'line', from: [-50, 32], dir: 90, width: 36, length: 100, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'knockback', at: [0, -46], r: 10, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [-18, -36], to: [-18, -8], steps: [0, 1] },
    { kind: 'arrow', from: [18, -36], to: [18, -8], steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'Earthquake makes the southern side dangerous and knocks everyone southward from the north edge. Stand near the northern edge so the push lands safely north of the hazard.',
  note: 'Hazard line and knockback distance schematic.',
};

const tsunamiLoose: Vec[] = [
  [-6, -4], [6, -4], [-8, 8], [8, 8],
  [-6, 20], [6, 20], [-8, 30], [8, 30],
];
const tsunamiStack = cluster(8, [0, 12], 3.5);
const tsunami: DiagramDef = {
  arena,
  steps: [
    { caption: 'Tsunami floods E/W sides; stay in center lane', duration: 1900 },
    { caption: 'Stack tightly for tank/healer Stray Spray donuts', duration: 2200 },
    { caption: 'Stay stacked for the DPS Stray Spray donuts', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -16], facing: 180 },
    ...players(FULL_PARTY, pairPos(FULL_PARTY.map((_, i) => [tsunamiLoose[i]!, tsunamiStack[i]!, tsunamiStack[i]!]))),
  ],
  effects: [
    { kind: 'line', from: [-33, -50], dir: 180, width: 34, length: 100, tone: 'ice', steps: [0, 2] },
    { kind: 'line', from: [33, -50], dir: 180, width: 34, length: 100, tone: 'ice', steps: [0, 2] },
    { kind: 'donut', at: [0, 12], inner: 7, outer: 24, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'donut', at: [0, 12], inner: 7, outer: 24, tone: 'danger', resolve: 2, steps: [1, 2] },
  ],
  keyStep: 2,
  alt: 'Tsunami floods the east and west edges leaving a narrow center lane, and applies Dynamic Fluid. Stack tightly together in the center lane for both tank/healer and DPS Stray Spray donut waves.',
  note: 'Lane width and donut radii schematic.',
};

const infernoStart = ring(8, 16);
const infernoSpread = ring(8, 22);
const inferno: DiagramDef = {
  arena,
  steps: [
    { caption: 'Inferno: stay inside the central safe circle', duration: 1900 },
    { caption: 'First four players spread for Stray Flames', duration: 2200 },
    { caption: 'Remaining four players spread inside the circle', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 180 },
    ...players(FULL_PARTY, pairPos(FULL_PARTY.map((_, i) => [infernoStart[i]!, infernoSpread[i]!, infernoSpread[i]!]))),
  ],
  effects: [
    { kind: 'donut', at: [0, 0], inner: 30, outer: 72, tone: 'fire', steps: [0, 2] },
    ...(['t1', 'h1', 'd1', 'd3'] as const).map((id) => ({
      kind: 'marker' as const,
      marker: 'spread' as const,
      on: id,
      r: 7,
      resolve: 1,
      steps: [0, 1] as [number, number],
    })),
    ...(['t2', 'h2', 'd2', 'd4'] as const).map((id) => ({
      kind: 'marker' as const,
      marker: 'spread' as const,
      on: id,
      r: 7,
      resolve: 2,
      steps: [1, 2] as [number, number],
    })),
  ],
  keyStep: 2,
  alt: 'Inferno burns the outer arena leaving one safe circle in the center. Spread inside the safe circle as two waves of four players resolve Stray Flames circles.',
  note: 'Safe circle and Entropy wave pairings illustrative.',
};

const kdProxStart = staging(FULL_PARTY);
const kdProxGroup = cluster(6, [0, 32], 6);
const knockDownProximity: DiagramDef = {
  arena,
  steps: [
    { caption: 'Knock Down: both healers receive proximity markers', duration: 1900 },
    { caption: 'Healers drop markers far away (corners or N/S)', duration: 2200 },
    { caption: 'Move out of the persistent Big Bang circles', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [kdProxStart.t1!, kdProxGroup[0]!, kdProxGroup[0]!],
      t2: [kdProxStart.t2!, kdProxGroup[1]!, kdProxGroup[1]!],
      h1: [kdProxStart.h1!, [-38, -38], [-12, 16]],
      h2: [kdProxStart.h2!, [38, -38], [12, 16]],
      d1: [kdProxStart.d1!, kdProxGroup[2]!, kdProxGroup[2]!],
      d2: [kdProxStart.d2!, kdProxGroup[3]!, kdProxGroup[3]!],
      d3: [kdProxStart.d3!, kdProxGroup[4]!, kdProxGroup[4]!],
      d4: [kdProxStart.d4!, kdProxGroup[5]!, kdProxGroup[5]!],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'proximity', on: 'h1', resolve: 1, steps: [0, 1] },
    { kind: 'marker', marker: 'proximity', on: 'h2', resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: [-38, -38], r: 18, tone: 'danger', resolve: 2, steps: [1, 2] },
    { kind: 'circle', at: [38, -38], r: 18, tone: 'danger', resolve: 2, steps: [1, 2] },
  ],
  keyStep: 2,
  alt: 'During Tsunami or Cyclone, both healers get Knock Down proximity markers. Drop them in far corners (Cyclone) or N/S ends of the center lane (Tsunami), then move out of the persistent Big Bang circles.',
  note: 'Cyclone corner layout shown; in Tsunami use N/S ends of the center lane.',
};

const kdStackStart = staging(FULL_PARTY);
const kdWest = cluster(4, [-18, 12], 3.5);
const kdEast = cluster(4, [18, 12], 3.5);
const kdWestOut: Vec[] = [[-22, -16], [-14, -16], [-26, -8], [-10, -8]];
const kdEastOut: Vec[] = [[22, -16], [14, -16], [26, -8], [10, -8]];
const knockDownStacks: DiagramDef = {
  arena,
  steps: [
    { caption: 'Knock Down: two stack markers appear', duration: 1900 },
    { caption: 'Split into two groups to share the stack hits', duration: 2200 },
    { caption: 'Move clear of the persistent Big Bang circles', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [kdStackStart.t1!, kdWest[0]!, kdWestOut[0]!],
      h1: [kdStackStart.h1!, kdWest[1]!, kdWestOut[1]!],
      d1: [kdStackStart.d1!, kdWest[2]!, kdWestOut[2]!],
      d2: [kdStackStart.d2!, kdWest[3]!, kdWestOut[3]!],
      t2: [kdStackStart.t2!, kdEast[0]!, kdEastOut[0]!],
      h2: [kdStackStart.h2!, kdEast[1]!, kdEastOut[1]!],
      d3: [kdStackStart.d3!, kdEast[2]!, kdEastOut[2]!],
      d4: [kdStackStart.d4!, kdEast[3]!, kdEastOut[3]!],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'stack', on: 'h1', r: 8, resolve: 1, steps: [0, 1] },
    { kind: 'marker', marker: 'stack', on: 'h2', r: 8, resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: [-18, 12], r: 12, tone: 'danger', resolve: 2, steps: [1, 2] },
    { kind: 'circle', at: [18, 12], r: 12, tone: 'danger', resolve: 2, steps: [1, 2] },
    { kind: 'arrow', from: [-18, 6], to: [-18, -10], steps: [2, 2] },
    { kind: 'arrow', from: [18, 6], to: [18, -10], steps: [2, 2] },
  ],
  keyStep: 2,
  alt: 'During Earthquake or Inferno, two Knock Down stack markers appear. Split into two groups to share the hits, then move out of the persistent Big Bang circles.',
  note: 'Stack grouping and Big Bang radii illustrative.',
};

const fiendishOrbsTethers: DiagramDef = {
  arena,
  steps: [
    { caption: 'Fiendish Orbs tether to party members', duration: 2000 },
    { caption: 'Tanks intercept one tether each away from others', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 180 },
    { kind: 'add', id: 'orb1', pos: [-36, -36], label: 'Orb', size: 3.5 },
    { kind: 'add', id: 'orb2', pos: [36, -36], label: 'Orb', size: 3.5 },
    ...players(FULL_PARTY, {
      t1: [[-10, -14], [-28, -22]],
      t2: [[10, -14], [28, -22]],
      h1: [[-16, 18], [-16, 18]],
      h2: [[16, 18], [16, 18]],
      d1: [[-24, 10], [-24, 10]],
      d2: [[24, 10], [24, 10]],
      d3: [[-10, 28], [-10, 28]],
      d4: [[10, 28], [10, 28]],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'orb1', to: 'd1', tone: 'danger', steps: [0, 0] },
    { kind: 'tether', from: 'orb2', to: 'h2', tone: 'danger', steps: [0, 0] },
    { kind: 'tether', from: 'orb1', to: 't1', tone: 'warn', steps: [1, 1] },
    { kind: 'tether', from: 'orb2', to: 't2', tone: 'warn', steps: [1, 1] },
    { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 1, steps: [1, 1] },
    { kind: 'marker', marker: 'tankbuster', on: 't2', resolve: 1, steps: [1, 1] },
    { kind: 'arrow', from: [-10, -14], to: [-25, -20], steps: [0, 1] },
    { kind: 'arrow', from: [10, -14], to: [25, -20], steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'In Tsunami and Cyclone, Fiendish Orbs tether to players. Both tanks intercept one tether each and mitigate away from the rest of the party.',
  note: 'Orb spawn corners and tether count illustrative.',
};

const fiendishOrbsLines = linesPattern({
  arena,
  bossAt: [0, -10],
  extraEntities: [
    { kind: 'add', id: 'orb1', pos: [-26, -46], label: 'Orb', size: 3.2 },
    { kind: 'add', id: 'orb2', pos: [0, -46], label: 'Orb', size: 3.2 },
    { kind: 'add', id: 'orb3', pos: [26, -46], label: 'Orb', size: 3.2 },
  ],
  lines: [
    { from: [-26, -46], dir: 180, width: 10, length: 96, step: 1 },
    { from: [0, -46], dir: 180, width: 10, length: 96, step: 1 },
    { from: [26, -46], dir: 180, width: 10, length: 96, step: 1 },
  ],
  safe: {
    t1: [-13, -18],
    t2: [13, -18],
    h1: [-13, 0],
    h2: [13, 0],
    d1: [-13, 14],
    d2: [13, 14],
    d3: [-13, 28],
    d4: [13, 28],
  },
  captions: [
    'Fiendish Orbs telegraph straight-line AoEs',
    'Move into open lanes between the orb lines',
  ],
  alt: 'In Earthquake and Inferno, Fiendish Orbs fire straight-line AoEs across the arena. Stand in open lanes between the telegraphed lines.',
  note: 'Line count, spacing, and direction are illustrative.',
});

const damningEdict = sideCleave({
  arena,
  dangerDir: 0,
  captions: [
    'Damning Edict: 180-degree frontal cleave without a ground telegraph',
    'Move behind Chaos to clear the entire front half',
  ],
  alt: 'Chaos prepares Damning Edict, cleaving the entire 180-degree front half of the arena. Move behind the boss.',
});

const impStart = staging(FULL_PARTY);
const impFlanks: Vec[] = [
  [-24, -6], [24, -6], [-24, 6], [24, 6],
  [-32, -3], [32, -3], [-32, 3], [32, 3],
];
const impFrontBack: Vec[] = [
  [-6, -24], [6, -24], [-6, 24], [6, 24],
  [-3, -32], [3, -32], [-3, 32], [3, 32],
];
const implosions: DiagramDef = {
  arena,
  steps: [
    { caption: 'Longitudinal Implosion: front/back cones first', duration: 1900 },
    { caption: 'Stand on flanks, then prepare for second cones', duration: 2200 },
    { caption: 'Move front or back as flank cones resolve', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, pairPos(FULL_PARTY.map((m, i) => [impStart[m.id]!, impFlanks[i]!, impFrontBack[i]!]))),
  ],
  effects: [
    { kind: 'cone', at: 'boss', dir: 0, angle: 90, r: 72, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'cone', at: 'boss', dir: 180, angle: 90, r: 72, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'cone', at: 'boss', dir: 90, angle: 90, r: 72, tone: 'danger', resolve: 2, steps: [1, 2] },
    { kind: 'cone', at: 'boss', dir: 270, angle: 90, r: 72, tone: 'danger', resolve: 2, steps: [1, 2] },
  ],
  keyStep: 2,
  alt: 'Longitudinal Implosion hits front and back first then flanks; Latitudinal Implosion reverses the order. Dodge into the safe quadrants and swap immediately after the first hit.',
  note: 'Longitudinal Implosion shown; Latitudinal hits flanks first then front/back.',
};

const chaoticDispersion = tankbuster({
  arena,
  caption: 'Chaotic Dispersion: mitigate the single-target tankbuster',
  alt: 'Chaotic Dispersion strikes the main tank for heavy damage. Mitigate and heal the tank.',
});

export const alphascapeV1: Guide = withVisuals(guide, {
  'dark-crystal': darkCrystal,
  'bowels-of-agony': bowelsOfAgony,
  cyclone,
  earthquake,
  tsunami,
  inferno,
  'knock-down-proximity': knockDownProximity,
  'knock-down-stacks': knockDownStacks,
  'fiendish-orbs-tethers': fiendishOrbsTethers,
  'fiendish-orbs-lines': fiendishOrbsLines,
  'damning-edict': damningEdict,
  implosions,
  'chaotic-dispersion': chaoticDispersion,
});
