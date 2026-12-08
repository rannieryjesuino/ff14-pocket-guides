import { polar } from '../../diagram/geometry';
import { FULL_PARTY, ring } from '../../diagram/templates';
import type { Effect } from '../../diagram/types';
import { theAgelessNecropolisMoveset as inventory } from '../movesets/the-ageless-necropolis';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const squareArena = { shape: 'square', edge: 'deadly' } as const;
const circleArena = { shape: 'circle', edge: 'deadly' } as const;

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
      'Partial Normal Summary guide authored from written sources and Astri independent pre-card audit (no fight footage, raw combat log, or in-game verification; Detailed not authored). Covers Adds Phase / Rising Fear of Death, Darkness of Eternity / Solo Abyss Doom, Grand Cross, Specter of Death, Relentless Reaping / Crop Rotation / Seasons of Blight, and Mass Macabre.',
  },
  encounters: [
    {
      id: 'necron',
      name: 'Necron',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Prioritize defeating the paired Icy Hands before Rising Fear of Death reaches 100, and clear three solo Icy Hands plus the escape platforms before 40s Doom expires. In Grand Cross, dodge rotating orb lines in the shrunk arena before moving to an intercardinal. In Phase 2, dodge tethered Looming Specters, track cyclic clockwise ring rotations starting from south, and keep the party together to soak the Mass Macabre portals one by one.',
      mechanics: [
        {
          id: 'adds-phase',
          name: 'Rising Fear of Death (Adds Phase)',
          categories: ['adds', 'line', 'enrage'],
          severity: 'lethal',
          summary: true,
          tell: 'Necron becomes untargetable and a Rising Fear of Death duty gauge begins filling as pairs of targetable Icy Hands spawn.',
          action: 'Burn down every pair of targetable Icy Hands before the Rising Fear of Death gauge reaches 100 while dodging their Choking Grasp line AoEs.',
          consequence: 'If the gauge reaches 100 before all adds are defeated, Necron’s next attack wipes the party.',
          roles: {
            tank: 'Hold or help cleave the paired Icy Hands and step clear of Choking Grasp line telegraphs.',
            healer: 'Keep the party healthy through add damage and prepare mitigation before Darkness of Eternity.',
            dps: 'Focus the paired Icy Hands quickly to prevent Rising Fear of Death from reaching 100.',
          },
          details: ['Targetable Icy Hands appear in pairs and fire telegraphed Choking Grasp line AoEs.'],
          uncertain: 'Exact HP trigger, number of add pairs, and wipe action name at 100 gauge are unverified in written sources.',
        },
        {
          id: 'darkness-of-eternity',
          name: 'Darkness of Eternity & Solo Abyss',
          categories: ['raidwide', 'adds', 'debuff', 'arena'],
          severity: 'lethal',
          summary: true,
          tell: 'Necron briefly becomes targetable for Darkness of Eternity, then transports every player alone into the abyss with 40-second Doom.',
          action: 'Survive Darkness of Eternity, then immediately defeat your three solo Icy Hand adds and take the teleport circles across three platforms to escape and cleanse Doom.',
          consequence: 'Failing to defeat the solo adds and traverse the escape platforms before the 40-second Doom expires kills the player.',
          roles: {
            tank: 'Mitigate Darkness of Eternity and defeat your three solo Icy Hand adds promptly.',
            healer: 'Heal the party around Darkness of Eternity before everyone is separated into solo instances.',
            dps: 'Defeat your three solo Icy Hand adds rapidly and click each escape teleporter as it appears.',
          },
          details: ['Being hit by Invitation in Phase 2 drags you back into this same solo abyss and Doom sequence.'],
        },
        {
          id: 'grand-cross',
          name: 'Grand Cross',
          categories: ['raidwide', 'arena', 'line', 'proximity'],
          severity: 'high',
          summary: true,
          tell: 'Grand Cross deals raidwide damage, compresses the arena into a small circle, and spawns four rotating Azure Aether orbs outside.',
          action: 'Dodge the rotating Azure Aether line AoEs and small floor circles inside the shrunk arena, then move to an intercardinal when the orbs stop at cardinals for the plus proximity hit.',
          consequence: 'Orb lines, floor circles, and poorly mitigated proximity hits deal heavy damage and stack Vulnerability Up; Neutron Ring restores the arena afterward.',
          roles: {
            healer: 'Heal through the opening Grand Cross raidwide, the cardinal plus proximity hit, and the closing Neutron Ring raidwide.',
          },
          details: [
            'Opposite pairs of Azure Aether orbs rotate at different speeds while their line telegraphs fill from the middle with a countdown.',
            'Multiple small unnamed circle telegraphs appear on the compressed floor during the rotation.',
          ],
          uncertain: 'Orb rotation speeds, line widths, and exact countdown duration are not documented in written sources.',
        },
        {
          id: 'specter-of-death',
          name: 'Specter of Death & Invitation',
          categories: ['tether', 'adds', 'line', 'debuff'],
          severity: 'high',
          summary: true,
          tell: 'Necron tethers one east and one west edge spot where two Looming Specters appear and ready late-telegraphed horizontal lines.',
          action: 'Check both tethered edge locations and move into the remaining safe horizontal third of the arena before Invitation fires.',
          consequence: 'Anyone hit by Invitation is dragged into the solo abyss with 40-second Doom and must repeat the solo Icy Hand escape.',
          roles: {
            tank: 'Keep Necron steady while shifting cleanly into the safe horizontal third.',
          },
          details: [
            'The two Looming Specters block two of the three horizontal lanes (north, middle, or south), leaving one horizontal third safe.',
            'Late in Phase 2, Specter of Death fires rapidly between Memento Mori and Blue Shockwave while a Soul Reaping attack is stored.',
          ],
        },
        {
          id: 'relentless-reaping',
          name: 'Relentless Reaping & Crop Rotation',
          categories: ['aoe', 'donut'],
          severity: 'high',
          summary: true,
          tell: 'Relentless Reaping flashes four alternating circle/donut telegraphs into 1–4 diamond markers clockwise from south; Crop Rotation then rotates the ring.',
          action: 'Read which diamond lands at the south after Crop Rotation (start in for a stored donut or out for a stored circle), then alternate in and out in cyclic clockwise order for Seasons of Blight.',
          consequence: 'Standing on the wrong side of any Seasons of Blight pulse deals avoidable damage and stacks Vulnerability Up.',
          details: [
            'Order never reverses: labels always advance clockwise wrapping 4 back to 1 (e.g., 2 → 3 → 4 → 1).',
            'Because the previewed telegraphs alternate in/out, an odd south label (1 or 3) keeps the first safe spot from the preview, while an even south label (2 or 4) flips it.',
          ],
        },
        {
          id: 'mass-macabre',
          name: 'Mass Macabre',
          categories: ['tower', 'raidwide'],
          severity: 'high',
          summary: true,
          tell: 'Mass Macabre spawns four 4-player summoning circle towers around the arena.',
          action: 'Group up and visit the four portals one by one. Put at least four players inside each portal together until it seals, then move on.',
          consequence: 'Any tower not soaked by four players summons an untargetable add that explodes with Spreading Fear for heavy party-wide damage.',
          roles: {
            tank: 'Lead the group between portals while keeping clear of any overlapping hand lines.',
            healer: 'Stay near the group and heal through any Spreading Fear damage if a portal is missed.',
            dps: 'Stay in the portal until it seals rather than leaving for the next before the soak.',
          },
          uncertain: 'Exact portal positions and expiry timings are not specified by the written sources.',
        },
      ],
    },
  ],
};

