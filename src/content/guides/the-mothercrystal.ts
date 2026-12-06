import { polar } from '../../diagram/geometry';
import {
  addsAppear,
  cluster,
  frontalCone,
  FULL_PARTY,
  inOrOut,
  players,
  raidwide,
  ring,
  sharedBuster,
  staging,
} from '../../diagram/templates';
import type { ArenaDef, Effect, Vec } from '../../diagram/types';
import { theMothercrystalMoveset as inventory } from '../movesets/the-mothercrystal';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const deadlyCircle: ArenaDef = { shape: 'circle', edge: 'deadly' };
const baseStaging = staging(FULL_PARTY);

function stackAt(center: Vec): Record<string, Vec> {
  const around = ring(7, 5, 0, center);
  return {
    h1: center,
    t1: around[0]!,
    t2: around[1]!,
    h2: around[2]!,
    d1: around[3]!,
    d2: around[4]!,
    d3: around[5]!,
    d4: around[6]!,
  };
}

const guide: Guide = {
  dutyId: inventory.dutyId,
  difficulty: 'normal',
  sources: inventory.sources,
  validation: {
    status: 'approved',
    reviewedBy: 'Ranniery',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: inventory.researchedOn,
    notes:
      'Normal-mode (Lv. 89, 8-player, Patch 6.0) guide built from Astri-audited moveset inventory using Cactbot Normal data, Console Games Wiki, and Lodestone duty metadata (no live combat log, video review, or in-game verification). Summary coverage is complete against the 29-entry inventory (1 Duty Support-only buff omitted). Detailed coverage is partial: exact add-phase push trigger, overhead Crystallize cue before Dawn Mantle markers, Lightwave/Echoes ID lane variants, Exodus ID variance, avoidable-AoE failure debuffs, and post-add hard enrage remain unverified in live play.',
  },
  encounters: [
    {
      id: 'hydaelyn',
      name: 'Hydaelyn',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Never touch the lethal outer arena edge. Read Dawn Mantle weapons with no orange floor markers: red chakrams (Anthelion) move inside her hitbox, green staff (Highest Holy) move out, blue sword and shield (Equinox) stand at intercardinals outside melee range. In the add phase, destroy all six Crystals of Light before Conviction hits 100 while stepping to the edges away from Hydaelyn’s Ray and handling Echo stacks/spreads, then mitigate Exodus. In the final phase, dodge Dawn Mantle before resolving stored Crystallize Stone stacks or Ice spreads, avoid Parhelic Circle center and line tips, step into cleared Subparhelion wave 1 lanes, and stay stacked through all five Echoes hits before dodging staggered Lightwaves.',
      mechanics: [
        {
          id: 'arena-edge',
          name: 'Outer Arena Edge',
          categories: ['arena'],
          severity: 'lethal',
          summary: true,
          tell: 'The circular arena is bordered by a lethal outer rim.',
          action: 'Stay inside the arena floor; never step into the outer edge while dodging mechanics.',
          consequence: 'Touching the outer edge instantly kills the player (and resets Duty Support even with Willful stacks).',
        },
        {
          id: 'crystals-of-light',
          name: 'Crystals of Light & Conviction (Add Phase)',
          categories: ['adds', 'enrage', 'raidwide'],
          severity: 'lethal',
          summary: true,
          tell: 'Hydaelyn becomes untargetable ("Crystals of Light, to me!") and moves the party to a rainbow disc with six Crystals of Light and a Conviction gauge.',
          action: 'Destroy all six Crystals of Light before Conviction reaches 100 while dodging Echo of Hydaelyn casts, then mitigate Exodus.',
          consequence: 'Letting Conviction reach 100 before all six crystals fall wipes the party; Exodus deals heavy raid-wide damage when the phase ends.',
          roles: {
            tank: 'Help burn Crystals of Light and mitigate Exodus at the end of the phase.',
            healer: 'Keep the party topped through Echo mechanics and prepare heavy mitigation and healing for Exodus.',
            dps: 'Focus and destroy all six Crystals of Light before Conviction reaches 100.',
          },
          details: [
            'Untargetable Echo of Hydaelyn adds outside the disc cast Hydaelyn’s Ray, Crystalline Stone III (stack), and Crystalline Blizzard III (spread) while you fight the crystals.',
            'Exodus has no cast bar; after it hits, the party returns to the original circular arena for the final phase.',
          ],
          uncertain: 'Exact HP or timed push trigger into the add phase is unconfirmed (Cactbot notes a possible 70% or timed push).',
        },
        {
          id: 'dawn-mantle-anthelion',
          name: 'Dawn Mantle: Red Chakrams (Anthelion)',
          categories: ['donut'],
          severity: 'high',
          summary: true,
          tell: 'Dawn Mantle switches Hydaelyn to Dancer Chakrams with a red icon and no orange floor marker.',
          action: 'Move inside Hydaelyn’s hitbox to dodge the large Anthelion donut AoE.',
          consequence: 'Standing outside her hitbox takes heavy damage.',
          details: [
            'Dawn Mantle changes Hydaelyn’s weapon between red Chakrams (donut — in), green Staff (circle — out), and blue Sword & Shield (cardinal cross — intercardinals) without orange ground telegraphs.',
            'In Phase 1 and after the final-phase Chakrams stance, Anthelion is followed by Mousa’s Scorn (shared tankbuster).',
          ],
        },
        {
          id: 'dawn-mantle-highest-holy',
          name: 'Dawn Mantle: Green Staff (Highest Holy)',
          categories: ['aoe'],
          severity: 'high',
          summary: true,
          tell: 'Dawn Mantle switches Hydaelyn to a White Mage Staff with a green icon and no orange floor marker.',
          action: 'Move away from Hydaelyn to dodge the large point-blank Highest Holy circle AoE.',
          consequence: 'Staying close to Hydaelyn takes heavy damage.',
          details: [
            'Stay clear of the lethal outer wall when moving out.',
            'Followed by Magos’s Radiance (raid-wide AoE) in Phase 1.',
          ],
        },
        {
          id: 'dawn-mantle-equinox',
          name: 'Dawn Mantle: Blue Sword & Shield (Equinox)',
          categories: ['line', 'aoe'],
          severity: 'high',
          summary: true,
          tell: 'Dawn Mantle switches Hydaelyn to a Paladin Sword & Shield with a blue icon and no orange floor marker.',
          action: 'Stand at an intercardinal (NE, SE, SW, or NW) outside melee range to avoid the cardinal plus-shaped Equinox AoE.',
          consequence: 'Standing on cardinal lanes or inside melee range takes heavy damage.',
          details: [
            'Equinox always cuts along the four cardinal directions at the width of Hydaelyn’s hitbox.',
            'Followed by Heros’s Sundering (frontal cone tankbuster) in Phase 1 and the final phase.',
          ],
        },
        {
          id: 'crystallize-stone',
          name: 'Crystallize: Stone (Party Stack)',
          categories: ['stack'],
          severity: 'high',
          summary: true,
          tell: 'Crystallize stores Stone; a single party stack marker (Crystalline Stone III) appears during Dawn Mantle (or directly from Echo of Hydaelyn in the add phase).',
          action: 'In the final phase, dodge the Dawn Mantle weapon AoE first, then immediately stack together to share Crystalline Stone III.',
          consequence: 'Stacking too early gets you hit by Dawn Mantle; failing to share the stack deals heavy damage to the target.',
          roles: {
            healer: 'Heal the party promptly after Crystalline Stone III resolves.',
          },
          details: [
            'Normal mode has only two Crystallize variants: Stone (single party stack, Crystalline Stone III) and Ice (spread circles, Crystalline Blizzard III).',
            'In the add phase, Echo of Hydaelyn casts Crystalline Stone III without Dawn Mantle; in the final phase, Hydaelyn casts Crystallize before Dawn Mantle and resolves the stack shortly after the stance AoE.',
          ],
          uncertain: 'Exact visual cue on Hydaelyn during the Crystallize cast prior to markers appearing during Dawn Mantle is unverified.',
        },
        {
          id: 'crystallize-blizzard',
          name: 'Crystallize: Ice (Spread)',
          categories: ['spread'],
          severity: 'high',
          summary: true,
          tell: 'Crystallize stores Ice; circular AoE spread markers (Crystalline Blizzard III) appear on players during Dawn Mantle (or directly from Echo of Hydaelyn in the add phase).',
          action: 'In the final phase, dodge the Dawn Mantle weapon AoE first, then spread out so Crystalline Blizzard III circles do not overlap.',
          consequence: 'Overlapping spread circles deal stacked damage to nearby players.',
          details: [
            'Wait for the Dawn Mantle hit to finish before fanning out (for example, move inside for red Chakrams first, then spread).',
            'Keep clear of the lethal outer arena edge while spreading.',
          ],
        },
        {
          id: 'hydaelyns-ray',
          name: "Hydaelyn's Ray",
          categories: ['proximity', 'line'],
          severity: 'high',
          summary: true,
          tell: 'During the add phase, an untargetable Echo of Hydaelyn draws a bright pulsing orange line across the center of the disc.',
          action: 'Move near the outer edge perpendicular to the bright line to minimize proximity damage without touching the lethal wall.',
          consequence: 'Standing near the centerline takes heavy proximity damage.',
        },
        {
          id: 'parhelion-subparhelion',
          name: 'Parhelion & Subparhelion',
          categories: ['line'],
          severity: 'high',
          summary: true,
          tell: 'Hydaelyn shoots three sequential sets of chakrams outward (Parhelion) and immediately recalls them back through the center in the same order (Subparhelion).',
          action: 'Use the safe gaps during outward Parhelion, then stand beside the first Subparhelion return lines and step into their cleared lane once wave 1 fires.',
          consequence: 'Subparhelion’s three return waves cover the entire arena sequentially; failing to move into wave 1’s cleared space gets hit by wave 2 or 3.',
          details: [
            'Both Parhelion (Beacon outward waves 1–3) and Subparhelion (Beacon return waves 1–3) explode in the exact order their telegraphs appear.',
            'Stand next to—not inside—the first Subparhelion lines, then step into that space immediately after they detonate.',
          ],
        },
        {
          id: 'parhelic-circle',
          name: 'Parhelic Circle',
          categories: ['aoe', 'line'],
          severity: 'high',
          summary: true,
          tell: 'Hydaelyn draws a green snowflake-shaped pattern on the floor; Mystic Refulgence detonates Incandescence circles at the center and line endpoints.',
          action: 'Stay out of the center and line tips; stand in the safe spaces outside the shorter lines.',
          consequence: 'Standing in the center or at any line endpoint takes heavy Incandescence damage.',
          details: [
            'Followed by Magos’s Radiance (raid-wide AoE).',
          ],
        },
        {
          id: 'lightwave-echoes',
          name: 'Lightwave & Echoes',
          categories: ['line', 'stack'],
          severity: 'high',
          summary: true,
          tell: 'Four large waves of light spawn at the arena edges in two staggered pairs, followed immediately by the multi-hit Echoes stack marker.',
          action: 'Stay stacked through all five Echoes hits first, then move into a safe lane clear of the staggered lightwaves.',
          consequence: 'Breaking the Echoes stack early risks killing the stack target; standing in a lightwave deals heavy damage.',
          roles: {
            tank: 'After Echoes finishes, pull Hydaelyn toward a safe area unaffected by the waves.',
            healer: 'Keep AoE healing rolling across all five consecutive Echoes stack hits.',
          },
          details: [
            'There is ample time after all five Echoes hits finish to dodge the approaching waves.',
            'After Radiant Halo, Hydaelyn loops Lightwave -> Echoes -> Crystallize + Dawn Mantle (random stance) until defeated.',
          ],
          uncertain: 'Whether the three Cactbot Lightwave IDs (6693/6694/6695) or Echoes IDs (65B5/65B6/65B7) encode distinct wave directions or patterns is unverified.',
        },
        {
          id: 'mousas-scorn',
          name: "Mousa's Scorn",
          categories: ['tankbuster', 'stack'],
          severity: 'high',
          summary: true,
          tell: "Cast bar for Mousa's Scorn after Anthelion in Dancer (Chakrams) stance.",
          action: 'Both tanks stack together and mitigate to share the tankbuster; non-tanks stay away.',
          consequence: 'Taking the tankbuster alone deals severe damage to one tank; clipping non-tanks risks deaths.',
          roles: {
            tank: "Stack with the other tank and mitigate Mousa's Scorn.",
            healer: 'Top up both tanks after the shared hit.',
          },
        },
        {
          id: 'heross-sundering',
          name: "Heros's Sundering",
          categories: ['tankbuster', 'cone', 'cleave'],
          severity: 'high',
          summary: true,
          tell: "Cast bar for Heros's Sundering after Equinox in Paladin (Sword & Shield) stance.",
          action: 'Main tank mitigates and aims the cone away from the party; everyone else stays out of the front.',
          consequence: 'Standing in front with the main tank cleaves and heavily damages non-tanks.',
          roles: {
            tank: "Mitigate Heros's Sundering and keep Hydaelyn faced away from allies.",
            healer: 'Stay clear of the front cone and heal the main tank after the cleave.',
          },
        },
        {
          id: 'raidwides',
          name: "Heros's Radiance / Magos's Radiance / Radiant Halo",
          categories: ['raidwide'],
          severity: 'moderate',
          summary: true,
          tell: "Cast bars for Heros's Radiance (Phase 1 opener), Magos's Radiance (Staff stance / after Parhelic Circle), or Radiant Halo (before Lightwave loop).",
          action: 'Mitigate unavoidable raid-wide damage and stay grouped for AoE healing.',
          roles: {
            tank: 'Apply party mitigation such as Reprisal or raid shields.',
            healer: 'Shield and recover the party after each raid-wide hit.',
          },
        },
      ],
      phases: [
        {
          id: 'phase-1',
          name: 'Phase 1: Weapon Stances',
          order: 'variable',
          sequence: [
            { mechanic: 'arena-edge', note: 'Active throughout the encounter.' },
            { mechanic: 'raidwides', note: "Opens with Heros's Radiance." },
            { mechanic: 'dawn-mantle-anthelion', note: 'Red chakrams -> donut (in).' },
            { mechanic: 'mousas-scorn', note: 'Follows Anthelion.' },
            { mechanic: 'dawn-mantle-highest-holy', note: 'Green staff -> circle (out).' },
            { mechanic: 'raidwides', note: "Magos's Radiance follows Highest Holy." },
            { mechanic: 'dawn-mantle-equinox', note: 'Blue sword & shield -> cardinal cross (intercardinals).' },
            { mechanic: 'heross-sundering', note: 'Follows Equinox.' },
            { note: "Hydaelyn branches between Anthelion + Mousa's Scorn or Highest Holy + Magos's Radiance, then Equinox before the add phase." },
          ],
        },
        {
          id: 'add-phase',
          name: 'Add Phase: Crystals of Light',
          trigger: 'Untargetable transition ("Crystals of Light, to me!")',
          order: 'fixed',
          sequence: [
            { mechanic: 'crystals-of-light', note: 'Destroy all 6 Crystals of Light before Conviction hits 100.' },
            { mechanic: 'hydaelyns-ray', note: 'Echo of Hydaelyn fires central proximity lines during adds.' },
            { mechanic: 'crystallize-stone', note: 'Echo casts Crystalline Stone III (party stack) without Dawn Mantle.' },
            { mechanic: 'crystallize-blizzard', note: 'Echo casts Crystalline Blizzard III (spread) without Dawn Mantle.' },
            { note: 'Ends with Exodus (heavy uncasted raidwide) and returns to the original arena.' },
          ],
        },
        {
          id: 'final-phase',
          name: 'Final Phase: Crystallize, Parhelion & Lightwave Loop',
          trigger: 'After Exodus',
          order: 'variable',
          sequence: [
            { mechanic: 'crystallize-stone', note: 'Hydaelyn stores Stone stack or Ice spread before Dawn Mantle; dodge Dawn Mantle first.' },
            { mechanic: 'crystallize-blizzard', note: 'Both Normal Crystallize variants pair with Dawn Mantle stances.' },
            { mechanic: 'parhelic-circle', note: "Branch A (or second): avoid center and line tips, then Magos's Radiance." },
            { mechanic: 'parhelion-subparhelion', note: "Branch B (or second, after Mousa's Scorn): outward waves then step into Subparhelion wave 1." },
            { mechanic: 'dawn-mantle-equinox', note: 'Branches converge on Crystallize + Dawn Mantle (Equinox).' },
            { mechanic: 'heross-sundering' },
            { mechanic: 'raidwides', note: 'Radiant Halo precedes the Lightwave loop.' },
            { mechanic: 'lightwave-echoes', note: 'Loops Lightwave -> 5-hit Echoes -> Crystallize + Dawn Mantle (random stance) until defeat.' },
          ],
        },
      ],
    },
  ],
};

