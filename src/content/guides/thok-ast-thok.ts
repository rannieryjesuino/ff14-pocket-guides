import { polar } from '../../diagram/geometry';
import { addsAppear, frontalCone, inOrOut, raidwide, ring } from '../../diagram/templates';
import type { Effect, Vec } from '../../diagram/types';
import { add, boss, schematic, trialSequence, wholeParty } from './arr-trial-visuals';
import { thokAstThokMoveset } from '../movesets/thok-ast-thok';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const intactFence = [-26, -19, -11, -3, 5, 13, 21, 28];
const lanes: Effect[] = [-25, 0, 25].map((x) => ({
  kind: 'line', from: [x, -50], dir: 180, width: 10, length: 100, steps: [1, 1], resolve: 1, tone: 'fire',
}));
const laneGaps = wholeParty([[-36, -12], [-13, -18], [13, -14], [37, -10], [-36, 10], [-13, 12], [13, 14], [37, 10]]);
const inside = wholeParty(ring(8, 10));
const outer = wholeParty(ring(8, 34, 20));
const markedDirections: Record<string, Vec> = { t2: [0, -40], h1: [40, 0], d1: [0, 40], d4: [-40, 0] };

const guide: Guide = {
  dutyId: 'thok-ast-thok',
  difficulty: 'hard',
  sources: thokAstThokMoveset.sources,
  validation: {
    status: 'approved', aiAssisted: true, patchVerified: null, reviewedBy: 'ValerIA',
    researchedOn: thokAstThokMoveset.researchedOn,
    notes: "Both Hard-mode phases and the Gana check are documented. Several log-only actions remain open. Sources disagree about the named shield directions, so follow the active shield effects.",
  },
  encounters: [{
    id: 'ravana', name: "Ravana",
    coverage: { summary: 'partial', detailed: 'partial' },
    overview: "Kill Moon Ganas before Spirit Ganas. After Chandrahas, line up knockbacks with intact fence. Spread purple circles and numbered swords away from the party.",
    mechanics: [
      {
        id: "ganas", name: "Moon Gana / Spirit Gana", categories: ["adds", "enrage"],
        severity: 'lethal', summary: true,
        tell: "Moon and Spirit Ganas appear as Bloodlust rises.",
        action: "Kill Moon Ganas first, then finish the Spirit Ganas before Falling Laughter.",
        details: [
          "Moon Ganas start the sword-producing cast sooner. Their Fire and the Spirit Ganas' Blizzard add pressure during the check.",
        ],
      },
      {
        id: "chandrahas", name: "Bloody Fuller / Chandrahas", categories: ["raidwide", "enrage"],
        severity: 'lethal', summary: true,
        tell: "Ravana lifts the party with Bloody Fuller after the Ganas.",
        action: "Mitigate before the lift. Finish Ganas early so Laughing Moon has fewer swords to use.",
        consequence: "Leftover swords add damage and Vulnerability Up before Chandrahas.",
        roles: { healer: "Top the party before the lift and recover after the ultimate." },
      },
      {
        id: "pillars", name: "Pillars of Heaven", categories: ["knockback", "proximity"],
        severity: 'lethal', summary: true,
        tell: "Ravana prepares a push after sections of the fence break.",
        action: "Stand away from Ravana and line yourself up with intact fence behind you.",
        consequence: "The knockback can send you through a gap and off the platform.",
      },
      {
        id: "prelude", name: "Prelude to Slaughter", categories: ["aoe", "line", "donut"],
        severity: 'high', summary: true,
        tell: "Ravana readies his swords, then marks several fire lanes.",
        action: "Back out of the opening strike, dodge the lanes, then move to the center for the donut.",
      },
      {
        id: "slaughter", name: "Slaughter", categories: ["line", "spread", "knockback"],
        severity: 'lethal', summary: true,
        tell: "A two-way strike precedes a burning cross and two purple markers.",
        action: "Sidestep the opening strike. Send each marked player to a different clear quadrant and use an unmarked quadrant for the group.",
        details: [
          "Leave the cross lanes clear. The lingering flames apply Burn. Check the fence behind you before the opening knockback.",
        ],
      },
      {
        id: "swift", name: "Swift Slaughter", categories: ["line", "spread", "donut", "knockback"],
        severity: 'lethal', summary: true,
        tell: "Numbered white swords mark successive charge targets.",
        action: "Spread the numbered targets around the room and leave their charge paths clear. Move in for the donut, then out for the central hit.",
        details: [
          "The order follows the swords. Respect fence gaps when moving out for the last hit.",
        ],
      },
      {
        id: "surpanakha", name: "Surpanakha", categories: ["line", "tankbuster"],
        severity: 'high', summary: true,
        tell: "A red marker selects a player for repeated directional hits.",
        action: "If marked, hold the attacks away from the group. Everyone else clears that line until the final hit.",
        roles: { tank: "The off-tank commonly receives the red marker. Use mitigation and hold a clear direction." },
      },
      {
        id: "roses", name: "The Rose of Hate / The Rose of Conquest", categories: ["tether", "line", "spread"],
        severity: 'high', summary: true,
        tell: "Purple orbs tether to players while Ravana attacks in a line.",
        action: "Sidestep the line. Kite your orb away from teammates and separate to contain any explosion.",
        details: [
          "An orb explosion can apply Vulnerability Up. Keep the path clear of the group if contact is unavoidable.",
        ],
      },
      {
        id: "cleave", name: "Blinding Blade", categories: ["cleave"],
        severity: 'moderate', summary: false,
        tell: "Ravana strikes in front of himself toward the main tank.",
        action: "Face Ravana away from the group and leave his front clear.",
        roles: { tank: "Keep the boss facing away and mitigate heavy frontal hits." },
      },
      {
        id: "tapasya", name: "Tapasya", categories: ["cleave", "knockback"],
        severity: 'moderate', summary: false,
        tell: "Ravana starts a series of frontal swings.",
        action: "Keep the front clear. The main tank can sidestep after the first impact.",
      },
      {
        id: "seeing", name: "The Seeing Wing / The Seeing Tail", categories: ["cleave", "debuff"],
        severity: 'moderate', summary: false,
        tell: "Shields appear in two directions around Ravana.",
        action: "Attack through a visibly unshielded direction or wait for the shields to drop.",
      },
      {
        id: "stance", name: "Bloodlust and stances", categories: ["arena", "debuff"],
        severity: 'moderate', summary: false,
        tell: "The Bloodlust gauge and Ravana's stance change as the fight progresses.",
        action: "Watch for Slaughter patterns in the offensive stance and knockbacks or marks in the defensive stance.",
        details: [
          "Damage Up can accumulate as the fight continues. Swap to Ganas when they appear.",
        ],
      },
      {
        id: "atma", name: "Atma-Linga", categories: ["raidwide"],
        severity: 'moderate', summary: false,
        tell: "Ravana casts unavoidable party damage.",
        action: "Stay within healing range for possible repeated hits.",
      },
    ],
    phases: [
      {
        id: "opening", name: "Before the Ganas", order: 'variable',
        sequence: [
          { mechanic: "cleave" }, { mechanic: "tapasya" }, { mechanic: "seeing" }, { mechanic: "stance" },
          { mechanic: "prelude" }, { mechanic: "slaughter" },
        ],
      },
      {
        id: "intermission", name: "Ganas and the ultimate", order: 'variable',
        sequence: [
          { mechanic: "ganas" }, { mechanic: "chandrahas" },
        ],
      },
      {
        id: "fence", name: "Broken fence and later stances", order: 'variable',
        sequence: [
          { mechanic: "pillars" }, { mechanic: "surpanakha" }, { mechanic: "roses" }, { mechanic: "swift" },
          { mechanic: "slaughter" }, { mechanic: "atma" },
        ],
      },
    ],
  }],
};