// ── Diagrams (every step preserves all 8 distinct readable role tokens) ──

const addsPhase = trialSequence({
  arena: squareArena,
  captions: [
    'Rising Fear of Death: paired Icy Hands cast lines',
    'Dodge Choking Grasp lines and burn adds before 100',
  ],
  entities: [
    add('hand1', 'Hand', [-26, -24]),
    add('hand2', 'Hand', [26, -24]),
    add('hand3', 'Hand', [-26, 24]),
    add('hand4', 'Hand', [26, 24]),
  ],
  frames: [
    {
      t1: [-12, -12],
      t2: [12, -12],
      h1: [-10, -24],
      h2: [10, -24],
      d1: [-12, 12],
      d2: [12, 12],
      d3: [-10, 24],
      d4: [10, 24],
    },
    {
      t1: [-9, -8],
      t2: [9, -8],
      h1: [-10, -38],
      h2: [10, -38],
      d1: [-9, 8],
      d2: [9, 8],
      d3: [-10, 38],
      d4: [10, 38],
    },
  ],
  effects: [
    { kind: 'line', from: 'hand1', dir: 90, width: 10, length: 52, resolve: 1 },
    { kind: 'line', from: 'hand2', dir: 180, width: 10, length: 52, resolve: 1 },
    { kind: 'line', from: 'hand3', dir: 0, width: 10, length: 52, resolve: 1 },
    { kind: 'line', from: 'hand4', dir: 270, width: 10, length: 52, resolve: 1 },
    { kind: 'arrow', from: [-10, -24], to: [-10, -35], steps: [0, 0] },
    { kind: 'arrow', from: [10, -24], to: [10, -35], steps: [0, 0] },
    { kind: 'arrow', from: [-10, 24], to: [-10, 35], steps: [0, 0] },
    { kind: 'arrow', from: [10, 24], to: [10, 35], steps: [0, 0] },
  ],
  keyStep: 1,
  note: 'Add spawn positions and Choking Grasp line directions are illustrative; Necron is untargetable.',
  alt: 'Necron becomes untargetable as pairs of targetable Icy Hands spawn and fire Choking Grasp line AoEs. Dodge the line telegraphs and defeat all adds before the Rising Fear of Death gauge reaches 100.',
});

