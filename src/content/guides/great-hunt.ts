import { cluster, FULL_PARTY, ring } from '../../diagram/templates';
import type { ArenaDef, Effect, Entity } from '../../diagram/types';
import { add, boss, schematic, trialSequence, wholeParty } from './arr-trial-visuals';
import { greatHuntMoveset } from '../movesets/great-hunt';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const steppeArena: ArenaDef = { shape: 'circle', noCompass: true };

const garulaCorpse: Entity = {
  kind: 'add',
  id: 'garula-corpse',
  label: 'Garula corpse',
  pos: [0, 4],
  size: 5.5,
};

const airborneRing = wholeParty(ring(8, 22, 15));
const airborneMid = wholeParty(ring(8, 24, 15));
const airborneStack = (() => {
  const spots = cluster(7, [0, 18], 5);
  return {
    t1: spots[0]!,
    t2: spots[1]!,
    h1: [0, 18] as [number, number],
    h2: spots[2]!,
    d1: spots[3]!,
    d2: spots[4]!,
    d3: spots[5]!,
    d4: spots[6]!,
  };
})();

const guide: Guide = {
  dutyId: 'great-hunt',
  difficulty: 'normal',
  sources: greatHuntMoveset.sources,
  validation: {
    status: 'approved',
    reviewedBy: 'ValerIA',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: greatHuntMoveset.researchedOn,
    notes:
      'Normal-mode (Lv. 70, 8-player) guide built from official Lodestone confirmation, Normal community references, and ValerIA’s independent pre-card audit (2026-12-03; documentary review without combat log or in-game verification). Coverage is partial: Roar, Sweeping Flames, Arena flame wall contact, and Burn/Poison/Stun trigger rates and cleansability remain open gaps in the moveset inventory.',
  },
  encounters: [
    {
      id: 'rathalos',
      name: 'Rathalos',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Regular 8-player trial with Monster Hunter rules. Rathalos ignores tank enmity, so watch his facing and wind-up tells to dodge charges, tail strikes, and fire breath. During the intermission, tanks pull Steppe wildlife and the Garula away from the group and mounted player, everyone bursts the Garula while a player completes the mount Active Time Maneuver, and the whole party hides behind the Garula corpse on the side away from Rathalos for King of the Skies. Once airborne, Scalebound suppresses regular HP healing (use limited Duty Action Mega Potions before dropping too low; shields still mitigate), Ground Fireball spreads while Airborne Fireball stacks then exits lingering flames, and landing hits builds the Down Gauge to knock Rathalos down and expose his tail.',
      mechanics: [
        {
          id: 'king-of-the-skies',
          name: 'King of the Skies',
          categories: ['raidwide', 'arena', 'enrage'],
          severity: 'lethal',
          summary: true,
          tell: 'After the Garula intermission, Rathalos prepares a massive arena-wide fiery breath.',
          action: 'Shelter directly behind the defeated Garula corpse on the side away from Rathalos.',
          consequence: 'Standing in the open, failing to kill the Garula in time, or failing the mount check can wipe the party.',
          details: [
            'Do not try to skip the Garula or mount check; both must succeed so the corpse is available for cover.',
            'Position tightly behind the Garula corpse with the body directly between you and Rathalos.',
          ],
        },
        {
          id: 'garula-intermission',
          name: 'Garula, Steppe Adds & Mount',
          categories: ['adds', 'arena'],
          severity: 'lethal',
          summary: true,
          tell: 'Steppe wildlife (Coeurl, Sheep, Yamaa) and a large Garula enter while Rathalos moves to center with a mount prompt.',
          action: 'Tanks pull adds and the Garula away from the group and mounted player; one player mounts Rathalos for the Active Time Maneuver while everyone focuses the Garula quickly.',
          consequence: 'Failing to defeat the Garula or failing the mount Active Time Maneuver leaves the party exposed to King of the Skies and can wipe the group.',
          details: [
            'Rathalos cannot be tanked normally, but Steppe wildlife and the Garula respond to tank enmity.',
            'Keep the Garula and adds angled away from the party and away from the mounted player.',
            'Scalebound has not started yet, so healers can still heal the mounted player during the Active Time Maneuver.',
          ],
          roles: {
            tank: 'Pick up the Garula and Steppe wildlife immediately and hold them away from the group and mounted rider.',
            healer: 'Keep the tanks, group, and mounted rider healthy before Scalebound starts.',
            dps: 'Have one player mount Rathalos and finish the Active Time Maneuver while everyone else burns the Garula quickly.',
          },
        },
        {
          id: 'scalebound-potions',
          name: 'Scalebound & Mega Potions',
          categories: ['debuff', 'arena'],
          severity: 'high',
          summary: true,
          tell: 'After King of the Skies, Rathalos takes flight and applies Scalebound across the party.',
          action: 'Use your Duty Action Mega Potions before HP drops too low; regular healing spells cannot restore HP while Scalebound is active.',
          consequence: 'Waiting too long to drink a Mega Potion leaves you vulnerable to follow-up fireballs or swoops.',
          details: [
            'Normal sources report 10 Mega Potions per player via the Duty Action.',
            'Shields and damage mitigation still reduce incoming hits, even though they do not restore HP.',
            'Regular 8-player Normal allows standard party raises (unlike Extreme’s 4-player limited-death rule).',
          ],
          roles: {
            tank: 'Use personal and party mitigation proactively and drink Mega Potions before getting low.',
            healer: 'Prioritize shields and damage mitigation (which still work without restoring HP) and raise fallen allies as needed; use your own Mega Potions early.',
            dps: 'Watch your own health bar closely and drink a Mega Potion early rather than waiting for heals.',
          },
        },
        {
          id: 'fireball-airborne',
          name: 'Fireball (Airborne — Stack)',
          categories: ['stack', 'puddle'],
          severity: 'high',
          summary: true,
          tell: 'While Rathalos is airborne, a stack marker appears on one player.',
          action: 'Gather on the marked player to share the hit, then immediately move out of the lingering flames.',
          consequence: 'Failing to share deals heavy damage under Scalebound, and standing in the lingering flame puddle burns away HP.',
          details: [
            'Opposite of Ground Fireball: Ground Fireball spreads away, whereas Airborne Fireball is a stack marker followed by lingering ground flames.',
            'Use shields/mitigation if available before impact, and drink a Mega Potion afterward if HP is low.',
          ],
          roles: {
            healer: 'Shield the group before the airborne stack hits since regular HP recovery is suppressed by Scalebound.',
          },
        },
        {
          id: 'fireball-ground',
          name: 'Fireball (Ground — Spread)',
          categories: ['spread', 'aoe'],
          severity: 'high',
          summary: true,
          tell: 'During the ground phase, a targeted Fireball marker appears on one player.',
          action: 'Move away from allies if marked so the blast does not clip the rest of the party.',
          consequence: 'Staying stacked splashes heavy fire damage across nearby teammates.',
          details: [
            'Opposite of Airborne Fireball: spread away when marked on the ground, then switch to stacking once Rathalos flies.',
          ],
          roles: {
            healer: 'Regular healing still works during the ground phase before Scalebound begins.',
          },
        },
        {
          id: 'rush',
          name: 'Rush (No-Enmity Charge)',
          categories: ['line'],
          severity: 'high',
          summary: true,
          tell: 'Rathalos ignores aggro, turns directly toward a player, and poses with a roar tell.',
          action: 'Read his facing and sidestep perpendicular to his charge path.',
          consequence: 'Standing in his path deals heavy line damage and can disrupt or knock down caught players.',
          details: [
            'Because Rathalos has no traditional enmity table, any player can become the target at any time.',
            'Never try to outrun a charge straight backward along his facing axis; step sideways out of the lane.',
          ],
          roles: {
            tank: 'Do not expect enmity to hold Rathalos facing one direction; dodge by his facing tell like everyone else.',
          },
        },
        {
          id: 'mangle-tail-smash',
          name: 'Mangle & Tail Smash',
          categories: ['cone', 'cleave'],
          severity: 'high',
          summary: true,
          tell: 'Rathalos winds up a frontal bite/fire attack paired with a rear tail strike.',
          action: 'Move to Rathalos’s flanks instead of standing directly in front of his head or behind his tail.',
          consequence: 'Players caught in front or directly behind take heavy damage.',
          details: [
            'Watch his facing and body wind-up continuously since he pivots toward random party members.',
          ],
        },
        {
          id: 'tail-swing',
          name: 'Tail Swing',
          categories: ['cone', 'cleave'],
          severity: 'high',
          summary: true,
          tell: 'Rathalos twists his head and shifts his tail before sweeping wide around his flanks and rear.',
          action: 'Watch his neck/tail wind-up and step clear of the sweeping arc.',
          consequence: 'Lingering in the sweep arc deals heavy damage.',
        },
        {
          id: 'flaming-recoil',
          name: 'Flaming Recoil',
          categories: ['cone', 'knockback'],
          severity: 'high',
          summary: true,
          tell: 'Rathalos turns toward a target and lowers his head before blasting fire ahead while leaping backward.',
          action: 'Step off his front axis before the fire blast resolves.',
          consequence: 'Players caught in front take fire damage and knockback.',
          uncertain:
            'Normal references also mention Sweeping Flames as a frontal breath; whether it is a separate Normal cast or shares this tell remains unconfirmed.',
        },
        {
          id: 'down-gauge-tail',
          name: "Down Gauge & Wyvern's Tail",
          categories: ['adds'],
          severity: 'moderate',
          summary: true,
          tell: 'While Rathalos is airborne, a Down Gauge fills as the party lands hits.',
          action: 'Keep hitting Rathalos to knock him down, then burst him and focus his tail whenever it becomes targetable.',
          details: [
            'Filling the Down Gauge drops Rathalos to the ground for a sustained damage window.',
            'Switch to the exposed tail when it can be targeted while continuing to push boss damage.',
          ],
          roles: {
            dps: 'Keep uptime to build the Down Gauge and save burst for knockdown windows and the targetable tail.',
          },
        },
      ],
      phases: [
        {
          id: 'grounded',
          name: 'Phase 1 — Grounded',
          order: 'variable',
          sequence: [
            { mechanic: 'rush', note: 'Rathalos ignores enmity; read his facing and body tells.' },
            { mechanic: 'mangle-tail-smash', note: 'Stay on his flanks away from head and tail.' },
            { mechanic: 'tail-swing' },
            { mechanic: 'flaming-recoil' },
            { mechanic: 'fireball-ground', note: 'Marked player spreads away from the party.' },
            {
              note: 'Roar, Sweeping Flames, and exact Normal Burn/Poison/Stun trigger rates remain unconfirmed inventory gaps.',
            },
          ],
        },
        {
          id: 'garula-phase',
          name: 'Phase 2 — Steppe Adds, Garula & King of the Skies',
          trigger: 'Mid-fight intermission (exact Normal HP threshold unconfirmed)',
          order: 'fixed',
          sequence: [
            {
              mechanic: 'garula-intermission',
              note: 'Tanks hold wildlife and Garula away from group/rider; one player mounts Rathalos (ATM) while healers support them and everyone burns the Garula.',
            },
            {
              mechanic: 'king-of-the-skies',
              note: 'Hide behind the defeated Garula corpse on the side away from Rathalos.',
            },
          ],
        },
        {
          id: 'airborne',
          name: 'Phase 3 — Airborne & Scalebound',
          trigger: 'After King of the Skies',
          order: 'variable',
          sequence: [
            {
              mechanic: 'scalebound-potions',
              note: 'Scalebound suppresses regular HP heals; use limited Duty Action Mega Potions early and rely on shields/mitigation.',
            },
            {
              mechanic: 'fireball-airborne',
              note: 'Stack marker: share the hit together, then immediately exit the lingering flame puddle.',
            },
            { mechanic: 'rush', note: 'Continue reading facing tells for airborne dives/charges and fire attacks.' },
            { mechanic: 'down-gauge-tail', note: 'Build Down Gauge with hits; burst during knockdowns and target the tail when exposed.' },
            {
              note: 'Arena flame wall contact details and whether any hard enrage exists beyond King of the Skies remain unconfirmed.',
            },
          ],
        },
      ],
    },
  ],
};

