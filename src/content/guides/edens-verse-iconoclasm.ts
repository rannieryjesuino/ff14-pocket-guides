import { FULL_PARTY, cluster, players, raidwide } from '../../diagram/templates';
import type { DiagramDef, Vec } from '../../diagram/types';
import { edensVerseIconoclasmMoveset } from '../movesets/edens-verse-iconoclasm';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const arena = { shape: 'square' as const, edge: 'deadly' as const };
const byStep = (...frames: Vec[][]) =>
  players(
    FULL_PARTY,
    Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, frames.map((f) => f[i]!)])),
  );

const guide: Guide = {
  dutyId: 'edens-verse-iconoclasm',
  difficulty: 'normal',
  encounters: [
    {
      id: 'idol-of-darkness',
      name: 'Idol of Darkness',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Fought on an open 4x4 grid where falling off kills. Track lane charges routed through matching red/blue portals (routing labels only), orient rotating teleports onto the platform, burn both Idolatry adds before Explosion, and absorb opposite-aspect attacks after Empty Flood as your own debuff flips.',
      mechanics: [
        {
          id: 'away-with-thee',
          name: 'Away With Thee (Rotating Teleport)',
          tell: 'Each player gets a rotating directional marker and a Left, Right, Forward, or Back With Thee debuff.',
          categories: ['debuff', 'arena'],
          severity: 'lethal',
          summary: true,
          action: 'Read your direction-relative debuff and rotate your character facing so the telegraphed teleport lands safely inside the 4x4 platform.',
          consequence: 'Teleporting across an open edge kills you immediately.',
          details: [
            'The arena is a 4x4 fall-off grid with no outer walls.',
            'Adjust character facing—not only position—so Left, Right, Forward, or Back With Thee points inward.',
          ],
          uncertain: 'Exact localized teleport countdown status name and teleport distance remain unverified.',
        },
        {
          id: 'away-with-thee-black-smoke',
          name: 'Away With Thee into Black Smoke',
          tell: 'North and south Black Smoke soak zones appear while a rotating Away With Thee teleport resolves.',
          categories: ['tower', 'debuff', 'arena'],
          severity: 'lethal',
          summary: true,
          action: 'Aim your forced teleport to land safely on the platform near either soak zone, then split to soak both north and south Black Smoke spots.',
          consequence: 'Aiming off the edge kills you; leaving a Black Smoke soak empty inflicts raid penalties.',
          details: [
            'Land safely on the grid first, then immediately step into the closer north or south soak spot.',
          ],
          uncertain: 'Exact player count required per soak and unsoaked failure status names remain unverified.',
        },
        {
          id: 'idolatry-explosion-empty-flood',
          name: 'Idolatry Enrage (Explosion) & Empty Flood',
          tell: 'Two targetable Idolatry adds spawn mid-fight; defeating them leads into Empty Flood as Idol of Darkness returns.',
          categories: ['enrage', 'adds', 'raidwide'],
          severity: 'lethal',
          summary: true,
          action: 'Defeat both Idolatry adds before Explosion finishes, then group up and mitigate Empty Flood.',
          consequence: 'Failing to defeat the adds in time triggers Explosion and wipes the party.',
          roles: {
            tank: 'Hold the Idolatry adds cleanly and mitigate Empty Flood on transition.',
            healer: 'Shield and heal the party through the Empty Flood transition raidwide.',
            dps: 'Focus both Idolatry adds down before Explosion resolves.',
          },
        },
        {
          id: 'words-of-motion-portals',
          name: 'Words of Motion & Betwixt Worlds',
          tell: 'Unforgiven Idolatry birds line up along grid lanes as Betwixt Worlds spawns matching red and blue portal pairs.',
          categories: ['line', 'adds', 'arena'],
          severity: 'high',
          summary: true,
          action: 'Dodge successive Light’s Course lane charges by tracing each bird into its matching portal exit in arrival order.',
          consequence: 'Standing in a direct or portal-routed lane deals heavy damage and applies a failure penalty.',
          details: [
            'Red and blue portals are matching routing labels only—they redirect the exit lane without changing an attack’s Light or Dark aspect.',
            'Step into a lane that has already resolved to dodge the next wave.',
          ],
          uncertain: 'Exact wave count, lane order variations, and failure status names remain unverified.',
        },
        {
          id: 'portal-waves-false-twilight',
          name: 'False Twilight + Portal Waves',
          tell: 'False Twilight places circular ground AoEs beneath players while Betwixt Worlds portals route incoming lane birds.',
          categories: ['aoe', 'line', 'arena'],
          severity: 'high',
          summary: true,
          action: 'Step out of the targeted False Twilight ground circles without moving into the next live portal exit lane.',
          consequence: 'Getting clipped by a ground circle or stepping into a live exit lane deals heavy damage and a failure penalty.',
          details: [
            'False Twilight drops targeted circular AoEs under players (not lanes); dodge sideways into a clear lane.',
          ],
        },
        {
          id: 'words-of-night',
          name: 'Words of Night & Unjoined Aspect',
          tell: 'Unjoined Aspect marks players Light or Dark before Light’s Course and Dark’s Course birds charge directly or through matching portals.',
          categories: ['debuff', 'line', 'arena'],
          severity: 'high',
          summary: true,
          action: 'Step into the lane with the opposite Light/Dark aspect to your current debuff, then recheck your debuff after it flips for the next hit.',
          consequence: 'Taking the same aspect as your buff deals heavy damage and applies a failure penalty.',
          details: [
            'Matching red and blue portals route the exit lane without changing the bird’s Light or Dark color.',
            'Absorbing an opposite-aspect hit flips your own Light/Dark debuff—always recheck before the next wave.',
          ],
          uncertain: 'Exact localized Light/Dark status names and mismatch penalty status remain unverified.',
        },
        {
          id: 'idolatry-donut',
          name: 'Idolatry: Strength in Numbers (Donut)',
          tell: 'An Idolatry add telegraphs a ring-shaped Strength in Numbers AoE around itself during the add phase.',
          categories: ['donut', 'adds'],
          severity: 'high',
          summary: true,
          action: 'Move inside the casting Idolatry add’s hitbox ring to avoid the donut AoE.',
          consequence: 'Standing outside the inner safe circle deals heavy damage.',
          roles: {
            tank: 'Keep the Idolatry adds positioned cleanly so melee and party can reach the safe center.',
          },
        },
        {
          id: 'idolatry-point-blank-silver-shot',
          name: 'Idolatry: Point-Blank AoE & Silver Shot',
          tell: 'An Idolatry add casts the point-blank circular Strength in Numbers while players receive Silver Shot spread markers.',
          categories: ['aoe', 'spread', 'adds'],
          severity: 'high',
          summary: true,
          action: 'Move outside the casting add’s point-blank circle while spreading Silver Shot markers apart so circles do not overlap.',
          consequence: 'Staying near the add or overlapping Silver Shot circles deals heavy damage.',
          details: [
            'Use open platform space around both adds so every spread holder stays clear of the point-blank AoE and teammates.',
          ],
        },
        {
          id: 'silver-sledge-stygian-sword',
          name: 'Silver Sledge / Stygian Sword (Dual Stacks)',
          tell: 'Two players receive stack markers simultaneously.',
          categories: ['stack'],
          severity: 'high',
          summary: true,
          action: 'Split the party into two separate groups to share each stack marker apart from the other.',
          consequence: 'Overlapping both stack markers or leaving one under-stacked can kill players.',
          roles: {
            healer: 'Split one healer per stack group when possible and heal both groups after impact.',
          },
          uncertain: 'English wiki labels the dual-stack pattern Silver Sledge while the log also records Stygian Sword; exact sub-action distinction is unverified.',
        },
        {
          id: 'unshadowed-stake',
          name: 'Unshadowed Stake',
          tell: 'Idol of Darkness tethers the main tank for a straight-line tankbuster.',
          categories: ['tankbuster', 'line', 'tether'],
          severity: 'moderate',
          summary: true,
          action: 'Main tank mitigates and aims the tethered line away from the rest of the party; everyone else steps clear of the tank’s line.',
          consequence: 'Hits the tank hard and cleaves anyone standing along the tethered line.',
          roles: {
            tank: 'Use defensive mitigation and point the tethered line away from the other seven players.',
            healer: 'Top off and shield the main tank before impact.',
          },
        },
        {
          id: 'empty-wave',
          name: 'Empty Wave',
          tell: 'Idol of Darkness casts Empty Wave across the entire platform.',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: true,
          action: 'Mitigate and stay grouped for AoE healing.',
          consequence: 'Unavoidable party-wide damage.',
          roles: {
            healer: 'Shield or heal the party through the raidwide hit.',
          },
        },
      ],
      phases: [
        {
          id: 'opening-portals',
          name: 'Opening, Portals & Teleports',
          order: 'variable',
          sequence: [
            { mechanic: 'empty-wave' },
            { mechanic: 'unshadowed-stake' },
            { mechanic: 'words-of-motion-portals' },
            { mechanic: 'away-with-thee' },
            { mechanic: 'portal-waves-false-twilight' },
            { mechanic: 'silver-sledge-stygian-sword' },
          ],
        },
        {
          id: 'idolatry-adds',
          name: 'Idolatry Add Phase',
          order: 'variable',
          sequence: [
            { mechanic: 'idolatry-donut' },
            { mechanic: 'idolatry-point-blank-silver-shot' },
            { mechanic: 'idolatry-explosion-empty-flood' },
          ],
        },
        {
          id: 'aspect-and-loop',
          name: 'Post-Add Aspects, Black Smoke & Late Loop',
          order: 'variable',
          sequence: [
            { mechanic: 'words-of-night' },
            { mechanic: 'away-with-thee-black-smoke' },
            { mechanic: 'portal-waves-false-twilight' },
            { mechanic: 'silver-sledge-stygian-sword' },
            {
              note: 'Combat-log timeline loops late-fight mechanics without a documented boss hard-enrage timing; exact loop timestamps remain unverified.',
            },
          ],
        },
      ],
    },
  ],
  sources: edensVerseIconoclasmMoveset.sources,
  validation: {
    status: 'approved', reviewedBy: 'Ranniery',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: '2026-12-06',
    notes:
      'Pre-card moveset inventory independently audited by Astri before writing cards. Summary and Detailed coverage remain partial: exact failure-status labels, Stygian Sword vs. Silver Sledge sub-action split, portal visual variations, and late-fight loop timings remain unverified.',
  },
};