const members = ['t1', 't2', 'h1', 'h2', 'd1', 'd2', 'd3', 'd4'] as const;
const escapeRows = wholeParty([
  [-24, -20],
  [-8, -20],
  [8, -20],
  [24, -20],
  [-24, 20],
  [-8, 20],
  [8, 20],
  [24, 20],
]);

const darknessOfEternity = trialSequence({
  arena: circleArena,
  captions: [
    'Darkness of Eternity: raidwide pulls into solo abyss',
    'Solo abyss: defeat 3 Icy Hands under 40s Doom',
    'Take escape teleporters across 3 platforms to clear Doom',
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 180, steps: [0, 0] },
    add('solo1', 'Hand', [-13, 2], [1, 1]),
    add('solo2', 'Hand', [0, -11], [1, 1]),
    add('solo3', 'Hand', [13, 2], [1, 1]),
  ],
  frames: [
    wholeParty(ring(8, 24, 22.5)),
    wholeParty(ring(8, 34, 22.5)),
    escapeRows,
  ],
  effects: [
    { kind: 'raidwide', tone: 'danger', resolve: 0, steps: [0, 0] },
    ...members.map((on): Effect => ({ kind: 'marker', marker: 'doom', on, steps: [1, 1], resolve: 1 })),
    { kind: 'tower', at: [-20, 0], r: 6, tone: 'safe', steps: [2, 2], resolve: 2 },
    { kind: 'tower', at: [0, 0], r: 6, tone: 'safe', steps: [2, 2], resolve: 2 },
    { kind: 'tower', at: [20, 0], r: 6, tone: 'safe', steps: [2, 2], resolve: 2 },
    { kind: 'arrow', from: [-13, 0], to: [-7, 0], steps: [2, 2] },
    { kind: 'arrow', from: [7, 0], to: [13, 0], steps: [2, 2] },
  ],
  keyStep: 2,
  note: 'Steps 2–3 represent each player’s separate solo abyss instance across the full party.',
  alt: 'Survive the Darkness of Eternity raidwide, then in the solo abyss defeat three Icy Hand adds and ride the teleport circle across three platforms to cleanse 40-second Doom.',
});

const grandCrossCardinals = wholeParty([
  [0, -17],
  [0, -29],
  [17, 0],
  [29, 0],
  [0, 17],
  [0, 29],
  [-17, 0],
  [-29, 0],
]);
const grandCrossIntercards = wholeParty([
  polar(45, 17),
  polar(45, 29),
  polar(135, 17),
  polar(135, 29),
  polar(225, 17),
  polar(225, 29),
  polar(315, 17),
  polar(315, 29),
]);

