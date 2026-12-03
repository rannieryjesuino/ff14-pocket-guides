import { polar } from '../../diagram/geometry';
import { FULL_PARTY, inOrOut, raidwide, ring, staging, tankbuster } from '../../diagram/templates';
import type { Effect, Vec } from '../../diagram/types';
import { jadeStoaMoveset as inventory } from '../movesets/jade-stoa';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: inventory.dutyId,
  difficulty: 'normal',
  sources: inventory.sources,
  validation: {
    status: 'approved',
    reviewedBy: 'ValerIA',
    aiAssisted: true,
    researchedOn: inventory.researchedOn,
    patchVerified: null,
    notes:
      'Normal-mode (Lv. 70) guide built from Normal sources and independently audited and reviewed by ValerIA (no gameplay footage, raw combat log, or in-game verification). Coverage is partial: Steel Claw, Aramitama Souls, and Answer on High remain unconfirmed gaps in the moveset inventory.',
  },
  encounters: [
    {
      id: 'byakko',
      name: 'Byakko',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Stack on Highest Stakes, then move directly behind Byakko for Sweep the Leg. Pick up and burn Hakutei while avoiding bleed puddles and spreading away from White Herald. During Free-Fall, stay off the lethal outer edge and move inside the hitbox for the in-flight donut; mitigate and heal Fell Swoop after landing, then handle Distant Clap, staggered Hundredfold Havoc lanes, Bombogenesis spreads, and Unrelenting Anguish orbs.',
      mechanics: [
        {
          id: 'highest-stakes',
          name: 'State of Shock / Highest Stakes',
          categories: ['stack'],
          severity: 'lethal',
          summary: true,
          tell: 'Byakko grabs one player in his tiger-fist and marks a slam location with a stack marker.',
          action: 'Non-grabbed players stack on the marker immediately to share the impact.',
          consequence: 'Failing to share Highest Stakes kills the grabbed player.',
          roles: {
            healer: 'Heal the party after the slam lands and prepare to move behind Byakko.',
          },
          details: ['Be ready to move directly behind Byakko immediately afterward for Sweep the Leg.'],
        },
        {
          id: 'free-fall',
          name: 'Free-Fall Transition',
          categories: ['arena', 'aoe', 'line', 'donut'],
          severity: 'lethal',
          summary: true,
          tell: 'The Roar of Thunder launches the party into a sky descent where player actions are unavailable.',
          action: 'Stay off the lethal outer edge, weave around rising orbs and line AoEs, and move inside the hitbox for the in-flight donut.',
          consequence: 'Touching the outer edge kills you; orbs, lines, and the donut deal avoidable damage before landing.',
          details: [
            'Player actions are unavailable while falling; focus purely on movement.',
            'The in-flight donut AoE is safe inside the hitbox and is separate from final-phase Distant Clap.',
            'Hold party mitigation and healing for Fell Swoop after landing back on the platform.',
          ],
        },
        {
          id: 'sweep-the-leg',
          name: 'Sweep the Leg',
          categories: ['cone'],
          severity: 'high',
          summary: true,
          tell: 'Right after State of Shock / Highest Stakes, Byakko prepares a wide frontal sweep covering almost the entire arena.',
          action: 'Move directly behind Byakko into the rear safe zone before the sweep resolves.',
          consequence: 'Standing in front or on either flank takes heavy AoE damage.',
        },
        {
          id: 'hakutei-add',
          name: 'Hakutei & The Roar of Thunder',
          categories: ['adds', 'raidwide', 'puddle'],
          severity: 'high',
          summary: true,
          tell: 'Byakko summons Hakutei on the platform, persistent bleed puddles appear, and Hakutei later channels The Roar of Thunder.',
          action: 'Keep Hakutei faced away from allies, stay out of bleed puddles, and burn Hakutei down during The Roar of Thunder.',
          consequence: 'The Roar of Thunder deals heavier raidwide damage the more HP Hakutei retains, then launches Free-Fall.',
          roles: {
            tank: 'Pick up Hakutei promptly and keep it faced away from the rest of the party.',
            healer: 'Top off the party for The Roar of Thunder and heal anyone clipped by bleed puddles.',
            dps: 'Focus Hakutei down quickly, especially during The Roar of Thunder to cut incoming raidwide damage.',
          },
          details: [
            'Persistent bleed puddles drop during the Hakutei phase; stay clear of them.',
            'The Roar of Thunder transitions directly into the Free-Fall intermission.',
          ],
          uncertain:
            'Exact Normal cast name and footprint for Steel Claw, as well as whether Aramitama Souls have any Normal-mode mechanic, remain unconfirmed.',
        },
        {
          id: 'white-herald',
          name: 'White Herald',
          categories: ['proximity', 'line'],
          severity: 'high',
          summary: true,
          tell: 'During the Hakutei phase, a proximity/flare marker appears on Hakutei’s targeted player.',
          action: 'Mitigate on the marked Hakutei target while everyone else moves away, then dodge the follow-up column.',
          consequence: 'Staying close to the marked target increases splash damage; standing in the follow-up column deals heavy line damage.',
          roles: {
            tank: 'When marked on Hakutei, use mitigation and keep distance from allies, then sidestep the follow-up column.',
            healer: 'Shield and restore the marked Hakutei target through White Herald.',
          },
        },
        {
          id: 'distant-clap',
          name: 'Distant Clap',
          categories: ['donut'],
          severity: 'high',
          summary: true,
          tell: 'In the final phase, Byakko casts a large lightning donut AoE centered on himself.',
          action: 'Move inside Byakko’s hitbox until the donut resolves.',
          consequence: 'Standing outside the inner safe ring takes heavy AoE damage.',
          details: ['Distant Clap is a final-phase ground donut separate from the in-flight donut during Free-Fall.'],
        },
        {
          id: 'hundredfold-havoc',
          name: 'Hundredfold Havoc',
          categories: ['aoe', 'line'],
          severity: 'high',
          summary: true,
          tell: 'Staggered lightning arrow paths radiate outward from the center across the floor.',
          action: 'Wait outside the first radiating paths, then step into resolved safe lanes before later waves hit.',
          consequence: 'Standing in an active lane deals heavy AoE damage.',
          details: [
            'Bombogenesis spread markers can overlap with Hundredfold Havoc lanes; keep spacing while stepping between lanes.',
          ],
        },
        {
          id: 'bombogenesis',
          name: 'Bombogenesis',
          categories: ['spread'],
          severity: 'high',
          summary: true,
          tell: 'Individual circular AoE markers appear on players in the final phase.',
          action: 'Spread apart so markers do not overlap, leaving room if Hundredfold Havoc arrow lanes are active.',
          consequence: 'Overlapping spread circles deal stacked AoE damage.',
        },
        {
          id: 'fire-and-lightning',
          name: 'Fire and Lightning',
          categories: ['line'],
          severity: 'high',
          summary: true,
          tell: 'Byakko—and separately Hakutei during the add phase—aims a wide line AoE at a player.',
          action: 'Sidestep perpendicular out of the column before impact.',
          consequence: 'Remaining in the line takes heavy AoE damage.',
          details: [
            'Both Byakko and Hakutei cast Fire and Lightning separately in Normal mode; watch the facing of whichever enemy is casting.',
          ],
        },
        {
          id: 'unrelenting-anguish',
          name: 'Unrelenting Anguish',
          categories: ['aoe'],
          severity: 'high',
          summary: true,
          tell: 'Red ground orbs appear near the center and travel outward across the arena.',
          action: 'Weave through the open gaps between outward-moving orbs.',
          consequence: 'Touching an orb deals avoidable AoE damage.',
        },
        {
          id: 'fell-swoop',
          name: 'Fell Swoop',
          categories: ['raidwide'],
          severity: 'high',
          summary: true,
          tell: 'As the party lands back on the platform from Free-Fall, Byakko strikes the whole party.',
          action: 'Apply party mitigation and heal after landing back on the platform, then prepare for final-phase overlaps.',
          consequence: 'Heavy raidwide damage hits all players on landing.',
          roles: {
            tank: 'Apply party mitigation after landing once actions become available again.',
            healer: 'Heal and stabilize the party after landing rather than trying to cast during Free-Fall.',
          },
          details: [
            'Actions are locked during Free-Fall; wait until landing to use mitigation and heals.',
            'After Fell Swoop, Byakko returns and overlaps Distant Clap, Hundredfold Havoc, Bombogenesis, and Unrelenting Anguish with earlier core attacks.',
          ],
        },
        {
          id: 'heavenly-strike',
          name: 'Heavenly Strike',
          categories: ['tankbuster'],
          severity: 'high',
          summary: true,
          tell: 'Byakko winds up a heavy single-target strike on his primary target.',
          action: 'Mitigate on the main tank and restore their HP after impact.',
          roles: {
            tank: 'Use personal mitigation on the main tank.',
            healer: 'Keep the main tank topped up before and after Heavenly Strike.',
          },
        },
        {
          id: 'storm-pulse',
          name: 'Storm Pulse',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: false,
          tell: 'Byakko casts an unavoidable raid-wide magical attack.',
          action: 'Stay in healing range and recover party HP.',
          roles: {
            healer: 'Heal the party after Storm Pulse.',
          },
        },
      ],
      phases: [
        {
          id: 'opening',
          name: 'Opening (Byakko on ground)',
          order: 'variable',
          sequence: [
            { mechanic: 'storm-pulse' },
            { mechanic: 'heavenly-strike' },
            { mechanic: 'highest-stakes', note: 'Immediately followed by Sweep the Leg.' },
            { mechanic: 'sweep-the-leg' },
            { mechanic: 'fire-and-lightning', note: 'Cast by Byakko on the ground platform.' },
            { mechanic: 'unrelenting-anguish' },
          ],
        },
        {
          id: 'hakutei',
          name: 'Hakutei on ground',
          trigger: 'Byakko summons Hakutei onto the platform',
          order: 'variable',
          sequence: [
            { mechanic: 'hakutei-add', note: 'Face Hakutei away from allies and avoid persistent bleed puddles.' },
            { mechanic: 'white-herald', note: 'Mitigate marked Hakutei target; others move away, then dodge the follow-up column.' },
            { mechanic: 'fire-and-lightning', note: 'Hakutei casts a separate Fire and Lightning line during this phase.' },
            { note: 'Steel Claw and Aramitama Souls remain unconfirmed gaps in Normal mode.' },
            { mechanic: 'hakutei-add', note: 'Burn Hakutei during The Roar of Thunder to reduce damage before Free-Fall launches.' },
          ],
        },
        {
          id: 'free-fall',
          name: 'Free-Fall intermission',
          trigger: 'Launched by The Roar of Thunder',
          order: 'fixed',
          sequence: [
            { mechanic: 'free-fall', note: 'Actions unavailable; avoid lethal outer edge, rising orbs, lines, and move inside hitbox for the in-flight donut.' },
            { mechanic: 'fell-swoop', note: 'Mitigate and heal after landing back on the platform.' },
          ],
        },
        {
          id: 'final-phase',
          name: 'Final phase overlaps',
          trigger: 'After landing from Fell Swoop',
          order: 'variable',
          sequence: [
            { mechanic: 'distant-clap', note: 'Reliable safe zone inside Byakko’s hitbox.' },
            { mechanic: 'hundredfold-havoc', note: 'Staggered radiating arrow paths from center.' },
            { mechanic: 'bombogenesis', note: 'Spread circles can overlap Hundredfold Havoc arrow lanes.' },
            { mechanic: 'unrelenting-anguish' },
            { mechanic: 'fire-and-lightning' },
            { mechanic: 'highest-stakes' },
            { mechanic: 'sweep-the-leg' },
            { mechanic: 'heavenly-strike' },
            { mechanic: 'storm-pulse' },
            { note: 'Answer on High appears in the regular duty action record without a confirmed in-fight mapping yet.' },
          ],
        },
      ],
    },
  ],
};