// All positions, radii and portal layouts are schematic representations rather than measured footage.
const awt0: Vec[] = [
  [-24, -18], [24, -18], [-24, 6], [24, 6],
  [-12, -8], [12, -8], [-12, 20], [12, 20],
];
const awt1: Vec[] = [
  [-6, -18], [6, -18], [-6, 6], [6, 6],
  [6, -8], [-6, -8], [6, 20], [-6, 20],
];
const awayWithTheeDiagram: DiagramDef = {
  arena,
  steps: [
    { caption: 'Turn for a safe landing', duration: 2000 },
    { caption: 'Forced teleport lands safely inside the 4x4 grid', duration: 2300 },
  ],
  entities: [{ kind: 'boss', id: 'boss', pos: [0, -40], facing: 180 }, ...byStep(awt0, awt1)],
  effects: [
    { kind: 'marker', marker: 'target', on: 't1', resolve: 1, steps: [0, 1] },
    { kind: 'marker', marker: 'target', on: 'd1', resolve: 1, steps: [0, 1] },
    ...awt0.map((from, i) => ({ kind: 'arrow' as const, from, to: awt1[i]!, tone: 'warn' as const, steps: [0, 1] as [number, number] })),
  ],
  keyStep: 1,
  alt: 'Away With Thee applies a direction-relative teleport marker. Rotate your character so the forced teleport lands inside the open 4x4 fall-off platform.',
  note: 'Teleport distance and directions illustrative; orient Left, Right, Forward, or Back With Thee inward.',
};

