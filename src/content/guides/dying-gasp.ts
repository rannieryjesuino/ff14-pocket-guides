import { polar } from '../../diagram/geometry';
import {
  cluster,
  enrage,
  FULL_PARTY,
  raidwide,
  ring,
  staging,
  tankbuster,
} from '../../diagram/templates';
import type { ArenaDef, Effect, Vec } from '../../diagram/types';
import { dyingGaspMoveset as inventory } from '../movesets/dying-gasp';
import type { Guide } from '../types';
import { add, boss, schematic, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const p1Arena: ArenaDef = { shape: 'circle', edge: 'wall' };
const p2Arena: ArenaDef = { shape: 'circle', edge: 'deadly' };
const baseStaging = staging(FULL_PARTY);

const p2Staging = wholeParty([
  [0, -20],
  [14, -14],
  [-16, 16],
  [16, 16],
  [-26, 8],
  [26, 8],
  [-10, 26],
  [10, 26],
]);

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
      'Normal-mode (Lv. 80, iLvl 410, 8-player) draft built from documentary sources and Astri\'s independent pre-card moveset audit on 2026-12-04 (no raw combat log, video, or in-game verification). Coverage is partial: unidentified add-phase casts (Ancient Aero, Ancient Water III, Ancient Darkness) and single-source Light in the Dark buff naming remain uncovered gaps in the inventory; exact HP transition thresholds, cast timings, Dark Eruption marker count, shared vs separate Aetherial Gaol count, and full Vulnerability Up triggers remain unverified in play.',
  },
  encounters: [
    {
      id: 'hades',
      name: 'Hades',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Phase 1 features a protective railing: read Bad Faith wall spikes, move out of Dark Eruption (twice under Double) and Broken Faith discs, and weave between Shadowspread cones. Burn Shadow of the Ancients waves before Fervor maxes while splitting spreads from the group stack. Phase 2 removes the outer railing—watch the center safe lane on Polydegmon\'s Predation versus flanks on Shadowstream, run behind Hades\'s raised arm on Echoes of the Lost, stay centered for Wall of the Lost, fill all glowing Doom circles, break Aetherial Gaols before Chorus of the Lost, mash the finale ATM, and burn Hades before Black Cauldron.',
      mechanics: [
        {
          id: 'black-cauldron',
          name: 'Black Cauldron & The Dark Devours',
          categories: ['enrage', 'raidwide'],
          severity: 'lethal',
          summary: true,
          tell: 'After the finale Active Time Maneuver, darkness encroaches with repeated The Dark Devours damage while Hades channels Black Cauldron.',
          action: 'Burn Hades to 0 HP before Black Cauldron finishes while healing through The Dark Devours.',
          consequence: 'Completing the Black Cauldron cast wipes the party.',
          roles: {
            healer: 'Keep party healing rolling through repeated The Dark Devours raidwide damage and darkness push.',
            dps: 'Use remaining burst and Limit Break to defeat Hades before Black Cauldron completes.',
          },
          details: [
            'The Dark Devours applies continuous raidwide pressure and darkness encroachment throughout the final DPS race.',
          ],
          uncertain: 'Exact Black Cauldron cast duration and Light in the Dark buff corroboration remain partial.',
        },
        {
          id: 'doom',
          name: 'Doom (Glowing Floor Circles)',
          categories: ['debuff', 'tower'],
          severity: 'lethal',
          summary: true,
          tell: 'The arena darkens, bright glowing circles appear on the floor (Normal wiki cites five), and the party receives Doom.',
          action: 'Step into the glowing floor circles—one player per circle—to cleanse Doom before its timer expires.',
          consequence: 'Leaving any glowing circle unfilled or failing to cleanse Doom in time kills players and can wipe the party.',
          details: [
            'Assign nearby players quickly so every indicated circle has one occupant rather than stacking multiple players in one ring while another sits empty.',
          ],
        },
        {
          id: 'captivity',
          name: 'Captivity (Aetherial Gaol & Chorus of the Lost)',
          categories: ['adds', 'aoe'],
          severity: 'lethal',
          summary: true,
          tell: 'Two random players are marked with tracking AoE circles, pulled to the center, and trapped inside Aetherial Gaol while Hades casts Chorus of the Lost.',
          action: 'Keep Captivity circles away from allies so extra players are not trapped, then immediately destroy the Aetherial Gaol before Chorus of the Lost completes.',
          consequence: 'Anyone still inside an Aetherial Gaol when Chorus of the Lost finishes is killed.',
          roles: {
            dps: 'Switch off Hades immediately and burn the Aetherial Gaol before Chorus of the Lost resolves.',
          },
          details: [
            'Marked players should keep their tracking circles clear of other party members so only the targeted players are pulled in.',
          ],
          uncertain: 'Whether two Captivity targets share one central Aetherial Gaol or separate gaols in Normal is unconfirmed.',
        },
        {
          id: 'wall-of-the-lost',
          name: 'Wall of the Lost (Center Knockback & Open Edges)',
          categories: ['knockback', 'arena'],
          severity: 'lethal',
          summary: true,
          tell: 'Hades prepares Wall of the Lost from the center of the unrailed Phase 2 platform.',
          action: 'Stand close to the center knockback origin or use knockback immunity (Arm\'s Length / Surecast) so you are not thrown over the edge.',
          consequence: 'Phase 2 has no protective railing; getting knocked or stepping off the platform kills you.',
          details: [
            'Phase 1 keeps a protective railing around the edge, whereas Phase 2 leaves all edges open and lethal.',
          ],
        },
        {
          id: 'shadow-of-the-ancients',
          name: 'Add Phase: Shadow of the Ancients & Fervor Gauge',
          categories: ['adds', 'enrage', 'stack', 'spread', 'raidwide'],
          severity: 'lethal',
          summary: true,
          tell: 'Hades becomes untargetable, waves of Shadow of the Ancients adds spawn, and the Fervor of the Ancients gauge begins filling.',
          action: 'Defeat every add wave before Fervor reaches 100 while taking spread markers away from the group stack, then recover after Ancient Dark IV.',
          consequence: 'Letting Fervor of the Ancients reach max wipes the party; lower Fervor reduces Ancient Dark IV raidwide damage.',
          roles: {
            tank: 'Pick up spawning Shadow of the Ancients waves promptly.',
            healer: 'Heal the stack group and mitigate the gauge-scaled Ancient Dark IV transition.',
            dps: 'Burn down all add waves quickly so Fervor does not max out.',
          },
          details: [
            'Console Games Wiki cites five waves of Shadow of the Ancients during the Normal add intermission.',
            'Split spread circle targets clear of the party while unmarked allies share the stack marker.',
          ],
          uncertain:
            'Exact Normal add-wave breakdown and individual add casts (Ancient Aero, Ancient Water III, Ancient Darkness) remain uncorroborated and marked partial.',
        },
        {
          id: 'life-in-captivity',
          name: 'Life in Captivity (Active Time Maneuver)',
          categories: ['debuff'],
          severity: 'lethal',
          summary: true,
          tell: 'Hades binds all players in chains with Life in Captivity and launches an Active Time Maneuver gauge.',
          action: 'Rapidly mash inputs to fill your Active Time Maneuver gauge and break free before the timer ends.',
          consequence: 'Failing the Active Time Maneuver individually KOs the player (not a whole-group wipe like The Seat of Sacrifice).',
          details: [
            'Be ready to heal and burst immediately once the party breaks free into The Dark Devours and Black Cauldron.',
          ],
          uncertain: 'Exact HP trigger for Life in Captivity and single-source Light in the Dark buff details remain unconfirmed.',
        },
        {
          id: 'bad-faith',
          name: 'Bad Faith',
          categories: ['line', 'arena'],
          severity: 'high',
          summary: true,
          tell: 'A dividing wall spans the arena with directional spikes/arrows pointing across each half.',
          action: 'Check the spikes on both halves of the wall and move behind the non-spiked safe sides before the line AoEs fire.',
          consequence: 'Standing in front of either spiked half deals heavy damage.',
          details: [
            'One half fires toward one side of the arena while the other half fires the opposite way, leaving two opposite quadrants safe.',
          ],
        },
        {
          id: 'dark-eruption',
          name: 'Dark Eruption (and Double)',
          categories: ['spread', 'aoe'],
          severity: 'high',
          summary: true,
          tell: 'Marked players get purple spread circles and ground AoEs beneath their feet; check if Hades previously cast Double.',
          action: 'Spread apart and step out of your dropped circle; if Double is active, move clear a second time immediately after the first hit.',
          consequence: 'Overlapping spreads or staying in a circle deals heavy damage.',
          details: [
            'Console Games Wiki cites five marked players per cast in Normal.',
          ],
          uncertain: 'Exact Dark Eruption target count (5 cited by wiki) is not corroborated across all Normal sources.',
        },
        {
          id: 'shadowspread',
          name: 'Shadowspread (and Double)',
          categories: ['cone', 'aoe'],
          severity: 'high',
          summary: true,
          tell: 'Hades telegraphs multiple directional cones radiating outward across the arena.',
          action: 'Stand in a safe gap between the cones; if Double is active, step into a just-resolved cone lane before the second wave hits the old gaps.',
          consequence: 'Getting clipped by the outgoing cones deals heavy damage.',
        },
        {
          id: 'broken-faith',
          name: 'Broken Faith',
          categories: ['aoe', 'debuff'],
          severity: 'high',
          summary: true,
          tell: 'Glowing orange-red floor spots mark where descending discs will detonate in wide circles.',
          action: 'Move into clear floor space or into an already-detonated spot to avoid the large circular explosions.',
          consequence: 'Getting hit deals heavy damage and inflicts Vulnerability Up.',
          uncertain: 'The complete list of Normal attacks that inflict Vulnerability Up remains unconfirmed.',
        },
        {
          id: 'ravenous-assault',
          name: 'Ravenous Assault',
          categories: ['tankbuster'],
          severity: 'high',
          summary: true,
          tell: 'Hades winds up a heavy single-target tankbuster on the main tank.',
          action: 'Main tank uses defensive mitigation; healers keep the tank topped off.',
          consequence: 'Severe damage on the highest-enmity tank.',
          roles: {
            tank: 'Mitigate Ravenous Assault; in Normal this is a single hit and does not require the Extreme tank swap.',
            healer: 'Top off the main tank before and after impact.',
          },
        },
        {
          id: 'shadowstream',
          name: 'Shadowstream',
          categories: ['line', 'cleave'],
          severity: 'high',
          summary: true,
          tell: 'A purple orb charges directly in front of Hades before firing a wide beam down the center of the platform.',
          action: 'Move out of the center lane onto the east or west flank while staying inside the open Phase 2 edges.',
          consequence: 'Heavy line damage to anyone left in the center lane.',
          details: [
            'Written Shadowstream in-game and Shadow Stream in some walkthroughs; this is the inverse of Polydegmon\'s Predation.',
          ],
        },
        {
          id: 'polydegmons-predation',
          name: "Polydegmon's Predation",
          categories: ['line', 'cleave'],
          severity: 'high',
          summary: true,
          tell: 'Hades prepares to cleave both east and west outer flanks of the platform simultaneously.',
          action: 'Move into the narrow north-to-south center lane until the outer flank cleaves finish.',
          consequence: 'Heavy cleave damage to anyone standing on the east or west flanks.',
          details: [
            'Inverse of Shadowstream: center is safe and both sides are hit. Some guides and Extreme references use the alias Polydegmon\'s Purgation.',
          ],
        },
        {
          id: 'echoes-of-the-lost',
          name: 'Echoes of the Lost',
          categories: ['cleave', 'aoe'],
          severity: 'high',
          summary: true,
          tell: 'Hades stretches one giant arm across a side of the arena before sweeping across the platform.',
          action: 'Run onto the side behind Hades\'s raised arm before the sweep resolves.',
          consequence: 'Heavy arena sweep damage and Vulnerability Up.',
          details: [
            'Also written Echo of the Lost in some guides; always check which arm is raised rather than memorizing a fixed side.',
          ],
        },
        {
          id: 'dual-strike',
          name: 'Dual Strike',
          categories: ['spread', 'tether'],
          severity: 'high',
          summary: true,
          tell: 'Two spread markers appear on players initially, and later casts overlap ordinary and tethered spread patterns.',
          action: 'Spread marked players safely apart so no AoE circles overlap allies.',
          consequence: 'Overlapping spread circles deal heavy combined damage.',
          details: [
            'In Normal, Dual Strike presents as spread markers (and later overlapping ordinary and tethered spread patterns) rather than a confirmed double tankbuster.',
          ],
        },
        {
          id: 'hellborn-yawp',
          name: 'Hellborn Yawp',
          categories: ['tankbuster', 'cone'],
          severity: 'high',
          summary: true,
          tell: 'Wide cone markers target the two highest-enmity players (tanks).',
          action: 'Both tanks spread toward opposite front flanks and direct their cones away from the party.',
          consequence: 'Heavy cone damage on anyone caught in either tank\'s cone.',
          roles: {
            tank: 'Hold top two enmity, separate to opposite flanks, and aim cones away from non-tanks.',
            healer: 'Heal both tanks after the two cones resolve.',
          },
        },
        {
          id: 'titanomachy',
          name: 'Titanomachy (Phase 2 Checkpoint)',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: false,
          tell: 'Hades unleashes an unavoidable dark magic blast across the entire Phase 2 platform.',
          action: 'Stay grouped for party mitigation and AoE healing.',
          roles: {
            healer: 'Mitigate and recover frequent Titanomachy raidwides throughout Phase 2.',
          },
          details: [
            'Wiping during Phase 2 restarts the party at the Phase 2 checkpoint rather than Phase 1.',
          ],
        },
      ],
      phases: [
        {
          id: 'phase-1',
          name: 'Phase 1 — Hades (Railed Arena)',
          order: 'variable',
          sequence: [
            { mechanic: 'ravenous-assault' },
            { mechanic: 'bad-faith' },
            { mechanic: 'dark-eruption', note: 'Watch for Double to repeat the drop a second time.' },
            { mechanic: 'shadowspread', note: 'Under Double, step into a resolved cone lane for the second wave.' },
            { mechanic: 'broken-faith' },
          ],
        },
        {
          id: 'add-phase',
          name: 'Add Phase — Shadow of the Ancients',
          trigger: 'Low Phase 1 HP (exact HP threshold unconfirmed)',
          order: 'variable',
          sequence: [
            { mechanic: 'shadow-of-the-ancients', note: 'Clear all waves before Fervor maxes; split spreads from the group stack.' },
            { note: 'Concludes with gauge-scaled Ancient Dark IV before Phase 2 transformation.' },
          ],
        },
        {
          id: 'phase-2',
          name: 'Phase 2 — Hades Transformed (Open Edges)',
          trigger: 'After Ancient Dark IV (wipe checkpoint)',
          order: 'variable',
          sequence: [
            { mechanic: 'titanomachy', note: 'Frequent raidwide dark magic throughout Phase 2.' },
            { mechanic: 'shadowstream', note: 'Center beam: move to east or west flanks.' },
            { mechanic: 'polydegmons-predation', note: 'Flanks cleaved: move to narrow center lane.' },
            { mechanic: 'echoes-of-the-lost', note: 'Run behind the raised arm.' },
            { mechanic: 'dual-strike', note: 'Spread markers cleanly (later casts overlap ordinary and tethered patterns).' },
            { mechanic: 'hellborn-yawp', note: 'Both tanks aim cones away from the party.' },
            { mechanic: 'wall-of-the-lost', note: 'Center knockback toward lethal unrailed edges.' },
            { mechanic: 'captivity', note: 'Destroy Aetherial Gaol before Chorus of the Lost.' },
            { mechanic: 'doom', note: 'Fill all indicated glowing floor circles (one player per circle).' },
          ],
        },
        {
          id: 'finale',
          name: 'Finale — Active Time Maneuver & Enrage',
          trigger: 'Life in Captivity (exact HP threshold unconfirmed)',
          order: 'fixed',
          sequence: [
            { mechanic: 'life-in-captivity', note: 'Mash inputs to break free (failure individually KOs).' },
            { mechanic: 'black-cauldron', note: 'Burn Hades while healing through The Dark Devours before Black Cauldron wipes the party.' },
          ],
        },
      ],
    },
  ],
};

