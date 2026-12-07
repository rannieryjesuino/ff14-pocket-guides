import { cluster, FULL_PARTY, players, raidwide, stackOn, tankbuster } from '../../diagram/templates';
import type { ArenaDef, DiagramDef, Entity, Vec } from '../../diagram/types';
import { theDarkInsideMoveset } from '../movesets/the-dark-inside';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const arena: ArenaDef = { shape: 'square', edge: 'deadly' };
const gridArena: ArenaDef = { shape: 'square', edge: 'deadly', grid: true };

const zodiark = (pos: Vec | Vec[] = [0, -44], facing: number | number[] = 180): Entity => ({
  kind: 'boss',
  id: 'boss',
  pos,
  facing,
});

const stage: Vec[] = [
  [-6, -24],
  [6, -24],
  [-16, -8],
  [16, -8],
  [-22, 8],
  [-8, 8],
  [8, 8],
  [22, 8],
];

function moveParty(steps: Vec[][]) {
  return players(
    FULL_PARTY,
    Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, steps.map((s) => s[i]!)])),
  );
}

// Algedon: Zodiark moves to a front corner and charges diagonally; stay off the diagonal to remain on the platform.
const algedonSafeNE: Vec[] = [
  [38, -38],
  [26, -38],
  [38, -26],
  [26, -26],
  [16, -38],
  [38, -16],
  [16, -28],
  [28, -16],
];

const algedonDiagram: DiagramDef = {
  arena,
  steps: [
    { caption: 'Algedon: Zodiark moves to a front corner', duration: 1900 },
    { caption: 'Dodge to safe corners off the diagonal', duration: 2400 },
  ],
  entities: [zodiark([-44, -44], 135), ...moveParty([stage, algedonSafeNE])],
  effects: [
    { kind: 'line', from: [-50, -50], dir: 135, width: 50, length: 150, steps: [0, 1], resolve: 1 },
    { kind: 'arrow', from: [0, 0], to: [24, -24], steps: [0, 0] },
  ],
  keyStep: 1,
  alt: 'Zodiark moves to a front corner and strikes diagonally across the platform, knocking hit players off the open edges. Move to a safe corner off the diagonal.',
  note: 'Diagonal width is illustrative; NE/SW are safe for the NW-to-SE charge (mirror to NW/SE from the opposite corner).',
};

// Styx: multi-hit stack marker.
const styxGroup = cluster(FULL_PARTY.length, [0, 8], 5);
const styxDiagram: DiagramDef = {
  ...stackOn({
    arena,
    target: 'h1',
    at: [0, 8],
    captions: ['Styx: multi-hit stack marker appears', 'Stack together and heal through all hits'],
    alt: 'A multi-hit stack marker targets one player. All eight players stack together with mitigation and sustained healing.',
  }),
  entities: [
    zodiark(),
    ...players(
      FULL_PARTY,
      Object.fromEntries(
        FULL_PARTY.map((m, i) => [m.id, [stage[i]!, m.id === 'h1' ? [0, 8] : styxGroup[i]!] as Vec[]]),
      ),
    ),
  ],
  effects: [{ kind: 'marker', marker: 'stack', on: 'h1', resolve: 1, r: 9 }],
};

// Kokytos: party drops to 1 HP.
const kokytosGroup = cluster(FULL_PARTY.length, [0, 6], 9);
const kokytosDiagram: DiagramDef = {
  ...raidwide({
    arena,
    caption: 'Kokytos: party HP drops to 1 — heal up',
    alt: 'Kokytos reduces every player to 1 HP. Group near healers to recover before the next attack.',
  }),
  entities: [
    zodiark(),
    ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, kokytosGroup[i]!]))),
  ],
};

// Exoterikos (Triangle rune cone geometry shown; Square rune half-arena noted and also shown in Trimorphos Exoterikos).
const triSafeCorners: Vec[] = [
  [-36, -34],
  [-22, -36],
  [-36, -22],
  [-18, -28],
  [-36, 34],
  [-22, 36],
  [-36, 22],
  [-18, 28],
];

