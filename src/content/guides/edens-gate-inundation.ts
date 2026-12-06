import { FULL_PARTY, cluster, players, raidwide, ring } from '../../diagram/templates';
import type { DiagramDef, Vec } from '../../diagram/types';
import { edensGateInundationMoveset } from '../movesets/edens-gate-inundation';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const arena = { shape: 'square' as const, edge: 'deadly' as const };

const guide: Guide = {
  dutyId: 'edens-gate-inundation',
  difficulty: 'normal',
  encounters: [
    {
      id: 'leviathan',
      name: 'Leviathan',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Open square platform with deadly edges. Leviathan destroys either the outer flanks or the middle strip with Undersea Quake, chains knockbacks and diagonal cleaves, and runs a fixed-order Tsunami debuff sequence plus untargetable Maelstrom dives.',
      mechanics: [
        {
          id: 'undersea-quake-sides',
          name: 'Undersea Quake — Outer Flanks Destroyed',
          tell: "Leviathan's glowing heads swing outward toward the flanks (3FD0).",
          categories: ['arena', 'line'],
          severity: 'lethal',
          summary: true,
          action: 'Move into the center strip before both outer flanks collapse, and stay centered until the platform reforms.',
          consequence: 'Standing on either outer flank when the floor collapses kills players immediately.',
          details: [
            'Destroys both the east and west outer strips, creating interior drop-off edges along the narrow center lane.',
            'Stay within the center strip during follow-up casts until the outer strips return.',
          ],
        },
        {
          id: 'undersea-quake-middle',
          name: 'Undersea Quake — Middle Destroyed',
          tell: "Leviathan's glowing heads close inward toward the center (3FCF).",
          categories: ['arena', 'line'],
          severity: 'lethal',
          summary: true,
          action: 'Split onto the east and west outer strips before the middle collapses, keeping support on both sides.',
          consequence: 'Standing in the center kills players; leaving one side without a healer isolates that group across the gap.',
          roles: {
            tank: 'Take opposite outer strips where practical and hold the front edge.',
            healer: 'Split one healer to each outer strip so both isolated sides receive healing.',
          },
          details: ['Removes the middle section of the platform, leaving two disconnected side strips until the floor returns.'],
        },
        {
          id: 'tidal-wave',
          name: 'Tidal Wave',
          tell: 'A tall water spout rises along the east or west edge of the arena.',
          categories: ['knockback', 'arena'],
          severity: 'lethal',
          summary: true,
          action: "Stand close to the water spout so the push lands across the platform, or use knockback immunity (Arm's Length / Surecast).",
          consequence: 'Starting too far from the spout knocks players off the open square edge to their death.',
          roles: {
            tank: "Arm's Length negates the knockback to maintain uptime.",
            healer: 'Surecast negates the push if uninterrupted healing is needed.',
            dps: "Hug the water spout side or time Arm's Length / Surecast.",
          },
          details: [
            'Falling off the unguarded square platform edge kills players; party members can resurrect them after a short delay.',
          ],
          uncertain: 'East and west spouts are documented in Normal; whether north or south spouts can occur is unverified.',
        },
        {
          id: 'temporary-current',
          name: 'Temporary Current',
          tell: 'Leviathan sways and charges one head at a front corner for a wide diagonal beam.',
          categories: ['line', 'cleave'],
          severity: 'lethal',
          summary: true,
          action: 'Move into a safe corner clear of the glowing head’s diagonal sweep.',
          consequence: 'Getting caught in the wide diagonal beam deals heavy damage and can fling players off the platform.',
        },
        {
          id: 'temporary-current-paired',
          name: 'Paired Temporary Currents (Split Platform)',
          tell: 'With the center floor missing, Leviathan chains two diagonal Temporary Currents in sequence.',
          categories: ['line', 'cleave', 'arena'],
          severity: 'lethal',
          summary: true,
          action: 'Dodge to the safe end of your outer strip for the first current, then immediately cross to the opposite end for the second.',
          consequence: 'Staying on the wrong end or stepping into the missing center gap kills players.',
          details: ['Because the middle strip is gone, dodge lengthwise between north and south along your own strip.'],
        },
        {
          id: 'tsunami',
          name: 'Tsunami (Waters Debuff Sequence)',
          tell: 'Tsunami hits the party and assigns four water debuffs: Surging, Smothering, Swirling, and Splashing Waters.',
          categories: ['raidwide', 'debuff', 'knockback', 'stack', 'spread', 'donut'],
          severity: 'lethal',
          summary: true,
          action: 'Resolve in order: 1st Surging knockback → Smothering stack → Splashing spreads + Swirling donut → 2nd Surging knockback.',
          consequence: 'Misaligned Surging knockbacks push players off the platform; unshared Smothering, overlapping Splashing circles, or taking the Swirling ring deals heavy damage.',
          roles: {
            tank: 'Watch for a Surging Waters timer; position so your knockback pushes allies safely across the arena.',
            healer: 'Watch for Smothering Waters (stack marker) and heal the party between Tsunami hits.',
            dps: 'Watch for Swirling Waters (keep the donut ring clear of allies) and staggered Surging or Splashing timers.',
          },
          details: [
            '1. First Surging Tsunami (Surging Waters): knockback radiates from the first marked player — stand on the side that pushes you across the platform.',
            '2. Smothering Tsunami (Smothering Waters): stack tightly on the marked player to split the hit.',
            '3. Splashing Tsunami + Swirling Tsunami (Splashing / Swirling Waters): Splashing players spread apart while everyone stays inside or well outside the Swirling player’s donut ring.',
            '4. Second Surging Tsunami (Surging Waters): re-align around the second marked player so the knockback lands safely on the arena.',
          ],
        },
        {
          id: 'maelstrom',
          name: 'Maelstrom & Spinning Dive',
          tell: 'Leviathan submerges; swirling water puddles grow on the floor and blue portals appear at the edges.',
          categories: ['line', 'puddle', 'debuff'],
          severity: 'high',
          summary: true,
          action: 'Move into a clear quadrant away from each portal’s straight-line Spinning Dive while staying out of expanding puddles.',
          consequence: 'Spinning Dive deals heavy damage (and can inflict Vulnerability Up); standing in pools inflicts Dropsy.',
          roles: {
            healer: 'Prepare party healing for Tidal Roar when Leviathan returns after the two dives.',
          },
          details: [
            'Normal Maelstrom executes two Spinning Dives before Leviathan returns with Tidal Roar.',
          ],
          uncertain: 'Wiki sources report Dropsy from Maelstrom pools; exact Heavy/Esuna interactions are unverified, so avoid pools regardless.',
        },
        {
          id: 'drenching-pulse',
          name: 'Drenching Pulse → Monster Wave → Freak Wave',
          tell: 'Drenching Pulse baits ground circles (Monster Wave) under everyone, followed immediately by Freak Wave spread markers.',
          categories: ['aoe', 'spread'],
          severity: 'high',
          summary: true,
          action: 'Group loosely to bait Monster Wave ground circles, step out of them, then spread apart for Freak Wave.',
          consequence: 'Lingering in Monster Wave circles or overlapping Freak Wave spreads deals heavy avoidable damage.',
        },
        {
          id: 'crashing-pulse',
          name: 'Crashing Pulse → Monster Wave → Killer Wave',
          tell: 'Crashing Pulse drops ground circles (Monster Wave) under players, followed by a Killer Wave stack marker.',
          categories: ['aoe', 'stack'],
          severity: 'high',
          summary: true,
          action: 'Step out of the baited Monster Wave circles, then group tightly on the Killer Wave stack marker.',
          consequence: 'Taking Monster Wave circles or failing to share Killer Wave deals heavy damage on a restricted platform.',
        },
        {
          id: 'rip-current',
          name: 'Rip Current & Dual-Head Auto-Attacks',
          tell: 'A linear tankbuster targets the main tank; Leviathan’s two heads also auto-attack both tanks throughout the fight.',
          categories: ['tankbuster', 'line'],
          severity: 'high',
          summary: true,
          action: 'Main tank mitigates Rip Current and aims the line away from the party; healers monitor steady damage on both tanks.',
          consequence: 'Aiming Rip Current into the party clips non-tanks with heavy or fatal line damage.',
          roles: {
            tank: 'Main tank mitigates and angles Rip Current away from allies; off-tank maintains mitigation for ongoing dual-head auto-attacks.',
            healer: 'Keep both tanks healed through dual-head auto-attacks and top the main tank for Rip Current.',
          },
          uncertain: 'Normal Rip Current is single-hit without the Savage tank swap; whether any secondary status applies in Normal is unverified.',
        },
        {
          id: 'tidal-roar',
          name: 'Tidal Roar',
          tell: 'Leviathan casts Tidal Roar (also cast upon returning from Maelstrom).',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: true,
          action: 'Mitigate and stay grouped for party-wide healing.',
          roles: {
            healer: 'Shield or heal the party through each Tidal Roar, especially right after Maelstrom.',
          },
        },
      ],
      phases: [
        {
          id: 'opening',
          name: 'Opening & Full Platform',
          order: 'variable',
          sequence: [
            { mechanic: 'tidal-roar' },
            { mechanic: 'rip-current' },
            { mechanic: 'temporary-current' },
            { mechanic: 'drenching-pulse' },
            { mechanic: 'tidal-wave' },
          ],
        },
        {
          id: 'restricted-platform',
          name: 'Undersea Quake & Restricted Platform',
          order: 'variable',
          sequence: [
            { mechanic: 'undersea-quake-sides' },
            { mechanic: 'crashing-pulse' },
            { mechanic: 'temporary-current' },
            {
              note: 'Destroyed outer strips reform back into the full square platform before Tsunami; exact reformation trigger and timing are unverified.',
            },
          ],
        },
        {
          id: 'tsunami-maelstrom',
          name: 'Tsunami & Maelstrom',
          order: 'fixed',
          sequence: [
            {
              mechanic: 'tsunami',
              note: 'Normal order: 1st Surging knockback → Smothering stack → Splashing spreads + Swirling donut → 2nd Surging knockback.',
            },
            {
              mechanic: 'maelstrom',
              note: 'Two Spinning Dives with expanding puddles, followed by Tidal Roar on return.',
            },
            { mechanic: 'tidal-roar' },
          ],
        },
        {
          id: 'split-platform-loop',
          name: 'Split Platform & Late Loop',
          order: 'variable',
          sequence: [
            { mechanic: 'undersea-quake-middle' },
            { mechanic: 'temporary-current-paired' },
            {
              note: 'Core mechanics and split-platform patterns repeat until Leviathan is defeated; exact late-fight loop order and timings are unverified.',
            },
          ],
        },
      ],
    },
  ],
  sources: edensGateInundationMoveset.sources,
  validation: {
    status: 'approved', reviewedBy: 'Ranniery',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: '2026-12-06',
    notes:
      'Independently audited by Astri before cards. No synced current-patch gameplay or direct combat logs inspected; Platform reformation trigger, Vulnerability Up cast list, and exact late-fight loop remain open inventory gaps.',
  },
};

