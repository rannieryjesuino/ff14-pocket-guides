import {
  FULL_PARTY,
  players,
  raidwide,
  ring,
  staging,
  tankbuster,
} from '../../diagram/templates';
import type { DiagramDef, Effect, Vec } from '../../diagram/types';
import { edensVerseRefulgenceMoveset } from '../movesets/edens-verse-refulgence';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const arena = { shape: 'circle' as const, edge: 'deadly' as const };
const baseStart = staging(FULL_PARTY);
const northHalf: Record<string, Vec> = {
  t1: [0, -15],
  t2: [-14, -16],
  h1: [14, -16],
  h2: [-22, -22],
  d1: [22, -22],
  d2: [-8, -26],
  d3: [8, -26],
  d4: [0, -33],
};
const southHalf: Record<string, Vec> = {
  t1: [0, 15],
  t2: [-14, 16],
  h1: [14, 16],
  h2: [-22, 22],
  d1: [22, 22],
  d2: [-8, 26],
  d3: [8, 26],
  d4: [0, 33],
};
const byRing = (steps: Vec[][]): Record<string, Vec[]> =>
  Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, steps.map((s) => s[i]!)]));

const guide: Guide = {
  dutyId: 'edens-verse-refulgence',
  difficulty: 'normal',
  encounters: [
    {
      id: 'shiva',
      name: 'Shiva',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Circular ice arena with lethal edge falloff. Read Redress forms (Light gaze and kicks; Frost Thin Ice and front/back cleaves), dodge delayed Mirror, Mirror echoes, defend the Mothercrystal across the split add phase, soak Normal Bright Hunger tower waves, and break the ice during Gaia’s finale before Endless Ice Age.',
      mechanics: [
        {
          id: 'shattered-world-intermission',
          name: 'Shattered World / Mothercrystal Adds & Skyfall',
          tell: 'Shattered World opens the split-platform defense around the Mothercrystal while elemental aether adds advance and the stop gauge tracks failure.',
          categories: ['adds', 'raidwide', 'enrage'],
          severity: 'lethal',
          summary: true,
          action:
            'Split to intercept and burn Water, Earthen, Electric, and Luminous Aether adds before they reach the Mothercrystal or fill the stop gauge; heal through repeat Heart Asunder raidwides and Skyfall.',
          consequence:
            'Letting adds reach the Mothercrystal or persist fills the stop gauge and causes Skyfall to wipe the raid.',
          roles: {
            tank: 'Pick up adds on both sides and interrupt/stun Stoneskin or Shock Spikes where applicable.',
            healer: 'Heal through repeating Heart Asunder raidwide hits from the Mothercrystal and prepare mitigation for Skyfall.',
            dps: 'Prioritize advancing Luminous and Water Aether adds before Rush reaches the crystal, and burn Earthen/Electric Aether quickly.',
          },
          details: [
            'Enemy add types in Normal include Water Aether, Earthen Aether (Stoneskin shield), Electric Aether (Shock Spikes), and Luminous Aether (Rush toward the Mothercrystal).',
            'Heart Asunder deals repeating raidwide damage from the Mothercrystal during the split-platform defense (not a proximity marker).',
            'Skyfall ends the intermission and restores the main arena if the stop gauge has not failed.',
          ],
          uncertain:
            'Exact Normal add spawn wave order, gauge fill rates, and interrupt/stun/dispel rules for Shock Spikes and Stoneskin remain unverified.',
        },
        {
          id: 'light-rampant-towers',
          name: 'Light Rampant / Bright Hunger & Path of Light',
          tell: 'Light Rampant hits the raid, followed by Bright Hunger tower waves (4×1, 2×2, 1×4) and marked Path of Light cones.',
          categories: ['raidwide', 'tower', 'cone'],
          severity: 'lethal',
          summary: true,
          action:
            'Heal Light Rampant, soak every Bright Hunger tower with the required headcount (4×1, then 2×2, then 1×4), and aim or evade marked Path of Light cones away from tower soakers.',
          consequence:
            'Missed or under-soaked towers deal punishing or lethal raid damage; overlapping Path of Light cones cleaves tower soakers.',
          roles: {
            healer: 'Top off the party after the Light Rampant raidwide and between Bright Hunger tower waves.',
          },
          details: [
            'Normal mode uses sequential 4×1-player, 2×2-player, and 1×4-player Bright Hunger soak towers alongside marked Path of Light cones—there are no Savage chains or Ilya setups.',
          ],
          uncertain: 'Exact Path of Light cone target count and cadence between tower waves remain unverified.',
        },
        {
          id: 'gaia-finale',
          name: 'Gaia Finale — Spell-in-Waiting & Endless Ice Age',
          tell: 'At low HP, Gaia intervenes with Spell-in-Waiting as a targetable ice encasement forms and Endless Ice Age begins.',
          categories: ['adds', 'enrage'],
          severity: 'lethal',
          summary: true,
          action: 'Focus all damage onto the ice encasement and break it before Endless Ice Age finishes casting.',
          consequence: 'Failing to break the ice in time lets Endless Ice Age wipe the raid.',
          roles: {
            dps: 'Save or dump burst onto the ice immediately once it becomes targetable.',
          },
          uncertain:
            'Exact HP trigger threshold, exact in-game target name of the breakable ice encasement, and whether any separate hard boss enrage exists outside Endless Ice Age and Skyfall remain unverified.',
        },
        {
          id: 'heavenly-strike',
          name: 'Heavenly Strike',
          tell: 'Knockback telegraph radiates outward from Shiva across the open ice platform.',
          categories: ['knockback', 'arena'],
          severity: 'lethal',
          summary: true,
          action: "Move close to the center origin or use knockback immunity (Arm's Length / Surecast) so you are not pushed off the open ice rim.",
          consequence: 'Being knocked off the unguarded ice arena edge causes instant death.',
        },
        {
          id: 'redress-light-frost',
          name: 'Redress — Shining Armor & Frost Armor (Thin Ice)',
          tell: 'Redress shifts Shiva into Light form (Shining Armor gaze) or Frost form (Frost Armor icy floor).',
          categories: ['gaze', 'debuff', 'arena'],
          severity: 'lethal',
          summary: true,
          action: 'Look away from Shiva for Shining Armor in Light form; in Frost form, aim short straight slides on Thin Ice away from the open edge and upcoming cleaves.',
          consequence: 'Looking at Shining Armor inflicts a gaze penalty; careless Thin Ice movement slides you into cleaves or off the arena edge to instant death.',
          details: [
            'Light Redress pairs Shining Armor with Axe Kick and Scythe Kick; Frost Redress pairs Frost Armor (Thin Ice) with Biting Frost and Driving Frost.',
          ],
          uncertain: 'Exact Normal Shining Armor gaze penalty debuff name and duration remain unverified.',
        },
        {
          id: 'axe-scythe-kick',
          name: 'Axe Kick & Scythe Kick',
          tell: 'In Light form, Shiva casts Axe Kick (point-blank AoE) or Scythe Kick (outer donut).',
          categories: ['aoe', 'donut'],
          severity: 'high',
          summary: true,
          action: 'Move out away from Shiva for Axe Kick; move directly inside Shiva’s hitbox for Scythe Kick.',
          consequence: 'Standing in the wrong zone deals heavy avoidable damage.',
        },
        {
          id: 'biting-driving-frost',
          name: 'Biting Frost & Driving Frost',
          tell: 'In Frost form, Shiva casts Biting Frost (wide front cleave) or Driving Frost (wide back cleave).',
          categories: ['cleave'],
          severity: 'high',
          summary: true,
          action: 'Move behind Shiva for Biting Frost, and move in front of Shiva for Driving Frost (watch Thin Ice slides).',
          consequence: 'Being caught in the cleaved half deals heavy avoidable damage.',
          roles: {
            tank: 'Hold Shiva facing steady so front and rear safe zones stay readable, then step across her hitbox for Biting Frost.',
          },
        },
        {
          id: 'mirror-mirror',
          name: 'Mirror, Mirror (Frost & Holy Reflections)',
          tell: 'Two frost mirrors or four holy mirrors spawn around the perimeter before Shiva casts a Frost cleave or Light kick.',
          categories: ['cleave', 'aoe', 'donut'],
          severity: 'high',
          summary: true,
          action: 'Read whether two frost or four holy mirrors spawned: dodge Shiva’s direct cast first, then move to the safe zone for the delayed Reflected Frost or Reflected Kick echoes.',
          consequence: 'Standing in a mirror’s delayed reflection deals heavy avoidable cleave or kick damage.',
          details: [
            'Two frost mirrors echo Shiva’s Biting Frost or Driving Frost after a delay; four holy mirrors echo Axe Kick or Scythe Kick.',
            'For Reflected Scythe Kick, move close to a mirror; for Reflected Axe Kick, return toward the center after dodging Shiva’s initial attack.',
          ],
          uncertain: 'Exact Normal mirror color/order combinations and exact echo delay timings remain unverified.',
        },
        {
          id: 'diamond-frost',
          name: 'Diamond Frost (Frigid Stone, Frigid Water, Icicle Impact & Frigid Eruption)',
          tell: 'Diamond Frost overlaps personal Frigid Stone spreads, Frigid Water proximity markers, Icicle Impact floor circles, and chasing Frigid Eruption AoEs.',
          categories: ['spread', 'proximity', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Spread Frigid Stone in safe central gaps, place/respect Frigid Water at an outer gap, dodge Icicle Impact circles, and kite chasing Frigid Eruption hits away from teammates.',
          consequence: 'Overlapping spreads, proximity hits, icicles, or chasing AoEs deals heavy stacked damage.',
          uncertain: 'Exact Icicle Impact spawn pattern and chasing Frigid Eruption hit count in Normal remain unverified.',
        },
        {
          id: 'holy',
          name: 'Holy (Light Orbs)',
          tell: 'Glowing light orbs spawn around the arena before Holy detonates them.',
          categories: ['aoe'],
          severity: 'high',
          summary: true,
          action: 'Check whether the Holy orbs are near the center or farther out, and move to the opposite safe space before they detonate.',
          consequence: 'Standing near detonating orbs deals heavy avoidable damage.',
          uncertain: 'Exact Normal Holy orb count and safe-zone spacing remain unverified.',
        },
        {
          id: 'twin-stillness-silence',
          name: 'Twin Stillness & Twin Silence',
          tell: 'Back-to-back Frost cleave cast in the second half: Twin Stillness (front then back) or Twin Silence (back then front).',
          categories: ['cleave'],
          severity: 'high',
          summary: true,
          action: 'For Twin Stillness, start behind Shiva then immediately cross in front; for Twin Silence, start in front then immediately cross behind.',
          consequence: 'Failing to cross after the first hit catches you in the immediate second half-arena cleave.',
        },
        {
          id: 'spiteful-embittered-dance',
          name: 'Spiteful Dance & Embittered Dance',
          tell: 'Late holy-form two-hit kick cast: Spiteful Dance (out then in) or Embittered Dance (in then out).',
          categories: ['aoe', 'donut'],
          severity: 'high',
          summary: true,
          action: 'For Spiteful Dance, move out first then immediately in; for Embittered Dance, move in first then immediately out.',
          consequence: 'Staying at the wrong range gets clipped by the immediate second kick AoE.',
        },
        {
          id: 'double-slap',
          name: 'Double Slap',
          tell: 'Heavy tankbuster cast bar targeting the main tank.',
          categories: ['tankbuster'],
          severity: 'moderate',
          summary: true,
          action: 'Main tank mitigates Double Slap while healers top them back up.',
          consequence: 'Unmitigated hits deal heavy tank damage.',
          roles: {
            tank: 'Use defensive cooldowns before Double Slap finishes.',
            healer: 'Shield or heal the main tank through the tankbuster.',
          },
          uncertain: 'Whether Double Slap applies a tank-swap debuff in Normal remains unverified.',
        },
        {
          id: 'absolute-zero',
          name: 'Absolute Zero',
          tell: 'Raidwide ice cast bar hitting the entire party.',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: true,
          action: 'Stay grouped for party mitigation and AoE healing.',
          roles: {
            healer: 'Mitigate and restore party HP after Absolute Zero lands.',
          },
        },
      ],
      phases: [
        {
          id: 'phase-1',
          name: 'Phase 1 — Opening Redress, Diamond Frost & Mirrors',
          order: 'variable',
          sequence: [
            { mechanic: 'absolute-zero' },
            { mechanic: 'redress-light-frost', note: 'Alternates Light form (Shining Armor) and Frost form (Frost Armor / Thin Ice).' },
            { mechanic: 'axe-scythe-kick' },
            { mechanic: 'biting-driving-frost' },
            { mechanic: 'double-slap' },
            { mechanic: 'diamond-frost' },
            { mechanic: 'heavenly-strike' },
            { mechanic: 'mirror-mirror' },
            { note: 'Exact cast timestamps are omitted because Cactbot timeline offsets are not verified timings.' },
          ],
        },
        {
          id: 'intermission',
          name: 'Intermission — Shattered World (Mothercrystal Defense)',
          order: 'fixed',
          sequence: [
            {
              mechanic: 'shattered-world-intermission',
              note: 'Split to stop Water, Earthen, Electric, and Luminous Aether adds while healing repeat Heart Asunder raidwides before Skyfall.',
            },
          ],
        },
        {
          id: 'phase-2',
          name: 'Phase 2 — Holy, Light Rampant, Dances & Gaia Finale',
          order: 'variable',
          sequence: [
            { mechanic: 'holy' },
            { mechanic: 'light-rampant-towers' },
            { mechanic: 'mirror-mirror' },
            { mechanic: 'twin-stillness-silence' },
            { mechanic: 'spiteful-embittered-dance' },
            { mechanic: 'double-slap' },
            { mechanic: 'absolute-zero' },
            { mechanic: 'gaia-finale', note: 'HP-triggered closing sequence: break the ice before Endless Ice Age.' },
            { note: 'Exact late-repeat order before the HP-triggered finale remains unverified.' },
          ],
        },
      ],
    },
  ],
  sources: edensVerseRefulgenceMoveset.sources,
  validation: {
    status: 'approved', reviewedBy: 'Ranniery',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: '2026-12-06',
    notes:
      'Moveset inventory independently audited by Astri before cards (2026-12-06). No synced current-patch playback or direct combat log checked; exact timings, add spawn order, Vulnerability Up action list, and late-repeat loop variation remain unverified.',
  },
};

// All positions, radii, and step durations are schematic representations rather than measured footage.

const shatteredWorldIntermission: DiagramDef = {
  arena,
  steps: [
    { caption: 'Shattered World: elemental adds advance on Mothercrystal', duration: 1900 },
    { caption: 'Split to kill adds; heal repeat Heart Asunder raidwides', duration: 2400 },
    { caption: 'Clear adds before stop gauge fills; group for Skyfall', duration: 2300 },
  ],
  entities: [
    { kind: 'add', id: 'crystal', pos: [0, 0], label: 'Crystal', size: 4.4 },
    { kind: 'add', id: 'water', pos: [[-34, -18], [-22, -13], [-22, -13]], label: 'Water', size: 3.4, steps: [0, 1] },
    { kind: 'add', id: 'earth', pos: [[-34, 18], [-22, 13], [-22, 13]], label: 'Earthen', size: 3.4, steps: [0, 1] },
    { kind: 'add', id: 'elec', pos: [[34, -18], [22, -13], [22, -13]], label: 'Electric', size: 3.4, steps: [0, 1] },
    { kind: 'add', id: 'lum', pos: [[34, 18], [22, 13], [22, 13]], label: 'Luminous', size: 3.4, steps: [0, 1] },
    ...players(FULL_PARTY, {
      t1: [[-14, -10], [-17, -18], [-6, 15]],
      t2: [[14, -10], [17, -18], [6, 15]],
      h1: [[-10, 12], [-12, 8], [-11, 22]],
      h2: [[10, 12], [12, 8], [11, 22]],
      d1: [[-18, -2], [-27, -6], [-4, 24]],
      d2: [[-18, 12], [-27, 8], [4, 24]],
      d3: [[18, -2], [27, -6], [-13, 14]],
      d4: [[18, 12], [27, 8], [13, 14]],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'water', to: 'crystal', tone: 'warn', steps: [0, 1] },
    { kind: 'tether', from: 'earth', to: 'crystal', tone: 'warn', steps: [0, 1] },
    { kind: 'tether', from: 'elec', to: 'crystal', tone: 'warn', steps: [0, 1] },
    { kind: 'tether', from: 'lum', to: 'crystal', tone: 'warn', steps: [0, 1] },
    { kind: 'raidwide', tone: 'danger', resolve: 1, steps: [1, 1] },
    { kind: 'raidwide', tone: 'ice', resolve: 2, steps: [2, 2] },
  ],
  keyStep: 1,
  alt: 'During the Shattered World intermission, Water, Earthen, Electric, and Luminous Aether adds advance toward the central Mothercrystal. The party splits to intercept and burn adds while healers cover repeating Heart Asunder raidwides, then groups to survive Skyfall once the adds are cleared.',
  note: 'Split-platform add positions and wave grouping illustrative.',
};

const lightRampantTowers: DiagramDef = {
  arena,
  steps: [
    { caption: 'Light Rampant hits; Bright Hunger towers and cones appear', duration: 1900 },
    { caption: 'Soak 4×1 towers while baiting/evading Path of Light cones', duration: 2400 },
    { caption: 'Adjust for 2×2 (then 1×4) towers clear of cones', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [baseStart.t1!, [-18, -18], [-22, -3]],
      t2: [baseStart.t2!, [18, -18], [22, -3]],
      h1: [baseStart.h1!, [-18, 18], [-18, 3]],
      h2: [baseStart.h2!, [18, 18], [18, 3]],
      d1: [baseStart.d1!, [14, -34], [-20, -24]],
      d2: [baseStart.d2!, [34, 0], [20, -24]],
      d3: [baseStart.d3!, [-14, 34], [20, 24]],
      d4: [baseStart.d4!, [-34, 0], [-20, 24]],
    }),
  ],
  effects: [
    { kind: 'raidwide', tone: 'danger', resolve: 0, steps: [0, 0] },
    { kind: 'tower', at: [-18, -18], r: 7, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'tower', at: [18, -18], r: 7, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'tower', at: [-18, 18], r: 7, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'tower', at: [18, 18], r: 7, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'cone', at: 'boss', dir: 0, angle: 28, r: 46, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'cone', at: 'boss', dir: 180, angle: 28, r: 46, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'tower', at: [-20, 0], r: 8, tone: 'warn', resolve: 2, steps: [2, 2] },
    { kind: 'tower', at: [20, 0], r: 8, tone: 'warn', resolve: 2, steps: [2, 2] },
    { kind: 'cone', at: 'boss', dir: 0, angle: 28, r: 46, tone: 'danger', resolve: 2, steps: [2, 2] },
    { kind: 'cone', at: 'boss', dir: 180, angle: 28, r: 46, tone: 'danger', resolve: 2, steps: [2, 2] },
  ],
  keyStep: 1,
  alt: 'After the Light Rampant raidwide, Bright Hunger spawns tower waves of 4×1, 2×2, and 1×4 while Path of Light fires cones. Distribute the required players into every tower and stay out of the cone paths.',
  note: 'Tower waves progress 4×1 → 2×2 → 1×4 (first two shown); cone count/angles illustrative.',
};

const gaiaFinale: DiagramDef = {
  arena,
  steps: [
    { caption: 'Gaia casts Spell-in-Waiting; Endless Ice Age begins', duration: 1900 },
    { caption: 'All players focus and break the ice before the wipe', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -24], facing: 180 },
    { kind: 'add', id: 'ice', pos: [0, 6], label: 'Ice', size: 4.8 },
    ...players(FULL_PARTY, byRing([ring(8, 28, 0), ring(8, 12, 0, [0, 6])])),
  ],
  effects: [
    { kind: 'circle', at: 'ice', r: 9, tone: 'warn', steps: [0, 0] },
    { kind: 'tether', from: 'boss', to: 'ice', tone: 'ice', steps: [0, 1] },
    { kind: 'marker', marker: 'target', on: 'ice', steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'At low HP, Gaia intervenes with Spell-in-Waiting and an ice encasement becomes targetable while Endless Ice Age casts. All eight players focus-fire and break the ice before the wipe completes.',
  note: 'Ice encasement placement illustrative; exact in-game target name unverified.',
};

const heavenlyStrike: DiagramDef = {
  arena,
  steps: [
    { caption: 'Heavenly Strike: move near center or use knockback immunity', duration: 1900 },
    { caption: 'Take the knockback safely inside the open ice edge', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, byRing([ring(8, 10, 0), ring(8, 33, 0)])),
  ],
  effects: [
    { kind: 'knockback', at: 'boss', r: 28, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [0, -12], to: [0, -30], steps: [0, 1] },
    { kind: 'arrow', from: [12, 0], to: [30, 0], steps: [0, 1] },
    { kind: 'arrow', from: [0, 12], to: [0, 30], steps: [0, 1] },
    { kind: 'arrow', from: [-12, 0], to: [-30, 0], steps: [0, 1] },
  ],
  keyStep: 1,
  alt: "Heavenly Strike knocks everyone outward from Shiva toward the lethal ice arena edge. Tighten close to the center or activate Arm's Length / Surecast so you land safely on the platform.",
};

const gazeRing = ring(8, 22, 0);
const gazeOut = ring(8, 34, 0);
const redressLightFrost: DiagramDef = {
  arena,
  steps: [
    { caption: 'Light form (Shining Armor): turn away from Shiva', duration: 2100 },
    { caption: 'Frost form (Frost Armor): aim Thin Ice slides inside arena', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [gazeRing[0]!, [0, -12]],
      t2: [gazeRing[1]!, [12, -12]],
      h1: [gazeRing[2]!, [14, 0]],
      h2: [gazeRing[3]!, [12, 12]],
      d1: [gazeRing[4]!, [0, 14]],
      d2: [gazeRing[5]!, [-12, 12]],
      d3: [gazeRing[6]!, [-14, 0]],
      d4: [gazeRing[7]!, [-12, -12]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'gaze', on: 'boss', resolve: 0, steps: [0, 0] },
    ...gazeRing.map(
      (p, i): Effect => ({ kind: 'arrow', from: p, to: gazeOut[i]!, steps: [0, 0] }),
    ),
    { kind: 'arrow', from: [0, -22], to: [0, -13], steps: [1, 1] },
    { kind: 'arrow', from: [22, 0], to: [15, 0], steps: [1, 1] },
    { kind: 'arrow', from: [0, 22], to: [0, 15], steps: [1, 1] },
    { kind: 'arrow', from: [-22, 0], to: [-15, 0], steps: [1, 1] },
  ],
  keyStep: 0,
  alt: 'Redress alternates Shiva between Light form and Frost form. In Light form, look away from Shiva for Shining Armor; in Frost form, Frost Armor applies Thin Ice so aim straight slides inward and away from the deadly edge.',
  note: 'Both Redress forms shown sequentially; Light and Frost occur in separate cycles.',
};

const axeScytheKick: DiagramDef = {
  arena,
  steps: [
    { caption: 'Light kicks: read Axe Kick (out) vs Scythe Kick (in)', duration: 1800 },
    { caption: 'Axe Kick: move out beyond the point-blank circle', duration: 2300 },
    { caption: 'Scythe Kick: move inside Shiva’s donut safe zone', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, byRing([ring(8, 18, 0), ring(8, 33, 0), ring(8, 9, 0)])),
  ],
  effects: [
    { kind: 'circle', at: 'boss', r: 22, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'donut', at: 'boss', inner: 16, outer: 52, tone: 'danger', resolve: 2, steps: [1, 2] },
  ],
  keyStep: 1,
  alt: 'In Light form, Axe Kick hits a large circle around Shiva so move out; Scythe Kick hits an outer donut so move directly inside Shiva’s hitbox.',
  note: 'Both kicks shown sequentially; AoE radii illustrative.',
};

const bitingDrivingFrost: DiagramDef = {
  arena,
  steps: [
    { caption: 'Frost cleaves: Biting hits front, Driving hits back', duration: 1800 },
    { caption: 'Biting Frost: move behind Shiva (south)', duration: 2300 },
    { caption: 'Driving Frost: move in front of Shiva (north)', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(
      FULL_PARTY,
      Object.fromEntries(FULL_PARTY.map((m) => [m.id, [baseStart[m.id]!, southHalf[m.id]!, northHalf[m.id]!]])),
    ),
  ],
  effects: [
    { kind: 'half', at: 'boss', dir: 0, tone: 'ice', resolve: 1, steps: [0, 1] },
    { kind: 'half', at: 'boss', dir: 180, tone: 'ice', resolve: 2, steps: [1, 2] },
  ],
  keyStep: 1,
  alt: 'In Frost form, Biting Frost cleaves Shiva’s front half so move behind her; Driving Frost cleaves her rear half so move in front of her, watching for Thin Ice slides.',
  note: 'Both Frost cleaves shown sequentially.',
};

const mirrorMirror: DiagramDef = {
  arena,
  steps: [
    { caption: 'Mirror, Mirror: 2 frost or 4 holy mirrors spawn on rim', duration: 1900 },
    { caption: 'Dodge Shiva’s direct cleave first (behind Shiva)', duration: 2300 },
    { caption: 'Then move clear of delayed Reflected Frost mirror cones', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'm1', pos: [-34, -22], label: 'Mirror', size: 3.4 },
    { kind: 'add', id: 'm2', pos: [34, -22], label: 'Mirror', size: 3.4 },
    ...players(FULL_PARTY, {
      t1: [baseStart.t1!, [0, 14], [0, 26]],
      t2: [baseStart.t2!, [-12, 16], [-10, 28]],
      h1: [baseStart.h1!, [12, 16], [10, 28]],
      h2: [baseStart.h2!, [-20, 20], [-18, 30]],
      d1: [baseStart.d1!, [20, 20], [18, 30]],
      d2: [baseStart.d2!, [-8, 22], [-6, 35]],
      d3: [baseStart.d3!, [8, 22], [6, 35]],
      d4: [baseStart.d4!, [0, 24], [0, 38]],
    }),
  ],
  effects: [
    { kind: 'half', at: 'boss', dir: 0, tone: 'ice', resolve: 1, steps: [0, 1] },
    { kind: 'cone', at: 'm1', dir: 120, angle: 90, r: 40, tone: 'ice', resolve: 2, steps: [1, 2] },
    { kind: 'cone', at: 'm2', dir: 240, angle: 90, r: 40, tone: 'ice', resolve: 2, steps: [1, 2] },
  ],
  keyStep: 2,
  alt: 'Mirror, Mirror spawns two frost mirrors or four holy mirrors around the rim. Dodge Shiva’s initial Frost cleave or Light kick first, then move into the safe area before the mirrors fire delayed Reflected Frost or Reflected Kick attacks.',
  note: 'Two-mirror frost echo shown; four holy mirrors echo Axe/Scythe Kick. Mirror placement illustrative.',
};

const diamondFrost: DiagramDef = {
  arena,
  steps: [
    { caption: 'Diamond Frost: spreads, proximity & Icicle Impact telegraph', duration: 1900 },
    { caption: 'Spread Frigid Stone, respect Frigid Water, dodge icicles', duration: 2400 },
    { caption: 'Kite chasing Frigid Eruption hits away from teammates', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [baseStart.t1!, [-15, -15], [-10, -12]],
      t2: [baseStart.t2!, [10, -10], [10, -12]],
      h1: [baseStart.h1!, [-24, -26], [-12, 8]],
      h2: [baseStart.h2!, [-26, 24], [-30, -18]],
      d1: [baseStart.d1!, [-14, 14], [-4, 14]],
      d2: [baseStart.d2!, [15, 15], [12, 8]],
      d3: [baseStart.d3!, [26, 24], [30, -18]],
      d4: [baseStart.d4!, [0, 10], [4, 14]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [0, -32], r: 10, tone: 'ice', resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: [32, 0], r: 10, tone: 'ice', resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: [0, 32], r: 10, tone: 'ice', resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: [-32, 0], r: 10, tone: 'ice', resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: [26, -26], r: 12, tone: 'warn', resolve: 1, steps: [0, 1] },
    ...(['t1', 't2', 'd1', 'd2'] as const).map(
      (on): Effect => ({ kind: 'marker', marker: 'spread', on, r: 6, resolve: 1, steps: [0, 1] }),
    ),
    { kind: 'circle', at: [-26, 24], r: 6, tone: 'ice', resolve: 2, steps: [2, 2] },
    { kind: 'circle', at: [-34, 4], r: 6, tone: 'ice', resolve: 2, steps: [2, 2] },
    { kind: 'circle', at: [26, 24], r: 6, tone: 'ice', resolve: 2, steps: [2, 2] },
    { kind: 'circle', at: [34, 4], r: 6, tone: 'ice', resolve: 2, steps: [2, 2] },
    { kind: 'arrow', from: [-34, 4], to: [-31, -13], steps: [2, 2] },
    { kind: 'arrow', from: [34, 4], to: [31, -13], steps: [2, 2] },
  ],
  keyStep: 1,
  alt: 'Diamond Frost combines Frigid Stone spreads, Frigid Water proximity markers, Icicle Impact floor circles, and chasing Frigid Eruption AoEs. Spread in safe gaps away from icicles and proximity, then kite chasing AoEs along the edge away from the group.',
  note: 'Icicle layout, spread targets, and chasing count illustrative.',
};

const orbSpots: Vec[] = [
  [0, -15],
  [15, 0],
  [0, 15],
  [-15, 0],
];
const holyOrbs: DiagramDef = {
  arena,
  steps: [
    { caption: 'Holy: read whether light orbs spawn near center or far out', duration: 1900 },
    { caption: 'Near orbs: move out (far orbs: move near center)', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...orbSpots.map((pos, i) => ({ kind: 'add' as const, id: `orb${i + 1}`, pos, label: 'Orb', size: 2.6 })),
    ...players(FULL_PARTY, byRing([ring(8, 22, 22), ring(8, 35, 22)])),
  ],
  effects: orbSpots.map(
    (_, i): Effect => ({ kind: 'circle', at: `orb${i + 1}`, r: 14, tone: 'danger', resolve: 1, steps: [0, 1] }),
  ),
  keyStep: 1,
  alt: 'Holy detonates floating light orbs around the arena. Read whether the orbs appear near the center or farther out, and move to the opposite safe space before detonation.',
  note: 'Near-orb pattern shown; move center when orbs spawn far out. Orb count/spacing illustrative.',
};

const twinStillnessSilence: DiagramDef = {
  arena,
  steps: [
    { caption: 'Twin Stillness: front then back (Silence: back then front)', duration: 1900 },
    { caption: 'First hit (front): start behind Shiva', duration: 2200 },
    { caption: 'Second hit (back): cross immediately to Shiva’s front', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(
      FULL_PARTY,
      Object.fromEntries(FULL_PARTY.map((m) => [m.id, [baseStart[m.id]!, southHalf[m.id]!, northHalf[m.id]!]])),
    ),
  ],
  effects: [
    { kind: 'half', at: 'boss', dir: 0, tone: 'ice', resolve: 1, steps: [0, 1] },
    { kind: 'half', at: 'boss', dir: 180, tone: 'ice', resolve: 2, steps: [1, 2] },
    { kind: 'arrow', from: [0, 18], to: [0, -18], steps: [1, 2] },
  ],
  keyStep: 2,
  alt: 'Twin Stillness cleaves front then immediately back, so dodge behind Shiva then cross in front. Twin Silence reverses the order: start in front, then cross behind.',
  note: 'Twin Stillness order shown; Twin Silence reverses front/back.',
};

const spitefulEmbitteredDance: DiagramDef = {
  arena,
  steps: [
    { caption: 'Spiteful Dance: out then in (Embittered: in then out)', duration: 1900 },
    { caption: 'First hit: move out away from Shiva', duration: 2200 },
    { caption: 'Second hit: step immediately inside Shiva’s hitbox', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, byRing([ring(8, 18, 0), ring(8, 33, 0), ring(8, 9, 0)])),
  ],
  effects: [
    { kind: 'circle', at: 'boss', r: 22, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'donut', at: 'boss', inner: 16, outer: 52, tone: 'danger', resolve: 2, steps: [1, 2] },
    { kind: 'arrow', from: [0, 31], to: [0, 11], steps: [1, 2] },
  ],
  keyStep: 2,
  alt: 'Spiteful Dance resolves point-blank out then donut in; Embittered Dance reverses it, resolving donut in then point-blank out.',
  note: 'Spiteful Dance (out → in) shown; Embittered Dance reverses it (in → out). Radii illustrative.',
};

const doubleSlap = tankbuster({
  arena,
  caption: 'Double Slap: heavy tankbuster on main tank',
  alt: 'Shiva hits the main tank with Double Slap. Mitigate with defensive cooldowns and heal the tank.',
});

const absoluteZero = raidwide({
  arena,
  caption: 'Absolute Zero: group for raidwide mitigation and heals',
  alt: 'Absolute Zero deals unavoidable raidwide ice damage to the entire party. Group up for mitigation and AoE healing.',
});

export const edensVerseRefulgence: Guide = withVisuals(guide, {
  'shattered-world-intermission': shatteredWorldIntermission,
  'light-rampant-towers': lightRampantTowers,
  'gaia-finale': gaiaFinale,
  'heavenly-strike': heavenlyStrike,
  'redress-light-frost': redressLightFrost,
  'axe-scythe-kick': axeScytheKick,
  'biting-driving-frost': bitingDrivingFrost,
  'mirror-mirror': mirrorMirror,
  'diamond-frost': diamondFrost,
  holy: holyOrbs,
  'twin-stillness-silence': twinStillnessSilence,
  'spiteful-embittered-dance': spitefulEmbitteredDance,
  'double-slap': doubleSlap,
  'absolute-zero': absoluteZero,
});
