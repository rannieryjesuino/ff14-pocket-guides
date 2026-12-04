import { polar } from '../../diagram/geometry';
import {
  addsAppear,
  cluster,
  FULL_PARTY,
  raidwide,
  spreadOut,
  staging,
  tankbuster,
} from '../../diagram/templates';
import type { Effect, Vec } from '../../diagram/types';
import { crownOfTheImmaculateMoveset as inventory } from '../movesets/crown-of-the-immaculate';
import type { Guide } from '../types';
import { add, boss, schematic, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena = { shape: 'circle' } as const;
const baseStaging = staging(FULL_PARTY);

const guide: Guide = {
  dutyId: inventory.dutyId,
  difficulty: 'normal',
  sources: inventory.sources,
  validation: {
    status: 'approved',
    reviewedBy: 'ValerIA',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: inventory.researchedOn,
    notes:
      'Normal-mode (Lv. 79, iLvl 420 sync, 8-player) guide built from documentary sources and Astri’s independent pre-card moveset audit on 2026-12-04 (no video, raw combat log, or in-game verification). Coverage is partial: Down for the Count, Guilty Verdict, and Manacle remain unconfirmed gaps in the moveset inventory, and exact Phase 1 nameplate, Daybreak vs Day Break spelling, Soul and Body vs Winged Reprobation cast-bar mapping for the S-shaped rotating lanes, late Phase 2/3 order, and whether Normal has a hard final enrage remain unverified in play.',
  },
  encounters: [
    {
      id: 'innocence',
      name: 'Innocence',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Phase 1 takes place on an enclosed circular platform (no fall-off in Normal) and ends with a Phase 2 checkpoint at Exalted Plumes. Soak one player per Sinsphere circle while facing away from Enthrall. During Flaming Sword, burn tethered Forgiven Shame adds in sequence to drop Forgiven Venery’s shield before Immaculate Authority reaches 100%. Afterward, hold safe gaps through Rightful Reprobation’s sword replay, rotate with S-shaped sword lanes, step into cleared God Ray wedges, line up for Light Pillar, spread Drop of Light, and run far perpendicular to Beatific Vision’s centerline.',
      mechanics: [
        {
          id: 'flaming-sword',
          name: 'Flaming Sword (Add Intermission)',
          categories: ['adds', 'tether', 'enrage', 'raidwide'],
          severity: 'lethal',
          summary: true,
          tell: 'Innocence becomes untargetable, fills the Immaculate Authority gauge, and summons a shielded Forgiven Venery tethered to Forgiven Shame adds.',
          action:
            'Kill the tethered Forgiven Shame adds in sequence to drop Forgiven Venery’s shield, then burn the exposed Venery before Immaculate Authority hits 100% and group for Flaming Sword.',
          consequence:
            'Letting Immaculate Authority reach 100% causes Flaming Sword to wipe the party; higher gauge values increase the raidwide blast.',
          roles: {
            tank: 'Pick up Forgiven Venery when its shield drops and keep adds steady for cleave/focus.',
            healer: 'Keep the party topped through add damage and prepare mitigation and AoE healing for Flaming Sword.',
            dps: 'Focus the tethered Forgiven Shame in sequence first, then switch onto Forgiven Venery once its shield breaks.',
          },
          details: [
            'Forgiven Venery remains shielded until the Forgiven Shame adds are defeated.',
            'Flaming Sword ends the intermission with a gauge-scaled raidwide before Phase 3 begins.',
          ],
          uncertain:
            'Exact HP trigger (~60% HP per Gamer Escape) and whether Guilty Verdict or Manacle appear in Normal remain unconfirmed.',
        },
        {
          id: 'sinsphere-enthrall',
          name: 'Sinsphere + Enthrall',
          categories: ['tower', 'gaze', 'debuff'],
          severity: 'high',
          summary: true,
          tell: 'Four falling-orb Sinsphere circles appear on the floor at the same time Innocence casts the Enthrall gaze.',
          action:
            'Stand one player inside each Sinsphere circle to soak it while facing your character away from Innocence for Enthrall.',
          consequence:
            'Unsoaked circles blast the party with heavy raid damage; looking at Innocence during Enthrall inflicts Confusion.',
          roles: {
            tank: 'Soak a nearby circle if needed while keeping your character turned away from the boss.',
            healer: 'Watch for Confusion or unsoaked-orb damage and recover the party promptly.',
            dps: 'Fill any open circle (one player per circle) and turn away before Enthrall finishes.',
          },
          details: [
            'Only one player is needed in each of the four circles; everyone else stays safely outside while facing away.',
          ],
        },
        {
          id: 'rightful-reprobation',
          name: 'Rightful Reprobation',
          categories: ['line', 'debuff'],
          severity: 'high',
          summary: true,
          tell: 'Innocence jumps to the center and fires outward line AoEs that linger as floating swords at the ends.',
          action:
            'Step into the safe gaps between the initial outward lines and stay in those gaps until the floating swords finish repeating the exact same lanes.',
          consequence:
            'Moving back into a resolved line early gets clipped by the returning sword replay, dealing heavy damage and Physical Vulnerability Up.',
          details: [
            'The safe gaps between the outward lines remain safe for the second hit; wait for the replay volley to resolve before recentering.',
          ],
          uncertain:
            'The complete list of other Normal attacks that inflict Physical Vulnerability Up or Vulnerability Up is unconfirmed.',
        },
        {
          id: 'rotating-swords',
          name: 'Rotating S-Shaped Swords',
          categories: ['line', 'aoe'],
          severity: 'high',
          summary: true,
          tell: 'Curved S-shaped sword AoE lanes materialize across the arena and rotate step by step.',
          action:
            'Move into an open pocket beside the S-shaped lanes and rotate clockwise or counterclockwise with the safe pocket until the sweep ends.',
          consequence: 'Standing in the rotating sword lanes deals heavy avoidable AoE damage.',
          details: [
            'Shown separately from Rightful Reprobation’s outward-and-return straight lines.',
          ],
          uncertain:
            'Console Games Wiki lists this separately as Soul and Body in Phase 2, while Gamer Escape and Thonky describe the spinning S-shaped pattern under Winged Reprobation; exact Normal cast-bar name is unconfirmed.',
        },
        {
          id: 'winged-reprobation',
          name: 'Winged Reprobation',
          categories: ['line', 'aoe'],
          severity: 'high',
          summary: true,
          tell: 'Paired floating swords embed around the arena and telegraph crossing line AoEs in sequence.',
          action:
            'Read the glowing sword orientations, wait in an unlined lane for the first set, then move into a cleared lane as subsequent lines appear.',
          consequence: 'Getting clipped by the sword lines deals heavy AoE damage.',
        },
        {
          id: 'god-ray',
          name: 'God Ray',
          categories: ['cone', 'aoe'],
          severity: 'high',
          summary: true,
          tell: 'Innocence moves to the center and telegraphs three sequential waves of expanding conal AoEs.',
          action:
            'Wait in a safe wedge between the first cones, then step into a wedge that already resolved as the later waves shift.',
          consequence: 'Standing inside an active cone wave deals heavy AoE damage.',
          details: [
            'Keep moving into freshly cleared cones rather than holding one fixed spot across all three waves.',
          ],
        },
        {
          id: 'light-pillar',
          name: 'Light Pillar',
          categories: ['line', 'stack'],
          severity: 'high',
          summary: true,
          tell: 'A line-stack marker targets a random player with an arrow-lined beam path from Innocence.',
          action:
            'Line up together with the marked player along the beam path so the party splits the linear damage.',
          consequence: 'Failing to share the line stack leaves the target or a small group to take heavy burst damage.',
          roles: {
            healer: 'Heal the stacked party promptly after the line stack resolves.',
          },
        },
        {
          id: 'beatific-vision',
          name: 'Beatific Vision',
          categories: ['proximity', 'line'],
          severity: 'high',
          summary: true,
          tell: 'Innocence leaps to the edge of the arena and prepares a centerline proximity charge across the platform.',
          action:
            'Run far perpendicular to the centerline toward the side walls so proximity damage drops off.',
          consequence: 'Staying near the centerline deals heavy proximity-scaled damage.',
          roles: {
            healer: 'Top off the party after the charge; players near the center take much more damage.',
          },
        },
        {
          id: 'drop-of-light',
          name: 'Drop of Light',
          categories: ['spread', 'aoe'],
          severity: 'high',
          summary: true,
          tell: 'Circular spread markers target players during Phase 3.',
          action:
            'Marked players spread apart from teammates and each other so the circles do not overlap.',
          consequence: 'Overlapping Drop of Light circles stacks heavy AoE damage on nearby players.',
          details: [
            'Normal target selection is random; do not assume fixed target counts or roles.',
          ],
        },
        {
          id: 'heavenly-host',
          name: 'Heavenly Host (Phase 1 Adds)',
          categories: ['adds', 'raidwide', 'tankbuster'],
          severity: 'high',
          summary: true,
          tell: 'Innocence casts Heavenly Host and summons one Forgiven Venery and four Forgiven Shame adds.',
          action:
            'Off-tank picks up the adds and pulls them together while the party burns down the Forgiven Shame adds quickly.',
          consequence:
            'Forgiven Shame adds spam Scold’s Bridle raidwide AoEs, and Guiding Light buffs surviving adds with Vauthry’s Blessing.',
          roles: {
            tank: 'Off-tank grabs Forgiven Venery (Holy Sword tankbuster) and Forgiven Shame adds onto the boss for AoE cleave.',
            healer: 'Keep up with repeated Scold’s Bridle raidwides, especially if Guiding Light empowers the second wave.',
            dps: 'AoE and burn Forgiven Shame adds quickly before Guiding Light buffs them.',
          },
        },
        {
          id: 'righteous-bolt',
          name: 'Righteous Bolt',
          categories: ['tankbuster'],
          severity: 'high',
          summary: true,
          tell: 'Innocence winds up a heavy single-target tankbuster on the highest-enmity player.',
          action:
            'Main tank uses defensive mitigation and healers spot-heal; no tank swap is required in Normal.',
          consequence: 'Unmitigated hits deal heavy burst damage to the main tank.',
          roles: {
            tank: 'Mitigate each Righteous Bolt; no inferred lightning vulnerability swap applies in Normal.',
            healer: 'Top up the main tank before and after the hit.',
          },
        },
        {
          id: 'daybreak',
          name: 'Daybreak',
          categories: ['aoe'],
          severity: 'moderate',
          summary: false,
          tell: 'Ground-targeted circular AoE markers appear beneath players in Phase 1.',
          action: 'Step cleanly out of the ground circles before they detonate.',
          consequence: 'Avoidable AoE damage if caught inside a circle.',
          uncertain: 'Wiki sources alternate between Daybreak and Day Break; exact in-game spacing is unverified.',
        },
        {
          id: 'realmrazer',
          name: 'Realmrazer',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: false,
          tell: 'Phase 1 unavoidable room-wide magical cast.',
          action: 'Stay in healing range and mitigate moderate party-wide damage.',
          roles: {
            healer: 'Top up the party after Realmrazer.',
          },
        },
        {
          id: 'exalted-transition',
          name: 'Exalted Wing / Exalted Plumes',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: false,
          tell: 'Repeating Exalted Wing raidwides near the end of Phase 1, ending in Exalted Plumes below ~3% HP.',
          action:
            'Stay grouped for AoE healing through the transition; clearing Phase 1 fully heals the boss and sets the Phase 2 checkpoint.',
          roles: {
            healer: 'Heal through repeating Exalted Wing hits until Exalted Plumes triggers the Phase 2 transformation.',
          },
          uncertain:
            'Console Games Wiki notes a brief Down for the Count stun on Exalted Plumes; exact duration is unconfirmed.',
        },
        {
          id: 'shadowreaver',
          name: 'Shadowreaver',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: false,
          tell: 'Unavoidable heavy magical raidwide cast in Phase 2 and Phase 3.',
          action: 'Stay grouped for party mitigation and AoE healing.',
          roles: {
            healer: 'Mitigate and heal the party promptly after Shadowreaver.',
          },
        },
      ],
      phases: [
        {
          id: 'phase-1',
          name: 'Phase 1 — Initial Form (Vauthry / Innocence)',
          order: 'variable',
          sequence: [
            { mechanic: 'realmrazer' },
            { mechanic: 'heavenly-host', note: 'Burn Forgiven Shame adds; Guiding Light empowers the second wave.' },
            { mechanic: 'daybreak' },
            { mechanic: 'sinsphere-enthrall', note: 'One player per circle while facing away from the boss.' },
            { mechanic: 'exalted-transition', note: 'Transitions to Phase 2 and sets the Normal-mode checkpoint.' },
          ],
        },
        {
          id: 'phase-2',
          name: 'Phase 2 — Transformed Innocence',
          trigger: 'After Exalted Plumes (checkpoint)',
          order: 'variable',
          sequence: [
            { mechanic: 'righteous-bolt' },
            { mechanic: 'winged-reprobation' },
            { mechanic: 'rightful-reprobation', note: 'Hold safe gaps until the floating swords finish replaying the same lanes.' },
            { mechanic: 'rotating-swords', note: 'Follow safe pockets around the rotating S-shaped lanes.' },
            { mechanic: 'shadowreaver' },
          ],
        },
        {
          id: 'phase-intermission',
          name: 'Intermission — Flaming Sword Adds',
          trigger: 'Mid-Phase 2 (~60% HP, exact trigger unconfirmed)',
          order: 'fixed',
          sequence: [
            {
              mechanic: 'flaming-sword',
              note: 'Kill tethered Forgiven Shame adds in sequence, then kill exposed Forgiven Venery before 100% Immaculate Authority.',
            },
          ],
        },
        {
          id: 'phase-3',
          name: 'Phase 3 — Post-Add Gauntlet',
          trigger: 'After Flaming Sword',
          order: 'variable',
          sequence: [
            { mechanic: 'god-ray', note: 'Step into cleared wedges as subsequent cone waves fire.' },
            { mechanic: 'light-pillar', note: 'Line up together with the marked player.' },
            { mechanic: 'drop-of-light', note: 'Marked players spread apart.' },
            { mechanic: 'beatific-vision', note: 'Run far perpendicular to the centerline charge.' },
            { mechanic: 'rightful-reprobation' },
            { mechanic: 'rotating-swords' },
            { mechanic: 'winged-reprobation' },
            { mechanic: 'righteous-bolt' },
            { mechanic: 'shadowreaver' },
          ],
        },
      ],
    },
  ],
};

// Flaming Sword add intermission positions: Innocence untargetable north, shielded Venery center, Shame adds tethered in sequence.
const flamingStep1 = wholeParty([
  [0, -14],
  [12, -8],
  [-12, 16],
  [12, 16],
  [-22, -4],
  [-30, 4],
  [-14, 4],
  [22, 6],
]);
const flamingStep2 = wholeParty([
  [0, -14],
  [10, -8],
  [-10, 14],
  [10, 14],
  [-10, 4],
  [10, 4],
  [-6, 10],
  [6, 10],
]);

// Sinsphere + Enthrall: 4 towers at intercardinals, 1 player per tower while all 8 face away from center boss.
const sinsphereTowers: Vec[] = [
  [-24, -22],
  [24, -22],
  [-24, 22],
  [24, 22],
];
const sinsphereResolve = {
  t1: [0, -14] as Vec,
  t2: sinsphereTowers[0]!,
  h1: sinsphereTowers[1]!,
  h2: [0, 14] as Vec,
  d1: sinsphereTowers[2]!,
  d2: [-11, 0] as Vec,
  d3: [11, 0] as Vec,
  d4: sinsphereTowers[3]!,
};
const awayArrow = (p: Vec): Effect => {
  const deg = (Math.atan2(p[0], -p[1]) * 180) / Math.PI;
  return { kind: 'arrow', from: polar(deg, 4, p), to: polar(deg, 11, p), steps: [1, 1] };
};

// Rightful Reprobation: 8 outward lines along 0..315 (step 45), party holds mid-wedges (22.5 + 45*i) through replay.
const rightfulAngles = [0, 45, 90, 135, 180, 225, 270, 315];
const rightfulSafe = wholeParty(rightfulAngles.map((a) => polar(a + 22.5, 28)));

// Rotating S-shaped lanes: separate from Rightful Reprobation. Two arms + center spine rotate +60° clockwise.
function sBand(deg: number, steps: [number, number], resolve: number): Effect[] {
  return [
    { kind: 'line', from: polar(deg, 16), dir: (deg + 90) % 360, width: 8, length: 34, steps, resolve },
    { kind: 'line', from: polar(deg + 180, 18), dir: deg, width: 8, length: 36, steps, resolve },
    { kind: 'line', from: polar(deg + 180, 16), dir: (deg + 270) % 360, width: 8, length: 34, steps, resolve },
  ];
}
const rotPocket1A = cluster(4, polar(135, 28), 5);
const rotPocket1B = cluster(4, polar(315, 28), 5);
const rotStep1 = wholeParty([...rotPocket1A, ...rotPocket1B]);
const rotPocket2A = cluster(4, polar(195, 28), 5);
const rotPocket2B = cluster(4, polar(15, 28), 5);
const rotStep2 = wholeParty([...rotPocket2A, ...rotPocket2B]);

// Winged Reprobation: paired swords at [-36, -24] and [36, -24] fire crossing lanes, then sweep steeper so center opens.
const wingedWait = wholeParty([
  [-5, -26],
  [5, -26],
  [-34, 4],
  [34, 4],
  [-36, 12],
  [-28, 12],
  [28, 12],
  [36, 12],
]);
const wingedCenter = wholeParty(cluster(8, [0, 2], 7));

// God Ray: sequential 3-cone waves from center (0/120/240 then 60/180/300).
const godRayStep1 = wholeParty([
  polar(60, 24),
  polar(60, 33),
  polar(180, 24),
  polar(180, 33),
  polar(300, 24),
  polar(300, 33),
  polar(50, 29),
  polar(190, 29),
]);
const godRayStep2 = wholeParty([
  polar(0, 24),
  polar(0, 33),
  polar(120, 24),
  polar(120, 33),
  polar(240, 24),
  polar(240, 33),
  polar(350, 29),
  polar(130, 29),
]);

// Light Pillar: line stack on a random player (h1).
const lightPillarStart = {
  ...baseStaging,
  t1: [0, -24] as Vec,
  h1: [0, 29] as Vec,
};
const lightPillarEnd = wholeParty([
  [-2, 4],
  [2, 8],
  [0, 29],
  [0, 35],
  [-2, 12],
  [2, 16],
  [-2, 20],
  [2, 24],
]);

// Beatific Vision: far perpendicular to centerline charge.
const beatificSides = wholeParty([
  [-38, -14],
  [38, -14],
  [-36, -4],
  [36, -4],
  [-36, 6],
  [36, 6],
  [-38, 16],
  [38, 16],
]);

// Daybreak: 4 well-separated circles beneath players; targets step cleanly outside.
const daybreakPuddles: Vec[] = [
  [20, 18],
  [-20, 18],
  [26, -6],
  [-26, -6],
];
const daybreakStart = {
  t1: [0, -14] as Vec,
  t2: [10, -18] as Vec,
  h1: [-8, 12] as Vec,
  h2: [8, 12] as Vec,
  d1: daybreakPuddles[0]!,
  d2: daybreakPuddles[1]!,
  d3: daybreakPuddles[2]!,
  d4: daybreakPuddles[3]!,
};
const daybreakEnd = {
  ...daybreakStart,
  d1: [32, 26] as Vec,
  d2: [-32, 26] as Vec,
  d3: [38, -16] as Vec,
  d4: [-38, -16] as Vec,
};

export const crownOfTheImmaculate = withVisuals(guide, {
  'flaming-sword': trialSequence({
    arena,
    captions: [
      'Flaming Sword: shielded Venery tethers Forgiven Shame adds',
      'Kill tethered Forgiven Shame adds in sequence first',
      'Burn exposed Venery before 100% gauge, then heal raidwide',
    ],
    alt: 'During Flaming Sword, Innocence turns untargetable while Immaculate Authority charges. Players kill tethered Forgiven Shame adds in sequence to drop Forgiven Venery’s shield, burn the exposed Venery before the gauge reaches 100%, and group for the gauge-scaled raidwide.',
    entities: [
      boss([0, -40], 180),
      add('venery', 'Venery', [0, -2]),
      add('shame-w', 'Shame', [-24, 4], [0, 1]),
      add('shame-e', 'Shame', [24, 4], [0, 1]),
    ],
    frames: [baseStaging, flamingStep1, flamingStep2],
    effects: [
      { kind: 'circle', at: 'venery', r: 7, tone: 'neutral', steps: [0, 1] },
      { kind: 'tether', from: 'venery', to: 'shame-w', tone: 'danger', steps: [0, 1] },
      { kind: 'tether', from: 'venery', to: 'shame-e', tone: 'warn', steps: [0, 1] },
      { kind: 'marker', marker: 'target', on: 'shame-w', steps: [0, 1] },
      { kind: 'marker', marker: 'target', on: 'venery', steps: [2, 2] },
      { kind: 'raidwide', tone: 'danger', steps: [2, 2], resolve: 2 },
    ],
    keyStep: 1,
    note: 'Add count and layout are illustrative. Reaching 100% Immaculate Authority wipes the party.',
  }),

  'sinsphere-enthrall': trialSequence({
    arena,
    captions: [
      'Sinsphere + Enthrall: four falling-orb circles and a gaze',
      'Soak one player per circle while facing away from Innocence',
    ],
    alt: 'Four Sinsphere meteor circles appear simultaneously with Innocence’s Enthrall gaze. Four players each stand inside one circle while every party member turns away from Innocence until Enthrall resolves.',
    entities: [boss([0, 0], 180)],
    frames: [baseStaging, sinsphereResolve],
    effects: [
      ...sinsphereTowers.map((at): Effect => ({ kind: 'tower', at, r: 7, tone: 'warn', resolve: 1 })),
      { kind: 'marker', marker: 'gaze', on: 'boss', steps: [0, 1], resolve: 1 },
      ...Object.values(sinsphereResolve).map(awayArrow),
    ],
    keyStep: 1,
    note: 'Role assignment to towers is illustrative; any one player per circle works.',
  }),

  'rightful-reprobation': trialSequence({
    arena,
    captions: [
      'Rightful Reprobation: eight outward line AoEs from center',
      'Step into safe gaps as swords hold at the line ends',
      'Hold safe gaps — swords replay the exact same lanes',
    ],
    alt: 'Innocence jumps to the center and fires eight outward line AoEs that stop as floating swords. All eight players step into the safe gaps between the lines and remain there while the swords repeat the exact same lanes.',
    entities: [
      boss([0, 0], 180),
      ...rightfulAngles.map((a, i) => add(`sw-${i}`, 'Sword', polar(a, 42), [1, 2])),
    ],
    frames: [baseStaging, rightfulSafe, rightfulSafe],
    effects: [
      ...rightfulAngles.map(
        (dir): Effect => ({ kind: 'line', from: [0, 0], dir, width: 7, length: 48, steps: [0, 1], resolve: 1 }),
      ),
      ...rightfulAngles.map(
        (a): Effect => ({
          kind: 'line',
          from: polar(a, 42),
          dir: (a + 180) % 360,
          width: 7,
          length: 44,
          steps: [1, 2],
          resolve: 2,
        }),
      ),
      ...Object.values(rightfulSafe).map(
        (p): Effect => ({ kind: 'circle', at: p, r: 3.5, tone: 'safe', steps: [2, 2] }),
      ),
    ],
    keyStep: 2,
    note: 'Hold the safe gap until the second volley finishes; do not step back into resolved lines early.',
  }),

  'rotating-swords': trialSequence({
    arena,
    captions: [
      'Rotating S-shaped lanes: sweep across the arena',
      'Move into open pockets clear of the curved sword lanes',
      'Rotate with the safe pocket as the S-lanes turn',
    ],
    alt: 'Curved S-shaped sword lanes rotate across the platform. Players move into the open pockets beside the S-lanes and rotate along with the safe pocket until the pattern ends.',
    entities: [boss([0, 0], 180)],
    frames: [baseStaging, rotStep1, rotStep2],
    effects: [
      ...sBand(0, [0, 1], 1),
      ...sBand(60, [1, 2], 2),
      { kind: 'arrow', from: polar(145, 28), to: polar(185, 28), steps: [2, 2] },
      { kind: 'arrow', from: polar(325, 28), to: polar(5, 28), steps: [2, 2] },
    ],
    keyStep: 2,
    note: 'Geometry and rotation direction are illustrative; exact Normal cast-bar name (Soul and Body vs Winged Reprobation) is unconfirmed.',
  }),

  'winged-reprobation': trialSequence({
    arena,
    captions: [
      'Winged Reprobation: paired swords telegraph crossing lines',
      'Wait in unlined outer lanes as the first lines fire',
      'Move into the cleared center before the second lines fire',
    ],
    alt: 'Two floating swords project sequential crossing line AoEs across the platform. The party waits in unlined lanes for the first volley, then moves into the cleared center as the follow-up lines aim down the flanks.',
    entities: [
      boss([0, -14], 180),
      add('ws-w', 'Sword', [-36, -24]),
      add('ws-e', 'Sword', [36, -24]),
    ],
    frames: [baseStaging, wingedWait, wingedCenter],
    effects: [
      { kind: 'line', from: [-36, -24], dir: 135, width: 10, length: 95, steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [36, -24], dir: 225, width: 10, length: 95, steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [-36, -24], dir: 155, width: 10, length: 95, steps: [1, 2], resolve: 2 },
      { kind: 'line', from: [36, -24], dir: 205, width: 10, length: 95, steps: [1, 2], resolve: 2 },
      { kind: 'arrow', from: [-28, 10], to: [-8, 4], steps: [2, 2] },
      { kind: 'arrow', from: [28, 10], to: [8, 4], steps: [2, 2] },
    ],
    keyStep: 2,
    note: 'Sword positions and sequential line angles are illustrative.',
  }),

  'god-ray': trialSequence({
    arena,
    captions: [
      'God Ray: first wave of expanding center cones',
      'Wait in the safe wedges between the first cones',
      'Step into cleared wedges as the next wave shifts',
    ],
    alt: 'Innocence casts sequential waves of expanding conal AoEs from the center. The party waits in safe wedges between the first cones, then steps into freshly cleared wedges as subsequent waves fire.',
    entities: [boss([0, 0], 180)],
    frames: [baseStaging, godRayStep1, godRayStep2],
    effects: [
      ...[0, 120, 240].map(
        (dir): Effect => ({ kind: 'cone', at: [0, 0], dir, angle: 42, r: 50, steps: [0, 1], resolve: 1 }),
      ),
      ...[60, 180, 300].map(
        (dir): Effect => ({ kind: 'cone', at: [0, 0], dir, angle: 42, r: 50, steps: [1, 2], resolve: 2 }),
      ),
      { kind: 'arrow', from: polar(60, 26), to: polar(0, 26), steps: [2, 2] },
      { kind: 'arrow', from: polar(180, 26), to: polar(120, 26), steps: [2, 2] },
      { kind: 'arrow', from: polar(300, 26), to: polar(240, 26), steps: [2, 2] },
    ],
    keyStep: 2,
    note: 'Cone count and rotation step are illustrative; step into cleared cones as waves resolve.',
  }),

  'light-pillar': trialSequence({
    arena,
    captions: [
      'Light Pillar: line stack marker targets a player',
      'Line up along the beam path to share the damage',
    ],
    alt: 'Light Pillar marks a random player with a line-stack marker. All eight players align along the beam path with the marked player to split the linear damage.',
    entities: [boss([0, -10], 180)],
    frames: [lightPillarStart, lightPillarEnd],
    effects: [
      { kind: 'line', from: 'boss', dir: 180, width: 12, length: 54, tone: 'warn', resolve: 1 },
      { kind: 'marker', marker: 'line-stack', on: 'h1', steps: [0, 1], resolve: 1 },
      { kind: 'arrow', from: [-18, 16], to: [-6, 16], steps: [1, 1] },
      { kind: 'arrow', from: [18, 16], to: [6, 16], steps: [1, 1] },
    ],
    keyStep: 1,
    note: 'Target role and beam orientation are illustrative.',
  }),

  'beatific-vision': trialSequence({
    arena,
    captions: [
      'Beatific Vision: Innocence leaps to edge for line charge',
      'Move far perpendicular to the centerline toward side walls',
    ],
    alt: 'Innocence leaps to the arena edge and charges across the centerline with proximity-based line damage. All eight players move far perpendicular to the centerline toward the outer walls.',
    entities: [boss([[0, -38], [0, 38]], 180)],
    frames: [baseStaging, beatificSides],
    effects: [
      { kind: 'line', from: [0, -48], dir: 180, width: 28, length: 96, tone: 'danger', resolve: 1 },
      { kind: 'line', from: [0, -48], dir: 180, width: 12, length: 96, tone: 'fire', resolve: 1 },
      { kind: 'arrow', from: [-10, 0], to: [-30, 0], steps: [1, 1] },
      { kind: 'arrow', from: [10, 0], to: [30, 0], steps: [1, 1] },
    ],
    keyStep: 1,
    note: schematic,
  }),

  'drop-of-light': spreadOut({
    arena,
    targets: ['t2', 'h1', 'd2', 'd4'],
    r: 9,
    captions: [
      'Drop of Light: player-targeted spread circles in Phase 3',
      'Marked players spread apart so circles do not overlap',
    ],
    alt: 'Drop of Light places circular spread markers on players during Phase 3. Marked players spread out around the arena to avoid overlapping hits.',
    note: 'Target count and roles are illustrative; any marked players spread apart.',
  }),

  'heavenly-host': addsAppear({
    arena,
    bossAt: [0, -36],
    adds: [
      { id: 'venery', pos: [0, -20], label: 'Venery' },
      { id: 'shame-1', pos: [-22, -4], label: 'Shame' },
      { id: 'shame-2', pos: [22, -4], label: 'Shame' },
      { id: 'shame-3', pos: [-16, 16], label: 'Shame' },
      { id: 'shame-4', pos: [16, 16], label: 'Shame' },
    ],
    moves: {
      t1: [-4, -28],
      t2: [4, -14],
      d1: [-18, -2],
      d2: [18, -2],
      d3: [-14, 14],
      d4: [14, 14],
      h1: [-6, 22],
      h2: [6, 22],
    },
    captions: [
      'Heavenly Host: Forgiven Venery and four Forgiven Shame spawn',
      'Off-tank grabs adds; party burns Forgiven Shame quickly',
    ],
    alt: 'Heavenly Host summons one Forgiven Venery and four Forgiven Shame adds. The off-tank gathers the adds while DPS quickly burn the Forgiven Shame adds to stop repeated Scold’s Bridle raidwides.',
    note: schematic,
  }),

  'righteous-bolt': tankbuster({
    arena,
    caption: 'Righteous Bolt: MT mitigates tankbuster (no Normal swap)',
    alt: 'Righteous Bolt hits the highest-enmity tank for heavy single-target damage. The main tank mitigates while healers spot-heal; no tank swap is required in Normal.',
    note: schematic,
  }),

  daybreak: trialSequence({
    arena,
    captions: [
      'Daybreak: circular AoEs drop under players',
      'Step cleanly out of the ground circles before impact',
    ],
    alt: 'Daybreak places ground-targeted circular AoEs beneath players in Phase 1. Targeted players step out of the circles before they explode.',
    entities: [boss([0, 0], 180)],
    frames: [daybreakStart, daybreakEnd],
    effects: daybreakPuddles.map((at): Effect => ({ kind: 'circle', at, r: 7, resolve: 1 })),
    keyStep: 1,
    note: schematic,
  }),

  realmrazer: raidwide({
    arena,
    caption: 'Realmrazer: mitigate and heal Phase 1 raidwide',
    alt: 'Realmrazer deals unavoidable moderate party-wide magical damage in Phase 1. Stay grouped for healing.',
  }),

  'exalted-transition': raidwide({
    arena,
    caption: 'Exalted Wing / Plumes: heal transition into Phase 2',
    alt: 'Exalted Wing and Exalted Plumes deal party-wide damage at the end of Phase 1, transforming Innocence and setting the Phase 2 checkpoint.',
  }),

  shadowreaver: raidwide({
    arena,
    caption: 'Shadowreaver: mitigate and heal heavy raidwide',
    alt: 'Shadowreaver strikes the whole party with unavoidable heavy magical damage in Phase 2 and Phase 3. Stay grouped for mitigation and healing.',
  }),
});