// All positions, radii, and step durations are schematic representations rather than measured timings.
const pairPos = (stepsPerMember: Vec[][]) =>
  Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, stepsPerMember[i]!]));

// 1. Undersea Quake — Outer flanks destroyed (center strip safe)
const uqSidesStart: Vec[] = [
  [-28, -20], [28, -20], [-30, 0], [30, 0],
  [-26, 18], [26, 18], [-10, 24], [10, 24],
];
const uqSidesSafe: Vec[] = [
  [-7, -20], [7, -20], [-9, -6], [9, -6],
  [-7, 10], [7, 10], [-9, 24], [9, 24],
];
const underseaQuakeSides: DiagramDef = {
  arena,
  steps: [
    { caption: 'Undersea Quake: glowing heads swing outward to flanks', duration: 2000 },
    { caption: 'Move into the center strip before outer flanks collapse', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -44], facing: 180, size: 6 },
    { kind: 'add', id: 'head-w', pos: [-34, -44], label: 'Head', size: 3.2 },
    { kind: 'add', id: 'head-e', pos: [34, -44], label: 'Head', size: 3.2 },
    ...players(FULL_PARTY, pairPos(FULL_PARTY.map((_, i) => [uqSidesStart[i]!, uqSidesSafe[i]!]))),
  ],
  effects: [
    { kind: 'line', from: [-34, -50], dir: 180, width: 32, length: 100, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'line', from: [34, -50], dir: 180, width: 32, length: 100, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [-30, 6], to: [-12, 6], steps: [0, 1] },
    { kind: 'arrow', from: [30, 6], to: [12, 6], steps: [0, 1] },
  ],
  keyStep: 1,
  alt: "Leviathan's glowing heads swing outward for Undersea Quake and destroy both outer flanks of the square platform. All eight players move into the center strip before the sides collapse.",
  note: 'Destroyed strip width is schematic.',
};

