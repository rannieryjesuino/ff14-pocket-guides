import { cluster, ring } from '../../diagram/templates';
import type { Effect } from '../../diagram/types';
import { abyssos5Moveset as inventory } from '../movesets/abyssos-5';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena = { shape: 'square', edge: 'deadly' } as const;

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
    notes: 'Partial P5 Normal guide based on FFXIV Online Wiki, Cactbot p5n timeline/triggers, Lodestone metadata, and an independent pre-card inventory audit; no live gameplay, footage, or combat logs verified. Opening/minor casts, tankbusters, raidwides, Phase 2 transition, and lethal edge hazards remain inventory gaps. Savage mechanics and Savage Devour assignments are excluded.',
  },
  encounters: [{
    id: 'proto-carbuncle',
    name: 'Proto-Carbuncle',
    coverage: { summary: 'partial', detailed: 'none' },
    overview: 'Stay off the lethal spikes (Phase 1) and poison border (Phase 2). Ruby Glow walls can be crossed freely, but magic hitting a wall reflects across that entire compartment. Resolve Searing Ray with or without barriers, read each Normal Topaz Stones / Topaz Cluster layout, bait-spread-stack Venom Squall, and dodge the one-time Starving Stampede jumps so you are not stunned, consumed, and spat out.',
    mechanics: [
      {
        id: 'searing-ray',
        name: 'Searing Ray & Ruby Glow reflection',
        categories: ['cleave', 'arena', 'raidwide'],
        severity: 'high',
        summary: true,
        tell: 'Proto-Carbuncle jumps to a corner ("Light gathers around the proto-Carbuncle\'s head!"); when Ruby Glow walls are active ("Light scatters within the cells!"), magic reflects inside the boss\'s compartment.',
        action: 'Without Ruby Glow walls, stand behind the boss. With a diagonal Ruby Glow wall active, walk through the barrier into the opposite half in front of the boss.',
        consequence: 'Standing in the frontal 180-degree cleave—or on the boss\'s side of a Ruby Glow wall during a reflected cast—deals heavy damage and Vulnerability Up.',
        details: [
          'Ruby Glow walls are harmless to walk through; magic attacks (circling glowing staves) hitting a wall fill that entire half or quadrant.',
          'In Phase 2, a diagonal-half Topaz Stones cast precedes reflected Searing Ray—cross into the poison-stone half and stay clear of its growing puddle.',
        ],
      },
      {
        id: 'topaz-quadrants',
        name: 'Topaz Stones (Ruby Glow quadrants)',
        categories: ['aoe', 'arena', 'puddle'],
        severity: 'high',
        summary: true,
        tell: 'Proto-Carbuncle drops Topaz Stones into Ruby Glow quadrants (or onto the open floor on its first Phase 1 cast).',
        action: 'Move into an empty quadrant with no stones. On the first un-walled Phase 1 cast, simply step out of each small stone circle.',
        consequence: 'Exploding stones reflect across their entire quadrant, dealing heavy magic damage and Vulnerability Up; a poison stone grows locally within its area.',
        details: [
          'Phase 1 quadrant casts drop exploding stones leaving 1 or 2 empty quadrants safe.',
          'A late Phase 2 quadrant cast drops two exploding stones and one poison stone, leaving one empty quadrant safe right before Venom Squall.',
        ],
      },
      {
        id: 'topaz-poison-and-ray',
        name: 'Topaz Stones (Phase 2 poison variants)',
        categories: ['aoe', 'puddle', 'arena'],
        severity: 'high',
        summary: true,
        tell: 'In Phase 2, either four un-walled stones spawn (three green poison circles + one small exploding crystal) or diagonal Ruby Glow spawns one poison stone and one exploding stone before reflected Searing Ray.',
        action: 'On the four-stone cast, run to the single small-circle exploding crystal and stand just outside its small AoE. On the diagonal-half combo, stand in the poison-stone half away from its growing puddle and across the wall from the boss.',
        consequence: 'The three poison circles expand slightly beyond their quadrants, and the exploding stone in the diagonal-half combo fills its entire half.',
        details: [
          'Poison stones grow a local poison puddle rather than triggering a full-compartment reflection.',
        ],
      },
      {
        id: 'topaz-cluster',
        name: 'Topaz Cluster',
        categories: ['aoe', 'arena'],
        severity: 'high',
        summary: true,
        tell: 'After quadrant Ruby Glow walls appear in Phase 2, exploding stones spawn one quadrant at a time across NW, NE, SE, and SW.',
        action: 'Start in the fourth (last) quadrant to spawn, then cross into the first quadrant as soon as its explosion resolves.',
        consequence: 'Each stone reflects across its entire quadrant in spawn order, inflicting heavy magic damage and Vulnerability Up.',
        details: [
          'Grouped under Topaz Stones on the wiki; Cactbot records the cast as Topaz Cluster, which anchors the Phase 2 repeat loop.',
        ],
      },
      {
        id: 'starving-stampede',
        name: 'Starving Stampede',
        categories: ['aoe', 'debuff', 'arena'],
        severity: 'lethal',
        summary: true,
        tell: 'One-time Phase 2 hunt ("The hungry proto-Carbuncle begins its hunt!"): blue markers appear in the center and four edges, traced clockwise or counterclockwise by a red bite marker ending at center. Boss becomes untargetable on jump 1.',
        action: 'Note the preview order: wait near the fourth edge marker while jump 1 lands, move into the cleared first edge marker, and stay out of the center for the fifth jump.',
        consequence: 'Any jump hit damages and Stuns you. After the fifth jump, Proto-Carbuncle consumes all Stunned players and spits them out, instantly killing them and anyone near the landing point.',
        details: [
          'Cast only once per fight and skipped in the Phase 2 repeat loop.',
          'Neither Normal source uses a separate "Devour" cast name; do not apply Savage Devour routes or role assignments.',
        ],
        uncertain: 'Wiki recommends starting near the 4th edge marker and moving to the 1st; Cactbot calls "Start in middle -> move to first jump" (flagged TODO) and was not checked against live gameplay.',
      },
      {
        id: 'venom-squall',
        name: 'Venom Squall → Venom Rain → Venom Pool',
        categories: ['aoe', 'spread', 'stack'],
        severity: 'high',
        summary: true,
        tell: 'Three-part Phase 2 sequence: Venom Squall baits ground AoEs under players, Venom Rain puts spread markers on everyone, and Venom Pool places a stack marker on one player.',
        action: 'Group up to bait the Venom Squall puddles, spread apart for Venom Rain markers, then regroup on the Venom Pool stack.',
        consequence: 'Scattered puddles crowd the floor, overlapping spread hits add damage and Vulnerability Up, and an unshared stack hits heavily.',
        details: [
          'A late cast immediately follows the Phase 2 quadrant-mix Topaz Stones, so start grouped in the safe quadrant before spreading.',
        ],
      },
    ],
  }],
};