const bs0: Vec[] = [
  [-18, -14], [18, -14], [-18, -4], [18, 4],
  [-18, 14], [18, 14], [-8, 6], [8, -6],
];
const bs1: Vec[] = [
  [-6, -18], [6, -18], [-10, -14], [10, 14],
  [-6, 18], [6, 18], [-10, 14], [10, -14],
];
const bs2: Vec[] = [
  [-4, -24], [4, -24], [0, -28], [4, 24],
  [-4, 24], [0, 28], [-6, 20], [6, -20],
];
const blackSmokeDiagram: DiagramDef = {
  arena,
  steps: [
    { caption: 'Black Smoke + Away With Thee: aim teleports inward', duration: 1900 },
    { caption: 'Land safely on the platform near north or south', duration: 2100 },
    { caption: 'Split to soak both north and south Black Smoke zones', duration: 2300 },
  ],
  entities: [{ kind: 'boss', id: 'boss', pos: [0, -42], facing: 180 }, ...byStep(bs0, bs1, bs2)],
  effects: [
    { kind: 'tower', at: [0, -24], r: 10, tone: 'warn', resolve: 2, steps: [0, 2] },
    { kind: 'tower', at: [0, 24], r: 10, tone: 'warn', resolve: 2, steps: [0, 2] },
    { kind: 'arrow', from: [-18, -14], to: [-6, -18], tone: 'warn', steps: [0, 1] },
    { kind: 'arrow', from: [18, 14], to: [6, 18], tone: 'warn', steps: [0, 1] },
    { kind: 'arrow', from: [-6, -18], to: [-4, -24], tone: 'safe', steps: [1, 2] },
    { kind: 'arrow', from: [6, 18], to: [4, 24], tone: 'safe', steps: [1, 2] },
  ],
  keyStep: 2,
  alt: 'Aim Away With Thee to land safely on the 4x4 grid, then split between the north and south Black Smoke soak zones.',
  note: 'Teleport distance and soak split illustrative; exact player count per soak unverified.',
};

