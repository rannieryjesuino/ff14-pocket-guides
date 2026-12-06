import {
  FULL_PARTY,
  players,
  raidwide,
  ring,
  staging,
  tankbuster,
} from '../../diagram/templates';
import type { DiagramDef, Effect, Entity, Vec } from '../../diagram/types';
import { edensGateResurrectionMoveset } from '../movesets/edens-gate-resurrection';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const arena = { shape: 'square' as const, edge: 'deadly' as const };

const guide: Guide = {
  dutyId: 'edens-gate-resurrection',
  difficulty: 'normal',
  encounters: [
    {
      id: 'eden-prime',
      name: 'Eden Prime',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Square arena lined with a lethal electric perimeter wall. Track corner teleports for Pure Light, spread into outer corners for Delta Attack, drop Vice and Virtue puddles near edges, and defeat both Guardians of Paradise before Unto Dust.',
      mechanics: [
        {
          id: 'guardians-of-paradise',
          name: 'Guardians of Paradise / Unto Dust',
          tell: 'Two Guardians of Paradise spawn in Phase 2, cleaving with Mana Slice and pulsing Mana Burst until defeated.',
          categories: ['adds', 'enrage', 'cleave', 'raidwide'],
          severity: 'lethal',
          summary: true,
          action: 'Tanks grab one Guardian each and face Mana Slice away from the party; burn both adds down before Unto Dust wipes the raid.',
          consequence: 'Failing to defeat both Guardians in time allows Unto Dust to wipe the party; facing Mana Slice inward cleaves teammates.',
          roles: {
            tank: 'Pick up one Guardian each and point Mana Slice away from the party (Normal allows stacking them without Savage Vulnerability Down).',
            healer: 'Mitigate and AoE heal through overlapping Mana Burst casts while keeping both tanks up.',
            dps: 'Focus down both Guardians promptly before Unto Dust resolves.',
          },
          details: [
            'Each Guardian casts Mana Slice (heavy frontal physical cleave) and Mana Burst (unavoidable raidwide magical damage).',
            'The Normal timeline confirms Unto Dust as the add-phase wipe check without establishing a separate hard boss enrage.',
          ],
        },
        {
          id: 'pure-light',
          name: 'Pure Light',
          tell: 'Eden Prime teleports to a random corner and turns toward the center before a long cast.',
          categories: ['cleave', 'arena'],
          severity: 'lethal',
          summary: true,
          action: 'Sprint behind Eden Prime into the safe corner behind its hitbox without touching the electric perimeter wall.',
          consequence: 'Standing in front takes massive cleave damage; touching the glowing electric outer boundary is instant death.',
          roles: {
            tank: 'Follow Eden Prime to the corner and shelter behind its hitbox until Pure Light finishes.',
            healer: 'Move behind the boss early while watching the deadly electric outer edge.',
          },
          details: [
            'The unnamed corner teleport is the early tell before Pure Light finishes casting.',
            'Pure Light also follows the Pure Beam and Paradise Lost overlap later in the fight.',
          ],
        },
        {
          id: 'delta-attack',
          name: 'Delta Attack',
          tell: 'Eden Prime centers and telegraphs a center circle, cardinal cross lines, and spread markers on all eight players.',
          categories: ['aoe', 'line', 'spread'],
          severity: 'high',
          summary: true,
          action: "Move out of the center circle and cardinal cross lanes into the four outer corners, and spread apart for Eden's Fire III.",
          consequence: 'Standing in the center or cardinal lanes, or overlapping spread circles, deals heavy damage.',
          details: [
            "Simultaneously resolves Eden's Blizzard III (point-blank circle around the boss), Eden's Thunder III (N–S and E–W cross lines), and Eden's Fire III (individual spread circles on all players).",
            'Split loosely across the four outer corners while staying clear of the lethal electric perimeter wall.',
          ],
        },
        {
          id: 'pure-beam-paradise-lost',
          name: 'Dimensional Shift / Pure Beam & Paradise Lost',
          tell: 'Dimensional Shift hits the party and spawns floating light orbs; orb beams overlap with repeated ground circles.',
          categories: ['raidwide', 'line', 'aoe', 'debuff'],
          severity: 'high',
          summary: true,
          action: 'Heal after Dimensional Shift, dodge the Pure Beam orb lines and Paradise Lost ground circles, then watch Eden Prime jump for Pure Light.',
          consequence: 'Getting clipped by orb beams or ground circles deals avoidable damage and inflicts stacking Vulnerability Up.',
          roles: {
            healer: 'Restore the party after both the orb-spawning Dimensional Shift and the later arena-restoring Dimensional Shift.',
          },
          details: [
            'The first Dimensional Shift in the sequence deals raidwide damage, shifts the arena visual, and spawns floating light orbs (reported as eight around the platform) for Pure Beam.',
            'Pure Beam orb lines overlap with sequential player-targeted Paradise Lost circles before Eden Prime teleports to a corner for Pure Light.',
            'A later Dimensional Shift restores the standard arena while dealing raidwide damage without necessarily spawning a new orb wave.',
          ],
          uncertain:
            'Exact Normal Pure Beam orb targeting rule, exact Paradise Lost circle count, and the full list of Normal actions inflicting Vulnerability Up remain unverified.',
        },
        {
          id: 'edens-flare',
          name: "Eden's Flare",
          tell: 'A massive arena-wide donut telegraph covers everything outside the boss hitbox.',
          categories: ['donut'],
          severity: 'high',
          summary: true,
          action: "Move directly inside Eden Prime's hitbox to stay in the central safe spot.",
          consequence: 'Standing outside the boss hitbox deals heavy avoidable damage.',
        },
        {
          id: 'vice-and-virtue-puddles',
          name: 'Vice and Virtue — Puddles (Vice of Apathy)',
          tell: 'Four players receive expanding circular/orb markers above their heads.',
          categories: ['aoe', 'puddle', 'debuff'],
          severity: 'high',
          summary: true,
          action: 'Marked players spread toward the outer edges to drop persistent puddles away from the center, then step out immediately.',
          consequence: 'Overlapping hits deals extra damage; lingering inside dark puddles deals recurring damage and inflicts Leaden.',
          roles: {
            dps: 'Carry puddle markers away from the center and teammates without touching the electric wall, then move clear of the dark puddle.',
          },
          details: [
            'Keeping the center clear leaves safe room for follow-up mechanics such as Eden’s Flare.',
          ],
        },
        {
          id: 'vice-and-virtue-lasers',
          name: 'Vice and Virtue — Tank Lasers (Vice of Vanity)',
          tell: 'Eden Prime tethers both tanks and prepares wide linear lasers aimed at them.',
          categories: ['tankbuster', 'line', 'tether'],
          severity: 'high',
          summary: true,
          action: 'Both tethered tanks separate and aim their lasers away from each other and the party; everyone else stays out of both beam paths.',
          consequence: 'Overlapping the tank beams or clipping non-tanks deals heavy line damage.',
          roles: {
            tank: 'Move to opposite front sides, mitigate, and angle your laser clear of the other tank and the raid.',
            healer: 'Stay out of both tank lines and heal both tanks after the lasers resolve.',
          },
        },
        {
          id: 'paradisal-dive',
          name: 'Fragor Maximus / Paradisal Dive',
          tell: 'Fragor Maximus shifts the arena into space, then two proximity markers appear near the center.',
          categories: ['raidwide', 'proximity'],
          severity: 'high',
          summary: true,
          action: 'Heal through Fragor Maximus, then move away from both center proximity markers without touching the electric perimeter wall.',
          consequence: 'Standing close to the landing markers deals heavy proximity damage when the two Guardians of Paradise drop.',
          roles: {
            healer: 'Shield and top off the party for Fragor Maximus and the follow-up Paradisal Dive landing damage.',
          },
        },
        {
          id: 'spear-of-paradise',
          name: 'Spear of Paradise / Heavensunder',
          tell: 'Heavy tankbuster cast on the main tank, followed immediately by a second strike (Heavensunder).',
          categories: ['tankbuster'],
          severity: 'moderate',
          summary: true,
          action: 'Main tank mitigates across both consecutive hits (Spear of Paradise and Heavensunder) while healers keep them topped.',
          consequence: 'Unmitigated back-to-back tank hits can kill the main tank.',
          roles: {
            tank: 'Hold defensive mitigation through both Spear of Paradise and Heavensunder; no mandatory Normal tank swap is established.',
            healer: 'Shield or heal the main tank through both strikes.',
          },
          uncertain: 'Whether Physical Vulnerability Up applies in Normal is unverified.',
        },
        {
          id: 'edens-gravity',
          name: "Eden's Gravity",
          tell: 'Cast bar for unavoidable arena-wide magical damage.',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: true,
          action: 'Stay grouped for mitigation and AoE healing after the raidwide hits.',
          roles: {
            healer: "Recover party HP promptly after Eden's Gravity lands.",
          },
          uncertain: "Exact Normal damage formula for Eden's Gravity (percentage-based vs. flat magic damage) is unverified.",
        },
        {
          id: 'eternal-breath',
          name: 'Eternal Breath / Primeval Stasis',
          tell: 'After both Guardians die, Primeval Stasis triggers a scripted cinematic into Eternal Breath.',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: true,
          action: 'Wait through the scripted Primeval Stasis sequence and top off the party after Eternal Breath before Phase 3 resumes.',
          roles: {
            healer: 'Restore party HP once control returns after the heavy Eternal Breath transition damage.',
          },
          details: [
            'Primeval Stasis is a scripted transition with no player dodge or timing action; Eden Prime becomes targetable again after Eternal Breath.',
          ],
        },
      ],
      phases: [
        {
          id: 'phase-1',
          name: 'Phase 1 — Opening Mechanics',
          order: 'variable',
          sequence: [
            { mechanic: 'edens-gravity' },
            { mechanic: 'vice-and-virtue-puddles' },
            { mechanic: 'edens-flare' },
            { mechanic: 'vice-and-virtue-lasers' },
            { mechanic: 'spear-of-paradise' },
            { mechanic: 'pure-light' },
            { mechanic: 'delta-attack' },
            {
              mechanic: 'pure-beam-paradise-lost',
              note: 'Dimensional Shift spawns light orbs; Pure Beam and Paradise Lost overlap into Pure Light, and a later shift restores the arena.',
            },
            { note: 'Exact cast timestamps are omitted because Cactbot timeline offsets are artificial.' },
          ],
        },
        {
          id: 'phase-2',
          name: 'Phase 2 — Guardians of Paradise (Adds)',
          order: 'fixed',
          sequence: [
            { mechanic: 'paradisal-dive', note: 'Fragor Maximus transitions the arena into space before both Guardians land.' },
            { mechanic: 'guardians-of-paradise', note: 'Defeat both Guardians before Unto Dust wipes the raid.' },
            { mechanic: 'eternal-breath', note: 'Primeval Stasis transitions into Eternal Breath before Phase 3.' },
          ],
        },
        {
          id: 'phase-3',
          name: 'Phase 3 — Post-Eternal Breath Loop',
          order: 'variable',
          sequence: [
            {
              note: 'Eden Prime returns and repeats mechanics in combinations until defeated; exact late-repeat order and variation remain unverified.',
            },
            { mechanic: 'pure-beam-paradise-lost' },
            { mechanic: 'pure-light' },
            { mechanic: 'delta-attack' },
            { mechanic: 'vice-and-virtue-puddles' },
            { mechanic: 'vice-and-virtue-lasers' },
            { mechanic: 'edens-flare' },
            { mechanic: 'spear-of-paradise' },
            { mechanic: 'edens-gravity' },
          ],
        },
      ],
    },
  ],
  sources: edensGateResurrectionMoveset.sources,
  validation: {
    status: 'approved', reviewedBy: 'Ranniery',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: '2026-12-06',
    notes:
      "Moveset inventory independently audited by Astri before cards (2026-12-06). No synced current-patch gameplay or direct combat log inspection performed; exact timings, Eden's Gravity damage formula, Pure Beam targeting rule, status details, and late-repeat loop order remain unverified.",
  },
};

