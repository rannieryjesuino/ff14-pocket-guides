import { addsAppear, cluster, FULL_PARTY, raidwide, ring, spreadOut } from '../../diagram/templates';
import type { ArenaDef, Vec } from '../../diagram/types';
import { theFinalDayMoveset as inventory } from '../movesets/the-final-day';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena: ArenaDef = { shape: 'circle', edge: 'deadly' };
const northBoss = () => boss([0, -38], 180);

const mid = wholeParty(ring(8, 14, 20, [0, 4]));
const centerTight = wholeParty(ring(8, 10, 22.5, [0, 0]));
const grouped = wholeParty(cluster(8, [0, 8], 8));
const sides = wholeParty([
  [-30, -14],
  [30, -14],
  [-34, -4],
  [34, -4],
  [-34, 6],
  [34, 6],
  [-30, 16],
  [30, 16],
]);
const centerLane = wholeParty([
  [-5, -18],
  [5, -18],
  [-6, -6],
  [6, -6],
  [-6, 6],
  [6, 6],
  [-5, 18],
  [5, 18],
]);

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
      'Normal trial draft built from Astri-audited inventory (Cactbot Normal timeline/triggers + Console Games Wiki + Lodestone). Exact cast durations, HP thresholds, Phase 1 loop boundary, Telomania bleed status name, and standalone Nemesis target count remain unverified in live gameplay.',
  },
  encounters: [
    {
      id: 'the-endsinger',
      name: 'The Endsinger',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Track the slower circling planet for collisions and rewinds, read mouth vs eyes for Elenchos, burn Kakodaimon before 100% Despair, and use Tank Limit Break 3 for the first Ultimate Fate.',
      mechanics: [
        {
          id: 'ultimate-fate',
          name: 'Ultimate Fate',
          tell: 'After Kakodaimon falls, Limit Break 3 refills and the 10-second oblivion countdown begins ("Transcend your limits to survive!").',
          categories: ['raidwide'],
          severity: 'lethal',
          summary: true,
          action: 'Gather together and have a tank use Limit Break 3 with party mitigation before the countdown finishes.',
          consequence: 'Wipes the party if Tank LB3 and mitigation are missed or if Despair reached 100%.',
          roles: {
            tank: 'Activate Tank Limit Break 3 during the late countdown before Ultimate Fate resolves.',
            healer: 'Top the party and add shields or mitigation before the hit.',
          },
          details: [
            'Limit Break 3 can be spent before the Add Phase because the gauge recharges to full automatically before the Ultimate Fate countdown.',
            'Damage scales with how far the Despair gauge filled during Kakodaimon; 100% wipes regardless.',
          ],
        },
        {
          id: 'kakodaimon',
          name: 'Planetes / Kakodaimon',
          tell: 'Planetes triggers a cutscene, spawns Kakodaimon, and begins charging the Despair gauge.',
          categories: ['adds', 'enrage', 'raidwide'],
          severity: 'lethal',
          summary: true,
          action: 'Burn Kakodaimon down before the Despair gauge reaches 100%, while healing through looping Katastrophe raidwides.',
          consequence: 'Allowing Despair to reach 100% makes Ultimate Fate wipe the party.',
          roles: {
            dps: 'Focus cooldowns on Kakodaimon to stop the Despair gauge early.',
            healer: 'Mitigate and heal through Meteor Outburst and looping Katastrophe raidwides if the add stays alive.',
          },
          details: [
            'You may use Limit Break 3 before Planetes because the gauge refills automatically before the Ultimate Fate countdown.',
            'After Meteor Radiant, Crash, and Meteor Outburst, Kakodaimon loops Katastrophe raidwides until defeated (Cactbot timeline; not listed on wiki).',
          ],
        },
        {
          id: 'galaxias',
          name: 'Galaxias',
          tell: 'The Endsinger drops a meteor into the center of the platform.',
          categories: ['knockback', 'arena'],
          severity: 'lethal',
          summary: true,
          action: 'Move close to the center so the knockback leaves you on the platform, or use Arm’s Length / Surecast.',
          consequence: 'Being knocked over the open arena edge is fatal.',
          details: [
            'Falling off the open platform edges is possible throughout the fight.',
            'Later in Phase 1, Galaxias occurs between two Fatalism planet rewinds.',
          ],
        },
        {
          id: 'telomania',
          name: 'Telomania / Dead Star',
          tell: 'Repeating final-phase combo: four arena-wide hits, a large raidwide, then three sets of ground puddles under players.',
          categories: ['raidwide', 'puddle', 'enrage'],
          severity: 'lethal',
          summary: true,
          action:
            'Mitigate and heal through all five raidwide hits, keep moving out of the three Dead Star puddle sets, and finish the boss before stacking Damage Up overwhelms healing.',
          consequence: 'Each cycle grants The Endsinger a persistent Damage Up stack (soft enrage) until defeat.',
          roles: {
            healer: 'Layer mitigation and burst healing across the four small hits and the big Telomania hit; watch for lingering damage over time.',
            dps: 'Use the stacking Prayers of Hope buff to burn the boss down before Damage Up stacks overwhelm healing.',
          },
          details: [
            'Cactbot records four small hits (6660), one big raidwide (6661), and three Dead Star puddle sets (5E4E) repeating until defeat.',
          ],
          uncertain:
            'Cactbot comments a bleed on the big Telomania hit (6661), but its status name is unconfirmed and absent from the wiki.',
        },
        {
          id: 'elegeia',
          name: 'Elegeia',
          tell: 'Raidwide damage spawns two Doomed Stars planets circling the arena.',
          categories: ['raidwide', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Watch the slower-moving planet and move to the opposite quadrant before the planets collide.',
          details: [
            'When the planets collide, a huge AoE covers the slower planet’s quadrant/side, leaving the opposite quadrant safe.',
          ],
        },
        {
          id: 'elegeia-unforgotten',
          name: 'Elegeia Unforgotten / Fatalism',
          tell: 'Raidwide records a Doomed Stars collision ("The impact event has been recorded!"); Fatalism later tethers the planet to rewind it.',
          categories: ['raidwide', 'aoe', 'tether'],
          severity: 'high',
          summary: true,
          action:
            'Dodge opposite the slower planet, remember the collision quadrant and order, and move to the opposite quadrant again when Fatalism rewinds it.',
          details: [
            'Later in Phase 1, two Elegeia Unforgotten collisions are recorded back-to-back and rewind in the same order they first detonated, with Galaxias occurring between the two Fatalism rewinds.',
          ],
        },
        {
          id: 'elenchos-middle',
          name: 'Elenchos — glowing mouth',
          tell: 'The Endsinger’s mouth glows purple during Elenchos.',
          categories: ['line'],
          severity: 'high',
          summary: true,
          action: 'Move to the east or west sides to avoid the wide center beam.',
        },
        {
          id: 'elenchos-sides',
          name: 'Elenchos — streaking eyes',
          tell: 'Purple tears streak down The Endsinger’s eyes during Elenchos.',
          categories: ['line'],
          severity: 'high',
          summary: true,
          action: 'Move into the center lane to avoid the two outer side beams.',
        },
        {
          id: 'deaths-embrace',
          name: "Death's Embrace / Pharmakon",
          tell: 'Tracking narrow cone AoEs follow players, then Feather of Despair adds drop where players stood.',
          categories: ['cone', 'spread', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Spread cones so they do not overlap allies, then immediately move away from the dropped feathers before Pharmakon detonates.',
          details: [
            'Each Feather of Despair casts a circle AoE (Pharmakon) at its base shortly after Death’s Embrace resolves.',
          ],
        },
        {
          id: 'aporrhoia',
          name: 'Aporrhoia',
          tell: 'Four untargetable Endsinger faces spawn around the arena and aim line lasers (Elenchos).',
          categories: ['line'],
          severity: 'high',
          summary: true,
          action: 'Check where each face is aimed and stand in a safe gap between their line lanes.',
          details: [
            'Spelled "Aporrhos" on the wiki; in-game/Cactbot cast name is Aporrhoia (663D) followed by Elenchos head lasers (663E).',
            'Later in Phase 1, the head lasers chain directly into a boss Elenchos cast.',
          ],
        },
        {
          id: 'hubris',
          name: 'Hubris',
          tell: 'AoE tankbusters target both tanks.',
          categories: ['tankbuster', 'spread'],
          severity: 'high',
          summary: true,
          action: 'Both tanks separate from each other and the rest of the party while mitigating heavily.',
          roles: {
            tank: 'Use strong mitigation and spread apart so the two tankbuster AoEs do not overlap anyone.',
            healer: 'Prepare burst healing or shields for both tanks.',
          },
        },
        {
          id: 'ekstasis-epigonoi',
          name: 'Ekstasis / Epigonoi',
          tell: 'Ekstasis drops puddles that turn into Despair heads, which then cast growing Epigonoi puddles.',
          categories: ['puddle', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Move to the arena edge opposite the outer heads: cardinal edges if outer heads are intercardinal, or intercardinal edges if outer heads are cardinal.',
          uncertain:
            'The wiki mentions cardinal edge positions only, while Cactbot checks non-center heads and calls cardinal or intercardinal edges accordingly.',
        },
        {
          id: 'interstellar',
          name: 'Interstellar / Nemesis',
          tell: 'The Endsinger goes untargetable with "\'Tis so lonely between the stars", repositions to an edge, and marks four players with Nemesis.',
          categories: ['line', 'spread'],
          severity: 'high',
          summary: true,
          action: 'Move to the two sides perpendicular to the boss’s center cleave and spread Nemesis circles without overlapping or trapping unmarked allies.',
          details: [
            'The Endsinger can reposition to any cardinal or intercardinal edge before cleaving straight across the middle.',
          ],
        },
        {
          id: 'meteor-radiant',
          name: 'Meteor Radiant / Crash / Meteor Outburst',
          tell: 'During Kakodaimon, outer planets project rainbow arrows onto the arena (Meteor Radiant), followed by personal circles (Meteor Outburst).',
          categories: ['aoe', 'spread'],
          severity: 'high',
          summary: true,
          action: 'Move clear of each rainbow-arrow landing spot as four Crash impacts resolve, then spread out for Meteor Outburst.',
        },
        {
          id: 'nemesis',
          name: 'Nemesis',
          tell: 'Standalone Nemesis places spread circle AoEs on players.',
          categories: ['spread'],
          severity: 'moderate',
          summary: false,
          action: 'Spread out across the arena so targeted circles do not overlap.',
          uncertain:
            'The wiki states every player is targeted for standalone Nemesis (6654); Cactbot only triggers on the Interstellar variant (664E), so exact standalone target count is unconfirmed in Cactbot.',
        },
        {
          id: 'telos',
          name: 'Telos',
          tell: 'Unavoidable raidwide opening the final phase as The Endsinger returns targetable.',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: false,
          action: 'Stay grouped for mitigation and raidwide healing.',
          roles: {
            healer: 'Mitigate and heal the party after Telos before Telomania begins.',
          },
        },
        {
          id: 'scripted-finale',
          name: 'Second Ultimate Fate / Prayers of Hope',
          tell: 'After surviving the first Ultimate Fate, a scripted second countdown ("Resist oblivion with all your being!") plays with no Limit Break available.',
          categories: ['debuff', 'raidwide'],
          severity: 'low',
          summary: false,
          action: 'Do not panic—this scripted sequence triggers a cutscene and grants the stacking Prayers of Hope damage buff for the final phase.',
          details: [
            'Cactbot records the transition cast as Fatalism (6B5B), while the wiki calls it a second Ultimate Fate that seemingly wipes the party before the comrades’ "Light the way!" cutscene.',
            'Prayers of Hope gains stacks automatically over time as seven comrades’ prayers arrive, greatly increasing party damage.',
          ],
        },
      ],
      phases: [
        {
          id: 'phase-1',
          name: 'Phase 1 — The Endsinger',
          order: 'variable',
          sequence: [
            { mechanic: 'elegeia' },
            { mechanic: 'galaxias' },
            { mechanic: 'elenchos-middle' },
            { mechanic: 'elenchos-sides' },
            { mechanic: 'deaths-embrace' },
            { mechanic: 'aporrhoia' },
            { mechanic: 'hubris' },
            { mechanic: 'elegeia-unforgotten' },
            { mechanic: 'ekstasis-epigonoi' },
            { mechanic: 'interstellar' },
            { mechanic: 'nemesis' },
            {
              note: 'Late Phase 1 chains double Elegeia Unforgotten into Fatalism, Galaxias, and Fatalism, and chains Aporrhoia head lasers directly into Elenchos; exact loop boundary is unconfirmed.',
            },
          ],
        },
        {
          id: 'add-phase',
          name: 'Add Phase — Kakodaimon & Ultimate Fate',
          order: 'fixed',
          sequence: [
            { mechanic: 'kakodaimon' },
            { mechanic: 'meteor-radiant' },
            { mechanic: 'ultimate-fate' },
            { mechanic: 'scripted-finale' },
          ],
        },
        {
          id: 'final-phase',
          name: 'Final Phase — With Hearts Aligned',
          order: 'fixed',
          sequence: [
            { mechanic: 'telos' },
            { mechanic: 'telomania' },
            { note: 'Telomania and Dead Star repeat with stacking boss Damage Up until defeat.' },
          ],
        },
      ],
    },
  ],
};

export const theFinalDay = withVisuals(guide, {
  elegeia: trialSequence({
    arena,
    keyStep: 1,
    captions: [
      'Elegeia: raidwide; watch the slower circling planet',
      'Move to the quadrant opposite the slower planet',
    ],
    alt: 'Elegeia deals raidwide damage and spawns two circling planets. Players move to the quadrant opposite the slower-moving planet before collision.',
    frames: [mid, wholeParty(cluster(8, [24, 24], 7))],
    entities: [
      northBoss(),
      add('slow', 'Slow', [
        [-28, -28],
        [-24, -24],
      ]),
      add('fast', 'Fast', [
        [28, 28],
        [-20, -20],
      ]),
    ],
    effects: [
      { kind: 'raidwide', tone: 'danger', steps: [0, 0], resolve: 0 },
      { kind: 'circle', at: [-24, -24], r: 52, tone: 'danger', steps: [0, 1], resolve: 1 },
      { kind: 'arrow', from: [4, 4], to: [19, 19], steps: [0, 1] },
    ],
    note: 'NW collision shown as an example; planets can collide in any quadrant.',
  }),

  galaxias: trialSequence({
    arena,
    keyStep: 1,
    captions: [
      'Galaxias: center meteor knockback—move close to center',
      'Ride knockback safely onto the platform or use immunity',
    ],
    alt: 'Galaxias drops a center meteor that knocks everyone outward. Players stand near the center so the knockback stops on the platform, or use knockback immunity.',
    frames: [centerTight, wholeParty(ring(8, 34, 22.5, [0, 0]))],
    entities: [northBoss()],
    effects: [
      { kind: 'knockback', at: [0, 0], r: 18, tone: 'warn', steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: [0, 0], r: 7, tone: 'danger', steps: [0, 1], resolve: 1 },
    ],
    note: 'Knockback distance is illustrative; Arm’s Length or Surecast also prevents movement.',
  }),

  'elenchos-middle': trialSequence({
    arena,
    keyStep: 1,
    captions: [
      'Elenchos (glowing mouth): line cleave down the middle',
      'Move to the east or west sides',
    ],
    alt: 'When The Endsinger’s mouth glows purple during Elenchos, she fires a wide beam down the center. Players move to the east or west sides.',
    frames: [mid, sides],
    entities: [northBoss()],
    effects: [
      { kind: 'line', from: [0, -50], dir: 180, width: 34, length: 100, resolve: 1 },
      { kind: 'arrow', from: [-10, 4], to: [-27, 4], steps: [0, 1] },
      { kind: 'arrow', from: [10, 4], to: [27, 4], steps: [0, 1] },
    ],
    note: 'Beam width is illustrative; watch for The Endsinger’s glowing purple mouth.',
  }),

  'elenchos-sides': trialSequence({
    arena,
    keyStep: 1,
    captions: [
      'Elenchos (streaking eyes): beams cleave both outer sides',
      'Move into the center safe lane',
    ],
    alt: 'When purple tears streak down The Endsinger’s eyes during Elenchos, beams cleave both outer sides. Players move into the center safe lane.',
    frames: [sides, centerLane],
    entities: [northBoss()],
    effects: [
      { kind: 'line', from: [-33, -50], dir: 180, width: 34, length: 100, resolve: 1 },
      { kind: 'line', from: [33, -50], dir: 180, width: 34, length: 100, resolve: 1 },
      { kind: 'arrow', from: [-26, 4], to: [-9, 4], steps: [0, 1] },
      { kind: 'arrow', from: [26, 4], to: [9, 4], steps: [0, 1] },
    ],
    note: 'Beam widths are illustrative; watch for purple tears streaking from her eyes.',
  }),

  'deaths-embrace': trialSequence({
    arena,
    keyStep: 2,
    captions: [
      'Death’s Embrace: tracking cones target players',
      'Spread cones apart; feathers drop where you stand',
      'Move away from Feathers of Despair before Pharmakon',
    ],
    alt: 'Players spread tracking cones apart so they do not overlap, then immediately move away from the Feather of Despair circles dropped when Death’s Embrace resolves.',
    frames: [
      mid,
      wholeParty(ring(8, 30, 22.5, [0, 0])),
      wholeParty(ring(8, 12, 22.5, [0, 0])),
    ],
    entities: [
      northBoss(),
      ...ring(4, 30, 22.5, [0, 0]).map((pos, i) => add(`f${i}`, 'Feather', pos, [1, 2])),
    ],
    effects: [
      ...FULL_PARTY.map(({ id }) => ({
        kind: 'marker' as const,
        marker: 'spread' as const,
        on: id,
        r: 8,
        steps: [0, 1] as [number, number],
        resolve: 1,
      })),
      ...ring(4, 30, 22.5, [0, 0]).map((at) => ({
        kind: 'circle' as const,
        at,
        r: 9,
        tone: 'danger' as const,
        steps: [1, 2] as [number, number],
        resolve: 2,
      })),
    ],
    note: 'Feather count and circle radius are illustrative; spread cones do not overlap allies.',
  }),

  aporrhoia: trialSequence({
    arena,
    keyStep: 1,
    captions: [
      'Aporrhoia: four Endsinger heads aim line lasers',
      'Stand in safe gaps between the head lanes',
    ],
    alt: 'Four untargetable Endsinger faces spawn around the arena and fire directional line lasers. Players stand in a safe gap between the four lanes.',
    frames: [wholeParty(ring(8, 22, 20, [0, 0])), wholeParty(cluster(8, [0, 0], 6))],
    entities: [
      northBoss(),
      add('head1', 'Head', [-42, -20]),
      add('head2', 'Head', [-42, 20]),
      add('head3', 'Head', [-20, -42]),
      add('head4', 'Head', [20, -42]),
    ],
    effects: [
      { kind: 'line', from: 'head1', dir: 90, width: 14, length: 95, resolve: 1 },
      { kind: 'line', from: 'head2', dir: 90, width: 14, length: 95, resolve: 1 },
      { kind: 'line', from: 'head3', dir: 180, width: 14, length: 95, resolve: 1 },
      { kind: 'line', from: 'head4', dir: 180, width: 14, length: 95, resolve: 1 },
    ],
    note: 'Head placements and beam widths are illustrative; read each head’s facing.',
  }),

  hubris: trialSequence({
    arena,
    keyStep: 1,
    captions: [
      'Hubris: AoE tankbusters mark both tanks',
      'Tanks separate from each other and the party',
    ],
    alt: 'Hubris targets both tanks with AoE tankbusters. Tanks mitigate heavily and separate from each other and the rest of the party.',
    frames: [
      wholeParty([[-6, -24], [6, -24], ...cluster(6, [0, 6], 8)]),
      wholeParty([[-28, -22], [28, -22], ...cluster(6, [0, 14], 8)]),
    ],
    entities: [northBoss()],
    effects: [
      { kind: 'marker', marker: 'tankbuster', on: 't1', r: 11, steps: [0, 1], resolve: 1 },
      { kind: 'marker', marker: 'tankbuster', on: 't2', r: 11, steps: [0, 1], resolve: 1 },
      { kind: 'arrow', from: [-6, -24], to: [-24, -22], steps: [0, 1] },
      { kind: 'arrow', from: [6, -24], to: [24, -22], steps: [0, 1] },
    ],
    note: 'AoE radius is illustrative; both tanks mitigate and healers recover both.',
  }),

  'elegeia-unforgotten': trialSequence({
    arena,
    keyStep: 2,
    captions: [
      'Elegeia Unforgotten: dodge and remember the hit side',
      'Fatalism tethers the recorded planet to rewind it',
      'Move to the opposite quadrant again as it repeats',
    ],
    alt: 'Elegeia Unforgotten records a planet collision; when Fatalism tethers the planet, players return to the opposite safe quadrant as the impact repeats.',
    frames: [
      wholeParty(cluster(8, [-22, 22], 7)),
      wholeParty(ring(8, 12, 20, [0, 4])),
      wholeParty(cluster(8, [-22, 22], 7)),
    ],
    entities: [northBoss(), add('planet', 'Star', [24, -24])],
    effects: [
      { kind: 'circle', at: 'planet', r: 50, tone: 'danger', steps: [0, 0], resolve: 0 },
      { kind: 'tether', from: 'boss', to: 'planet', tone: 'warn', steps: [1, 2] },
      { kind: 'circle', at: 'planet', r: 50, tone: 'danger', steps: [1, 2], resolve: 2 },
      { kind: 'arrow', from: [0, 4], to: [-17, 17], steps: [1, 2] },
    ],
    note: 'NE collision shown as an example; later pairs rewind in the same order they first hit.',
  }),

  'ekstasis-epigonoi': trialSequence({
    arena,
    keyStep: 1,
    captions: [
      'Ekstasis: puddles turn into Despair heads',
      'Epigonoi: stand at edges away from the head pattern',
    ],
    alt: 'Ekstasis spawns Despair heads that drop growing Epigonoi puddles. Players move to the outer edges opposite the outer heads.',
    frames: [
      wholeParty(ring(8, 12, 0, [0, 0])),
      wholeParty([
        [-41, -4],
        [41, -4],
        [-41, 4],
        [41, 4],
        [-8, 40],
        [-3, 42],
        [3, 42],
        [8, 40],
      ]),
    ],
    entities: [
      northBoss(),
      ...([[0, 0], [-22, -22], [22, -22], [-22, 22], [22, 22]] as Vec[]).map((pos, i) =>
        add(`eh${i}`, 'Head', pos),
      ),
    ],
    effects: ([[0, 0], [-22, -22], [22, -22], [-22, 22], [22, 22]] as Vec[]).map((at) => ({
      kind: 'circle' as const,
      at,
      r: 20,
      tone: 'danger' as const,
      resolve: 1,
    })),
    note: 'Intercardinal heads shown (cardinal edges safe); cardinal heads leave intercardinal edges safe.',
  }),

  interstellar: trialSequence({
    arena,
    keyStep: 1,
    captions: [
      'Interstellar: Endsinger repositions; 4 players get Nemesis',
      'Move to the safe sides and spread Nemesis markers',
    ],
    alt: 'The Endsinger repositions to an edge and cleaves through the center while marking four players with Nemesis. Move to the perpendicular sides and spread out without overlapping.',
    frames: [
      mid,
      wholeParty([
        [-28, -24],
        [28, -24],
        [-34, -4],
        [34, -4],
        [-34, 14],
        [34, 14],
        [-22, 28],
        [22, 28],
      ]),
    ],
    entities: [boss([0, -42], 180)],
    effects: [
      { kind: 'line', from: [0, -50], dir: 180, width: 30, length: 100, resolve: 1 },
      ...(['t1', 't2', 'd1', 'd2'] as const).map((on) => ({
        kind: 'marker' as const,
        marker: 'spread' as const,
        on,
        r: 9,
        steps: [0, 1] as [number, number],
        resolve: 1,
      })),
    ],
    note: 'North cleave and marked players are illustrative; boss may cleave from any edge.',
  }),

  nemesis: spreadOut({
    arena,
    r: 9,
    captions: [
      'Nemesis: targeted AoE on every player',
      'Spread out to avoid overlapping hits',
    ],
    alt: 'Nemesis places a targeted circle AoE on every player. Spread out across the platform so circles do not overlap.',
    note: 'Circle size is illustrative; Cactbot trigger only tracks the Interstellar variant.',
  }),

  kakodaimon: addsAppear({
    arena,
    bossAt: null,
    adds: [{ id: 'kakodaimon', label: 'Kakodaimon', pos: [0, 0] }],
    captions: [
      'Planetes: Kakodaimon spawns; Despair gauge fills',
      'Focus and defeat Kakodaimon before 100% Despair',
    ],
    moves: {
      t1: [0, -14],
      t2: [11, -10],
      h1: [-14, 10],
      h2: [14, 10],
      d1: [-11, -10],
      d2: [-14, 0],
      d3: [14, 0],
      d4: [0, 14],
    },
    extra: [{ kind: 'raidwide', tone: 'danger', steps: [1, 1], resolve: 1 }],
    alt: 'Planetes begins the Add Phase with Kakodaimon at the center while the Despair gauge charges. Burn Kakodaimon down before Despair reaches 100% and heal through looping Katastrophe raidwides.',
    note: 'Positions are illustrative; Limit Break 3 can be used before Add Phase because it refills before Ultimate Fate.',
  }),

  'meteor-radiant': trialSequence({
    arena,
    keyStep: 2,
    captions: [
      'Meteor Radiant: rainbow arrows mark planet crashes',
      'Crash: stay clear of the four falling planet impacts',
      'Meteor Outburst: spread out for personal AoEs',
    ],
    alt: 'Kakodaimon projects rainbow arrows onto four landing zones for Crash, then targets every player with Meteor Outburst spread circles.',
    frames: [
      wholeParty(ring(8, 14, 22.5, [0, 0])),
      wholeParty(cluster(8, [0, 0], 8)),
      wholeParty(ring(8, 34, 0, [0, 0])),
    ],
    entities: [
      add('kakodaimon', 'Kakodaimon', [0, 0]),
      add('p1', 'Star', [-44, -22], [0, 1]),
      add('p2', 'Star', [44, -22], [0, 1]),
      add('p3', 'Star', [-44, 22], [0, 1]),
      add('p4', 'Star', [44, 22], [0, 1]),
    ],
    effects: [
      { kind: 'arrow', from: [-44, -22], to: [-26, -22], steps: [0, 0] },
      { kind: 'arrow', from: [44, -22], to: [26, -22], steps: [0, 0] },
      { kind: 'arrow', from: [-44, 22], to: [-26, 22], steps: [0, 0] },
      { kind: 'arrow', from: [44, 22], to: [26, 22], steps: [0, 0] },
      { kind: 'circle', at: [-26, -22], r: 16, steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: [26, -22], r: 16, steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: [-26, 22], r: 16, steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: [26, 22], r: 16, steps: [0, 1], resolve: 1 },
      ...FULL_PARTY.map(({ id }) => ({
        kind: 'marker' as const,
        marker: 'spread' as const,
        on: id,
        r: 8,
        steps: [2, 2] as [number, number],
        resolve: 2,
      })),
    ],
    note: 'Impact sites and sizes are illustrative; the four Crash impacts resolve in sequence.',
  }),

  'ultimate-fate': trialSequence({
    arena,
    keyStep: 1,
    captions: [
      'LB3 refills; 10-second oblivion countdown begins',
      'Tank uses LB3 and party mitigates Ultimate Fate',
    ],
    alt: 'The party gathers as Limit Break 3 refills during the 10-second countdown, and a tank activates Tank Limit Break 3 to survive Ultimate Fate.',
    frames: [wholeParty(ring(8, 22, 0, [0, 0])), grouped],
    entities: [northBoss()],
    effects: [
      { kind: 'circle', at: [0, 8], r: 16, tone: 'safe', steps: [1, 1] },
      { kind: 'raidwide', tone: 'fire', steps: [0, 1], resolve: 1 },
    ],
    note: 'Green ring represents Tank LB3 protection; activate during the late countdown before resolution.',
  }),

  'scripted-finale': trialSequence({
    arena,
    keyStep: 0,
    captions: ['Scripted follow-up triggers cutscene and Prayers of Hope'],
    alt: 'After surviving the first Ultimate Fate, a scripted follow-up transitions into a cutscene and grants the stacking Prayers of Hope party buff.',
    frames: [grouped],
    entities: [northBoss()],
    effects: [
      { kind: 'raidwide', tone: 'warn', resolve: 0 },
      { kind: 'circle', at: [0, 8], r: 16, tone: 'safe' },
    ],
    note: 'Scripted story sequence—no Limit Break is needed; Prayers of Hope stacks automatically afterward.',
  }),

  telos: raidwide({
    arena,
    caption: 'Telos: heavy raidwide opens the final phase',
    alt: 'Telos deals unavoidable raidwide damage as The Endsinger becomes targetable in the final phase. Stay grouped for mitigation and healing.',
  }),

  telomania: trialSequence({
    arena,
    keyStep: 2,
    captions: [
      'Telomania: four arena-wide hits—mitigate and heal',
      'Big Telomania raidwide resolves; boss gains Damage Up',
      'Dead Star: move out of three sets of ground puddles',
    ],
    alt: 'Telomania deals four small hits and one large raidwide while granting The Endsinger stacking Damage Up, followed by three sets of Dead Star ground puddles to dodge.',
    frames: [grouped, grouped, wholeParty(ring(8, 34, 22.5, [0, 0]))],
    entities: [northBoss()],
    effects: [
      { kind: 'raidwide', tone: 'danger', steps: [0, 0], resolve: 0 },
      { kind: 'raidwide', tone: 'fire', steps: [1, 1], resolve: 1 },
      ...([[-8, 0], [8, 0], [-8, 16], [8, 16]] as Vec[]).map((at) => ({
        kind: 'puddle' as const,
        at,
        r: 8,
        tone: 'danger' as const,
        steps: [2, 2] as [number, number],
        resolve: 2,
      })),
      { kind: 'arrow', from: [0, 8], to: [24, 14], steps: [2, 2] },
    ],
    note: 'Puddle placement is illustrative; three sets spawn in succession before Telomania repeats.',
  }),
});