const ids = ['t1', 't2', 'h1', 'h2', 'd1', 'd2', 'd3', 'd4'];
const startRing = wholeParty(ring(8, 18, 22.5));
const quadWalls: Effect[] = [
  { kind: 'line', from: [0, -50], dir: 180, width: 2, length: 100, tone: 'warn' },
  { kind: 'line', from: [-50, 0], dir: 90, width: 2, length: 100, tone: 'warn' },
];
const seHalf = wholeParty([[8, 20], [20, 8], [16, 26], [26, 16], [6, 34], [34, 6], [24, 34], [34, 24]]);
const seQuad = wholeParty([[14, 14], [26, 14], [38, 14], [14, 26], [26, 26], [38, 26], [18, 38], [32, 38]]);
const swQuad = wholeParty([[-38, 14], [-26, 14], [-14, 14], [-38, 26], [-26, 26], [-14, 26], [-32, 38], [-18, 38]]);
const nwQuad = wholeParty([[-38, -38], [-26, -38], [-14, -38], [-38, -26], [-26, -26], [-14, -26], [-32, -14], [-18, -14]]);
const crystalSafe = wholeParty([[40, 12], [42, 24], [42, 36], [34, 42], [22, 42], [10, 40], [12, 12], [24, 10]]);
const stampedeWait4 = wholeParty([[-38, -2], [-30, 4], [-40, 8], [-32, 14], [-40, 18], [-26, 10], [-34, -8], [-42, -10]]);
const stampedeSafe1 = wholeParty([[-6, -42], [4, -42], [14, -42], [-12, -37], [-2, -36], [8, -36], [18, -36], [0, -44]]);
const baitGroup = wholeParty(cluster(8, [0, 14], 6));
const spreadRing = wholeParty(ring(8, 34, 22.5));
const stackGroup = wholeParty(cluster(8, [0, 22], 5));