const exoterikosDiagram: DiagramDef = {
  arena,
  steps: [
    { caption: 'Exoterikos: beam spawns an edge rune', duration: 1900 },
    { caption: 'Triangle rune: dodge into near corners', duration: 2400 },
  ],
  entities: [
    zodiark(),
    { kind: 'add', id: 'sigil', label: 'Triangle', pos: [-48, 0], size: 4 },
    ...moveParty([stage, triSafeCorners]),
  ],
  effects: [
    { kind: 'tether', from: 'boss', to: 'sigil', tone: 'warn', steps: [0, 0] },
    { kind: 'cone', at: [-50, 0], dir: 90, angle: 53.2, r: 130, steps: [0, 1], resolve: 1 },
  ],
  keyStep: 1,
  alt: 'Zodiark beams a platform edge to spawn a triangle or square Arcane Sigil. A purple triangle rune blasts a wide cone to the two opposite corners, leaving the two near corners safe; a red/pink square rune hits the adjacent half of the platform.',
  note: 'Triangle rune cone shown; a red/pink square rune hits the adjacent half of the platform instead.',
};

// Paradeigma: paired Pythons (Opheos Eidolon) quarter-width line AoEs.
const pythonSafeCenter: Vec[] = [
  [-32, -4],
  [-22, 4],
  [-12, -4],
  [-2, 4],
  [8, -4],
  [18, 4],
  [28, -4],
  [36, 4],
];

const paradeigmaDiagram: DiagramDef = {
  arena,
  steps: [
    { caption: 'Paradeigma: Behemoths or Pythons spawn', duration: 1900 },
    { caption: 'Pythons: stand in safe lanes between lines', duration: 2400 },
  ],
  entities: [
    zodiark(),
    { kind: 'add', id: 'py1', label: 'Python', pos: [-46, -24], size: 3.6 },
    { kind: 'add', id: 'py2', label: 'Python', pos: [-46, 24], size: 3.6 },
    ...moveParty([stage, pythonSafeCenter]),
  ],
  effects: [
    { kind: 'line', from: [-50, -24], dir: 90, width: 25, length: 100, steps: [0, 1], resolve: 1 },
    { kind: 'line', from: [-50, 24], dir: 90, width: 25, length: 100, steps: [0, 1], resolve: 1 },
  ],
  keyStep: 1,
  alt: 'Paradeigma summons either two Pythons firing quarter-width line AoEs with safe lanes between and outside them, or two Behemoths blasting two quadrants while leaving the other two quadrants safe.',
  note: 'Python lines (Opheos Eidolon) shown; paired Behemoths (Meteoros Eidolon) instead cover two quadrants.',
};

// Astral Flow: rotates spawned Behemoths/Pythons 90 degrees while players are held in place.
const astralFlowSafeSE: Vec[] = [
  [14, 16],
  [26, 16],
  [38, 16],
  [14, 28],
  [26, 28],
  [38, 28],
  [20, 39],
  [32, 39],
];

const astralFlowDiagram: DiagramDef = {
  arena,
  steps: [
    { caption: 'Astral Flow: read 90° platform rotation', duration: 1900 },
    { caption: 'Pre-position before movement locks', duration: 2200 },
    { caption: 'Animals rotate 90° and fire', duration: 2400 },
  ],
  entities: [
    zodiark(),
    { kind: 'add', id: 'beh1', label: 'Behemoth', pos: [[-25, -25], [-25, -25], [25, -25]], size: 3.8 },
    { kind: 'add', id: 'beh2', label: 'Behemoth', pos: [[-25, 25], [-25, 25], [-25, -25]], size: 3.8 },
    ...moveParty([stage, astralFlowSafeSE, astralFlowSafeSE]),
  ],
  effects: [
    { kind: 'circle', at: 'beh1', r: 25, steps: [0, 2], resolve: 2 },
    { kind: 'circle', at: 'beh2', r: 25, steps: [0, 2], resolve: 2 },
    { kind: 'arrow', from: [-16, -25], to: [16, -25], steps: [0, 1] },
    { kind: 'arrow', from: [-25, 16], to: [-25, -16], steps: [0, 1] },
  ],
  keyStep: 2,
  alt: 'Astral Flow holds all players in place while rotating the platform and spawned Behemoths or Pythons 90 degrees before they fire. Move to the post-rotation safe spot before movement locks.',
  note: 'Clockwise 90° Behemoth example shown; rotation direction and Behemoth/Python placements vary.',
};