// 2. Undersea Quake — Middle destroyed (side strips safe)
const uqMidStart: Vec[] = [
  [-10, -18], [10, -18], [-12, -4], [12, -4],
  [-10, 10], [10, 10], [-12, 24], [12, 24],
];
const uqMidSafe: Vec[] = [
  [-36, -16], [36, -16], [-36, 0], [36, 0],
  [-36, 14], [36, 14], [-36, 28], [36, 28],
];
const underseaQuakeMiddle: DiagramDef = {
  arena,
  steps: [
    { caption: 'Undersea Quake: glowing heads close toward the center', duration: 2000 },
    { caption: 'Split onto east and west strips with support on both sides', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -44], facing: 180, size: 6 },
    { kind: 'add', id: 'head-l', pos: [-10, -44], label: 'Head', size: 3.2 },
    { kind: 'add', id: 'head-r', pos: [10, -44], label: 'Head', size: 3.2 },
    ...players(FULL_PARTY, pairPos(FULL_PARTY.map((_, i) => [uqMidStart[i]!, uqMidSafe[i]!]))),
  ],
  effects: [
    { kind: 'line', from: [0, -50], dir: 180, width: 44, length: 100, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [-14, 6], to: [-30, 6], steps: [0, 1] },
    { kind: 'arrow', from: [14, 6], to: [30, 6], steps: [0, 1] },
  ],
  keyStep: 1,
  alt: "Leviathan's glowing heads close inward for Undersea Quake and destroy the center of the platform. Split the party across the west and east strips with one tank and one healer on each side.",
  note: 'Destroyed center width is schematic.',
};