// Bad Faith: NE and SW quadrants safe when west fires north and east fires south.
const badFaithSafe = wholeParty([
  [16, -16],
  [28, -12],
  [14, -28],
  [26, -24],
  [-16, 16],
  [-28, 12],
  [-14, 28],
  [-26, 24],
]);

// Dark Eruption + Double: 5 marked players (t2, h1, d1, d2, d3) drop twice and step clear each time.
const eruptionTargets = ['t2', 'h1', 'd1', 'd2', 'd3'] as const;
const eruptionStart = wholeParty([
  [0, -14],
  [-28, -14],
  [28, -14],
  [-10, 10],
  [-26, 18],
  [26, 18],
  [0, 30],
  [10, 10],
]);
const eruptionStep1 = wholeParty([
  [0, -14],
  [-18, -26],
  [32, 0],
  [-10, 10],
  [-32, 0],
  [16, 30],
  [-14, 28],
  [10, 10],
]);
const eruptionStep2 = wholeParty([
  [0, -14],
  [-30, -14],
  [28, -16],
  [-10, 10],
  [-28, 16],
  [26, 16],
  [0, 32],
  [10, 10],
]);
const eruptionWave1Spots: Vec[] = [
  [-28, -14],
  [28, -14],
  [-26, 18],
  [26, 18],
  [0, 30],
];
const eruptionWave2Spots: Vec[] = [
  [-18, -26],
  [32, 0],
  [-32, 0],
  [16, 30],
  [-14, 28],
];