const grandCross = trialSequence({
  arena: { shape: 'circle', edge: 'deadly', scale: [1, 0.72, 0.72] },
  captions: [
    'Grand Cross: arena shrinks as Azure Aether orbs spawn',
    'Dodge rotating orb lines and small floor circles',
    'Orbs stop at cardinals for plus proximity: go intercardinal',
  ],
  entities: [
    boss([0, 0], 0),
    { kind: 'add', id: 'orb1', label: 'Orb', pos: [polar(45, 45), polar(45, 40), [0, -40]] },
    { kind: 'add', id: 'orb2', label: 'Orb', pos: [polar(135, 45), polar(135, 40), [40, 0]] },
    { kind: 'add', id: 'orb3', label: 'Orb', pos: [polar(225, 45), polar(225, 40), [0, 40]] },
    { kind: 'add', id: 'orb4', label: 'Orb', pos: [polar(315, 45), polar(315, 40), [-40, 0]] },
  ],
  frames: [
    wholeParty(ring(8, 28, 22.5)),
    grandCrossCardinals,
    grandCrossIntercards,
  ],
  effects: [
    { kind: 'raidwide', tone: 'danger', resolve: 0, steps: [0, 0] },
    { kind: 'line', from: 'orb1', dir: 'boss', width: 8, length: 80, resolve: 1, steps: [0, 1] },
    { kind: 'line', from: 'orb2', dir: 'boss', width: 8, length: 80, resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: polar(45, 22), r: 5.5, resolve: 1, steps: [1, 1] },
    { kind: 'circle', at: polar(225, 22), r: 5.5, resolve: 1, steps: [1, 1] },
    { kind: 'line', from: [0, -40], dir: 180, width: 10, length: 80, resolve: 2, steps: [2, 2] },
    { kind: 'line', from: [-40, 0], dir: 90, width: 10, length: 80, resolve: 2, steps: [2, 2] },
    { kind: 'marker', marker: 'proximity', on: 'orb1', r: 14, resolve: 2, steps: [2, 2] },
    { kind: 'marker', marker: 'proximity', on: 'orb2', r: 14, resolve: 2, steps: [2, 2] },
    { kind: 'marker', marker: 'proximity', on: 'orb3', r: 14, resolve: 2, steps: [2, 2] },
    { kind: 'marker', marker: 'proximity', on: 'orb4', r: 14, resolve: 2, steps: [2, 2] },
  ],
  keyStep: 2,
  note: 'Orb rotation speeds and floor circle spots are illustrative; Neutron Ring restores the arena afterward.',
  alt: 'Grand Cross shrinks the arena and spawns four rotating Azure Aether orbs outside. Dodge the rotating orb lines and small floor circles, then stand at an intercardinal when the orbs stop at cardinals for a plus-shaped proximity attack before Neutron Ring restores the arena.',
});

const specterOfDeath = trialSequence({
  arena: squareArena,
  captions: [
    'Specter of Death: east and west tethers mark hands',
    'Invitation: stand in the safe horizontal third',
  ],
  entities: [
    boss([0, 0], 0),
    add('specE', 'Specter', [46, -33]),
    add('specW', 'Specter', [-46, 0]),
  ],
  frames: [
    {
      t1: [0, -16],
      t2: [-18, -16],
      h1: [-24, 4],
      h2: [24, 4],
      d1: [-12, 10],
      d2: [12, 10],
      d3: [-24, 28],
      d4: [24, 28],
    },
    wholeParty([
      [-24, 26],
      [-8, 26],
      [8, 26],
      [24, 26],
      [-24, 40],
      [-8, 40],
      [8, 40],
      [24, 40],
    ]),
  ],
  effects: [
    { kind: 'tether', from: 'boss', to: 'specE', tone: 'danger', steps: [0, 0] },
    { kind: 'tether', from: 'boss', to: 'specW', tone: 'danger', steps: [0, 0] },
    { kind: 'line', from: 'specE', dir: 270, width: 32, length: 96, resolve: 1 },
    { kind: 'line', from: 'specW', dir: 90, width: 32, length: 96, resolve: 1 },
  ],
  keyStep: 1,
  note: 'Safe horizontal third (north, middle, or south) depends on where the two Looming Specters tether.',
  alt: 'Necron tethers one east and one west edge location where Looming Specters spawn and fire wide horizontal Invitation line AoEs. Move into the remaining safe horizontal third to avoid being dragged back into the abyss.',
});

