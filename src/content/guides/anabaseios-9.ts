import { cluster, ring } from '../../diagram/templates';
import type { Effect } from '../../diagram/types';
import { anabaseios9Moveset as inventory } from '../movesets/anabaseios-9';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena = { shape: 'circle' } as const;

const guide: Guide = {
  dutyId: inventory.dutyId,
  difficulty: 'normal',
  sources: inventory.sources,
  validation: {
    status: 'approved', reviewedBy: 'Ranniery',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: inventory.researchedOn,
    notes:
      'Partial P9 Normal guide based on local FFXIV Online Wiki and Cactbot p9n timeline/triggers plus Astri’s independent Normal inventory audit (walkthrough outer wall and Blizzard III contraction notes); no live gameplay, combat logs, or watched video footage verified. ' +
      'Remaining unlinked inventory gaps: Outer arena wall, Auto-attacks (Unaspected / Mage / Fighter / Behemoth), Gluttony\'s Augur, Ravening, Disgorge, Global Spell, Global Spell bleed, Archaic Demolish, Ascendant Fist, Beastly Bile, Pulverizing Pounce, Pulverizing Pounce stack marker (00A1), and Cycle 1 to Cycle 2+ progression and repeat loop. ' +
      'Savage mechanics are excluded.',
  },
  encounters: [
    {
      id: 'kokytos',
      name: 'Kokytos',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Kokytos cycles through Mage, Fighter, and Behemoth souls via Ravening, leaving a harmful outer perimeter wall active after the opening mechanic. Read the Fire or Ice flash on Dualspell and Iceflame Summoning, dodge Archaic Rockbreaker’s blue center knockback and lava-line endpoints, resolve Front/Rear Combination’s Roundhouse then half-room cleave, separate Charybdis puddles and Gluttonous Rampage tank tethers, and use the single uncracked Comet rock for Ecliptic Meteor before moving away from Burst.',
      mechanics: [
        {
          id: 'comet-ecliptic-meteor',
          name: 'Comet & Ecliptic Meteor',
          categories: ['proximity', 'aoe', 'arena'],
          severity: 'lethal',
          summary: true,
          tell: 'Comet drops three proximity meteors across the arena, leaving one uncracked Comet rock; Kokytos then casts Ecliptic Meteor in the center.',
          action:
            'Move to a safe side away from the three Comet proximity impacts, hide behind the single uncracked rock for Ecliptic Meteor, then immediately run away before the rock explodes with Burst.',
          consequence: 'Standing exposed during Ecliptic Meteor is lethal; lingering near the uncracked rock afterward gets hit by Burst.',
          details: [
            'In Behemoth 1, Pulverizing Pounce follows as Burst resolves; in Behemoth 2, Comet and Ecliptic Meteor open the phase.',
            'Which rock stays uncracked varies each cast—move clear as soon as Ecliptic Meteor finishes.',
          ],
        },
        {
          id: 'dualspell',
          name: 'Dualspell (Fire III & Blizzard III)',
          categories: ['spread', 'donut', 'aoe'],
          severity: 'high',
          summary: true,
          tell: 'Mage phase casts Fire III, Blizzard III, or Dualspell (both together), followed by a Fire or Ice flash showing which effect is empowered.',
          action:
            'On Ice flash, hug Kokytos closely because Blizzard III tightens its central safe opening while Fire III stays small. On Fire flash, four marked players spread outward (inside the wider safe ring on Dualspell, or near the outer wall on standalone Fire III) so expanding spreads stay off the center and clear of each other.',
          consequence: 'Standing too far out on an Ice-flashed Blizzard III donut or overlapping expanding Fire III spreads causes heavy avoidable damage.',
          details: [
            'Standalone Fire III (Mage 1) always expands on 4 marked players (01C5)—spread near the outer edge while leaving slight room inside the harmful perimeter wall.',
            'Standalone Blizzard III (Mage 1) always tightens the central safe opening around Kokytos.',
            'Normal Dualspell pairs outward Fire spreads with the Blizzard donut—it does not use Savage partner stacks.',
          ],
          uncertain: 'Exact outer-wall penalty and whether overlapping Normal Fire III spreads can one-shot are not verified from gameplay.',
        },
        {
          id: 'iceflame-summoning',
          name: 'Iceflame Summoning',
          categories: ['aoe', 'arena'],
          severity: 'high',
          summary: true,
          tell: 'From Mage Cycle 2 onward, Kokytos casts Iceflame Summoning twice, dropping two Fire Spheres and two Ice Spheres before flashing Fire or Ice.',
          action: 'Watch the elemental flash and growing sphere omens, then move opposite the enlarged spheres (staying clear of the smaller spheres’ AoEs).',
          consequence: 'Standing near the enlarged spheres gets hit by Explosion (Fire) or Sphere Shatter (Ice).',
          details: [
            'Cast twice back-to-back at the start of Mage Cycle 2+ before Dualspell and Global Spell.',
            'Only the pair matching the flashed element grows large; the opposite pair emits smaller AoEs.',
          ],
          uncertain: 'Exact sphere spawn positions and small vs. large AoE radii are illustrative.',
        },
        {
          id: 'archaic-rockbreaker',
          name: 'Archaic Rockbreaker',
          categories: ['knockback', 'aoe'],
          severity: 'high',
          summary: true,
          tell: 'Kokytos casts Archaic Rockbreaker, telegraphing a blue center knockback (Shockwave) followed by two waves of traveling lava lines.',
          action:
            'Stand just outside the blue center knockback telegraph so Shockwave pushes you safely short of the outer wall, then move away from where each traveling lava line stops and explodes.',
          consequence: 'Standing inside the blue center or too near the perimeter risks being knocked into the harmful outer wall; standing at lava-line endpoints takes avoidable AoE damage.',
          details: [
            'Two waves of lava lines travel outward at varying speeds and distances and detonate point-blank AoEs when they stop (similar to Ruby Weapon’s Ravensclaw).',
            'Position outside the blue ring rather than relying on knockback immunity, which is not verified for Shockwave in local Normal sources.',
          ],
          uncertain: 'Knockback distance, lava-line count/speeds, and endpoint AoE radii are not documented in local sources.',
        },
        {
          id: 'front-rear-combination',
          name: 'Front / Rear Combination',
          categories: ['cleave', 'donut', 'aoe'],
          severity: 'high',
          summary: true,
          tell: 'Kokytos casts Front Combination or Rear Combination, followed immediately by Inside Roundhouse (center point-blank) or Outside Roundhouse (donut), then Swinging Kick.',
          action:
            'First move out for Inside Roundhouse or under Kokytos for Outside Roundhouse, then dodge behind Kokytos for Front Combination or in front for Rear Combination before Swinging Kick cleaves half the arena.',
          consequence: 'Misreading Roundhouse hits you with a center circle or outer donut; staying on the named half gets hit by Swinging Kick.',
          details: [
            'Fighter 1 logs Outside Roundhouse (donut -> move under) before Swinging Kick; Fighter 2 mixes Inside Roundhouse (center AoE -> move out) and Outside Roundhouse.',
            'Front Combination cleaves the front half (dodge behind); Rear Combination cleaves the rear half (dodge in front).',
          ],
          uncertain:
            'Cactbot p9n.ts labels triggers 8148/814A "Inside Roundhouse" while outputting "Under", whereas p9n.txt pairs 8148/814A with 812C Outside Roundhouse (donut -> under safe); read the floor telegraph directly.',
        },
        {
          id: 'charybdis-beastly-roar',
          name: 'Charybdis & Beastly Roar',
          categories: ['puddle', 'knockback', 'spread'],
          severity: 'high',
          summary: true,
          tell: 'In Behemoth 1, Charybdis targets four players to drop persistent puddles, followed closely by Beastly Roar (center knockback with spread AoEs).',
          action:
            'Marked players drop Charybdis puddles near the outside away from the group, then everyone aligns near center (or uses knockback immunity) and spreads clear of both puddles and other players for Beastly Roar.',
          consequence: 'Standing in Charybdis puddles inflicts a DoT; getting knocked into puddles or overlapping spreads causes avoidable damage.',
          details: [
            'Knockback immunity works on Beastly Roar per the wiki.',
            'Not listed in Behemoth 2 in the recorded Cactbot timeline.',
          ],
          uncertain: 'Charybdis puddle DoT name/duration and exact spread radius are unverified in local sources.',
        },
        {
          id: 'gluttonous-rampage',
          name: 'Gluttonous Rampage',
          categories: ['tankbuster', 'tether', 'proximity'],
          severity: 'high',
          summary: true,
          tell: 'Kokytos casts Gluttonous Rampage, placing red arrow tethers (013A) on both tanks and targeting the center with a Touchdown proximity jump.',
          action:
            'Both tanks stretch their tethers toward opposite outer corners until they turn purple; the rest of the party moves far to the opposite side.',
          consequence: 'Unstretched tethers or stacking tanks with the group causes heavy Ravenous Bite tankbuster and Touchdown proximity damage.',
          details: [
            'Common convention sends tanks NW and NE while the rest of the party stacks South.',
            'Ravenous Bite hits both tanks in two rapid strikes right as Touchdown lands in the center.',
          ],
          roles: {
            tank: 'Stretch your tether to opposite outer corners (e.g., NW and NE) until it turns purple instead of red with arrows.',
            healer: 'Move to the opposite side from the tanks (e.g., South) for Touchdown and heal both tanks through Ravenous Bite.',
            dps: 'Move to the opposite side from the tanks (e.g., South) away from center proximity damage and tank tethers.',
          },
          uncertain: 'Exact tether stretch distance and whether unstretched tethers are lethal in Normal are unverified in local sources.',
        },
      ],
    },
  ],
};