const crystalSpots = ring(6, 28, 30);
const parhelicTips = [0, 120, 240] as const;

export const theMothercrystal = withVisuals(guide, {
  'arena-edge': {
    arena: deadlyCircle,
    steps: [{ caption: 'Outer arena edge kills instantly — stay inside' }],
    entities: [boss([0, 0], 0), ...players(FULL_PARTY, baseStaging)],
    effects: [
      { kind: 'circle', at: [0, 0], r: 42, tone: 'safe' },
      { kind: 'donut', at: [0, 0], inner: 45, outer: 50, tone: 'fire', resolve: 0 },
    ],
    alt: 'All eight players fight inside the circular arena and stay clear of the lethal outer rim.',
  },

  'crystals-of-light': addsAppear({
    arena: deadlyCircle,
    bossAt: null,
    adds: [
      ...crystalSpots.map((pos, i) => ({ id: `c${i + 1}`, pos, label: `C${i + 1}` })),
      { id: 'echo', pos: [0, -44], label: 'Echo' },
    ],
    moves: {
      t1: polar(30, 20),
      d1: polar(84, 20),
      d2: polar(96, 20),
      h1: polar(150, 20),
      d3: polar(210, 20),
      h2: polar(264, 20),
      d4: polar(276, 20),
      t2: polar(330, 20),
    },
    captions: ['6 Crystals of Light spawn on the disc', 'Burn all 6 before Conviction hits 100'],
    alt: 'Six Crystals of Light spawn around the add-phase disc while Echo of Hydaelyn casts from outside. All eight players split to destroy the six crystals before Conviction reaches 100.',
    note: 'Crystal positions and Echo placement are illustrative; mitigate Exodus when the phase ends.',
  }),

  'dawn-mantle-anthelion': inOrOut({
    arena: deadlyCircle,
    shape: 'donut',
    r: 13,
    captions: ['Dawn Mantle: red chakrams (Anthelion donut)', "Stand inside Hydaelyn's hitbox"],
    alt: 'Hydaelyn switches to red Dancer Chakrams for Anthelion. All eight players move inside her hitbox to avoid the donut AoE.',
    note: 'No orange ground marker appears in game; read red chakrams.',
  }),

  'dawn-mantle-highest-holy': inOrOut({
    arena: deadlyCircle,
    shape: 'circle',
    r: 24,
    captions: ['Dawn Mantle: green staff (Highest Holy circle)', 'Move away from Hydaelyn'],
    alt: 'Hydaelyn switches to a green White Mage Staff for Highest Holy. All eight players move out away from her while staying inside the lethal wall.',
    note: 'No orange ground marker appears in game; read green staff.',
  }),

  'dawn-mantle-equinox': trialSequence({
    arena: deadlyCircle,
    captions: ['Dawn Mantle: blue sword & shield (Equinox)', 'Stand at intercardinals outside melee range'],
    alt: 'Hydaelyn switches to a blue Paladin Sword and Shield for Equinox. All eight players move into the four intercardinal quadrants outside melee range to avoid the cardinal cross.',
    frames: [
      baseStaging,
      {
        t1: [-20, -22],
        d1: [-29, -18],
        t2: [20, -22],
        d2: [29, -18],
        h1: [-20, 22],
        d3: [-29, 18],
        h2: [20, 22],
        d4: [29, 18],
      },
    ],
    effects: [
      { kind: 'line', from: [0, -50], dir: 180, width: 18, length: 100, resolve: 1 },
      { kind: 'line', from: [-50, 0], dir: 90, width: 18, length: 100, resolve: 1 },
    ],
    note: 'No orange ground marker appears in game; cross width matches hitbox.',
  }),

  'crystallize-stone': trialSequence({
    arena: deadlyCircle,
    captions: [
      'Crystallize (Stone) stored; Dawn Mantle staff',
      'Dodge Dawn Mantle first (out of circle)',
      'Stack together for Crystalline Stone III',
    ],
    alt: 'Hydaelyn stores Crystallize Stone before Dawn Mantle. All eight players first move out to dodge the example green staff circle, then stack together on H1 for Crystalline Stone III.',
    frames: [wholeParty(ring(8, 12, 0)), wholeParty(ring(8, 32, 0)), stackAt([0, 30])],
    effects: [
      { kind: 'circle', at: 'boss', r: 22, resolve: 1, steps: [0, 1] },
      { kind: 'marker', marker: 'stack', on: 'h1', r: 8, resolve: 2, steps: [0, 2] },
    ],
    keyStep: 2,
    note: 'Example pairs Staff (out) with Stone stack. Any Dawn Mantle stance can pair; add-phase Echo skips Dawn Mantle.',
  }),

  'crystallize-blizzard': trialSequence({
    arena: deadlyCircle,
    captions: [
      'Crystallize (Ice) stored; Dawn Mantle chakrams',
      'Dodge Dawn Mantle first (inside hitbox)',
      'Spread out for Crystalline Blizzard III',
    ],
    alt: 'Hydaelyn stores Crystallize Ice before Dawn Mantle. All eight players first move inside her hitbox for the example red chakrams donut, then spread evenly around the arena for Crystalline Blizzard III.',
    frames: [wholeParty(ring(8, 22, 0)), wholeParty(ring(8, 9, 0)), wholeParty(ring(8, 35, 0))],
    effects: [
      { kind: 'donut', at: 'boss', inner: 13, outer: 60, resolve: 1, steps: [0, 1] },
      ...FULL_PARTY.map(
        ({ id }): Effect => ({ kind: 'marker', marker: 'spread', on: id, r: 8, resolve: 2, steps: [0, 2] }),
      ),
    ],
    keyStep: 2,
    note: 'Example pairs Chakrams (in) with Ice spread. Any Dawn Mantle stance can pair; add-phase Echo skips Dawn Mantle.',
  }),

  'hydaelyns-ray': trialSequence({
    arena: deadlyCircle,
    captions: ["Hydaelyn's Ray: bright orange line across center", 'Move near outer edge away from the line'],
    alt: "An untargetable Echo of Hydaelyn fires Hydaelyn's Ray across the center of the add-phase disc. All eight players move near the east and west edges away from the line while avoiding the lethal wall.",
    entities: [add('echo', 'Echo', [0, -44])],
    frames: [
      wholeParty(ring(8, 16, 22.5)),
      {
        t1: [-36, -15],
        h1: [-39, -5],
        d1: [-39, 5],
        d3: [-36, 15],
        t2: [36, -15],
        h2: [39, -5],
        d2: [39, 5],
        d4: [36, 15],
      },
    ],
    effects: [
      { kind: 'line', from: [0, -50], dir: 180, width: 34, length: 100, tone: 'danger', resolve: 1 },
      { kind: 'line', from: [0, -50], dir: 180, width: 12, length: 100, tone: 'fire', resolve: 1 },
      { kind: 'arrow', from: [-10, 0], to: [-30, 0], steps: [0, 1] },
      { kind: 'arrow', from: [10, 0], to: [30, 0], steps: [0, 1] },
    ],
    note: 'Line orientation and proximity falloff width are illustrative; stay inside the lethal edge.',
  }),

  'parhelion-subparhelion': trialSequence({
    arena: deadlyCircle,
    captions: [
      'Subparhelion: 3 return line waves in order',
      'Wait beside wave 1 as it fires through center',
      'Step into wave 1 lane to dodge waves 2 and 3',
    ],
    alt: 'Subparhelion recalls three sequential chakram line waves back through the center. All eight players wait beside wave 1 as it detonates, then step into wave 1’s cleared north-south lane to dodge waves 2 and 3.',
    frames: [
      baseStaging,
      {
        t1: polar(48, 32),
        t2: polar(64, 32),
        d1: polar(56, 38),
        d2: polar(72, 36),
        h1: polar(228, 32),
        h2: polar(244, 32),
        d3: polar(236, 38),
        d4: polar(252, 36),
      },
      {
        t1: [-4, -30],
        t2: [4, -30],
        d1: [-4, -38],
        d2: [4, -38],
        h1: [-4, 30],
        h2: [4, 30],
        d3: [-4, 38],
        d4: [4, 38],
      },
    ],
    effects: [
      { kind: 'line', from: [0, -50], dir: 180, width: 18, length: 100, tone: 'fire', resolve: 1, steps: [0, 1] },
      { kind: 'line', from: polar(240, 50), dir: 60, width: 18, length: 100, tone: 'danger', resolve: 2, steps: [0, 2] },
      { kind: 'line', from: polar(300, 50), dir: 120, width: 18, length: 100, tone: 'danger', resolve: 2, steps: [1, 2] },
      { kind: 'arrow', from: polar(52, 30), to: polar(10, 32), steps: [1, 2] },
      { kind: 'arrow', from: polar(232, 30), to: polar(190, 32), steps: [1, 2] },
    ],
    keyStep: 2,
    note: 'Line angles and widths are illustrative. Parhelion fires outward in 3 sets first, then Subparhelion returns in the same order.',
  }),

  'parhelic-circle': trialSequence({
    arena: deadlyCircle,
    captions: ['Parhelic Circle: green floor pattern appears', 'Avoid center and line tips; stand outside lines'],
    alt: 'Parhelic Circle spawns a geometric pattern whose center and line endpoints detonate as Incandescence circles. All eight players move into safe outer pockets away from the center and line tips.',
    entities: [
      boss([0, 0], 0),
      ...parhelicTips.map((deg, i) => add(`mr${i + 1}`, 'Tip', polar(deg, 34))),
    ],
    frames: [
      baseStaging,
      {
        t1: polar(54, 34),
        d1: polar(66, 34),
        t2: polar(60, 40),
        h1: polar(174, 34),
        d2: polar(186, 34),
        d3: polar(180, 40),
        h2: polar(294, 34),
        d4: polar(306, 34),
      },
    ],
    effects: [
      ...parhelicTips.map(
        (deg): Effect => ({ kind: 'line', from: [0, 0], dir: deg, width: 1.5, length: 34, tone: 'neutral', steps: [0, 0] }),
      ),
      { kind: 'circle', at: [0, 0], r: 16, resolve: 1 },
      ...parhelicTips.map((deg): Effect => ({ kind: 'circle', at: polar(deg, 34), r: 15, resolve: 1 })),
    ],
    note: 'Line count, angles, and blast radii are illustrative; avoid the center and every line endpoint.',
  }),

  'lightwave-echoes': trialSequence({
    arena: deadlyCircle,
    captions: [
      'Lightwave spawns staggered waves; Echoes stack',
      'Stay stacked through all 5 Echoes hits',
      'Move into a cleared lane as waves pass',
    ],
    alt: 'Lightwave spawns four staggered waves while Echoes marks H1 for a 5-hit party stack. All eight players stay stacked through all five Echoes hits, then cross into the cleared west lane as the second wave pair sweeps past.',
    frames: [baseStaging, stackAt([22, 10]), wholeParty(cluster(8, [-22, 8], 6))],
    effects: [
      { kind: 'line', from: [-32, -50], dir: 180, width: 16, length: 100, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [-10, -50], dir: 180, width: 16, length: 100, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [12, -50], dir: 180, width: 16, length: 100, resolve: 2, steps: [1, 2] },
      { kind: 'line', from: [32, -50], dir: 180, width: 16, length: 100, resolve: 2, steps: [1, 2] },
      { kind: 'marker', marker: 'stack', on: 'h1', r: 8, resolve: 1, steps: [0, 1] },
      { kind: 'arrow', from: [18, 10], to: [-16, 8], steps: [1, 2] },
    ],
    keyStep: 2,
    note: 'Wave lanes, widths, and starting edge are illustrative; finish all five Echoes hits before crossing.',
  }),

  'mousas-scorn': sharedBuster({
    arena: deadlyCircle,
    captions: ["Mousa's Scorn: shared tankbuster", 'Both tanks stack in front; others behind'],
    alt: "Both tanks stack in front of Hydaelyn and mitigate to share Mousa's Scorn while healers and DPS stay behind her.",
    note: 'Cone width is illustrative; keep non-tanks away from both tanks.',
  }),

  'heross-sundering': frontalCone({
    arena: deadlyCircle,
    tankbuster: true,
    captions: ["Heros's Sundering: cone tankbuster on T1", 'Everyone else stays out of the front'],
    alt: "Hydaelyn aims a frontal cone tankbuster at T1 for Heros's Sundering. Everyone else moves behind or beside her.",
  }),

  raidwides: raidwide({
    arena: deadlyCircle,
    caption: 'Mitigate and heal raidwide damage',
    alt: "All eight players stay grouped inside the arena for Heros's Radiance, Magos's Radiance, and Radiant Halo.",
  }),
});