// Astral Eclipse: 3x3 grid star constellations resolving in 3 sequential Explosions.
const eclipseCenterCell: Vec[] = [
  [-8, -8],
  [8, -8],
  [-8, 0],
  [8, 0],
  [-8, 8],
  [8, 8],
  [0, -10],
  [0, 10],
];

const eclipseNWCell: Vec[] = [
  [-40, -40],
  [-26, -40],
  [-40, -32],
  [-26, -32],
  [-40, -24],
  [-26, -24],
  [-33, -42],
  [-33, -24],
];

const astralEclipseDiagram: DiagramDef = {
  arena: gridArena,
  steps: [
    { caption: 'Astral Eclipse: read 3 sky constellations', duration: 2000 },
    { caption: 'Explosion 1: center cross safe vs corners', duration: 2200 },
    { caption: 'Explosion 2: move to corner vs center cross', duration: 2200 },
    { caption: 'Explosion 3: stay in safe corner tile', duration: 2200 },
  ],
  entities: [
    zodiark([[-45, 0], [0, -44], [0, -44], [0, -44]], [90, 180, 180, 180]),
    ...moveParty([stage, eclipseCenterCell, eclipseNWCell, eclipseNWCell]),
  ],
  effects: [
    // Pattern A: four corners
    { kind: 'cell', cell: [0, 0], steps: [0, 1], resolve: 1 },
    { kind: 'cell', cell: [2, 0], steps: [0, 1], resolve: 1 },
    { kind: 'cell', cell: [0, 2], steps: [0, 1], resolve: 1 },
    { kind: 'cell', cell: [2, 2], steps: [0, 1], resolve: 1 },
    // Pattern B: center plus/cross
    { kind: 'cell', cell: [1, 0], steps: [1, 2], resolve: 2 },
    { kind: 'cell', cell: [0, 1], steps: [1, 2], resolve: 2 },
    { kind: 'cell', cell: [1, 1], steps: [1, 2], resolve: 2 },
    { kind: 'cell', cell: [2, 1], steps: [1, 2], resolve: 2 },
    { kind: 'cell', cell: [1, 2], steps: [1, 2], resolve: 2 },
    // Pattern C: top-right, middle row, bottom-left
    { kind: 'cell', cell: [2, 0], steps: [2, 3], resolve: 3 },
    { kind: 'cell', cell: [0, 1], steps: [2, 3], resolve: 3 },
    { kind: 'cell', cell: [1, 1], steps: [2, 3], resolve: 3 },
    { kind: 'cell', cell: [2, 1], steps: [2, 3], resolve: 3 },
    { kind: 'cell', cell: [0, 2], steps: [2, 3], resolve: 3 },
  ],
  keyStep: 2,
  alt: 'Zodiark tethers three sky star patterns counter-clockwise around the platform, projecting meteor strikes onto a 3x3 grid for three sequential Explosions. Move into safe tiles for each pattern.',
  note: 'Illustrative order of the three documented 3×3 patterns; orient each constellation from the side Zodiark tethers.',
};

// Triple Esoteric Ray: sides-then-center (or reverse), non-lingering lasers.
const rayCenterSafe: Vec[] = [
  [-6, -24],
  [6, -24],
  [-8, -10],
  [8, -10],
  [-8, 4],
  [8, 4],
  [-6, 18],
  [6, 18],
];