// Shadowspread + Double: intercardinal gaps on wave 1, cardinal lanes on wave 2.
const spreadIntercardinal = wholeParty([
  polar(45, 20),
  polar(315, 20),
  polar(135, 20),
  polar(225, 20),
  polar(45, 31),
  polar(135, 31),
  polar(225, 31),
  polar(315, 31),
]);
const spreadCardinal = wholeParty([
  polar(0, 20),
  polar(90, 20),
  polar(180, 20),
  polar(270, 20),
  polar(0, 31),
  polar(90, 31),
  polar(180, 31),
  polar(270, 31),
]);

// Broken Faith: dodge wave 1 in clear pockets, then step into exploded wave-1 spots to avoid wave 2.
const brokenWave1Safe = wholeParty([
  [0, -24],
  [6, -18],
  [-22, 18],
  [22, 18],
  [-28, 12],
  [-16, 14],
  [16, 14],
  [28, 12],
]);
const brokenWave2Safe = wholeParty([
  [-22, -18],
  [22, -18],
  [-26, -14],
  [26, -14],
  [-4, 24],
  [4, 24],
  [0, 18],
  [0, 30],
]);

// Add phase: spread targets clear of center group stack, then group for Ancient Dark IV.
const addSpreadStack = wholeParty([
  [-4, 10],
  [4, 10],
  [0, 14],
  [-3, 18],
  [-32, 14],
  [32, 14],
  [5, 16],
  [-5, 16],
]);
const addDarkIVGroup = wholeParty(cluster(8, [0, 10], 7));