const partyIds = ['t1', 't2', 'h1', 'h2', 'd1', 'd2', 'd3', 'd4'] as const;

const cometSafeSide = wholeParty([
  [-36, -16],
  [-28, -20],
  [-20, -26],
  [-30, -30],
  [-38, -6],
  [-28, -10],
  [-18, -12],
  [-32, 0],
]);

const behindCometRock = wholeParty([
  [-7, -33],
  [0, -35],
  [7, -33],
  [-9, -39],
  [-3, -41],
  [3, -41],
  [9, -39],
  [0, -29],
]);

const awayFromBurst = wholeParty([
  [-26, 2],
  [26, 2],
  [-24, 14],
  [24, 14],
  [-14, 20],
  [-5, 24],
  [5, 24],
  [14, 20],
]);

const iceDualspellResolve = {
  t1: [0, -15] as [number, number],
  t2: [-4, -4] as [number, number],
  h1: [15, 0] as [number, number],
  h2: [4, -4] as [number, number],
  d1: [0, 15] as [number, number],
  d2: [-15, 0] as [number, number],
  d3: [4, 4] as [number, number],
  d4: [-4, 4] as [number, number],
};

const iceflameSafe = wholeParty([
  [14, -7],
  [22, -7],
  [30, -7],
  [38, -7],
  [14, 7],
  [22, 7],
  [30, 7],
  [38, 7],
]);