const raySidesSafe: Vec[] = [
  [-28, -24],
  [28, -24],
  [-34, -10],
  [34, -10],
  [-28, 4],
  [28, 4],
  [-34, 18],
  [34, 18],
];

const tripleEsotericRayDiagram: DiagramDef = {
  arena,
  steps: [
    { caption: 'Triple Esoteric Ray: sides charge first', duration: 1900 },
    { caption: 'Side lasers hit: stay in center lane', duration: 2200 },
    { caption: 'Center hits: step into cleared side lane', duration: 2300 },
  ],
  entities: [zodiark(), ...moveParty([stage, rayCenterSafe, raySidesSafe])],
  effects: [
    { kind: 'line', from: [-33.3, -50], dir: 180, width: 33.3, length: 100, steps: [0, 1], resolve: 1 },
    { kind: 'line', from: [33.3, -50], dir: 180, width: 33.3, length: 100, steps: [0, 1], resolve: 1 },
    { kind: 'line', from: [0, -50], dir: 180, width: 33.3, length: 100, steps: [1, 2], resolve: 2 },
  ],
  keyStep: 2,
  alt: 'Three non-lingering lasers fire across the platform as either left and right sides then center, or center then sides. Wait outside the first wave, then move immediately into the cleared lane.',
  note: 'Sides-then-center order shown; center-then-sides also occurs, and later casts overlap an edge Exoterikos sigil.',
};

// Trimorphos Exoterikos: 3 sequential edge sigils (demonstrates both Square half-arena and Triangle cone).
const trimorphosWestSafe: Vec[] = [
  [-36, -14],
  [-22, -14],
  [-36, -2],
  [-22, -2],
  [-36, 10],
  [-22, 10],
  [-36, 22],
  [-22, 22],
];

const trimorphosSWSafe: Vec[] = [
  [-42, 22],
  [-28, 22],
  [-42, 30],
  [-28, 30],
  [-42, 38],
  [-28, 38],
  [-35, 26],
  [-35, 34],
];

const trimorphosEastSafe: Vec[] = [
  [22, 10],
  [36, 10],
  [22, 20],
  [36, 20],
  [22, 30],
  [36, 30],
  [22, 40],
  [36, 40],
];

const trimorphosDiagram: DiagramDef = {
  arena,
  steps: [
    { caption: 'Trimorphos Exoterikos: 3 sigils in order', duration: 1900 },
    { caption: '1st (East square): dodge to west half', duration: 2100 },
    { caption: '2nd (South triangle): dodge to SW corner', duration: 2100 },
    { caption: '3rd (West square): cross to east half', duration: 2200 },
  ],
  entities: [
    zodiark(),
    { kind: 'add', id: 'sig1', label: '1: Sq', pos: [48, 0], size: 3.6, steps: [0, 1] },
    { kind: 'add', id: 'sig2', label: '2: Tri', pos: [0, 48], size: 3.6, steps: [1, 2] },
    { kind: 'add', id: 'sig3', label: '3: Sq', pos: [-48, 0], size: 3.6, steps: [2, 3] },
    ...moveParty([stage, trimorphosWestSafe, trimorphosSWSafe, trimorphosEastSafe]),
  ],
  effects: [
    { kind: 'half', at: [0, 0], dir: 90, steps: [0, 1], resolve: 1 },
    { kind: 'cone', at: [0, 50], dir: 0, angle: 53.2, r: 130, steps: [1, 2], resolve: 2 },
    { kind: 'half', at: [0, 0], dir: 270, steps: [2, 3], resolve: 3 },
  ],
  keyStep: 2,
  alt: 'Zodiark places three Exoterikos sigils on the three platform sides in random order. Dodge each square half-arena or triangle cone in spawn order.',
  note: 'Example order (East square, South triangle, West square); actual order and rune shapes are random.',
};