// Phase 2 positional mechanics.
const flankSafe = wholeParty([
  [-28, -14],
  [28, -14],
  [-34, -2],
  [34, -2],
  [-28, 10],
  [28, 10],
  [-26, 22],
  [26, 22],
]);
const centerLaneSafe = wholeParty([
  [-5, -18],
  [5, -18],
  [-6, -6],
  [6, -6],
  [-5, 6],
  [5, 6],
  [-6, 18],
  [6, 18],
]);
const behindEastArm = wholeParty([
  [14, -14],
  [24, -10],
  [16, 0],
  [28, 0],
  [14, 12],
  [26, 12],
  [18, 24],
  [28, 22],
]);
const dualStrikeSpread = wholeParty(ring(8, 30, 22));
const yawpSafe = wholeParty([
  [-28, -14],
  [28, -14],
  [-10, 10],
  [10, 10],
  [-12, 20],
  [12, 20],
  [-6, 28],
  [6, 28],
]);

// Wall of the Lost knockback: start tight near center, land inside open rim.
const kbStart = wholeParty(ring(8, 7, 22));
const kbLand = wholeParty(ring(8, 30, 22));

// Captivity & Gaol: two separated victims pulled to central Aetherial Gaol while party burns it.
const captivityTrapped = wholeParty([
  [0, -16],
  [14, -8],
  [-14, 8],
  [14, 8],
  [-3, 0],
  [3, 0],
  [-10, 14],
  [10, 14],
]);