export const abyssos5 = withVisuals(guide, {
  'proto-carbuncle/searing-ray': trialSequence({
    arena,
    captions: ['Reflected Searing Ray: Ruby Glow wall active', 'Walk through the wall to the opposite half'],
    entities: [boss([-32, -32], 135)],
    frames: [startRing, seHalf],
    effects: [
      { kind: 'line', from: [-50, 50], dir: 45, width: 2.2, length: 142, tone: 'warn' },
      { kind: 'half', at: [0, 0], dir: 315, resolve: 1 },
      { kind: 'arrow', from: [-8, -8], to: [12, 12], steps: [0, 1] },
    ],
    note: 'Reflected cast shown; without Ruby Glow walls, stand behind the boss instead.',
    alt: 'When a diagonal Ruby Glow wall is active, Searing Ray reflects across the boss\'s half. Walk through the wall into the opposite half in front of Proto-Carbuncle; without walls, stand behind it.',
  }),
  'proto-carbuncle/topaz-quadrants': trialSequence({
    arena,
    captions: ['Topaz Stones: check which quadrants hold stones', 'Move into the empty quadrant'],
    entities: [boss([0, 0], 0), add('s1', 'Stone', [-25, -25]), add('s2', 'Stone', [25, -25]), add('s3', 'Poison', [-25, 25])],
    frames: [startRing, seQuad],
    effects: [
      ...quadWalls,
      { kind: 'line', from: [-25, -50], dir: 180, width: 50, length: 50, resolve: 1 },
      { kind: 'line', from: [25, -50], dir: 180, width: 50, length: 50, resolve: 1 },
      { kind: 'puddle', at: [-25, 25], r: 22, tone: 'poison', resolve: 1 },
    ],
    note: 'Phase 2 quadrant mix shown (exploding stones fill their quadrant; poison stone grows locally). Safe quadrant varies.',
    alt: 'Ruby Glow divides the arena into quadrants. Exploding Topaz Stones reflect across their entire quadrant while a poison stone grows locally; move into an empty quadrant without stones.',
  }),
  'proto-carbuncle/topaz-poison-and-ray': trialSequence({
    arena,
    captions: ['Topaz Stones: 3 growing poison circles, 1 crystal', 'Move to the crystal quadrant, outside its small AoE'],
    entities: [
      boss([0, 0], 0),
      add('p1', 'Poison', [-25, -25]),
      add('p2', 'Poison', [25, -25]),
      add('p3', 'Poison', [-25, 25]),
      add('c1', 'Crystal', [25, 25]),
    ],
    frames: [startRing, crystalSafe],
    effects: [
      { kind: 'puddle', at: [-25, -25], r: 28, tone: 'poison', resolve: 1 },
      { kind: 'puddle', at: [25, -25], r: 28, tone: 'poison', resolve: 1 },
      { kind: 'puddle', at: [-25, 25], r: 28, tone: 'poison', resolve: 1 },
      { kind: 'circle', at: [25, 25], r: 10, tone: 'danger', resolve: 1 },
    ],
    note: 'Four-stone Phase 2 variant shown (safe crystal quadrant varies); on the diagonal-half combo, stay in the poison half away from the puddle.',
    alt: 'Three stones grow large poison circles covering over a quadrant each, while one exploding crystal has only a small AoE. Move into the crystal quadrant and stand outside its small circle.',
  }),
  'proto-carbuncle/topaz-cluster': trialSequence({
    arena,
    captions: ['Topaz Cluster: stones spawn across quadrants 1–4', 'Wait in the 4th quadrant while 1st explodes', 'Move into the cleared 1st quadrant'],
    entities: [
      boss([0, 0], 0),
      add('q1', '1', [-25, -25], [0, 1]),
      add('q2', '2', [25, -25], [0, 1]),
      add('q3', '3', [25, 25], [0, 2]),
      add('q4', '4', [-25, 25], [0, 2]),
    ],
    frames: [startRing, swQuad, nwQuad],
    effects: [
      ...quadWalls,
      { kind: 'line', from: [-25, -50], dir: 180, width: 50, length: 50, steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [25, -50], dir: 180, width: 50, length: 50, steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [25, 0], dir: 180, width: 50, length: 50, steps: [1, 2], resolve: 2 },
      { kind: 'line', from: [-25, 0], dir: 180, width: 50, length: 50, steps: [1, 2], resolve: 2 },
      { kind: 'arrow', from: [-25, 16], to: [-25, -16], steps: [1, 2] },
    ],
    note: 'Illustrative 1–4 order (actual order varies); stones detonate one quadrant at a time rather than in pairs.',
    alt: 'In Topaz Cluster, exploding stones spawn sequentially across the four Ruby Glow quadrants. Start in the fourth quadrant to spawn and move into the first quadrant once it explodes.',
  }),
  'proto-carbuncle/starving-stampede': trialSequence({
    arena,
    captions: ['Starving Stampede: note jump order 1–4, then center', 'Wait near 4th marker as jump 1 hits', 'Move to cleared 1st edge; stay out of center'],
    entities: [
      boss([[0, 0], [0, -32], [0, 0]]),
      add('j1', '1', [0, -32], [0, 1]),
      add('j2', '2', [32, 0], [0, 1]),
      add('j3', '3', [0, 32], [0, 1]),
      add('j4', '4', [-32, 0], [0, 2]),
      add('j5', '5', [0, 0], [0, 2]),
    ],
    frames: [startRing, stampedeWait4, stampedeSafe1],
    effects: [
      { kind: 'circle', at: [0, -32], r: 34, steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: [-32, 0], r: 34, steps: [1, 2], resolve: 2 },
      { kind: 'circle', at: [0, 0], r: 34, steps: [1, 2], resolve: 2 },
      { kind: 'arrow', from: [-30, 0], to: [-6, -34], steps: [1, 2] },
    ],
    note: 'Wiki route illustrated (CW example; order can be CCW; intermediate jumps 2–3 omitted). Getting hit Stuns you for the lethal consume-and-spit follow-up.',
    alt: 'Proto-Carbuncle previews four edge jumps in order followed by the center. Wait near the fourth edge marker while jump one lands, then move into the cleared first edge marker and stay out of the center so you are not stunned, consumed, and lethally spat out.',
  }),
  'proto-carbuncle/venom-squall': trialSequence({
    arena,
    captions: ['Venom Squall: group to bait ground AoEs', 'Spread out of puddles for Venom Rain', 'Regroup on the Venom Pool stack marker'],
    frames: [baitGroup, spreadRing, stackGroup],
    effects: [
      { kind: 'circle', at: [0, 14], r: 12, tone: 'poison', steps: [0, 1], resolve: 1 },
      ...ids.map((on): Effect => ({ kind: 'marker', marker: 'spread', on, r: 8, steps: [1, 1], resolve: 1 })),
      { kind: 'marker', marker: 'stack', on: 'h1', r: 9, steps: [2, 2], resolve: 2 },
    ],
    note: 'Bait cluster, spread radius, and stack target are illustrative.',
    alt: 'Group up to bait Venom Squall ground AoEs, spread apart out of the puddles for Venom Rain spread markers, then regroup to share the Venom Pool stack marker.',
  }),
});