const rockbreakerDodged = wholeParty([
  [16, -16],
  [24, -24],
  [16, 16],
  [24, 24],
  [-16, 16],
  [-24, 24],
  [-16, -16],
  [-24, -24],
]);

const underBoss = {
  t1: [0, -9] as [number, number],
  t2: [-7, -4] as [number, number],
  h1: [7, -4] as [number, number],
  h2: [-8, 4] as [number, number],
  d1: [8, 4] as [number, number],
  d2: [-5, 8] as [number, number],
  d3: [5, 8] as [number, number],
  d4: [0, 10] as [number, number],
};

const behindBoss = wholeParty(cluster(8, [0, 20], 7));

const charybdisDrop = {
  t1: [0, -11] as [number, number],
  t2: [-28, -28] as [number, number],
  h1: [9, 6] as [number, number],
  h2: [28, -28] as [number, number],
  d1: [-9, 6] as [number, number],
  d2: [0, 12] as [number, number],
  d3: [28, 28] as [number, number],
  d4: [-28, 28] as [number, number],
};

const rampagePartySouth = cluster(6, [0, 34], 6);
const rampageResolve = {
  t1: [-32, -30] as [number, number],
  t2: [32, -30] as [number, number],
  h1: rampagePartySouth[0]!,
  h2: rampagePartySouth[1]!,
  d1: rampagePartySouth[2]!,
  d2: rampagePartySouth[3]!,
  d3: rampagePartySouth[4]!,
  d4: rampagePartySouth[5]!,
};