const baseStaging = staging(FULL_PARTY);
const stackRing = ring(7, 5.5, 0, [0, 22]);
const stackCluster: Record<string, Vec> = {
  t1: stackRing[0]!,
  t2: stackRing[1]!,
  h1: stackRing[2]!,
  h2: stackRing[3]!,
  d1: stackRing[4]!,
  d2: stackRing[5]!,
  d3: stackRing[6]!,
  d4: [0, 22],
};

const freeFallStart: Record<string, Vec> = {
  t1: [-14, -2], t2: [14, -2], h1: [-14, 10], h2: [14, 10],
  d1: [-24, 4], d2: [24, 4], d3: [10, 22], d4: [22, 18],
};
const freeFallDodge: Record<string, Vec> = {
  t1: [-18, -3], t2: [16, -2], h1: [-13, 6], h2: [14, 10],
  d1: [-28, 4], d2: [28, 4], d3: [12, 22], d4: [24, 18],
};
const freeFallInDonut = wholeParty(ring(8, 8.5, 22.5));

const rearSafe: Record<string, Vec> = {
  t1: [0, 16], t2: [-7, 22], h1: [7, 22], h2: [-12, 30],
  d1: [0, 26], d2: [12, 30], d3: [-6, 35], d4: [6, 35],
};