// 3. Tidal Wave — Directional knockback from east/west water spout
const twStart: Vec[] = [
  [-34, -24], [-26, -24], [-34, -8], [-26, -8],
  [-34, 8], [-26, 8], [-34, 24], [-26, 24],
];
const twLanded: Vec[] = twStart.map(([x, y]) => [x + 50, y]);
const tidalWave: DiagramDef = {
  arena,
  steps: [
    { caption: 'Tidal Wave: hug the water spout edge (or use immunity)', duration: 2000 },
    { caption: 'Knockback pushes the party safely across the platform', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -44], facing: 180, size: 6 },
    { kind: 'add', id: 'spout', pos: [-45, 0], label: 'Spout', size: 3.8 },
    ...players(FULL_PARTY, pairPos(FULL_PARTY.map((_, i) => [twStart[i]!, twLanded[i]!]))),
  ],
  effects: [
    { kind: 'line', from: [-47, -50], dir: 180, width: 6, length: 100, tone: 'ice', steps: [0, 1] },
    { kind: 'knockback', at: [-44, 0], r: 14, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [-24, -16], to: [16, -16], steps: [0, 1] },
    { kind: 'arrow', from: [-24, 16], to: [16, 16], steps: [0, 1] },
  ],
  keyStep: 1,
  alt: "Tidal Wave spawns a water spout on the west or east edge and knocks all players across the platform. Stand close to the spout so you land safely on the arena, or negate the push with Arm's Length or Surecast.",
  note: 'West-to-east spout shown; mirror if east. Knockback distance schematic.',
};