const wom0: Vec[] = [
  [-4, -6], [4, -6], [-8, 2], [8, 2],
  [-4, 8], [4, 8], [0, -12], [0, 14],
];
const wom1: Vec[] = [
  [0, -2], [8, -2], [16, -2], [24, -2],
  [0, 6], [8, 6], [16, 6], [24, 6],
];
const wom2: Vec[] = [
  [-24, -24], [-16, -24], [-8, -24], [0, -24],
  [-24, -14], [-16, -14], [-8, -14], [0, -14],
];
const wordsOfMotionDiagram: DiagramDef = {
  arena,
  steps: [
    { caption: 'Words of Motion: trace Bird 1 through matching Red portal', duration: 2000 },
    { caption: 'Dodge Wave 1 direct & Red exit lanes; read Blue Wave 2', duration: 2300 },
    { caption: 'Shift into cleared Wave 1 space as Blue Wave 2 fires', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -44], facing: 180 },
    { kind: 'add', id: 'bird1', pos: [-42, -20], label: 'Bird 1', size: 3.4, steps: [0, 1] },
    { kind: 'add', id: 'r-in', pos: [38, -20], label: 'Red In', size: 3, steps: [0, 1] },
    { kind: 'add', id: 'r-out', pos: [-20, -42], label: 'Red Out', size: 3, steps: [0, 1] },
    { kind: 'add', id: 'bird2', pos: [-42, 18], label: 'Bird 2', size: 3.4, steps: [1, 2] },
    { kind: 'add', id: 'b-in', pos: [38, 18], label: 'Blue In', size: 3, steps: [1, 2] },
    { kind: 'add', id: 'b-out', pos: [20, -42], label: 'Blue Out', size: 3, steps: [1, 2] },
    ...byStep(wom0, wom1, wom2),
  ],
  effects: [
    { kind: 'tether', from: 'r-in', to: 'r-out', tone: 'fire', steps: [0, 1] },
    { kind: 'line', from: [-45, -20], dir: 90, width: 14, length: 85, resolve: 1, steps: [0, 1] },
    { kind: 'line', from: [-20, -45], dir: 180, width: 14, length: 90, resolve: 1, steps: [0, 1] },
    { kind: 'tether', from: 'b-in', to: 'b-out', tone: 'ice', steps: [1, 2] },
    { kind: 'line', from: [-45, 18], dir: 90, width: 14, length: 85, resolve: 2, steps: [1, 2] },
    { kind: 'line', from: [20, -45], dir: 180, width: 14, length: 90, resolve: 2, steps: [1, 2] },
  ],
  keyStep: 2,
  alt: 'Unforgiven Idolatry birds charge into matching red and blue portals and exit from the paired portal in arrival order. Dodge Wave 1, then step into cleared space for Wave 2.',
  note: 'Portal layout and lane sequence illustrative; matching portal colors route exits without changing attack aspect.',
};