const hakuteiFight: Record<string, Vec> = {
  t1: [-2, -20], t2: [28, -8], h1: [-10, -4], h2: [-4, 18],
  d1: [6, -6], d2: [8, 4], d3: [16, 8], d4: [-2, 4],
};
const hakuteiBurn = wholeParty(ring(8, 12, 0));

const heraldStart: Record<string, Vec> = { ...baseStaging, t1: [-18, -14], t2: [28, -18] };
const heraldAway: Record<string, Vec> = {
  t1: [-22, -12], t2: [32, -24], h1: [-28, 12], h2: [-18, 22],
  d1: [-26, 22], d2: [-14, 30], d3: [-6, 26], d4: [-32, 2],
};
const heraldDodgeCol: Record<string, Vec> = {
  t1: [-22, -12], t2: [36, -12], h1: [-28, 8], h2: [-4, 24],
  d1: [-28, 14], d2: [2, 26], d3: [12, 20], d4: [-32, 2],
};

const havocIntercardinal: Record<string, Vec> = {
  t1: [-18, -18], t2: [18, -18], h1: [-28, -24], h2: [28, -24],
  d1: [-18, 18], d2: [18, 18], d3: [-28, 24], d4: [28, 24],
};
const havocCardinal: Record<string, Vec> = {
  t1: [0, -22], t2: [0, -34], h1: [-24, 0], h2: [24, 0],
  d1: [0, 22], d2: [0, 34], d3: [-35, 0], d4: [35, 0],
};