export const greatHunt = withVisuals(guide, {
  'king-of-the-skies': trialSequence({
    arena: steppeArena,
    captions: [
      'King of the Skies: gather behind the Garula corpse',
      'Shelter on the corpse side away from Rathalos',
    ],
    alt: 'Rathalos unleashes King of the Skies from one side of the arena. All eight party members move behind the defeated Garula corpse on the side away from Rathalos to shelter from the fiery blast.',
    entities: [boss([0, -28], 180), garulaCorpse],
    frames: [
      {
        t1: [-18, -2],
        t2: [18, 2],
        h1: [-14, 18],
        h2: [14, 18],
        d1: [-6, -8],
        d2: [8, 12],
        d3: [-20, 12],
        d4: [20, 14],
      },
      {
        t1: [-6, 17],
        t2: [6, 17],
        d1: [-9, 22],
        d2: [-3, 22],
        d3: [3, 22],
        d4: [9, 22],
        h1: [-5, 27],
        h2: [5, 27],
      },
    ],
    effects: [
      { kind: 'raidwide', tone: 'fire', resolve: 1, steps: [0, 1] },
      { kind: 'cone', at: 'boss', dir: 180, angle: 90, r: 30, tone: 'fire', resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [0, 22], r: 12.5, tone: 'safe', steps: [0, 1] },
      { kind: 'arrow', from: [-18, -2], to: [-8, 16], steps: [0, 1] },
      { kind: 'arrow', from: [18, 2], to: [8, 16], steps: [0, 1] },
      { kind: 'arrow', from: [-6, -8], to: [-9, 19], steps: [0, 1] },
    ],
    keyStep: 1,
    note: 'Relative orientation only; keep the Garula corpse directly between you and Rathalos.',
  }),

  'garula-intermission': trialSequence({
    arena: steppeArena,
    captions: [
      'Wildlife and Garula enter; Rathalos offers mount prompt',
      'Tanks pull adds away; mount Rathalos; burst Garula',
    ],
    alt: 'During the intermission, tanks pull the Garula and Steppe wildlife away from the party and mounted player, one player mounts Rathalos for the Active Time Maneuver while receiving heals before Scalebound, and DPS focus the Garula down quickly.',
    entities: [
      boss([0, -8], 180),
      add('garula', 'Garula', [[22, -4], [28, -4]]),
      add('wildlife', 'Steppe adds', [[-22, 12], [-28, 16]]),
    ],
    frames: [
      {
        t1: [-14, 4],
        t2: [12, -2],
        h1: [-10, 20],
        h2: [10, 20],
        d1: [0, 6],
        d2: [-6, 14],
        d3: [6, 14],
        d4: [14, 10],
      },
      {
        t1: [-34, 18],
        t2: [36, -6],
        h1: [-8, 12],
        h2: [12, 16],
        d1: [0, -2],
        d2: [20, 4],
        d3: [24, 10],
        d4: [18, -10],
      },
    ],
    effects: [
      { kind: 'circle', at: 'garula', r: 7, tone: 'warn', steps: [0, 0] },
      { kind: 'circle', at: 'wildlife', r: 7, tone: 'warn', steps: [0, 0] },
      { kind: 'marker', marker: 'target', on: 'garula', steps: [1, 1] },
      { kind: 'circle', at: 'd1', r: 5.5, tone: 'safe', steps: [1, 1] },
      { kind: 'tether', from: 'h1', to: 'd1', tone: 'safe', steps: [1, 1] },
      { kind: 'tether', from: 't2', to: 'garula', tone: 'danger', steps: [1, 1] },
      { kind: 'tether', from: 't1', to: 'wildlife', tone: 'danger', steps: [1, 1] },
      { kind: 'arrow', from: [0, 6], to: [0, 0], steps: [1, 1] },
      { kind: 'arrow', from: [12, -2], to: [33, -6], steps: [1, 1] },
    ],
    keyStep: 1,
    note: 'D1 shown as mounted rider (any role can mount). Heals support the rider before Scalebound.',
  }),

  'scalebound-potions': trialSequence({
    arena: steppeArena,
    captions: [
      'Airborne: Scalebound suppresses regular HP healing',
      'Use Mega Potions early; shields still mitigate hits',
    ],
    alt: 'When Rathalos takes flight, Scalebound suppresses regular HP recovery across all eight players. Everyone uses Duty Action Mega Potions before HP drops too low while healers and tanks apply shields and mitigation.',
    entities: [boss([0, 0], 180)],
    frames: [airborneRing, airborneMid],
    effects: [
      { kind: 'donut', at: [0, 0], inner: 42, outer: 50, tone: 'fire', steps: [0, 1] },
      ...FULL_PARTY.map(
        ({ id }): Effect => ({ kind: 'circle', at: id, r: 5.5, tone: 'safe', steps: [1, 1] }),
      ),
      { kind: 'tether', from: 'h1', to: 't1', tone: 'safe', steps: [1, 1] },
      { kind: 'tether', from: 'h2', to: 'd2', tone: 'safe', steps: [1, 1] },
    ],
    keyStep: 1,
    note: 'Normal sources report 10 Mega Potions; green rings show self-heals and mitigation shields.',
  }),

  'fireball-airborne': trialSequence({
    arena: steppeArena,
    captions: [
      'Airborne Fireball: stack marker on one player',
      'Gather on the marked player to share the hit',
      'Exit the lingering flame puddle immediately',
    ],
    alt: 'Airborne Fireball places a stack marker on one player. All eight players stack together to share the damage, then immediately move out of the lingering flame puddle left behind.',
    entities: [boss([0, -14], 180)],
    frames: [
      {
        t1: [-16, -2],
        t2: [16, -2],
        h1: [0, 18],
        h2: [-18, 16],
        d1: [-10, 6],
        d2: [10, 6],
        d3: [18, 16],
        d4: [0, 30],
      },
      airborneStack,
      {
        t1: [-22, 4],
        t2: [22, 4],
        d1: [-24, 14],
        d2: [24, 14],
        d3: [-20, 28],
        d4: [20, 28],
        h1: [-14, 34],
        h2: [14, 34],
      },
    ],
    effects: [
      { kind: 'marker', marker: 'stack', on: 'h1', r: 9, resolve: 1, steps: [0, 1] },
      { kind: 'puddle', at: [0, 18], r: 12, tone: 'fire', steps: [2, 2] },
      { kind: 'arrow', from: [-4, 16], to: [-20, 14], steps: [2, 2] },
      { kind: 'arrow', from: [4, 16], to: [20, 14], steps: [2, 2] },
    ],
    keyStep: 1,
    note: 'Contrast with Ground Fireball (spread away). Puddle radius is illustrative.',
  }),

  'fireball-ground': trialSequence({
    arena: steppeArena,
    captions: [
      'Ground Fireball: marked player must spread away',
      'Move clear of allies so the blast misses the party',
    ],
    alt: 'Ground Fireball marks one player. That marked player spreads away from the rest of the eight-player party so the fire blast does not hit allies.',
    entities: [boss([0, -4], 180)],
    frames: [
      {
        t1: [-12, -16],
        t2: [12, -16],
        h1: [-16, 12],
        h2: [4, 18],
        d1: [-14, 2],
        d2: [-4, 12],
        d3: [12, 10],
        d4: [14, -4],
      },
      {
        t1: [-14, -18],
        t2: [6, -20],
        h1: [-20, 14],
        h2: [-4, 22],
        d1: [-18, 2],
        d2: [-10, 12],
        d3: [34, 16],
        d4: [6, -2],
      },
    ],
    effects: [
      { kind: 'marker', marker: 'spread', on: 'd3', r: 11, tone: 'fire', resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: 'd3', r: 11, tone: 'fire', resolve: 1, steps: [0, 1] },
      { kind: 'arrow', from: [12, 10], to: [30, 15], steps: [1, 1] },
    ],
    keyStep: 1,
    note: 'Contrast with Airborne Fireball (stack then exit flames). Blast radius is illustrative.',
  }),

  rush: trialSequence({
    arena: steppeArena,
    captions: [
      'Rush: Rathalos faces a player and poses to charge',
      'Sidestep perpendicular to his charge path',
    ],
    alt: 'Rathalos ignores tank enmity, turns directly toward a player, and charges straight ahead. Players in his path sidestep perpendicular to the charge line.',
    entities: [boss([[0, -20], [0, 20]], 180)],
    frames: [
      {
        t1: [-16, -12],
        t2: [16, -12],
        d1: [-2, 4],
        d2: [2, 18],
        d3: [-18, 10],
        d4: [18, 10],
        h1: [-14, 24],
        h2: [14, 24],
      },
      {
        t1: [-16, -12],
        t2: [16, -12],
        d1: [-20, 2],
        d2: [20, 18],
        d3: [-18, 10],
        d4: [18, 10],
        h1: [-14, 24],
        h2: [14, 24],
      },
    ],
    effects: [
      { kind: 'line', from: [0, -20], dir: 180, width: 14, length: 64, resolve: 1, steps: [0, 1] },
      { kind: 'arrow', from: [-2, 4], to: [-17, 2], steps: [1, 1] },
      { kind: 'arrow', from: [2, 18], to: [17, 18], steps: [1, 1] },
    ],
    keyStep: 1,
    note: 'Target and facing are dynamic; charge width is illustrative.',
  }),

  'mangle-tail-smash': trialSequence({
    arena: steppeArena,
    captions: [
      'Mangle & Tail Smash: wind-up hits front and rear',
      'Move to Rathalos’s flanks away from head and tail',
    ],
    alt: 'Rathalos prepares a frontal bite and rear tail strike simultaneously. All eight players move to his flanks away from both his head and tail.',
    entities: [boss([0, 0], 0)],
    frames: [
      {
        t1: [0, -18],
        t2: [18, -10],
        d1: [-6, 18],
        d2: [6, 18],
        d3: [-18, 8],
        d4: [18, 8],
        h1: [-24, -4],
        h2: [24, -4],
      },
      {
        t1: [-20, -6],
        t2: [20, -6],
        d1: [-24, 2],
        d2: [24, 2],
        d3: [-20, 8],
        d4: [20, 8],
        h1: [-28, -2],
        h2: [28, -2],
      },
    ],
    effects: [
      { kind: 'cone', at: 'boss', dir: 0, angle: 75, r: 36, tone: 'fire', resolve: 1, steps: [0, 1] },
      { kind: 'cone', at: 'boss', dir: 180, angle: 75, r: 36, tone: 'danger', resolve: 1, steps: [0, 1] },
      { kind: 'arrow', from: [0, -18], to: [-17, -7], steps: [1, 1] },
      { kind: 'arrow', from: [6, 18], to: [21, 5], steps: [1, 1] },
    ],
    keyStep: 1,
    note: 'Facing is relative to whichever target Rathalos turns toward; cone arcs are illustrative.',
  }),

  'tail-swing': trialSequence({
    arena: steppeArena,
    captions: [
      'Tail Swing: head turn signals a wide tail sweep',
      'Step clear of the sweeping tail arc',
    ],
    alt: 'Rathalos twists his head and sweeps his tail wide across his flank and rear. Nearby players step clear of the sweeping tail arc before it resolves.',
    entities: [boss([0, 0], 0)],
    frames: [
      {
        t1: [-12, -20],
        t2: [4, -22],
        d1: [-22, -12],
        d2: [14, 10],
        d3: [4, 18],
        d4: [-8, 16],
        h1: [-30, 14],
        h2: [-4, -30],
      },
      {
        t1: [-12, -20],
        t2: [4, -22],
        d1: [-22, -12],
        d2: [-26, -2],
        d3: [-24, 8],
        d4: [-14, -10],
        h1: [-34, 16],
        h2: [-4, -30],
      },
    ],
    effects: [
      { kind: 'cone', at: 'boss', dir: 150, angle: 160, r: 30, resolve: 1, steps: [0, 1] },
      { kind: 'arrow', from: [14, 10], to: [-21, -2], steps: [1, 1] },
      { kind: 'arrow', from: [4, 18], to: [-20, 8], steps: [1, 1] },
    ],
    keyStep: 1,
    note: 'Sweep direction and arc are illustrative; watch Rathalos’s head/tail turn.',
  }),

  'flaming-recoil': trialSequence({
    arena: steppeArena,
    captions: [
      'Flaming Recoil: boss lowers head to breathe ahead',
      'Step off the front axis as Rathalos leaps back',
    ],
    alt: 'Rathalos turns toward a target and blasts fire straight ahead while hopping backward. Players in front step laterally off his facing axis.',
    entities: [boss([[0, 4], [0, 22]], 0)],
    frames: [
      {
        t1: [0, -20],
        t2: [20, -12],
        d1: [-6, -14],
        d2: [6, -14],
        d3: [-20, 10],
        d4: [20, 10],
        h1: [-24, 20],
        h2: [24, 20],
      },
      {
        t1: [-22, -12],
        t2: [22, -12],
        d1: [-26, -2],
        d2: [26, -2],
        d3: [-20, 10],
        d4: [20, 10],
        h1: [-24, 20],
        h2: [24, 20],
      },
    ],
    effects: [
      { kind: 'cone', at: [0, 4], dir: 0, angle: 76, r: 36, tone: 'fire', resolve: 1, steps: [0, 1] },
      { kind: 'arrow', from: [0, -20], to: [-18, -12], steps: [1, 1] },
      { kind: 'arrow', from: [6, -14], to: [22, -4], steps: [1, 1] },
    ],
    keyStep: 1,
    note: 'Cone size and hop distance are illustrative; dodge off his facing axis.',
  }),

  'down-gauge-tail': trialSequence({
    arena: steppeArena,
    captions: [
      'Airborne: land hits to build the Down Gauge',
      'Knockdown: burst Rathalos and focus his tail',
    ],
    alt: 'While Rathalos is airborne, all eight players keep landing hits to fill the Down Gauge. When Rathalos crashes down, the party bursts him and focuses his tail whenever it becomes targetable.',
    entities: [
      boss([0, -4], 0),
      add('tail', "Wyvern's Tail", [0, 12], [1, 1]),
    ],
    frames: [
      airborneRing,
      {
        t1: [-12, -8],
        t2: [12, -8],
        d1: [-9, 12],
        d2: [9, 12],
        d3: [-6, 20],
        d4: [6, 20],
        h1: [-18, 16],
        h2: [18, 16],
      },
    ],
    effects: [
      { kind: 'circle', at: 'boss', r: 10, tone: 'warn', steps: [0, 0] },
      { kind: 'marker', marker: 'target', on: 'tail', steps: [1, 1] },
      { kind: 'circle', at: 'tail', r: 6.5, tone: 'safe', steps: [1, 1] },
    ],
    keyStep: 1,
    note: schematic,
  }),
});