// All positions, radii, and step durations are schematic representations rather than measured footage.
const baseStart = staging(FULL_PARTY);

const guardiansOfParadise: DiagramDef = {
  arena,
  steps: [
    { caption: 'Guardians of Paradise spawn; Unto Dust timer begins', duration: 1900 },
    { caption: 'Tanks face Mana Slice north; party burns adds from south', duration: 2400 },
    { caption: 'Heal Mana Burst and finish both adds before Unto Dust', duration: 2200 },
  ],
  entities: [
    { kind: 'add', id: 'g1', pos: [-16, -4], label: 'Guardian', size: 3.8 },
    { kind: 'add', id: 'g2', pos: [16, -4], label: 'Guardian', size: 3.8 },
    ...players(FULL_PARTY, {
      t1: [[-28, -22], [-18, -20], [-18, -20]],
      t2: [[28, -22], [18, -20], [18, -20]],
      h1: [[-24, 24], [-10, 22], [-10, 22]],
      h2: [[24, 24], [10, 22], [10, 22]],
      d1: [[-34, 10], [-20, 12], [-20, 12]],
      d2: [[34, 10], [-6, 12], [-6, 12]],
      d3: [[-14, 34], [6, 12], [6, 12]],
      d4: [[14, 34], [20, 12], [20, 12]],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'g1', r: 7, tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: 'g2', r: 7, tone: 'warn', steps: [0, 0] },
    { kind: 'cone', at: 'g1', dir: 0, angle: 75, r: 26, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'cone', at: 'g2', dir: 0, angle: 75, r: 26, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 1, steps: [0, 1] },
    { kind: 'marker', marker: 'tankbuster', on: 't2', resolve: 1, steps: [0, 1] },
    { kind: 'raidwide', tone: 'danger', resolve: 2, steps: [2, 2] },
  ],
  keyStep: 1,
  alt: 'Two Guardians of Paradise spawn in Phase 2. Each tank picks up one add and points Mana Slice away from the party, healers cover Mana Burst, and everyone defeats both adds before Unto Dust wipes the raid.',
  note: 'Add spacing and Mana Slice cone angle illustrative; Normal allows stacking adds.',
};

const pureLight: DiagramDef = {
  arena,
  steps: [
    { caption: 'Pure Light: Eden Prime jumps to a random corner', duration: 1900 },
    { caption: 'Sprint behind the boss without touching the electric wall', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [-22, -22], facing: 135 },
    ...players(FULL_PARTY, {
      t1: [baseStart.t1!, [-32, -32]],
      t2: [baseStart.t2!, [-26, -38]],
      h1: [baseStart.h1!, [-38, -26]],
      h2: [baseStart.h2!, [-41, -34]],
      d1: [baseStart.d1!, [-34, -41]],
      d2: [baseStart.d2!, [-20, -41]],
      d3: [baseStart.d3!, [-41, -20]],
      d4: [baseStart.d4!, [-41, -41]],
    }),
  ],
  effects: [
    { kind: 'half', at: 'boss', dir: 135, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [0, 0], to: [-31, -31], steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'Eden Prime teleports to a random corner and casts Pure Light across almost the entire arena. Everyone sprints behind the boss into the safe corner while staying clear of the lethal electric perimeter wall.',
  note: 'NW corner shown; Eden Prime can teleport to any corner.',
};

const deltaAttack: DiagramDef = {
  arena,
  steps: [
    { caption: 'Delta Attack: center circle, cross lines and spreads', duration: 1900 },
    { caption: 'Spread into the four outer corners away from the walls', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [baseStart.t1!, [-37, -21]],
      t2: [baseStart.t2!, [37, -21]],
      h1: [baseStart.h1!, [-37, 21]],
      h2: [baseStart.h2!, [37, 21]],
      d1: [baseStart.d1!, [-20, -37]],
      d2: [baseStart.d2!, [20, -37]],
      d3: [baseStart.d3!, [-20, 37]],
      d4: [baseStart.d4!, [20, 37]],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'boss', r: 17, tone: 'ice', resolve: 1, steps: [0, 1] },
    { kind: 'line', from: [0, -50], dir: 180, width: 14, length: 100, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'line', from: [-50, 0], dir: 90, width: 14, length: 100, tone: 'warn', resolve: 1, steps: [0, 1] },
    ...FULL_PARTY.map(
      (m): Effect => ({ kind: 'marker', marker: 'spread', on: m.id, r: 8, resolve: 1, steps: [0, 1] }),
    ),
  ],
  keyStep: 1,
  alt: "Delta Attack combines a center Eden's Blizzard III circle, cardinal Eden's Thunder III cross lines, and Eden's Fire III spread markers on all eight players. Move into the four outer corners and spread apart without touching the electric wall.",
  note: 'AoE widths and corner pairings illustrative.',
};

const beamOrbs: Entity[] = (
  [
    [0, -44],
    [40, -40],
    [44, 0],
    [40, 40],
    [0, 44],
    [-40, 40],
    [-44, 0],
    [-40, -40],
  ] as Vec[]
).map((pos, i) => ({
  kind: 'add',
  id: `orb${i + 1}`,
  pos,
  size: 2.6,
  steps: [0, 1],
}));

const pureBeamParadiseLost: DiagramDef = {
  arena,
  steps: [
    { caption: 'Dimensional Shift hits the party and spawns light orbs', duration: 1900 },
    { caption: 'Dodge Pure Beam orb lines and Paradise Lost circles', duration: 2300 },
    { caption: 'Finish dodging and shelter behind Eden Prime for Pure Light', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [[0, 0], [0, 0], [22, -22]], facing: [0, 0, 225] },
    ...beamOrbs,
    ...players(FULL_PARTY, {
      t1: [baseStart.t1!, [-12, -26], [32, -32]],
      t2: [baseStart.t2!, [12, -26], [26, -38]],
      h1: [baseStart.h1!, [26, -12], [38, -26]],
      h2: [baseStart.h2!, [-28, 12], [41, -34]],
      d1: [baseStart.d1!, [12, 26], [34, -41]],
      d2: [baseStart.d2!, [-14, -36], [20, -41]],
      d3: [baseStart.d3!, [14, -36], [41, -20]],
      d4: [baseStart.d4!, [14, 36], [41, -41]],
    }),
  ],
  effects: [
    { kind: 'raidwide', tone: 'danger', resolve: 0, steps: [0, 0] },
    { kind: 'line', from: 'orb1', dir: 180, width: 7, length: 90, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'line', from: 'orb7', dir: 90, width: 7, length: 90, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'line', from: 'orb8', dir: 135, width: 7, length: 115, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'line', from: 'orb2', dir: 225, width: 7, length: 115, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: [-26, -10], r: 7, tone: 'fire', resolve: 1, steps: [1, 1] },
    { kind: 'circle', at: [26, 10], r: 7, tone: 'fire', resolve: 1, steps: [1, 1] },
    { kind: 'circle', at: [-12, 26], r: 7, tone: 'fire', resolve: 1, steps: [1, 1] },
    { kind: 'circle', at: [-16, 16], r: 7, tone: 'fire', resolve: 2, steps: [2, 2] },
    { kind: 'circle', at: [16, 20], r: 7, tone: 'fire', resolve: 2, steps: [2, 2] },
    { kind: 'half', at: 'boss', dir: 225, tone: 'danger', resolve: 2, steps: [2, 2] },
  ],
  keyStep: 1,
  alt: 'Dimensional Shift deals raidwide damage and summons light orbs around the arena. Dodge the Pure Beam orb lasers and repeated Paradise Lost ground circles, then shelter behind Eden Prime when it jumps to a corner for Pure Light.',
  note: 'Orb beam angles and Paradise Lost circle placement illustrative.',
};

const flareOut = ring(8, 22, 0);
const flareIn = ring(8, 8.5, 0);
const edensFlare: DiagramDef = {
  arena,
  steps: [
    { caption: "Eden's Flare: arena-wide donut telegraphs outside boss", duration: 1800 },
    { caption: "Stack inside Eden Prime's hitbox to stay safe", duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(
      FULL_PARTY,
      Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [flareOut[i]!, flareIn[i]!]])),
    ),
  ],
  effects: [{ kind: 'donut', at: 'boss', inner: 14, outer: 75, tone: 'danger', resolve: 1, steps: [0, 1] }],
  keyStep: 1,
  alt: "Eden's Flare covers the outer platform in a massive donut AoE. Move directly inside Eden Prime's hitbox to stay safe.",
  note: 'Safe hitbox radius illustrative.',
};

const vicePuddleSpots: Vec[] = [
  [-34, -24],
  [34, -24],
  [-34, 24],
  [34, 24],
];
const viceAndVirtuePuddles: DiagramDef = {
  arena,
  steps: [
    { caption: 'Vice and Virtue (Apathy): four players get puddle markers', duration: 1900 },
    { caption: 'Marked players drop puddles near the outer edges', duration: 2200 },
    { caption: 'Step out immediately to avoid damage and Leaden', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [baseStart.t1!, [0, -14], [0, -14]],
      t2: [baseStart.t2!, [12, -12], [12, -12]],
      h1: [baseStart.h1!, [-10, 14], [-10, 14]],
      h2: [baseStart.h2!, [10, 14], [10, 14]],
      d1: [baseStart.d1!, vicePuddleSpots[0]!, [-18, -10]],
      d2: [baseStart.d2!, vicePuddleSpots[1]!, [18, -10]],
      d3: [baseStart.d3!, vicePuddleSpots[2]!, [-18, 12]],
      d4: [baseStart.d4!, vicePuddleSpots[3]!, [18, 12]],
    }),
  ],
  effects: [
    ...(['d1', 'd2', 'd3', 'd4'] as const).map(
      (id): Effect => ({ kind: 'marker', marker: 'spread', on: id, r: 9, resolve: 1, steps: [0, 1] }),
    ),
    ...vicePuddleSpots.map(
      (at): Effect => ({ kind: 'puddle', at, r: 9, tone: 'poison', steps: [1, 2] }),
    ),
  ],
  keyStep: 2,
  alt: 'Vice and Virtue marks four players with expanding circles that drop persistent dark puddles. Marked players carry them toward the outer edges without touching the electric wall, then step out immediately to avoid damage and Leaden.',
  note: 'Four DPS shown as marked targets; puddle radii illustrative.',
};