// 4. Temporary Current — Wide diagonal cleave
const tcStart: Vec[] = [
  [-12, -20], [12, -20], [-14, -4], [14, -4],
  [-12, 12], [12, 12], [-14, 26], [14, 26],
];
const tcSafe: Vec[] = [
  [38, -22], [30, -30], [38, -32], [24, -38],
  [-38, 22], [-30, 30], [-38, 32], [-24, 38],
];
const temporaryCurrent: DiagramDef = {
  arena,
  steps: [
    { caption: 'Temporary Current: glowing head aims a diagonal cleave', duration: 2000 },
    { caption: 'Move into the safe opposite corners clear of the beam', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -44], facing: 180, size: 6 },
    { kind: 'add', id: 'head', pos: [-34, -44], label: 'Head', size: 3.4 },
    ...players(FULL_PARTY, pairPos(FULL_PARTY.map((_, i) => [tcStart[i]!, tcSafe[i]!]))),
  ],
  effects: [
    { kind: 'line', from: [-50, -50], dir: 135, width: 64, length: 150, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [12, -16], to: [30, -28], steps: [0, 1] },
    { kind: 'arrow', from: [-12, 16], to: [-30, 28], steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'Leviathan charges one head for Temporary Current, firing a wide diagonal cleave across most of the arena. Move into a safe corner outside the diagonal beam.',
  note: 'NW-to-SE cleave shown; mirror if the east head charges. Width and angle schematic.',
};

// 5. Paired Temporary Currents on Split Platform
const tcpStart: Vec[] = [
  [-36, -12], [36, -12], [-36, 0], [36, 0],
  [-36, 12], [36, 12], [-36, 22], [36, 22],
];
const tcpStep1: Vec[] = [
  [-38, 26], [38, -26], [-30, 28], [30, -28],
  [-38, 38], [38, -38], [-30, 38], [30, -38],
];
const tcpStep2: Vec[] = [
  [-38, -26], [38, 26], [-30, -28], [30, 28],
  [-38, -38], [38, 38], [-30, -38], [30, 38],
];
const temporaryCurrentPaired: DiagramDef = {
  arena,
  steps: [
    { caption: 'Split platform: first diagonal Temporary Current telegraphs', duration: 1900 },
    { caption: 'Dodge to safe end of your strip; second current telegraphs', duration: 2300 },
    { caption: 'Cross to the opposite end of your strip for second cleave', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -44], facing: 180, size: 6 },
    ...players(FULL_PARTY, pairPos(FULL_PARTY.map((_, i) => [tcpStart[i]!, tcpStep1[i]!, tcpStep2[i]!]))),
  ],
  effects: [
    { kind: 'line', from: [0, -50], dir: 180, width: 40, length: 100, tone: 'neutral', steps: [0, 2] },
    { kind: 'line', from: [-50, -50], dir: 135, width: 64, length: 150, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'line', from: [50, -50], dir: 225, width: 64, length: 150, tone: 'danger', resolve: 2, steps: [1, 2] },
    { kind: 'arrow', from: [-34, 18], to: [-34, -18], steps: [2, 2] },
    { kind: 'arrow', from: [34, -18], to: [34, 18], steps: [2, 2] },
  ],
  keyStep: 2,
  alt: 'On the split platform with the center missing, two diagonal Temporary Currents fire in sequence. Move to the safe north or south end of your side strip for the first cleave, then cross to the opposite end for the second.',
  note: 'Center gray band represents the missing floor; cleave order illustrative.',
};

// 6. Tsunami — Verified Normal debuff sequence (Surging 1 -> Smothering -> Splashing+Swirling -> Surging 2)
const tsuStack = cluster(8, [0, 14], 4);
const tsunamiDiagram: DiagramDef = {
  arena,
  steps: [
    { caption: 'Tsunami: align south of 1st Surging (T1) for safe push', duration: 1900 },
    { caption: '1st Surging pushes south; prepare Smothering (H1) stack', duration: 2100 },
    { caption: 'Stack tightly on Smothering (H1) to share damage', duration: 2100 },
    { caption: 'Spread Splashing circles; avoid Swirling (D1) donut ring', duration: 2300 },
    { caption: '2nd Surging (D2) pushes north; land safely on arena', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -44], facing: 180, size: 6 },
    ...players(FULL_PARTY, {
      t1: [[0, -26], [0, -10], tsuStack[0]!, [-34, -22], [-22, -22]],
      t2: [[-10, -16], [-12, 16], tsuStack[1]!, [-14, 10], [-10, -24]],
      h1: [[0, -14], [0, 16], tsuStack[2]!, [14, 10], [10, -24]],
      h2: [[10, -16], [12, 16], tsuStack[3]!, [34, -22], [22, -22]],
      d1: [[-16, -12], [-18, 20], tsuStack[4]!, [0, -26], [0, -30]],
      d2: [[0, -8], [0, 22], tsuStack[5]!, [0, 26], [0, 26]],
      d3: [[16, -12], [18, 20], tsuStack[6]!, [-34, 14], [-18, -10]],
      d4: [[8, -8], [8, 22], tsuStack[7]!, [34, 14], [18, -10]],
    }),
  ],
  effects: [
    { kind: 'knockback', at: 't1', r: 14, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [0, -12], to: [0, 12], steps: [0, 1] },
    { kind: 'marker', marker: 'stack', on: 'h1', r: 10, resolve: 2, steps: [1, 2] },
    { kind: 'donut', at: 'd1', inner: 8, outer: 20, tone: 'danger', resolve: 3, steps: [3, 3] },
    ...(['t1', 'h2', 'd3', 'd4'] as const).map((id) => ({
      kind: 'marker' as const,
      marker: 'spread' as const,
      on: id,
      r: 9,
      resolve: 3,
      steps: [2, 3] as [number, number],
    })),
    { kind: 'knockback', at: 'd2', r: 14, tone: 'warn', resolve: 4, steps: [3, 4] },
    { kind: 'arrow', from: [0, 14], to: [0, -14], steps: [3, 4] },
  ],
  keyStep: 3,
  alt: 'Tsunami resolves four water debuffs in sequence: first Surging knockback, then Smothering party stack, then Splashing spread circles alongside the Swirling donut ring, and finally a second Surging knockback.',
  note: 'Verified Normal order shown; role assignments and radii illustrative.',
};