// Adikia: two large fist circles on East and West leaving North and South safe.
const adikiaSafeNS: Vec[] = [
  [-10, -34],
  [10, -34],
  [-4, -27],
  [4, -27],
  [-12, 36],
  [12, 36],
  [-5, 28],
  [5, 28],
];

const adikiaDiagram: DiagramDef = {
  arena,
  steps: [
    { caption: 'Adikia: fists target east and west sides', duration: 1900 },
    { caption: 'Move to the north or south safe zone', duration: 2400 },
  ],
  entities: [zodiark(), ...moveParty([stage, adikiaSafeNS])],
  effects: [
    { kind: 'circle', at: [-32, 0], r: 32, steps: [0, 1], resolve: 1 },
    { kind: 'circle', at: [32, 0], r: 32, steps: [0, 1], resolve: 1 },
  ],
  keyStep: 1,
  alt: 'Two fists strike the left and right sides of the arena as large circles meeting at the center. Move to the north or south safe zones.',
  note: 'Circle radius is illustrative; later Phase 2 casts overlap an edge Exoterikos sigil.',
};

// Phlegethon: 3 consecutive waves of player-targeted ground circles.
const phlegethonStart: Vec[] = [
  [-10, -26],
  [10, -26],
  [-24, -8],
  [24, -8],
  [-28, 14],
  [-8, 14],
  [8, 14],
  [28, 14],
];

const phlegethonDodge: Vec[] = [
  [-10, -13],
  [10, -13],
  [-36, -18],
  [36, -18],
  [-28, 28],
  [-8, 28],
  [8, 28],
  [28, 28],
];

const phlegethonDiagram: DiagramDef = {
  arena,
  steps: [
    { caption: 'Phlegethon: ground circles appear under players', duration: 1800 },
    { caption: 'Keep moving through all three waves', duration: 2300 },
  ],
  entities: [zodiark(), ...moveParty([phlegethonStart, phlegethonDodge])],
  effects: phlegethonStart.map((at) => ({ kind: 'circle' as const, at, r: 6, steps: [0, 1] as [number, number], resolve: 1 })),
  keyStep: 1,
  alt: 'Three consecutive waves of AoE circles appear under players. Keep moving out of each circle until all three waves finish.',
  note: 'One wave shown; two additional waves follow immediately under player positions.',
};

// Ania: tankbuster on main tank.
const aniaSpots: Vec[] = [
  [0, -26],
  [14, -22],
  [-18, 4],
  [18, 4],
  [-24, 18],
  [-8, 18],
  [8, 18],
  [24, 18],
];

const aniaDiagram: DiagramDef = {
  ...tankbuster({
    arena,
    caption: 'Ania: mitigate and heal the tankbuster on T1',
    alt: 'Ania deals moderate tankbuster damage to the main tank. Mitigate and heal the tank.',
  }),
  entities: [
    zodiark(),
    ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, aniaSpots[i]!]))),
  ],
};

