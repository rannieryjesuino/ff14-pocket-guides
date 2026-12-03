import { addsAppear, circlesUnder, raidwide, ring, sideCleave, soakTowers, spreadOut, stackOn, tankbuster } from '../../diagram/templates';
import type { Vec } from '../../diagram/types';
import { add, boss, schematic, trialSequence, wholeParty } from './arr-trial-visuals';
import { containmentBayS1T7Moveset } from '../movesets/containment-bay-s1t7';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const platform = { shape: 'circle', edge: 'deadly' } as const;
const rimBoss: Vec = [0, -44];
const impact: Vec = [0, -31];

const guide: Guide = {
  dutyId: 'containment-bay-s1t7',
  difficulty: 'normal',
  sources: containmentBayS1T7Moveset.sources,
  validation: {
    status: 'approved', aiAssisted: true, patchVerified: null, reviewedBy: 'ValerIA',
    researchedOn: containmentBayS1T7Moveset.researchedOn,
    notes: "The Normal add check, knockbacks, towers and air-current rescue are documented. The separate Pillar of Severity log entry and other unverified casts remain open.",
  },
  encounters: [{
    id: 'sephirot', name: "Sephirot",
    coverage: { summary: 'partial', detailed: 'partial' },
    overview: "Share Fiendish Rage, clear the adds and watch the open edge in the giant phase. Kill Storm of Words and ride its air current to avoid Impact of Hod.",
    mechanics: [
      {
        id: "storm", name: "Storm of Words / Revelation", categories: ["adds", "enrage"],
        severity: 'lethal', summary: true,
        tell: "Storm of Words begins a long Revelation cast.",
        action: "Switch to Storm of Words immediately and kill it before Revelation. Finish any other adds afterward.",
        consequence: "Revelation can wipe the party and leaves no current for the sweep.",
        roles: { dps: "Stop hitting the boss and focus the Storm of Words as soon as it appears." },
      },
      {
        id: "wind", name: "Coronal Wind / Impact of Hod", categories: ["arena", "knockback", "stack"],
        severity: 'lethal', summary: true,
        tell: "Vertical arrows mark the air current left by Storm of Words.",
        action: "Group inside the current as the arrows appear so Ascension lifts you over Impact of Hod.",
        consequence: "The sweep can knock out anyone who stays on the floor.",
      },
      {
        id: "mercy", name: "Pillar of Mercy", categories: ["knockback", "arena"],
        severity: 'lethal', summary: true,
        tell: "A blue circle marks the next fist impact.",
        action: "Stand just outside each blue circle on its inward side so the knockback carries you across the platform.",
        details: [
          "Read each circle as it appears. Standing inside the impact causes damage and lining up on the outside can send you off the edge.",
        ],
      },
      {
        id: "malkuth", name: "Malkuth", categories: ["knockback", "adds"],
        severity: 'lethal', summary: true,
        tell: "Sephirot lowers his face before blowing the party away.",
        action: "Move close to Sephirot before the push, then find the Storm of Words that follows it.",
      },
      {
        id: "transition", name: "Ein Sof Ohr", categories: ["adds", "raidwide", "arena"],
        severity: 'lethal', summary: true,
        tell: "Two waves of Binah and Cochma precede Sephirot's transformation.",
        action: "Kill the adds quickly to limit the gauge and shield the raidwide. The edge becomes unsafe afterward.",
      },
      {
        id: "rage", name: "Fiendish Rage", categories: ["stack"],
        severity: 'high', summary: true,
        tell: "A single player gets a stack marker.",
        action: "Group on the marked player to share the blast.",
      },
      {
        id: "ratzon", name: "Ratzon", categories: ["spread"],
        severity: 'high', summary: true,
        tell: "Several players carry green circles.",
        action: "Spread out enough that the green circles cannot overlap other players.",
      },
      {
        id: "ein", name: "Ein", categories: ["cleave"],
        severity: 'high', summary: true,
        tell: "Sephirot turns and briefly holds his arms up.",
        action: "Get behind him before the half-arena blast. A hit applies Vulnerability Up.",
        details: [
          "Some guides spell this attack Ain.",
        ],
      },
      {
        id: "earth", name: "Earth Shaker", categories: ["line", "spread"],
        severity: 'high', summary: true,
        tell: "Two players get prominent beam markers.",
        action: "Move the marked players away from each other and keep everyone else clear of both paths.",
      },
      {
        id: "towers", name: "Fiendish Wail", categories: ["tower", "raidwide"],
        severity: 'lethal', summary: true,
        tell: "Two red pillars appear on the floor.",
        action: "Put one player in each tower. Keep unassigned players out.",
        consequence: "An empty tower adds damage to the whole party.",
        roles: { tank: "Each tank can take a tower when available." },
      },
      {
        id: "adds", name: "Binah / Cochma", categories: ["adds", "cleave"],
        severity: 'high', summary: true,
        tell: "Small Binah and larger Cochma appear in waves.",
        action: "Kill the Binah first, then Cochma. Point Cochma's Empty Hand away from the group.",
        details: [
          "During the later Storm of Words wave, kill the Storm before the remaining adds.",
        ],
      },
      {
        id: "daat", name: "Da'at", categories: ["spread"],
        severity: 'high', summary: true,
        tell: "Sephirot charges a beam after the sweep.",
        action: "Separate to prevent overlapping hits, then regroup to heal.",
      },
      {
        id: "yesod", name: "Yesod", categories: ["aoe", "puddle"],
        severity: 'high', summary: true,
        tell: "Ground circles form beneath players near the knocks.",
        action: "Leave the circles as soon as the floor marks appear. Keep a route to the inward side of the next impact.",
      },
      {
        id: "chesed", name: "Chesed", categories: ["tankbuster"],
        severity: 'moderate', summary: false,
        tell: "Sephirot winds up a punch on the main tank.",
        action: "Mitigate the punch and keep the tank healthy.",
      },
      {
        id: "triple", name: "Triple Trial", categories: ["cone", "cleave"],
        severity: 'moderate', summary: false,
        tell: "Sephirot commits to a cone in front of him.",
        action: "Move clear of the frontal cone.",
      },
      {
        id: "tiferet", name: "Tiferet", categories: ["raidwide"],
        severity: 'moderate', summary: false,
        tell: "Sephirot casts an opening raidwide.",
        action: "Stay close enough for party heals and mitigation.",
      },
      {
        id: "spirit", name: "Spirit", categories: ["raidwide"],
        severity: 'moderate', summary: false,
        tell: "Green and orange orbs appear in the giant phase.",
        action: "Prepare to heal the party-wide blast.",
      },
    ],
    phases: [
      {
        id: "opening", name: "Sephirot on the platform", order: 'variable',
        sequence: [
          { mechanic: "chesed" }, { mechanic: "triple" }, { mechanic: "tiferet" }, { mechanic: "rage" },
          { mechanic: "ratzon" }, { mechanic: "ein" },
        ],
      },
      {
        id: "intermission", name: "The first two add waves", order: 'variable',
        sequence: [
          { mechanic: "adds" }, { mechanic: "transition" },
        ],
      },
      {
        id: "giant", name: "Giant Sephirot and the open edge", order: 'variable',
        sequence: [
          { mechanic: "mercy" }, { mechanic: "yesod" }, { mechanic: "earth" }, { mechanic: "towers" },
          { mechanic: "spirit" }, { mechanic: "malkuth" }, { mechanic: "storm" }, { mechanic: "wind" },
          { mechanic: "daat" },
        ],
      },
    ],
  }],
};