// Doom: 5 glowing floor circles occupied by 1 player each; 3 remaining players hold clear spots.
const doomCircles: Vec[] = [
  [-26, -12],
  [26, -12],
  [-22, 18],
  [22, 18],
  [0, 6],
];
const doomSolved = wholeParty([
  [-26, -12],
  [26, -12],
  [0, 6],
  [-14, 28],
  [-22, 18],
  [22, 18],
  [0, 28],
  [14, 28],
]);

// Finale ATM: 8 players in ring bound then breaking free.
const atmRing = wholeParty(ring(8, 18, 22));

export const dyingGasp = withVisuals(guide, {
  'black-cauldron': enrage({
    arena: p2Arena,
    caption: 'Black Cauldron: defeat Hades before cast wipes party',
    alt: 'During the final stretch, The Dark Devours deals repeated party damage and pushes darkness while Hades channels Black Cauldron. Defeat Hades before Black Cauldron finishes to avoid a party wipe.',
    note: 'Includes repeated The Dark Devours damage; exact Black Cauldron duration is unconfirmed.',
  }),

  doom: trialSequence({
    arena: p2Arena,
    captions: [
      'Doom: floor darkens and five glowing circles appear',
      'Fill every glowing circle (one player per circle) to cleanse',
    ],
    alt: 'The arena darkens and afflicts the party with Doom while glowing floor circles appear. Players move quickly so each glowing circle is occupied by one player before Doom expires.',
    entities: [boss([0, -38], 180)],
    frames: [p2Staging, doomSolved],
    effects: [
      ...doomCircles.map((at): Effect => ({ kind: 'tower', at, r: 7, tone: 'warn', resolve: 1 })),
      ...['t1', 't2', 'h1', 'd1', 'd2'].map(
        (on): Effect => ({ kind: 'marker', marker: 'doom', on, steps: [0, 0] }),
      ),
      { kind: 'arrow', from: [0, -20], to: [-20, -14], steps: [1, 1] },
      { kind: 'arrow', from: [-16, 16], to: [-3, 8], steps: [1, 1] },
    ],
    keyStep: 1,
    note: 'Five glowing circles cited on Normal wiki; circle positions and player assignments are illustrative.',
  }),

  captivity: trialSequence({
    arena: p2Arena,
    captions: [
      'Captivity: keep two tracking circles clear of allies',
      'Trapped targets are pulled into central Aetherial Gaol',
      'Destroy the Aetherial Gaol before Chorus of the Lost',
    ],
    alt: 'Captivity marks two random players with tracking AoE circles and pulls anyone caught into a central Aetherial Gaol. Free allies immediately burn down the gaol before Chorus of the Lost kills trapped players.',
    entities: [boss([0, -38], 180), add('gaol', 'Gaol', [0, 0], [1, 2])],
    frames: [p2Staging, captivityTrapped, captivityTrapped],
    effects: [
      { kind: 'circle', at: [-26, 8], r: 9, resolve: 0, steps: [0, 0] },
      { kind: 'circle', at: [26, 8], r: 9, resolve: 0, steps: [0, 0] },
      { kind: 'marker', marker: 'target', on: 'gaol', steps: [2, 2] },
      { kind: 'arrow', from: [-10, 26], to: [-10, 16], steps: [1, 1] },
      { kind: 'arrow', from: [10, 26], to: [10, 16], steps: [1, 1] },
    ],
    keyStep: 2,
    note: 'Central shared gaol shown is illustrative; whether Normal spawns one shared gaol or separate gaols is unconfirmed.',
  }),

  'wall-of-the-lost': trialSequence({
    arena: p2Arena,
    captions: [
      'Wall of the Lost: stand close to center before knockback',
      'Stay inside open Phase 2 edges (or use Arm\'s Length / Surecast)',
    ],
    alt: 'Wall of the Lost knocks all players outward from the center of the unrailed Phase 2 platform. Players gather tight near the center or use knockback immunity so they land safely inside the lethal edges.',
    entities: [boss([0, -38], 180)],
    frames: [kbStart, kbLand],
    effects: [
      { kind: 'knockback', at: [0, 0], r: 22, tone: 'warn', resolve: 1 },
      ...[22, 112, 202, 292].map(
        (deg): Effect => ({ kind: 'arrow', from: polar(deg, 10), to: polar(deg, 25), steps: [1, 1] }),
      ),
    ],
    keyStep: 1,
    note: 'Phase 2 edges are open and lethal; Phase 1 keeps a protective railing.',
  }),

  'shadow-of-the-ancients': trialSequence({
    arena: p1Arena,
    captions: [
      'Add Phase: burn Shadow of the Ancients before Fervor maxes',
      'Split spread markers clear of the group stack',
      'Recover from gauge-scaled Ancient Dark IV after adds',
    ],
    alt: 'Hades summons waves of Shadow of the Ancients while the Fervor of the Ancients gauge fills toward a 100% wipe. The party burns down adds while taking spread markers away from the stack group, then heals through Ancient Dark IV.',
    entities: [
      add('s1', 'Shadow', [-20, -14], [0, 1]),
      add('s2', 'Shadow', [20, -14], [0, 1]),
      add('s3', 'Shadow', [0, -24], [0, 1]),
    ],
    frames: [baseStaging, addSpreadStack, addDarkIVGroup],
    effects: [
      { kind: 'marker', marker: 'stack', on: 'h1', resolve: 1, r: 8, steps: [1, 1] },
      { kind: 'marker', marker: 'spread', on: 'd1', resolve: 1, r: 9, steps: [1, 1] },
      { kind: 'marker', marker: 'spread', on: 'd2', resolve: 1, r: 9, steps: [1, 1] },
      { kind: 'raidwide', tone: 'danger', resolve: 2, steps: [2, 2] },
    ],
    keyStep: 1,
    note: 'Add positions and marker timing are illustrative; five waves cited on Normal wiki.',
  }),

  'life-in-captivity': trialSequence({
    arena: p2Arena,
    captions: [
      'Life in Captivity: chains bind the party into an ATM',
      'Mash inputs to break free (failure individually KOs)',
    ],
    alt: 'Life in Captivity binds all eight players in chains and starts an Active Time Maneuver. Each player mashes inputs to fill their gauge and break free; failing only KOs the player who failed.',
    entities: [boss([0, -38], 180)],
    frames: [atmRing, atmRing],
    effects: [
      ...FULL_PARTY.map(
        ({ id }): Effect => ({ kind: 'circle', at: id, r: 5.5, tone: 'warn', steps: [0, 0] }),
      ),
      ...FULL_PARTY.map(
        ({ id }): Effect => ({ kind: 'circle', at: id, r: 5.5, tone: 'safe', steps: [1, 1] }),
      ),
    ],
    keyStep: 1,
    note: 'Failure individually KOs rather than wiping the whole group.',
  }),

  'bad-faith': trialSequence({
    arena: p1Arena,
    captions: [
      'Bad Faith: read spike arrows on both halves of the wall',
      'Stand behind the non-spiked safe sides before lines fire',
    ],
    alt: 'Bad Faith spawns a wall across the arena whose two halves fire line AoEs in opposite directions. Players read the spike arrows and stand behind the non-spiked safe sides.',
    entities: [boss([0, 0], 0)],
    frames: [baseStaging, badFaithSafe],
    effects: [
      { kind: 'line', from: [-48, 0], dir: 90, width: 2.5, length: 96, tone: 'neutral', steps: [0, 1] },
      { kind: 'line', from: [-25, 0], dir: 0, width: 50, length: 50, resolve: 1 },
      { kind: 'line', from: [25, 0], dir: 180, width: 50, length: 50, resolve: 1 },
      { kind: 'arrow', from: [-10, -10], to: [14, -14], steps: [1, 1] },
      { kind: 'arrow', from: [12, 16], to: [-14, 16], steps: [1, 1] },
    ],
    keyStep: 1,
    note: 'Wall orientation is illustrative; always read which direction each half\'s spikes point.',
  }),

  'dark-eruption': trialSequence({
    arena: p1Arena,
    captions: [
      'Dark Eruption: marked players spread apart',
      'Step out of first ground circles as they resolve',
      'Under Double, move clear again for the second drop',
    ],
    alt: 'Dark Eruption places spread markers and ground circles under random players. Marked players spread out and step clear of their circles, repeating a second dodge immediately when Double is active.',
    entities: [boss([0, 0], 0)],
    frames: [eruptionStart, eruptionStep1, eruptionStep2],
    effects: [
      ...eruptionTargets.map(
        (on): Effect => ({ kind: 'marker', marker: 'spread', on, r: 7, steps: [0, 1] }),
      ),
      ...eruptionWave1Spots.map(
        (at): Effect => ({ kind: 'circle', at, r: 8, resolve: 1, steps: [0, 1] }),
      ),
      ...eruptionWave2Spots.map(
        (at): Effect => ({ kind: 'circle', at, r: 8, resolve: 2, steps: [1, 2] }),
      ),
    ],
    keyStep: 2,
    note: 'Five targets cited on Normal wiki; marked roles and exact circle radii are illustrative.',
  }),

  shadowspread: trialSequence({
    arena: p1Arena,
    captions: [
      'Shadowspread: wait in safe gaps between outgoing cones',
      'First cone wave hits the cardinal lanes',
      'Under Double, step into cleared lanes for the second wave',
    ],
    alt: 'Shadowspread fires outgoing conal AoEs from Hades. Players stand in the safe gaps between cones, then step into a just-resolved lane when Double fires a second wave into the previous safe gaps.',
    entities: [boss([0, 0], 0)],
    frames: [spreadIntercardinal, spreadIntercardinal, spreadCardinal],
    effects: [
      ...[0, 90, 180, 270].map(
        (dir): Effect => ({ kind: 'cone', at: 'boss', dir, angle: 45, r: 48, resolve: 1, steps: [0, 1] }),
      ),
      ...[45, 135, 225, 315].map(
        (dir): Effect => ({ kind: 'cone', at: 'boss', dir, angle: 45, r: 48, resolve: 2, steps: [1, 2] }),
      ),
      { kind: 'arrow', from: polar(45, 22), to: polar(0, 22), steps: [2, 2] },
    ],
    keyStep: 2,
    note: 'Cone count, angles and Double overlap are illustrative.',
  }),

  'broken-faith': trialSequence({
    arena: p1Arena,
    captions: [
      'Broken Faith: discs descend toward orange-red floor spots',
      'Wait in clear pockets while early discs detonate',
      'Move into exploded spots to avoid late discs and Vuln Up',
    ],
    alt: 'Broken Faith drops glowing discs onto orange-red floor indicators that explode in wide circles. Players wait in clear space and step into already-detonated areas to avoid later blasts and Vulnerability Up.',
    entities: [boss([0, 0], 0)],
    frames: [baseStaging, brokenWave1Safe, brokenWave2Safe],
    effects: [
      ...[
        [-22, -18] as Vec,
        [22, -18] as Vec,
        [0, 24] as Vec,
      ].map((at): Effect => ({ kind: 'circle', at, r: 13, resolve: 1, steps: [0, 1] })),
      ...[
        [-22, 18] as Vec,
        [22, 18] as Vec,
        [0, -24] as Vec,
      ].map((at): Effect => ({ kind: 'circle', at, r: 13, resolve: 2, steps: [1, 2] })),
      { kind: 'arrow', from: [0, -20], to: [-18, -18], steps: [2, 2] },
    ],
    keyStep: 2,
    note: 'Disc count, placement and wave timing are illustrative.',
  }),

  'ravenous-assault': tankbuster({
    arena: p1Arena,
    caption: 'Ravenous Assault: single-target tankbuster on MT',
    alt: 'Ravenous Assault strikes the main tank with heavy single-target damage. The main tank mitigates and healers top them off; no Extreme tank swap is required in Normal.',
    note: 'Single-hit tankbuster in Normal.',
  }),

  shadowstream: trialSequence({
    arena: p2Arena,
    captions: [
      'Shadowstream: orb telegraphs wide center beam',
      'Move to east or west flank inside the open Phase 2 edges',
    ],
    alt: 'Shadowstream charges an orb in front of Hades before firing a wide beam down the center of the platform. All eight players move onto the east or west flanks while staying inside the open Phase 2 edges.',
    entities: [boss([0, -38], 180)],
    frames: [p2Staging, flankSafe],
    effects: [
      { kind: 'line', from: [0, -40], dir: 180, width: 32, length: 92, resolve: 1 },
      { kind: 'arrow', from: [-8, 12], to: [-24, 12], steps: [1, 1] },
      { kind: 'arrow', from: [8, 12], to: [24, 12], steps: [1, 1] },
    ],
    keyStep: 1,
    note: 'Inverse of Polydegmon\'s Predation; beam width is illustrative.',
  }),

  'polydegmons-predation': trialSequence({
    arena: p2Arena,
    captions: [
      "Polydegmon's Predation: outer flanks telegraphed",
      'Move into the narrow center safe lane',
    ],
    alt: "Polydegmon's Predation cleaves both outer flanks of the Phase 2 platform, leaving a narrow north-to-south lane down the middle. All eight players move into the center safe lane.",
    entities: [boss([0, -38], 180)],
    frames: [p2Staging, centerLaneSafe],
    effects: [
      { kind: 'line', from: [-33, -46], dir: 180, width: 34, length: 96, resolve: 1 },
      { kind: 'line', from: [33, -46], dir: 180, width: 34, length: 96, resolve: 1 },
      { kind: 'arrow', from: [-24, 8], to: [-8, 8], steps: [1, 1] },
      { kind: 'arrow', from: [24, 8], to: [8, 8], steps: [1, 1] },
    ],
    keyStep: 1,
    note: "Inverse of Shadowstream; some guides refer to this as Polydegmon's Purgation.",
  }),

  'echoes-of-the-lost': trialSequence({
    arena: p2Arena,
    captions: [
      'Echoes of the Lost: check which giant arm Hades raises',
      'Run behind the raised arm before the sweep resolves',
    ],
    alt: 'Echoes of the Lost raises one giant arm across a side of the arena before sweeping across the platform. Players run behind the raised arm side to avoid the sweep and Vulnerability Up.',
    entities: [boss([0, -38], 180), add('arm', 'Arm', [28, -16])],
    frames: [p2Staging, behindEastArm],
    effects: [
      { kind: 'half', at: [0, 0], dir: 270, resolve: 1 },
      { kind: 'arrow', from: [-10, 8], to: [14, 8], steps: [1, 1] },
    ],
    keyStep: 1,
    note: 'Side shown is illustrative; follow whichever arm Hades stretches across the arena.',
  }),

  'dual-strike': trialSequence({
    arena: p2Arena,
    captions: [
      'Dual Strike: spread markers appear on players',
      'Keep spread circles apart across ordinary and tethered hits',
    ],
    alt: 'Dual Strike places two spread markers initially, and later casts overlap ordinary and tethered spread patterns. Players space out around the open Phase 2 platform so spread circles do not overlap.',
    entities: [boss([0, -38], 180)],
    frames: [p2Staging, dualStrikeSpread],
    effects: [
      ...['d1', 'd2', 'h1', 'h2'].map(
        (on): Effect => ({ kind: 'marker', marker: 'spread', on, r: 9, resolve: 1 }),
      ),
      { kind: 'tether', from: 'boss', to: 'h1', tone: 'danger', steps: [0, 1] },
      { kind: 'tether', from: 'boss', to: 'h2', tone: 'danger', steps: [0, 1] },
    ],
    keyStep: 1,
    note: 'First cast places two spreads; later overlapping ordinary + tethered pattern is illustrated.',
  }),

  'hellborn-yawp': trialSequence({
    arena: p2Arena,
    captions: [
      'Hellborn Yawp: cone markers target top two enmity tanks',
      'Both tanks aim cones to outer flanks away from party',
    ],
    alt: 'Hellborn Yawp targets the two highest-enmity tanks with wide cones. Both tanks separate toward opposite front flanks and direct their cones away from the rest of the party.',
    entities: [boss([0, -38], 180)],
    frames: [p2Staging, yawpSafe],
    effects: [
      { kind: 'cone', at: 'boss', dir: 't1', angle: 30, r: 60, resolve: 1 },
      { kind: 'cone', at: 'boss', dir: 't2', angle: 30, r: 60, resolve: 1 },
      { kind: 'arrow', from: [0, -20], to: [-24, -14], steps: [1, 1] },
      { kind: 'arrow', from: [14, -14], to: [25, -14], steps: [1, 1] },
    ],
    keyStep: 1,
    note: schematic,
  }),

  titanomachy: raidwide({
    arena: p2Arena,
    caption: 'Titanomachy: frequent Phase 2 raidwide dark magic',
    alt: 'Titanomachy hits the entire party with heavy dark magic damage throughout Phase 2. Stay grouped for mitigation and healing.',
    note: 'Wipes in Phase 2 restart at the Phase 2 checkpoint.',
  }),
});