const viceAndVirtueLasers: DiagramDef = {
  arena,
  steps: [
    { caption: 'Vice and Virtue (Vanity): both tanks are tethered', duration: 1900 },
    { caption: 'Tanks aim wide lasers apart and away from the party', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [baseStart.t1!, [-24, -24]],
      t2: [baseStart.t2!, [24, -24]],
      h1: [baseStart.h1!, [-14, 18]],
      h2: [baseStart.h2!, [14, 18]],
      d1: [baseStart.d1!, [-24, 26]],
      d2: [baseStart.d2!, [-8, 28]],
      d3: [baseStart.d3!, [8, 28]],
      d4: [baseStart.d4!, [24, 26]],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'boss', to: 't1', tone: 'danger', steps: [0, 1] },
    { kind: 'tether', from: 'boss', to: 't2', tone: 'danger', steps: [0, 1] },
    { kind: 'line', from: 'boss', dir: 't1', width: 10, length: 72, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'line', from: 'boss', dir: 't2', width: 10, length: 72, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 1, steps: [0, 1] },
    { kind: 'marker', marker: 'tankbuster', on: 't2', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [0, -13], to: [-21, -21], steps: [0, 1] },
    { kind: 'arrow', from: [16, 6], to: [22, -20], steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'Vice and Virtue tethers both tanks and fires wide linear lasers toward each of them. Tanks separate on opposite front flanks and mitigate, while everyone else stays out of both beam paths.',
  note: 'Laser width and tank angles illustrative.',
};

const paradisalDive: DiagramDef = {
  arena,
  steps: [
    { caption: 'Fragor Maximus shifts to space; two proximity markers drop', duration: 1900 },
    { caption: 'Move toward the edges clear of the electric wall', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -18], facing: 180, steps: [0, 0] },
    { kind: 'add', id: 'g1', pos: [-14, 0], label: 'Guardian', size: 3.6, steps: [1, 1] },
    { kind: 'add', id: 'g2', pos: [14, 0], label: 'Guardian', size: 3.6, steps: [1, 1] },
    ...players(FULL_PARTY, {
      t1: [baseStart.t1!, [-28, -36]],
      t2: [baseStart.t2!, [28, -36]],
      h1: [baseStart.h1!, [-10, 36]],
      h2: [baseStart.h2!, [10, 36]],
      d1: [baseStart.d1!, [-34, 34]],
      d2: [baseStart.d2!, [34, 34]],
      d3: [baseStart.d3!, [-10, -38]],
      d4: [baseStart.d4!, [10, -38]],
    }),
  ],
  effects: [
    { kind: 'raidwide', tone: 'danger', resolve: 0, steps: [0, 0] },
    { kind: 'circle', at: [-14, 0], r: 22, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: [-14, 0], r: 10, tone: 'fire', resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: [14, 0], r: 22, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: [14, 0], r: 10, tone: 'fire', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [0, 14], to: [0, 34], steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'Fragor Maximus deals heavy raidwide damage and transitions the arena into space, followed by two Paradisal Dive proximity markers near the center. Move toward the outer edges without touching the electric wall as both Guardians of Paradise land.',
  note: 'Proximity falloff radii illustrative.',
};

const spearOfParadise = tankbuster({
  arena,
  caption: 'Spear of Paradise + Heavensunder: mitigate both hits',
  alt: 'Eden Prime strikes the main tank with Spear of Paradise followed by Heavensunder. The main tank keeps mitigation active across both hits while healers restore them.',
});

const edensGravity = raidwide({
  arena,
  caption: "Eden's Gravity: group up for raidwide healing",
  alt: "Eden's Gravity deals unavoidable raidwide magical damage to the whole party. Stay grouped for mitigation and AoE healing.",
});

const eternalBreath = raidwide({
  arena,
  caption: 'Eternal Breath: heavy transition raidwide after adds',
  alt: 'After both Guardians of Paradise are defeated, Primeval Stasis transitions into the scripted Eternal Breath raidwide. Group up so healers can restore the party for Phase 3.',
});

export const edensGateResurrection: Guide = withVisuals(guide, {
  'guardians-of-paradise': guardiansOfParadise,
  'pure-light': pureLight,
  'delta-attack': deltaAttack,
  'pure-beam-paradise-lost': pureBeamParadiseLost,
  'edens-flare': edensFlare,
  'vice-and-virtue-puddles': viceAndVirtuePuddles,
  'vice-and-virtue-lasers': viceAndVirtueLasers,
  'paradisal-dive': paradisalDive,
  'spear-of-paradise': spearOfParadise,
  'edens-gravity': edensGravity,
  'eternal-breath': eternalBreath,
});