export const containmentBayS1T7 = withVisuals(guide, {
  storm: addsAppear({
    arena: platform, bossAt: rimBoss,
    adds: [{ id: 'storm', pos: [1,23], label: 'Storm of Words' }, { id: 'binah', pos: [25,4], label: 'Binah' }],
    moves: { t2: [28,-3], d1: [-7,27], d2: [9,27], d3: [-7,17], d4: [9,17] },
    captions: ['Storm of Words begins Revelation', 'Kill the Storm before its cast finishes'],
    alt: 'The party switches to Storm of Words before Revelation. A tank controls the smaller adds while DPS finish the Storm.',
    note: schematic,
  }),
  wind: trialSequence({
    arena: platform, captions: ['Coronal Wind appears where the Storm died', 'Stack inside it to rise above Impact of Hod'],
    alt: 'All eight players gather in the marked wind current. It lifts the party clear of Sephirot’s sweep.',
    entities: [boss(rimBoss,180), add('wind', 'Air current', [0,22])],
    frames: [wholeParty(ring(8,20)), wholeParty(ring(8,14,0,[0,22]))],
    effects: [
      { kind: 'circle', at: 'wind', r: 19, tone: 'safe' },
      { kind: 'arrow', from: [22,26], to: [22,10], steps: [1,1] },
    ],
    note: 'The green circle marks the launch point. The sweep covers the floor.',
  }),
  mercy: trialSequence({
    arena: platform, captions: ['Pillar of Mercy: a blue circle marks the impact', 'Stand just past it toward the center', 'Ride the knockback across the platform'],
    alt: 'The party lines up on the inner side of the fist impact and is knocked toward the opposite side instead of over the nearby edge.',
    entities: [boss(rimBoss,180)],
    frames: [
      wholeParty(ring(8,11)),
      wholeParty([[-10,-20],[-3,-18],[3,-18],[10,-20],[-10,-12],[-3,-10],[3,-10],[10,-12]]),
      wholeParty([[-18,5],[-5,11],[5,11],[18,5],[-15,18],[-5,22],[5,22],[15,18]]),
    ],
    effects: [
      { kind: 'circle', at: impact, r: 8, tone: 'ice', resolve: 2 },
      { kind: 'arrow', from: [0,-17], to: [0,19], steps: [1,2] },
    ],
    keyStep: 1, note: 'One impact is shown. Positions and push distance are illustrative.',
  }),
  malkuth: trialSequence({
    arena: platform, captions: ['Malkuth: Sephirot prepares a wind knockback', 'Start close so the push ends on the platform'],
    alt: 'Start near Sephirot. The wind pushes the group across the platform without taking them over the opposite edge.',
    entities: [boss(rimBoss,180)],
    frames: [wholeParty(ring(8,11,0,[0,-25])), wholeParty(ring(8,11,0,[0,15]))],
    effects: [{ kind: 'knockback', at: 'boss', r: 40, tone: 'warn', resolve: 1 }],
  }),
  transition: raidwide({ caption: 'Ein Sof Ohr: finish the adds and shield the group', alt: 'After the add gauge, Sephirot deals damage to all players and grows. The next phase has an open platform edge.' }),
  rage: stackOn({ target: 'h1', captions: ['Fiendish Rage: a stack marker appears', 'Gather to share the impact'], alt: 'All players move to the one stack marker and share Fiendish Rage.' }),
  ratzon: spreadOut({ targets: ['t2','h1','h2','d1','d2','d3'], r: 10, captions: ['Ratzon: green circles mark several players', 'Separate until the circles resolve'], alt: 'Marked players separate and keep their circles away from everyone else.', note: 'Illustrative target selection and spacing.' }),
  ein: sideCleave({ dangerDir: 0, captions: ['Ein: Sephirot turns and raises both arms', 'Move behind him before the blast'], alt: 'Sephirot hits the entire half in front of him. The party moves behind before impact.' }),
  earth: trialSequence({
    arena: platform, captions: ['Earth Shaker: two players get beam markers', 'Bait the marked hits away from each other'],
    alt: 'Two players fan toward opposite sides, leaving a gap for the rest of the party.',
    entities: [boss(rimBoss,180)],
    frames: [{}, wholeParty([[-10,-7],[10,-7],[-8,5],[8,5],[-31,14],[31,14],[-7,19],[7,19]])],
    effects: [
      { kind: 'marker', marker: 'target', on: 'd1', resolve: 1 },
      { kind: 'marker', marker: 'target', on: 'd2', resolve: 1 },
      { kind: 'cone', at: 'boss', dir: 'd1', angle: 23, r: 93, resolve: 1 },
      { kind: 'cone', at: 'boss', dir: 'd2', angle: 23, r: 93, resolve: 1 },
    ],
  }),
  towers: soakTowers({
    arena: platform, towers: [{ at: [-22,2], tone: 'fire' },{ at: [22,2], tone: 'fire' }], assign: { t1: 0, t2: 1 },
    captions: ['Fiendish Wail: two red towers appear', 'Soak each tower with one player'],
    alt: 'Each red tower needs one player. Two tanks are shown soaking while the group stays out.',
    note: schematic,
  }),
  adds: addsAppear({
    bossAt: null,
    adds: [{ id: 'cochma', pos: [23,0], label: 'Cochma' }, { id: 'binah', pos: [-20,8], label: 'Binah' }],
    moves: { t1: [33,0], t2: [-30,8], d1: [-17,17], d2: [-12,9], d3: [-21,20], d4: [-15,1] },
    captions: ['Binah and Cochma arrive in waves', 'Kill Binah first and point Cochma away'],
    alt: 'Two tanks control the adds while DPS prioritize Binah. Keep Cochma facing away from the group.',
    note: 'One add of each type is shown.',
  }),
  daat: spreadOut({ arena: platform, captions: ['Da’at: Sephirot charges a beam', 'Spread to avoid overlapping hits'], alt: 'Players separate after the sweep before the beam resolves.', note: schematic }),
  yesod: circlesUnder({ arena: platform, noBoss: true, targets: ['d1','d2','d4'], captions: ['Yesod: circles appear at player positions', 'Leave the marked circles before the hits'], alt: 'Players avoid the circles before positioning for the next knockback.', note: 'Representative circles and positions.' }),
  chesed: tankbuster({ caption: 'Chesed: mitigate Sephirot’s wind-up punch', alt: 'Sephirot punches the main tank. The tank mitigates and healers prepare a direct heal.' }),
  triple: trialSequence({
    captions: ['Triple Trial: Sephirot winds up a frontal cone', 'Everyone steps clear of the cone'],
    alt: 'The group moves out of the frontal cone while Sephirot is committed to its direction.',
    frames: [wholeParty(ring(8,18)),wholeParty([[-18,-2],[18,-2],[-19,8],[19,8],[-15,18],[15,18],[-6,25],[6,25]])],
    effects: [{kind:'cone',at:'boss',dir:0,angle:100,r:38,resolve:1}],
  }),
  tiferet: raidwide({ caption: 'Tiferet: mitigate and heal the party' }),
  spirit: raidwide({ arena: platform, caption: 'Spirit: prepare for the paired-orb raidwide' }),
});