const ft0: Vec[] = [
  [-20, 6], [20, 6], [-20, 22], [20, 22],
  [-6, 12], [6, 12], [-6, 28], [6, 28],
];
const ft1: Vec[] = [
  [-34, 6], [34, 6], [-34, 22], [34, 22],
  [-6, 12], [6, 12], [-6, 28], [6, 28],
];
const falseTwilightDiagram: DiagramDef = {
  arena,
  steps: [
    { caption: 'False Twilight: ground circles under players + portal exit', duration: 1900 },
    { caption: 'Step out of circles while staying clear of the exit lane', duration: 2200 },
    { caption: 'Hold safe lanes as the portal exit bird fires across north', duration: 2200 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -44], facing: 180 },
    { kind: 'add', id: 'p-exit', pos: [-44, -18], label: 'Portal', size: 3.2 },
    ...byStep(ft0, ft1, ft1),
  ],
  effects: [
    { kind: 'circle', at: ft0[0]!, r: 8, resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: ft0[1]!, r: 8, resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: ft0[2]!, r: 8, resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: ft0[3]!, r: 8, resolve: 1, steps: [0, 1] },
    { kind: 'line', from: [-45, -18], dir: 90, width: 16, length: 90, resolve: 2, steps: [1, 2] },
  ],
  keyStep: 2,
  alt: 'False Twilight drops targeted circular AoEs under players while a portal exit lane charges across the grid. Dodge the circles sideways without entering the live lane.',
  note: 'Circle count, radius and portal lane illustrative.',
};

const won0: Vec[] = [
  [-4, -8], [4, -8], [-4, 0], [4, 0],
  [-4, 8], [4, 8], [-4, 16], [4, 16],
];
const won1: Vec[] = [
  [-20, -10], [20, -10], [-20, 0], [20, 0],
  [-20, 10], [20, 10], [-20, 20], [20, 20],
];
const won2: Vec[] = [
  [20, -10], [-20, -10], [20, 0], [-20, 0],
  [20, 10], [-20, 10], [20, 20], [-20, 20],
];
const wordsOfNightDiagram: DiagramDef = {
  arena,
  steps: [
    { caption: 'Unjoined Aspect: read your Light or Dark buff & portal exits', duration: 2000 },
    { caption: 'Step into the opposite-aspect lane (your buff then flips)', duration: 2400 },
    { caption: 'Recheck flipped buff and cross to take the opposite lane', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -44], facing: 180 },
    { kind: 'add', id: 'dark-exit', pos: [-20, -42], label: 'Dark Exit', size: 3.2 },
    { kind: 'add', id: 'light-exit', pos: [20, -42], label: 'Light Exit', size: 3.2 },
    ...byStep(won0, won1, won2),
  ],
  effects: [
    { kind: 'line', from: [-20, -45], dir: 180, width: 18, length: 90, tone: 'poison', resolve: 1, steps: [0, 1] },
    { kind: 'line', from: [20, -45], dir: 180, width: 18, length: 90, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'line', from: [-20, -45], dir: 180, width: 18, length: 90, tone: 'poison', resolve: 2, steps: [1, 2] },
    { kind: 'line', from: [20, -45], dir: 180, width: 18, length: 90, tone: 'warn', resolve: 2, steps: [1, 2] },
    { kind: 'arrow', from: [-18, -4], to: [18, -4], tone: 'safe', steps: [1, 2] },
    { kind: 'arrow', from: [18, 12], to: [-18, 12], tone: 'safe', steps: [1, 2] },
  ],
  keyStep: 2,
  alt: 'Players with Light aspect step into the purple Dark lane and players with Dark aspect step into the yellow Light lane. Absorbing an opposite hit flips your own aspect for the next wave.',
  note: 'Purple = Dark lane, yellow = Light lane (illustrative). Portals route exits without converting attack color; your own buff flips on hit.',
};