const bombSpread: Record<string, Vec> = {
  t1: [0, -15], t2: [0, -28], h1: [-30, -18], h2: [30, -18],
  d1: [-30, 18], d2: [30, 18], d3: [-8, 14], d4: [8, 14],
};

const lineDodge: Record<string, Vec> = {
  t1: [0, -14], t2: [18, 6], h1: [24, 18], h2: [14, 15],
  d1: [16, 28], d2: [-16, 16], d3: [-24, 20], d4: [-18, 6],
};

const orbAngles = [0, 60, 120, 180, 240, 300] as const;
const orbWave = (r: number, step: number): Effect[] =>
  orbAngles.map((deg): Effect => ({
    kind: 'circle', at: polar(deg, r), r: 4.5, tone: 'fire', steps: [step, step], resolve: step,
  }));

const weaveStep1: Record<string, Vec> = {
  t1: polar(30, 20), t2: polar(330, 20), h1: polar(90, 28), h2: polar(270, 28),
  d1: polar(150, 22), d2: polar(210, 22), d3: polar(150, 34), d4: polar(210, 34),
};
const weaveStep2: Record<string, Vec> = {
  t1: polar(30, 18), t2: polar(330, 18), h1: polar(90, 24), h2: polar(270, 24),
  d1: polar(150, 20), d2: polar(210, 20), d3: polar(150, 32), d4: polar(210, 32),
};