// 7. Maelstrom & Spinning Dive (two dives + expanding puddles)
const msStart: Vec[] = [
  [-12, -10], [12, -10], [-14, 2], [14, 2],
  [-12, 14], [12, 14], [-6, 22], [6, 22],
];
const msStep1: Vec[] = [
  [-36, 10], [-24, 10], [-12, 10], [-36, 22],
  [-24, 22], [-12, 22], [-30, 34], [-16, 34],
];
const msStep2: Vec[] = [
  [12, -34], [24, -34], [36, -34], [12, -22],
  [24, -22], [36, -22], [18, -10], [30, -10],
];
const maelstrom: DiagramDef = {
  arena,
  steps: [
    { caption: 'Maelstrom: Leviathan submerges; puddles and portal 1 appear', duration: 1900 },
    { caption: 'Dodge Spinning Dive 1 clear of puddles; portal 2 appears', duration: 2300 },
    { caption: 'Move north clear of Spinning Dive 2 and puddles', duration: 2400 },
  ],
  entities: [
    { kind: 'add', id: 'portal1', pos: [24, -46], label: 'Portal 1', size: 3.6, steps: [0, 1] },
    { kind: 'add', id: 'portal2', pos: [46, 24], label: 'Portal 2', size: 3.6, steps: [1, 2] },
    ...players(FULL_PARTY, pairPos(FULL_PARTY.map((_, i) => [msStart[i]!, msStep1[i]!, msStep2[i]!]))),
  ],
  effects: [
    { kind: 'puddle', at: [-26, -24], r: 10, tone: 'ice', steps: [0, 2] },
    { kind: 'puddle', at: [26, 24], r: 10, tone: 'ice', steps: [0, 2] },
    { kind: 'line', from: [24, -50], dir: 180, width: 40, length: 100, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'line', from: [50, 24], dir: 270, width: 40, length: 100, tone: 'danger', resolve: 2, steps: [1, 2] },
    { kind: 'arrow', from: [0, 2], to: [-20, 18], steps: [0, 1] },
    { kind: 'arrow', from: [-16, 12], to: [18, -18], steps: [1, 2] },
  ],
  keyStep: 2,
  alt: 'During Maelstrom, Leviathan becomes untargetable while water puddles expand and two edge portals telegraph straight-line Spinning Dives. Move into clear quadrants away from each dive lane and puddle.',
  note: 'Two Spinning Dives shown; portal lanes and puddle positions illustrative.',
};

// 8. Drenching Pulse -> Monster Wave -> Freak Wave
const dpBait = cluster(8, [0, 8], 7);
const dpSpread = ring(8, 30, 22.5, [0, 4]);
const drenchingPulse: DiagramDef = {
  arena,
  steps: [
    { caption: 'Drenching Pulse: bait Monster Wave circles near center', duration: 1900 },
    { caption: 'Step out of Monster Wave; Freak Wave spreads telegraph', duration: 2200 },
    { caption: 'Hold spread positions as Freak Wave resolves', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -44], facing: 180, size: 6 },
    ...players(FULL_PARTY, pairPos(FULL_PARTY.map((_, i) => [dpBait[i]!, dpSpread[i]!, dpSpread[i]!]))),
  ],
  effects: [
    { kind: 'circle', at: [-7, 4], r: 9, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: [7, 4], r: 9, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: [-5, 13], r: 9, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: [5, 13], r: 9, tone: 'danger', resolve: 1, steps: [0, 1] },
    ...FULL_PARTY.map((m) => ({
      kind: 'marker' as const,
      marker: 'spread' as const,
      on: m.id,
      r: 8,
      resolve: 2,
      steps: [1, 2] as [number, number],
    })),
  ],
  keyStep: 2,
  alt: 'Drenching Pulse baits Monster Wave ground circles under players, followed by Freak Wave spread markers. Move out of the baited circles and spread apart so circles do not overlap.',
  note: 'Baited circle count and spread radii schematic.',
};