const idDonut0: Vec[] = [
  [-20, -24], [18, -14], [-34, -8], [14, 14],
  [-34, 10], [-20, 24], [6, -10], [6, 10],
];
const idDonut1: Vec[] = cluster(8, [-20, 0], 5.5);
const idolatryDonutDiagram: DiagramDef = {
  arena,
  steps: [
    { caption: 'Strength in Numbers (Donut): ring AoE around Idolatry', duration: 1900 },
    { caption: 'Move inside the casting Idolatry add’s safe inner circle', duration: 2300 },
  ],
  entities: [
    { kind: 'add', id: 'id1', pos: [-20, 0], label: 'Idolatry 1', size: 3.8 },
    { kind: 'add', id: 'id2', pos: [20, 0], label: 'Idolatry 2', size: 3.8 },
    ...byStep(idDonut0, idDonut1),
  ],
  effects: [{ kind: 'donut', at: 'id1', inner: 11, outer: 48, resolve: 1, steps: [0, 1] }],
  keyStep: 1,
  alt: 'When an Idolatry add casts the donut variant of Strength in Numbers, the entire party moves inside its safe inner ring.',
  note: 'Donut variant shown on one add illustratively; exact add positions and ring radius unverified.',
};

const idPb0: Vec[] = [
  [-18, -18], [18, -18], [-12, 2], [12, 2],
  [-22, 4], [22, 4], [-6, -2], [6, -2],
];
const idPb1: Vec[] = [
  [-34, -26], [34, -26], [-34, 14], [34, 14],
  [-16, 28], [16, 28], [0, -32], [0, 14],
];
const idolatryPointBlankDiagram: DiagramDef = {
  arena,
  steps: [
    { caption: 'Strength in Numbers (Point-Blank) + Silver Shot spreads', duration: 1900 },
    { caption: 'Move outside add circles and spread markers apart', duration: 2300 },
  ],
  entities: [
    { kind: 'add', id: 'id1', pos: [-18, -8], label: 'Idolatry 1', size: 3.8 },
    { kind: 'add', id: 'id2', pos: [18, -8], label: 'Idolatry 2', size: 3.8 },
    ...byStep(idPb0, idPb1),
  ],
  effects: [
    { kind: 'circle', at: 'id1', r: 16, resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: 'id2', r: 16, resolve: 1, steps: [0, 1] },
    { kind: 'marker', marker: 'spread', on: 'h1', r: 8, resolve: 1, steps: [0, 1] },
    { kind: 'marker', marker: 'spread', on: 'h2', r: 8, resolve: 1, steps: [0, 1] },
    { kind: 'marker', marker: 'spread', on: 'd1', r: 8, resolve: 1, steps: [0, 1] },
    { kind: 'marker', marker: 'spread', on: 'd2', r: 8, resolve: 1, steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'Move outside the point-blank Strength in Numbers circles around the Idolatry adds while spreading Silver Shot markers so circles do not overlap.',
  note: 'Point-blank variant paired with Silver Shot spreads; target count and radii illustrative.',
};

const addPhase0: Vec[] = [
  [-20, -10], [20, -10], [-28, 6], [28, 6],
  [-20, 10], [20, 10], [-12, 6], [12, 6],
];
const addPhase1: Vec[] = cluster(8, [0, 10], 7);
const explosionEmptyFloodDiagram: DiagramDef = {
  arena,
  steps: [
    { caption: 'Burn both Idolatry adds before Explosion enrage finishes', duration: 2100 },
    { caption: 'Empty Flood: group up for transition raidwide healing', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -34], facing: 180, steps: [1, 1] },
    { kind: 'add', id: 'id1', pos: [-20, 0], label: 'Idolatry 1', size: 3.8, steps: [0, 0] },
    { kind: 'add', id: 'id2', pos: [20, 0], label: 'Idolatry 2', size: 3.8, steps: [0, 0] },
    ...byStep(addPhase0, addPhase1),
  ],
  effects: [
    { kind: 'circle', at: 'id1', r: 10, tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: 'id2', r: 10, tone: 'warn', steps: [0, 0] },
    { kind: 'raidwide', tone: 'danger', resolve: 1, steps: [1, 1] },
  ],
  keyStep: 1,
  alt: 'Defeat both Idolatry adds before their Explosion enrage wipes the party, then group up and mitigate the Empty Flood phase-transition raidwide.',
  note: 'Add positions illustrative; failing to defeat both adds triggers Explosion.',
};

const stack0: Vec[] = [
  [-6, -12], [6, -12], [-10, 4], [10, 4],
  [-6, 12], [6, 12], [-14, 16], [14, 16],
];
const stack1: Vec[] = [
  [-22, 6], [22, 6], [-22, 12], [22, 12],
  [-28, 12], [16, 12], [-16, 12], [28, 12],
];
const dualStackDiagram: DiagramDef = {
  arena,
  steps: [
    { caption: 'Silver Sledge / Stygian Sword: two stack markers appear', duration: 1900 },
    { caption: 'Split into two separate groups so stacks do not overlap', duration: 2300 },
  ],
  entities: [{ kind: 'boss', id: 'boss', pos: [0, -38], facing: 180 }, ...byStep(stack0, stack1)],
  effects: [
    { kind: 'marker', marker: 'stack', on: 'h1', r: 8, resolve: 1, steps: [0, 1] },
    { kind: 'marker', marker: 'stack', on: 'h2', r: 8, resolve: 1, steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'Two players receive stack markers simultaneously. Split the party into two separate groups so the stack hits do not overlap.',
  note: 'Dual-stack split illustrative; English wiki names this Silver Sledge while the log also records Stygian Sword.',
};

const stake0: Vec[] = [
  [0, -24], [14, 10], [-14, 14], [14, 18],
  [5, -12], [-20, 22], [20, 22], [0, 24],
];
const stake1: Vec[] = [
  [0, -24], [16, 12], [-14, 14], [14, 18],
  [18, -4], [-20, 22], [20, 22], [0, 24],
];
const unshadowedStakeDiagram: DiagramDef = {
  arena,
  steps: [
    { caption: 'Unshadowed Stake: tethered line tankbuster on main tank', duration: 1900 },
    { caption: 'Main tank points line away; party stays out of the line', duration: 2300 },
  ],
  entities: [{ kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 }, ...byStep(stake0, stake1)],
  effects: [
    { kind: 'tether', from: 'boss', to: 't1', tone: 'danger', steps: [0, 1] },
    { kind: 'line', from: 'boss', dir: 0, width: 10, length: 50, resolve: 1, steps: [0, 1] },
    { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 1, steps: [0, 1] },
  ],
  keyStep: 1,
  alt: 'Unshadowed Stake tethers a straight-line tankbuster to the main tank. The tank mitigates and points it away while the other seven players stay out of the line.',
  note: 'Boss position and line width illustrative.',
};

export const edensVerseIconoclasm: Guide = withVisuals(guide, {
  'away-with-thee': awayWithTheeDiagram,
  'away-with-thee-black-smoke': blackSmokeDiagram,
  'idolatry-explosion-empty-flood': explosionEmptyFloodDiagram,
  'words-of-motion-portals': wordsOfMotionDiagram,
  'portal-waves-false-twilight': falseTwilightDiagram,
  'words-of-night': wordsOfNightDiagram,
  'idolatry-donut': idolatryDonutDiagram,
  'idolatry-point-blank-silver-shot': idolatryPointBlankDiagram,
  'silver-sledge-stygian-sword': dualStackDiagram,
  'unshadowed-stake': unshadowedStakeDiagram,
  'empty-wave': raidwide({
    arena,
    caption: 'Empty Wave: unavoidable raidwide damage',
    alt: 'Empty Wave hits the entire party across the square platform. Stay grouped for mitigation and AoE healing.',
  }),
});