export const jadeStoa = withVisuals(guide, {
  'highest-stakes': trialSequence({
    captions: [
      'State of Shock: Byakko grabs one player; stack appears',
      'Highest Stakes: non-grabbed players stack to share slam',
    ],
    alt: 'Byakko grabs D4 and marks a slam landing point. The seven non-grabbed players gather on the stack marker to share the Highest Stakes impact so D4 survives.',
    entities: [boss([0, -14], 180)],
    frames: [{ ...baseStaging, d4: [0, -4] }, stackCluster],
    effects: [
      { kind: 'marker', marker: 'target', on: 'd4', steps: [0, 0] },
      { kind: 'circle', at: [0, 22], r: 9, tone: 'warn', resolve: 1, steps: [0, 0] },
      { kind: 'marker', marker: 'stack', on: 'd4', r: 9, resolve: 1, steps: [1, 1] },
      { kind: 'arrow', from: [0, -2], to: [0, 16], steps: [0, 1] },
    ],
    keyStep: 1,
    note: 'Grabbed player shown as D4; stack location is illustrative.',
  }),

  'free-fall': trialSequence({
    arena: { shape: 'circle', edge: 'deadly' },
    captions: [
      'Free-Fall: avoid lethal outer edge, orbs, and lines',
      'Weave between rising orbs and lines (no actions)',
      'In-flight donut: move inside the hitbox to stay safe',
    ],
    alt: 'During Free-Fall, players cannot use actions and the outer edge is lethal. All eight players stay inward, dodge rising orbs and line AoEs, then move inside the center hitbox for the in-flight donut AoE.',
    entities: [{ kind: 'boss', id: 'boss', pos: [0, 0], steps: [2, 2] }],
    frames: [freeFallStart, freeFallDodge, freeFallInDonut],
    effects: [
      { kind: 'circle', at: [-20, -18], r: 7, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [22, -14], r: 7, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [-18, 20], r: 7, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [0, -48], dir: 180, width: 10, length: 96, resolve: 1, steps: [0, 1] },
      { kind: 'donut', at: [0, 0], inner: 15, outer: 60, resolve: 2, steps: [1, 2] },
      { kind: 'arrow', from: [-26, 4], to: [-11, 2], steps: [2, 2] },
      { kind: 'arrow', from: [26, 4], to: [11, 2], steps: [2, 2] },
    ],
    keyStep: 2,
    note: 'Outer edge is lethal while falling. Orb count, line path, and in-flight donut radius are illustrative.',
  }),

  'sweep-the-leg': trialSequence({
    captions: [
      'Sweep the Leg: wide frontal sweep after Highest Stakes',
      'Move directly behind Byakko into the rear safe zone',
    ],
    alt: 'Byakko prepares Sweep the Leg, a wide frontal cone covering almost the entire platform. All eight players move directly behind Byakko into the rear safe wedge.',
    entities: [boss([0, 0], 0)],
    frames: [baseStaging, rearSafe],
    effects: [
      { kind: 'cone', at: 'boss', dir: 0, angle: 270, r: 52, resolve: 1 },
      { kind: 'cone', at: 'boss', dir: 180, angle: 86, r: 44, tone: 'safe', steps: [0, 1] },
      { kind: 'arrow', from: [0, -13], to: [-3, 14], steps: [1, 1] },
    ],
    keyStep: 1,
    note: 'Safe rear wedge is illustrative; stay directly behind Byakko.',
  }),

  'hakutei-add': trialSequence({
    captions: [
      'Hakutei spawns: tank faces tiger away from the party',
      'Stay out of persistent bleed puddles while burning add',
      'The Roar of Thunder: burn Hakutei center before Free-Fall',
    ],
    alt: 'T2 picks up Hakutei and faces it away from the party while everyone avoids persistent bleed puddles. When Hakutei moves center for The Roar of Thunder, all players burn it down to cut raidwide damage before Free-Fall.',
    entities: [
      boss([0, -34], 180),
      add('hakutei', 'Hakutei', [[16, -4], [16, -4], [0, 0]]),
    ],
    frames: [baseStaging, hakuteiFight, hakuteiBurn],
    effects: [
      { kind: 'circle', at: 'hakutei', r: 6, tone: 'warn', steps: [0, 0] },
      { kind: 'puddle', at: [-22, 10], r: 8, tone: 'poison', steps: [1, 2] },
      { kind: 'puddle', at: [14, 24], r: 8, tone: 'poison', steps: [1, 2] },
      { kind: 'raidwide', tone: 'warn', resolve: 2, steps: [2, 2] },
      { kind: 'marker', marker: 'target', on: 'hakutei', steps: [2, 2] },
    ],
    keyStep: 2,
    note: 'Hakutei placement and bleed puddle spots are illustrative.',
  }),

  'white-herald': trialSequence({
    captions: [
      'White Herald: proximity mark on Hakutei’s target',
      'Mitigate marked target; everyone else moves far away',
      'Dodge the follow-up column line AoE',
    ],
    alt: 'T2 holds Hakutei with the White Herald flare marker and mitigates while the other seven players move far away. After the proximity hit resolves, everyone sidesteps the follow-up column.',
    entities: [
      boss([-22, -26], 135),
      add('hakutei', 'Hakutei', [22, -16]),
    ],
    frames: [heraldStart, heraldAway, heraldDodgeCol],
    effects: [
      { kind: 'marker', marker: 'flare', on: 't2', r: 16, resolve: 1, steps: [0, 1] },
      { kind: 'arrow', from: [0, 10], to: [-22, 20], steps: [1, 1] },
      { kind: 'line', from: [22, -16], dir: 225, width: 12, length: 95, resolve: 2, steps: [1, 2] },
    ],
    keyStep: 1,
    note: 'Hakutei target shown as T2; proximity radius and follow-up column width are illustrative.',
  }),

  'distant-clap': inOrOut({
    shape: 'donut',
    r: 15,
    captions: [
      'Distant Clap: large final-phase donut around Byakko',
      'Move inside Byakko’s hitbox to stay safe',
    ],
    alt: 'Byakko casts Distant Clap, a large donut AoE covering the outer arena. All eight players move inside Byakko’s hitbox until it resolves.',
    note: 'Donut inner radius is illustrative. Distinct from the in-flight Free-Fall donut.',
  }),

  'hundredfold-havoc': trialSequence({
    captions: [
      'Hundredfold Havoc: staggered radiating lanes telegraph',
      'Wait outside first lanes as next lanes telegraph',
      'Step into freshly resolved lanes before next wave hits',
    ],
    alt: 'Hundredfold Havoc fires staggered lightning paths outward from the center. Players wait in the open gaps during the first wave, then step into the freshly resolved lanes before the second wave hits.',
    entities: [boss([0, 0], 0)],
    frames: [baseStaging, havocIntercardinal, havocCardinal],
    effects: [
      ...[0, 90, 180, 270].map(
        (dir): Effect => ({ kind: 'line', from: [0, 0], dir, width: 11, length: 52, resolve: 1, steps: [0, 1] }),
      ),
      ...[45, 135, 225, 315].map(
        (dir): Effect => ({ kind: 'line', from: [0, 0], dir, width: 11, length: 52, resolve: 2, steps: [1, 2] }),
      ),
      { kind: 'arrow', from: [-18, -18], to: [-3, -21], steps: [2, 2] },
      { kind: 'arrow', from: [18, 18], to: [3, 21], steps: [2, 2] },
    ],
    keyStep: 2,
    note: 'Lane count, width, and cardinal/intercardinal pairing are illustrative.',
  }),

  bombogenesis: trialSequence({
    captions: [
      'Bombogenesis: spread circles appear on players',
      'Spread apart without overlapping; leave lane room',
    ],
    alt: 'Multiple players receive individual Bombogenesis spread circles. Marked players spread out toward open space without overlapping each other or unmarked allies.',
    entities: [boss([0, 0], 0)],
    frames: [baseStaging, bombSpread],
    effects: (['h1', 'h2', 'd1', 'd2'] as const).map(
      (on): Effect => ({ kind: 'marker', marker: 'spread', on, r: 9, resolve: 1 }),
    ),
    keyStep: 1,
    note: 'Target count and circle radii are illustrative; may overlap Hundredfold Havoc arrow lanes.',
  }),

  'fire-and-lightning': trialSequence({
    captions: [
      'Fire and Lightning: wide line aimed at a player',
      'Sidestep perpendicular out of the column',
    ],
    alt: 'Byakko aims a wide Fire and Lightning column at D1. Players in the line sidestep perpendicular to clear it. Hakutei also casts a separate Fire and Lightning line during the add phase.',
    entities: [boss([0, 0], 180)],
    frames: [baseStaging, lineDodge],
    effects: [
      { kind: 'line', from: 'boss', dir: 180, width: 12, length: 52, resolve: 1 },
      { kind: 'arrow', from: [0, 24], to: [13, 27], steps: [1, 1] },
    ],
    keyStep: 1,
    note: 'Line width is illustrative; Hakutei casts a separate Fire and Lightning column during the add phase.',
  }),

  'unrelenting-anguish': trialSequence({
    captions: [
      'Unrelenting Anguish: red orbs spawn near the center',
      'Weave through open gaps as orbs travel outward',
      'Keep clear of the expanding orb paths',
    ],
    alt: 'Red energy orbs spawn near Byakko and drift outward across the arena floor. All eight players weave through the open gaps between orbs.',
    entities: [boss([0, 0], 0)],
    frames: [baseStaging, weaveStep1, weaveStep2],
    effects: [...orbWave(12, 0), ...orbWave(25, 1), ...orbWave(38, 2)],
    keyStep: 1,
    note: 'Orb count, paths, and size are illustrative.',
  }),

  'fell-swoop': raidwide({
    caption: 'Fell Swoop: mitigate and heal after landing',
    alt: 'Fell Swoop deals heavy raidwide damage as the party lands back on the platform after Free-Fall. Apply party mitigation and heal once actions return on landing.',
  }),

  'heavenly-strike': tankbuster({
    caption: 'Heavenly Strike: mitigate on the main tank',
    alt: 'Byakko hits the main tank with Heavenly Strike. Use defensive mitigation and heal the main tank.',
  }),

  'storm-pulse': raidwide({
    caption: 'Storm Pulse: stay grouped and heal raidwide',
    alt: 'Storm Pulse deals unavoidable magical raidwide damage to all eight players. Stay in healing range and recover HP.',
  }),
});