const guide: Guide = {
  dutyId: 'the-dark-inside',
  difficulty: 'normal',
  encounters: [
    {
      id: 'zodiark',
      name: 'Zodiark',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Four-sided platform with deadly open edges; Zodiark remains anchored on one side. Read edge runes, track 90° platform rotations during Astral Flow, and dodge sky-tethered 3×3 star patterns during Astral Eclipse.',
      mechanics: [
        {
          id: 'algedon',
          name: 'Algedon',
          tell: 'Zodiark moves to the front-left or front-right corner before a very brief diagonal AoE.',
          categories: ['cleave', 'knockback', 'arena'],
          severity: 'lethal',
          summary: true,
          action: "Move to a safe corner off Zodiark's diagonal path to stay on the platform.",
          consequence: 'Being hit knocks you off the open platform to your death.',
          details: [
            'The platform has open edges; falling or being pushed off kills players immediately.',
            'Read which front corner Zodiark flies to rather than waiting for the very short ground telegraph.',
            'Cactbot triggers call NE for 67D1 (noting NE/SW safe) and NW for 67D2.',
          ],
          uncertain: 'Whether knockback immunity (Arm’s Length / Surecast) negates Algedon is not confirmed in the local Normal sources.',
        },
        {
          id: 'styx',
          name: 'Styx',
          tell: 'Stack marker on a player; hits repeatedly in quick succession (five hits recorded in timeline).',
          categories: ['stack'],
          severity: 'lethal',
          summary: true,
          action: 'Stack together on the marked player and sustain mitigation and healing through all hits.',
          consequence: 'Unshared or unhealed hits deal extreme damage and can kill players.',
          roles: {
            tank: 'Use party mitigation for the multi-hit stack.',
            healer: 'Heal continuously across all consecutive hits.',
          },
          uncertain: 'Timeline lists Styx x5 in Phase 1 (67DB) and Phase 2 (67DA), plus one Phase 2 Styx (67DA) entry without a documented hit count.',
        },
        {
          id: 'kokytos',
          name: 'Kokytos',
          tell: 'Raidwide cast at the start of the fight (6C27) and again in Phase 2 (6C5F).',
          categories: ['raidwide'],
          severity: 'high',
          summary: true,
          action: 'Group for area healing as soon as the party drops to 1 HP.',
          consequence: 'Leaves everyone at 1 HP, making any follow-up damage lethal if unhealed.',
          roles: {
            healer: 'Restore party HP promptly after the drop to 1 HP.',
          },
        },
        {
          id: 'exoterikos',
          name: 'Exoterikos',
          tell: 'Zodiark shoots a color-coded beam to an arena side to spawn an Arcane Sigil (purple triangle or red/pink square).',
          categories: ['cone', 'cleave'],
          severity: 'high',
          summary: true,
          action: 'Dodge to the near corners for a purple triangle rune, or cross to the opposite half for a red/pink square rune.',
          details: [
            'Purple beam / blue-purple triangle rune: fires a wide cone from the marker to the two opposite corners; stand in the safe corners beside the marker.',
            'Red/pink beam / square rune: hits the entire half of the platform adjacent to the marker; cross to the far half.',
            'Later casts overlap Paradeigma, Adikia, and Triple Esoteric Ray.',
          ],
          uncertain: 'Local English sources record Arcane Sigil casts Esoteric Dyad (67CB) and Esoteric Sect (67CC) without explicitly stating which name maps to square versus triangle.',
        },
        {
          id: 'paradeigma',
          name: 'Paradeigma',
          tell: 'Summons either paired Behemoths ("A behemoth concept is brought into creation!") or paired Pythons ("A python concept is brought into creation!").',
          categories: ['aoe', 'line'],
          severity: 'high',
          summary: true,
          action: 'Stand in an empty quadrant for Behemoths (Meteoros Eidolon) or in the safe lanes between/outside Pythons (Opheos Eidolon).',
          details: [
            'Behemoths (67C6) spawn in adjacent or diagonally opposite quadrants; each covers a quadrant with a circle AoE, leaving the other two quadrants safe.',
            'Pythons (67C7) fire two line AoEs across the platform, each covering one-quarter of the platform width, with safe lanes between and on either side.',
            'In Phase 1, the third Paradeigma overlaps Exoterikos; in Phase 2, Astral Flow rotates most spawns 90° before they fire.',
          ],
        },
        {
          id: 'astral-flow',
          name: 'Astral Flow',
          tell: 'Cast right after most Phase 2 Paradeigma summons; players are held in place while the platform rotates 90°.',
          categories: ['aoe', 'line', 'arena'],
          severity: 'high',
          summary: true,
          action: 'Rotate the spawned Behemoths or Pythons 90° with the floor and pre-position in their post-rotation safe spot before movement locks.',
          details: [
            'All players are held in place during the 90° rotation until the rotated Behemoths or Pythons fire from their new positions.',
            'Free movement resumes once the rotated animal attacks resolve.',
          ],
          uncertain: 'Exact clockwise vs counter-clockwise mapping among IDs 6EC9, 662F, and 6630 and the in-game status name for the movement lock are not documented in local sources.',
        },
        {
          id: 'astral-eclipse',
          name: 'Astral Eclipse',
          tell: 'Zodiark turns untargetable, moves counter-clockwise outside the other three sides, and tethers three sky star patterns before three Explosions (67CD).',
          categories: ['aoe', 'arena'],
          severity: 'high',
          summary: true,
          action: 'Read the three sky constellations in counter-clockwise order and move to safe tiles on the 3×3 grid for each Explosion.',
          details: [
            'Project each star pattern directly onto the 3×3 platform grid as viewed from the platform facing that side.',
            'Three documented patterns: (1) top-right, full middle row, and bottom-left; (2) all four corners (center cross safe); (3) center plus/cross (four corners safe).',
            'Occurs once in Phase 2 and is omitted from the late repeat loop.',
          ],
          uncertain: 'Whether the constellation order is fixed or randomized is not confirmed in the local sources.',
        },
        {
          id: 'triple-esoteric-ray',
          name: 'Triple Esoteric Ray',
          tell: 'Three non-lingering lasers charge across the platform: left/right sides first then center, or center first then sides.',
          categories: ['line'],
          severity: 'high',
          summary: true,
          action: 'Wait outside the first laser lane(s), then step straight into the cleared lane as soon as it fires.',
          details: [
            'The laser effect does not linger; step in immediately when the first Esoteric Ray (67CA) flashes.',
            'Later Phase 2 casts overlap an edge Exoterikos sigil (timeline records Esoteric Sect, 67CC); stay safe from both.',
          ],
          uncertain: 'Cactbot triggers note that whether the late overlap is always Esoteric Sect has not been confirmed.',
        },
        {
          id: 'trimorphos-exoterikos',
          name: 'Trimorphos Exoterikos',
          tell: 'Zodiark places three Exoterikos sigils in sequence on the three sides of the platform in a random order.',
          categories: ['cone', 'cleave'],
          severity: 'high',
          summary: true,
          action: 'Track the spawn order of the three edge sigils and dodge each triangle cone or square half-arena in sequence.',
          details: [
            'Uses the same rune rules as Exoterikos (purple triangle = cone to opposite corners; red/pink square = adjacent half).',
            'Later occurrences overlap Phlegethon; keep moving out of player-targeted ground circles while clearing each sigil.',
          ],
        },
        {
          id: 'adikia',
          name: 'Adikia',
          tell: 'Two fists slam the left and right sides of the platform, forming two large circles that meet at the center.',
          categories: ['aoe'],
          severity: 'high',
          summary: true,
          action: 'Move to the north or south safe zone between the two fist circles.',
          details: [
            'Later in Phase 2, Adikia overlaps an edge Exoterikos sigil (timeline records Esoteric Dyad, 67CB); choose the north or south safe zone that also clears the sigil.',
          ],
          uncertain: 'The wiki lists Adikia under Phase 1, while the Cactbot timeline records Adikia (67D8) only in Phase 2.',
        },
        {
          id: 'phlegethon',
          name: 'Phlegethon',
          tell: 'Three consecutive waves of AoE circles appear beneath players (Phase 1 67D0; Phase 2 67CF).',
          categories: ['aoe'],
          severity: 'moderate',
          summary: false,
          action: 'Keep moving until all three waves of targeted ground circles finish.',
          details: [
            'Overlaps Trimorphos Exoterikos in late Phase 2.',
          ],
        },
        {
          id: 'ania',
          name: 'Ania',
          tell: 'Tankbuster cast on the main tank (StartsUsing 6B62; Phase 1 67D5, Phase 2 67D4).',
          categories: ['tankbuster'],
          severity: 'moderate',
          summary: false,
          action: 'Mitigate and heal the moderate-damage tankbuster on the main tank.',
          roles: {
            tank: 'Use personal mitigation when Ania casts.',
            healer: 'Top off the main tank after the hit.',
          },
          uncertain: 'Local Normal sources do not state whether Ania has AoE splash around the main tank.',
        },
      ],
      phases: [
        {
          id: 'phase-1',
          name: 'Phase 1',
          order: 'fixed',
          sequence: [
            { mechanic: 'kokytos' },
            { mechanic: 'exoterikos' },
            { mechanic: 'ania' },
            { mechanic: 'exoterikos' },
            { mechanic: 'paradeigma', note: 'Behemoths (Meteoros Eidolon), then Pythons (Opheos Eidolon).' },
            { mechanic: 'phlegethon' },
            { mechanic: 'styx' },
            { mechanic: 'paradeigma', note: 'Overlaps Exoterikos (Behemoths + edge sigil).' },
            { note: 'Complete Control (6734): Zodiark turns untargetable for a voiced transformation cutscene into Phase 2.' },
          ],
        },
        {
          id: 'phase-2',
          name: 'Phase 2',
          trigger: 'After Complete Control',
          order: 'fixed',
          sequence: [
            { mechanic: 'astral-flow', note: 'Follows Paradeigma (Behemoths rotated 90°).' },
            { mechanic: 'adikia', note: 'Wiki lists Adikia under Phase 1; Cactbot timeline places 67D8 here.' },
            { mechanic: 'phlegethon' },
            { mechanic: 'triple-esoteric-ray' },
            { mechanic: 'algedon' },
            { mechanic: 'astral-flow', note: 'Follows Paradeigma (Pythons rotated 90°).' },
            { mechanic: 'astral-eclipse', note: 'Zodiark leaves the platform counter-clockwise, then fires three Explosions (67CD).' },
            { mechanic: 'styx' },
            { mechanic: 'kokytos' },
            { mechanic: 'astral-flow', note: 'Follows Paradeigma (Behemoths), then Styx.' },
            { mechanic: 'adikia', note: 'Overlaps Exoterikos (Esoteric Dyad).' },
            { mechanic: 'trimorphos-exoterikos' },
            { mechanic: 'astral-flow', note: 'Follows Paradeigma (Pythons), then Styx.' },
            { mechanic: 'triple-esoteric-ray', note: 'Overlaps Exoterikos (timeline records Esoteric Sect), followed by Ania.' },
            { mechanic: 'trimorphos-exoterikos', note: 'Overlaps Phlegethon; late Phase 2 loop repeats from here (omitting Astral Eclipse) through Styx, Algedon, Paradeigma + Astral Flow, Styx, Exoterikos + Triple Esoteric Ray, and Ania until defeat.' },
          ],
        },
      ],
    },
  ],
  sources: theDarkInsideMoveset.sources,
  validation: {
    status: 'approved',
    reviewedBy: 'Ranniery',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: '2026-12-06',
    notes:
      'Normal trial draft built from Astri-audited inventory (Cactbot zodiark.txt/zodiark.ts, Console Games Wiki, and Lodestone). Partial coverage reflects retained source gaps (Esoteric Dyad vs Esoteric Sect English shape mapping, Astral Flow ID rotation directions, Adikia phase placement discrepancy, and no live gameplay verification).',
  },
};

export const theDarkInside = withVisuals(guide, {
  algedon: algedonDiagram,
  styx: styxDiagram,
  kokytos: kokytosDiagram,
  exoterikos: exoterikosDiagram,
  paradeigma: paradeigmaDiagram,
  'astral-flow': astralFlowDiagram,
  'astral-eclipse': astralEclipseDiagram,
  'triple-esoteric-ray': tripleEsotericRayDiagram,
  'trimorphos-exoterikos': trimorphosDiagram,
  adikia: adikiaDiagram,
  phlegethon: phlegethonDiagram,
  ania: aniaDiagram,
});