export const thokAstThok = withVisuals(guide, {
  ganas: addsAppear({
    adds: [{ id: 'moon', pos: [-12, 20], label: 'Moon Gana' }, { id: 'spirit', pos: [23, 7], label: 'Spirit Gana' }],
    moves: { t2: [15, 7], d1: [-21, 20], d2: [-10, 28], d3: [-20, 13], d4: [-3, 22] },
    captions: ['Moon and Spirit Ganas begin casting', 'Focus Moon Ganas, then finish the Spirits'],
    alt: 'The DPS switch to the Moon Gana first while a tank picks up the Spirit Gana.',
    note: 'One of each Gana is shown.',
  }),
  chandrahas: raidwide({ caption: 'Chandrahas: mitigate before Bloody Fuller lifts you', alt: 'The party takes heavy unavoidable damage after Bloody Fuller. Kill Ganas before they produce swords and shield before the lift.' }),
  pillars: trialSequence({
    captions: ['Pillars of Heaven: find a surviving fence', 'The intact fence stops the outward push'],
    alt: 'The party moves away from Ravana and is pushed toward a piece of intact fence. Avoid lining up with a gap.',
    frames: [wholeParty(intactFence.map((x) => [x * 0.58, 26])), wholeParty(intactFence.map((x) => [x, 38]))],
    effects: [
      { kind: 'line', from: [-30, 40], dir: 90, width: 3, length: 60, tone: 'safe' },
      { kind: 'knockback', at: 'boss', r: 35, resolve: 1, tone: 'warn' },
    ],
    note: 'The green bar represents one surviving fence segment. Fence and push distance are schematic.',
  }),
  prelude: trialSequence({
    captions: ['Prelude to Slaughter: leave the sword strike', 'Dodge into gaps between the fire lanes', 'Move to the center for the donut'],
    alt: 'Back away for the first hit, step between the fire lanes, then run to the center before the donut resolves.',
    frames: [outer, laneGaps, inside],
    effects: [
      { kind: 'circle', at: 'boss', r: 21, tone: 'danger', steps: [0, 0], resolve: 0 },
      ...lanes,
      { kind: 'donut', at: 'boss', inner: 15, outer: 55, steps: [2, 2], resolve: 2 },
    ],
  }),
  slaughter: trialSequence({
    captions: ['Slaughter: clear the front and rear lane', 'Avoid the cross and isolate both purple circles'],
    alt: 'Players leave the initial lane. Two purple-marked players move to separate quadrants while everyone else stays in a clear quadrant.',
    frames: [outer, wholeParty([[-14, 16], [-23, 15], [-31, 15], [-15, 25], [27, 26], [27, -26], [-24, 24], [-32, 25]])],
    effects: [
      { kind: 'line', from: [0, -50], dir: 180, width: 13, length: 100, steps: [0, 0], resolve: 0 },
      { kind: 'line', from: [0, -50], dir: 180, width: 12, length: 100, steps: [1, 1], resolve: 1, tone: 'fire' },
      { kind: 'line', from: [-50, 0], dir: 90, width: 12, length: 100, steps: [1, 1], resolve: 1, tone: 'fire' },
      { kind: 'marker', marker: 'spread', on: 'd1', r: 12, resolve: 1 },
      { kind: 'marker', marker: 'spread', on: 'd2', r: 12, resolve: 1 },
    ],
  }),
  swift: trialSequence({
    captions: ['Swift Slaughter: split numbered swords', 'Keep the marked charge paths clear', 'Move in for the donut', 'Move out of the central hit'],
    alt: 'Numbered targets spread away from the group for the charges, then everyone moves into the center for the donut and back out for the last hit.',
    frames: [outer, { ...wholeParty([[-19, -22], [0, -40], [40, 0], [23, -18], [0, 40], [22, 22], [-23, 20], [-40, 0]]), ...markedDirections }, inside, outer],
    effects: [
      ...Object.keys(markedDirections).map((on): Effect => ({ kind: 'marker', marker: 'target', on, steps: [0, 1] })),
      ...Object.keys(markedDirections).map((dir): Effect => ({ kind: 'line', from: [0, 0], dir, width: 8, length: 50, steps: [1, 1], resolve: 1 })),
      { kind: 'donut', at: 'boss', inner: 15, outer: 54, steps: [2, 2], resolve: 2 },
      { kind: 'circle', at: 'boss', r: 26, steps: [3, 3], resolve: 3 },
    ],
    note: 'Charge lanes show the targets schematically. Read the numbered markers in game.',
  }),
  surpanakha: trialSequence({
    captions: ['Surpanakha: a red marker selects the target', 'Point the repeated hits away from the party'],
    alt: 'The red-marked player stands alone in front of Ravana while all other players leave the direction of the repeated hits.',
    frames: [{ t2: [12, -6] }, { t1: [-16, -9], t2: [0, -27] }],
    effects: [
      { kind: 'marker', marker: 'target', on: 't2', resolve: 1 },
      { kind: 'line', from: 'boss', dir: 't2', width: 10, length: 48, resolve: 1 },
    ],
  }),
  roses: trialSequence({
    captions: ['The Rose of Hate: orbs tether to players', 'Kite the orbs along separate paths'],
    alt: 'Tethered players move along different sides of the arena to keep their pursuing orbs away from the party and each other.',
    entities: [boss(), add('west', 'Orb', [[-11, -10], [-22, -10]]), add('east', 'Orb', [[11, -10], [22, -10]])],
    frames: [{ d1: [-18, 9], d2: [18, 9] }, { d1: [-35, 14], d2: [35, 14], t1: [12, 16] }],
    effects: [
      { kind: 'tether', from: 'west', to: 'd1', tone: 'danger' },
      { kind: 'tether', from: 'east', to: 'd2', tone: 'danger' },
      { kind: 'line', from: [0, 0], dir: 0, width: 12, length: 43, resolve: 1 },
    ],
    note: 'Two routes illustrate the response. More players can be tethered.',
  }),
  cleave: frontalCone({ captions: ['Blinding Blade: frontal tank hit', 'Keep everyone except the tank out of the front'], tankbuster: true, alt: 'Ravana faces the main tank away from the group. The party stays behind or to the sides.', note: schematic }),
  tapasya: trialSequence({
    captions: ['Tapasya: Ravana swings at the main tank', 'Sidestep the remaining frontal swings'],
    alt: 'The main tank receives the first swing, then sidesteps to escape the follow-up hits. The party keeps clear of the front.',
    frames: [{ t1: [0,-13] }, { t1: [-17,-9] }],
    effects: [{kind:'cone',at:'boss',dir:0,angle:74,r:32,resolve:1}],
  }),
  seeing: trialSequence({
    captions: ['Seeing Wing or Seeing Tail: shields appear', 'Strike through an open direction'],
    alt: 'Ravana covers two directions with shields. The party moves to one of the uncovered sides. Read the visible shield orientation in game.',
    frames: [outer, wholeParty([-60, -42, -24, -6, 120, 138, 156, 174].map((a) => polar(a + 20, 24)))],
    effects: [
      { kind: 'cone', at: 'boss', dir: 90, angle: 46, r: 35, tone: 'warn' },
      { kind: 'cone', at: 'boss', dir: 270, angle: 46, r: 35, tone: 'warn' },
    ],
    note: 'Example shield orientation. Follow the shields shown in game.',
  }),
  stance: inOrOut({ shape: 'donut', r: 16, captions: ['Offensive stance: a Slaughter donut marks the rim', 'Read the telegraph and move in for this pattern'], alt: 'One example of the offensive stance is a donut. Follow the visible telegraph and move into the middle when it appears.', note: 'Example: one offensive stance pattern.' }),
  atma: raidwide({ caption: 'Atma-Linga: stay in healing range', alt: 'Atma-Linga hits the whole party and can repeat. Stay within healing range.' }),
});