// 9. Crashing Pulse -> Monster Wave -> Killer Wave
const cpBait: Vec[] = [
  [-8, -22], [8, -22], [-10, -14], [10, -14],
  [-6, -10], [6, -10], [-10, -20], [10, -20],
];
const cpMoveOut: Vec[] = [
  [-8, 12], [8, 12], [0, 18], [10, 18],
  [-8, 22], [8, 22], [-4, 28], [4, 28],
];
const cpStack = cluster(8, [0, 18], 4);
const crashingPulse: DiagramDef = {
  arena,
  steps: [
    { caption: 'Crashing Pulse: bait Monster Wave circles on strip', duration: 1900 },
    { caption: 'Move clear of Monster Wave; Killer Wave stack appears', duration: 2200 },
    { caption: 'Group tightly on Killer Wave (H1) to share damage', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -44], facing: 180, size: 6 },
    ...players(FULL_PARTY, pairPos(FULL_PARTY.map((_, i) => [cpBait[i]!, cpMoveOut[i]!, cpStack[i]!]))),
  ],
  effects: [
    { kind: 'line', from: [-35, -50], dir: 180, width: 30, length: 100, tone: 'neutral', steps: [0, 2] },
    { kind: 'line', from: [35, -50], dir: 180, width: 30, length: 100, tone: 'neutral', steps: [0, 2] },
    { kind: 'circle', at: [-8, -16], r: 9, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: [8, -16], r: 9, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'marker', marker: 'stack', on: 'h1', r: 9, resolve: 2, steps: [1, 2] },
    { kind: 'arrow', from: [0, -6], to: [0, 10], steps: [0, 1] },
  ],
  keyStep: 2,
  alt: 'Crashing Pulse drops Monster Wave ground circles on the restricted platform, followed by a Killer Wave stack marker. Move off the circles and group tightly on the stack target.',
  note: 'Shown on the center-strip platform; circle count and stack radius schematic.',
};

// 10. Rip Current — Linear tankbuster aimed away from party
const ripCurrent: DiagramDef = {
  arena,
  steps: [
    { caption: 'Rip Current: linear tankbuster targets the main tank (T1)', duration: 1900 },
    { caption: 'T1 aims the line west away from T2 and the party', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -44], facing: 180, size: 6 },
    ...players(FULL_PARTY, {
      t1: [[-10, -24], [-26, -24]],
      t2: [[16, -24], [22, -24]],
      h1: [[0, 6], [8, 8]],
      h2: [[14, 6], [22, 8]],
      d1: [[-8, 18], [14, 20]],
      d2: [[14, 18], [28, 20]],
      d3: [[0, 28], [8, 30]],
      d4: [[14, 28], [22, 30]],
    }),
  ],
  effects: [
    { kind: 'line', from: [0, -44], dir: 't1', width: 12, length: 110, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [-10, -24], to: [-24, -24], steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'Rip Current fires a straight-line tankbuster from Leviathan through the main tank. The main tank mitigates and aims the line away from the rest of the party while healers watch dual-head auto-attacks on both tanks.',
  note: 'Line width schematic; both tanks take ongoing dual-head auto-attacks.',
};

// 11. Tidal Roar — Raidwide
const tidalRoar = raidwide({
  arena,
  caption: 'Tidal Roar: unavoidable raidwide magic damage — heal up',
  alt: 'Tidal Roar deals unavoidable arena-wide magical damage to all eight players. Mitigate and stay grouped for healing.',
});

export const edensGateInundation: Guide = withVisuals(guide, {
  'undersea-quake-sides': underseaQuakeSides,
  'undersea-quake-middle': underseaQuakeMiddle,
  'tidal-wave': tidalWave,
  'temporary-current': temporaryCurrent,
  'temporary-current-paired': temporaryCurrentPaired,
  tsunami: tsunamiDiagram,
  maelstrom,
  'drenching-pulse': drenchingPulse,
  'crashing-pulse': crashingPulse,
  'rip-current': ripCurrent,
  'tidal-roar': tidalRoar,
});