export const anabaseios9 = withVisuals(guide, {
  'kokytos/comet-ecliptic-meteor': trialSequence({
    arena,
    captions: [
      'Comet: 3 proximity meteors drop; move to safe side',
      'Comet impacts resolve; one uncracked rock remains',
      'Ecliptic Meteor: hide behind the uncracked rock',
      'Burst: move away immediately after meteor lands',
    ],
    entities: [boss([0, 0], 0), add('rock', 'Rock', [0, -22], [1, 3])],
    frames: [undefined!, cometSafeSide, behindCometRock, awayFromBurst],
    keyStep: 2,
    effects: [
      { kind: 'circle', at: [-28, 20], r: 14, tone: 'danger', steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: [28, 20], r: 14, tone: 'danger', steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: [0, -22], r: 14, tone: 'danger', steps: [0, 1], resolve: 1 },
      { kind: 'cone', at: [0, 0], dir: 180, angle: 300, r: 49, tone: 'danger', steps: [1, 2], resolve: 2 },
      { kind: 'circle', at: [0, 0], r: 18, tone: 'fire', steps: [1, 2], resolve: 2 },
      { kind: 'circle', at: 'rock', r: 18, tone: 'danger', steps: [2, 3], resolve: 3 },
      { kind: 'arrow', from: [0, 14], to: [-28, -14], steps: [0, 1] },
      { kind: 'arrow', from: [-26, -18], to: [-6, -34], steps: [1, 2] },
      { kind: 'arrow', from: [0, -34], to: [22, 4], steps: [2, 3] },
    ],
    note: 'Three Comet impact locations and single uncracked rock position are illustrative; placement varies.',
    alt: 'Comet drops three proximity meteors, leaving one uncracked Comet rock. Move away from the impacts, hide behind the uncracked rock for Ecliptic Meteor, then run away before the rock explodes with Burst.',
  }),
  'kokytos/dualspell': trialSequence({
    arena,
    captions: [
      'Dualspell (Ice flash): safe hole tightens; 4 spread',
      'Hug close inside tightened hole; keep spreads apart',
    ],
    frames: [undefined!, iceDualspellResolve],
    keyStep: 1,
    effects: [
      { kind: 'donut', at: 'boss', inner: 20, outer: 50, tone: 'ice', resolve: 1 },
      ...(['t1', 'h1', 'd1', 'd2'] as const).map(
        (on): Effect => ({ kind: 'marker', marker: 'spread', on, r: 5, resolve: 1 }),
      ),
    ],
    note: 'Ice-flashed Dualspell shown (tightened safe hole, small spreads). On Fire flash, the safe hole stays wide while 4 spreads expand; standalone Fire III has no donut (spread near outer wall).',
    alt: 'Dualspell combines four Fire III spread markers with a Blizzard III donut. On an Ice flash, hug Kokytos closely inside the tightened safe center while keeping spreads separate; on a Fire flash, spread outward inside the larger safe ring (or near the outer wall on standalone Fire III).',
  }),
  'kokytos/iceflame-summoning': trialSequence({
    arena,
    captions: [
      'Iceflame Summoning: Fire flashes to enlarge Fire Spheres',
      'Move opposite large spheres, clear of small AoEs',
    ],
    entities: [
      boss([0, 0], 0),
      add('f1', 'Fire', [-24, -20]),
      add('f2', 'Fire', [-24, 20]),
      add('i1', 'Ice', [24, -20]),
      add('i2', 'Ice', [24, 20]),
    ],
    frames: [undefined!, iceflameSafe],
    keyStep: 1,
    effects: [
      { kind: 'circle', at: [-24, -20], r: 30, tone: 'fire', resolve: 1 },
      { kind: 'circle', at: [-24, 20], r: 30, tone: 'fire', resolve: 1 },
      { kind: 'circle', at: [24, -20], r: 12, tone: 'ice', resolve: 1 },
      { kind: 'circle', at: [24, 20], r: 12, tone: 'ice', resolve: 1 },
      { kind: 'arrow', from: [0, 14], to: [22, 0], steps: [0, 1] },
    ],
    note: 'Fire-flashed pair shown (Ice flash reverses which pair grows); sphere layout and AoE radii are illustrative.',
    alt: 'Iceflame Summoning drops two Fire Spheres and two Ice Spheres, then flashes one element to enlarge that pair. Move opposite the enlarged spheres while staying outside the smaller spheres’ AoEs.',
  }),
  'kokytos/archaic-rockbreaker': trialSequence({
    arena,
    captions: [
      'Archaic Rockbreaker: stand outside the blue center',
      'Shockwave knocks back; watch lava lines travel',
      'Dodge away from where each lava line stops',
    ],
    frames: [wholeParty(ring(8, 18, 22.5)), wholeParty(ring(8, 34, 22.5)), rockbreakerDodged],
    keyStep: 2,
    effects: [
      { kind: 'circle', at: [0, 0], r: 14, tone: 'ice', steps: [0, 1], resolve: 1 },
      { kind: 'knockback', at: [0, 0], r: 24, tone: 'warn', steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [0, 0], dir: 0, width: 3, length: 30, tone: 'fire', steps: [1, 2], resolve: 2 },
      { kind: 'line', from: [0, 0], dir: 90, width: 3, length: 30, tone: 'fire', steps: [1, 2], resolve: 2 },
      { kind: 'line', from: [0, 0], dir: 180, width: 3, length: 30, tone: 'fire', steps: [1, 2], resolve: 2 },
      { kind: 'line', from: [0, 0], dir: 270, width: 3, length: 30, tone: 'fire', steps: [1, 2], resolve: 2 },
      { kind: 'circle', at: [0, -30], r: 13, tone: 'danger', steps: [1, 2], resolve: 2 },
      { kind: 'circle', at: [30, 0], r: 13, tone: 'danger', steps: [1, 2], resolve: 2 },
      { kind: 'circle', at: [0, 30], r: 13, tone: 'danger', steps: [1, 2], resolve: 2 },
      { kind: 'circle', at: [-30, 0], r: 13, tone: 'danger', steps: [1, 2], resolve: 2 },
    ],
    note: 'Knockback distance, lava-line count, speeds, and endpoint radii are illustrative; two lava-line waves resolve in sequence.',
    alt: 'Archaic Rockbreaker begins with Shockwave, a blue center knockback—stand just outside the blue area so you land short of the outer wall. Two waves of lava lines then travel outward and explode where they stop; dodge clear of the endpoints.',
  }),
  'kokytos/front-rear-combination': trialSequence({
    arena,
    captions: [
      'Front Combination + Outside Roundhouse: donut',
      'Tuck under Kokytos as Outside Roundhouse hits',
      'Swinging Kick cleaves front: move behind boss',
    ],
    frames: [wholeParty(ring(8, 22, 22.5)), underBoss, behindBoss],
    keyStep: 2,
    effects: [
      { kind: 'donut', at: 'boss', inner: 14, outer: 50, tone: 'danger', steps: [0, 1], resolve: 1 },
      { kind: 'half', at: [0, 0], dir: 0, tone: 'danger', steps: [0, 2], resolve: 2 },
      { kind: 'arrow', from: [0, -8], to: [0, 16], steps: [1, 2] },
    ],
    note: 'Front Combination + Outside Roundhouse (donut -> under, then behind) shown. Inside Roundhouse reverses step 1 (move out); Rear Combination reverses step 2 (move in front).',
    alt: 'Front or Rear Combination pairs a Roundhouse AoE with a 180-degree Swinging Kick cleave. Move under for Outside Roundhouse (donut) or out for Inside Roundhouse (center circle), then move behind Kokytos for Front Combination or in front for Rear Combination.',
  }),
  'kokytos/charybdis-beastly-roar': trialSequence({
    arena,
    captions: [
      'Charybdis: 4 marked players drop puddles outside',
      'Beastly Roar: align near center clear of puddles',
      'Knockback and spreads resolve away from puddles',
    ],
    frames: [charybdisDrop, wholeParty(ring(8, 10, 22.5)), wholeParty(ring(8, 34, 22.5))],
    keyStep: 2,
    effects: [
      { kind: 'puddle', at: [-28, -28], r: 8, tone: 'poison', steps: [0, 2], resolve: 1 },
      { kind: 'puddle', at: [28, -28], r: 8, tone: 'poison', steps: [0, 2], resolve: 1 },
      { kind: 'puddle', at: [28, 28], r: 8, tone: 'poison', steps: [0, 2], resolve: 1 },
      { kind: 'puddle', at: [-28, 28], r: 8, tone: 'poison', steps: [0, 2], resolve: 1 },
      { kind: 'knockback', at: [0, 0], r: 22, tone: 'warn', steps: [1, 2], resolve: 2 },
      ...partyIds.map(
        (on): Effect => ({ kind: 'marker', marker: 'spread', on, r: 8, steps: [1, 2], resolve: 2 }),
      ),
    ],
    note: 'Puddle locations, knockback distance, and spread radii are illustrative; knockback immunity works on Beastly Roar.',
    alt: 'Charybdis targets four players to drop persistent puddles near the outer arena. For Beastly Roar, align near the center (or use knockback immunity) and spread clear of both the puddles and other players.',
  }),
  'kokytos/gluttonous-rampage': trialSequence({
    arena,
    captions: [
      'Gluttonous Rampage: red tethers + center proximity',
      'Tanks stretch tethers purple NW/NE; party South',
    ],
    frames: [undefined!, rampageResolve],
    keyStep: 1,
    effects: [
      { kind: 'tether', from: 'boss', to: 't1', tone: 'fire', steps: [0, 0] },
      { kind: 'tether', from: 'boss', to: 't2', tone: 'fire', steps: [0, 0] },
      { kind: 'tether', from: 'boss', to: 't1', tone: 'poison', steps: [1, 1], resolve: 1 },
      { kind: 'tether', from: 'boss', to: 't2', tone: 'poison', steps: [1, 1], resolve: 1 },
      { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 1 },
      { kind: 'marker', marker: 'tankbuster', on: 't2', resolve: 1 },
      { kind: 'circle', at: [0, 0], r: 22, tone: 'danger', resolve: 1 },
      { kind: 'marker', marker: 'proximity', on: 'boss', resolve: 1 },
      { kind: 'arrow', from: [-4, -14], to: [-28, -26], steps: [0, 1] },
      { kind: 'arrow', from: [8, -14], to: [28, -26], steps: [0, 1] },
      { kind: 'arrow', from: [0, 18], to: [0, 30], steps: [0, 1] },
    ],
    note: 'NW/NE for tanks and South for party is a common convention; tether stretch threshold and Touchdown proximity radius are illustrative.',
    alt: 'Gluttonous Rampage places tankbuster tethers on both tanks and hits the center with Touchdown proximity damage. Both tanks stretch their tethers toward opposite outer corners (such as NW and NE) until they turn purple, while the rest of the party moves opposite (such as South).',
  }),
});