const ringOut = wholeParty(ring(8, 40, 22.5));
const ringIn = wholeParty(ring(8, 26, 22.5));

const storedDiamonds = [
  { id: 's1', label: '1', before: [0, 16], after: [16, 0] },
  { id: 's2', label: '2', before: [-16, 0], after: [0, 16] },
  { id: 's3', label: '3', before: [0, -16], after: [-16, 0] },
  { id: 's4', label: '4', before: [16, 0], after: [0, -16] },
] as const;
const relentlessReaping = trialSequence({
  arena: squareArena,
  captions: [
    'Store four alternating AoEs: 1 circle, 2 donut, 3 circle, 4 donut',
    'Crop Rotation: diamond 2 lands south — prepare to go in',
    '2 — donut resolves; stay in',
    '3 — point-blank circle resolves; step out',
    '4 — donut resolves; step in',
    '1 — point-blank circle resolves; step out',
  ],
  entities: [
    boss([0, 0]),
    ...storedDiamonds.map(({ id, label, before, after }) =>
      add(id, label, [[...before], ...Array.from({ length: 5 }, () => [...after] as [number, number])])),
  ],
  frames: [ringOut, ringIn, ringIn, ringOut, ringIn, ringOut],
  effects: [
    { kind: 'donut', at: 'boss', inner: 33, outer: 66, steps: [1, 2], resolve: 2 },
    { kind: 'circle', at: 'boss', r: 31, steps: [3, 3], resolve: 3 },
    { kind: 'donut', at: 'boss', inner: 33, outer: 66, steps: [4, 4], resolve: 4 },
    { kind: 'circle', at: 'boss', r: 31, steps: [5, 5], resolve: 5 },
    ...ring(8, 40, 22.5).map((from, i): Effect => ({
      kind: 'arrow',
      from,
      to: ring(8, 28, 22.5)[i]!,
      steps: [1, 1],
    })),
  ],
  keyStep: 2,
  note: 'Example shows 1=circle, 2=donut rotating so 2 lands south. Other starts are possible; follow the southmost symbol.',
  alt: 'Relentless Reaping stores four alternating circle and donut AoEs in four diamonds. Once the ring rotates to put 2 south, move in for 2, out for 3, in for 4 and out for 1.',
});

const portals = [[-27, -27], [27, -27], [27, 27], [-27, 27]] as const;
const massMacabre = trialSequence({
  arena: squareArena,
  captions: [
    'Mass Macabre: four summoning portals appear',
    'Bring four or more players into the first portal',
    'Stay together and soak the next portal',
    'Soak the third portal after the second seals',
    'Seal the last portal before Spreading Fear',
  ],
  entities: [boss([0, 0], 0)],
  frames: [
    wholeParty(ring(8, 16, 22.5)),
    ...portals.map((at) => wholeParty(ring(FULL_PARTY.length, 11, 22.5, [...at]))),
  ],
  effects: portals.map((at, index): Effect => ({
    kind: 'tower', at: [...at], r: 15, resolve: index + 1, steps: [0, index + 1],
  })),
  keyStep: 1,
  note: 'Illustrative route only; use the actual portal layout and stay together.',
  alt: 'Mass Macabre spawns four summoning circles. Bring at least four players into a portal at the same time; move together to the others after it seals. Unsealed portals summon a hand that explodes with Spreading Fear.',
});

export const theAgelessNecropolis = withVisuals(guide, {
  'necron/adds-phase': addsPhase,
  'necron/darkness-of-eternity': darknessOfEternity,
  'necron/grand-cross': grandCross,
  'necron/specter-of-death': specterOfDeath,
  'necron/relentless-reaping': relentlessReaping,
  'necron/mass-macabre': massMacabre,
});
