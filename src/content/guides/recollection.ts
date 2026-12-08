import { polar } from '../../diagram/geometry';
import { FULL_PARTY, players, ring, staging } from '../../diagram/templates';
import type { DiagramDef, Effect } from '../../diagram/types';
import { recollectionMoveset as inventory } from '../movesets/recollection';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena = { shape: 'circle', edge: 'deadly' } as const;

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
      'Partial Normal Summary guide authored from documentary sources after an independent pre-card inventory audit. No fight footage, combat log, or in-game verification. Detailed phase timeline is not authored, and 8 inventory entries remain uncovered (Dangerous arena edge, Holy Hazard, Specter of the Lost, Phase 2 transition knockback/cutscene, Perfumed Quietus, Stock Break, Thorned Catharsis, and Phase 2 repeat loop).',
  },
  encounters: [
    {
      id: 'zelenia',
      name: 'Zelenia',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Keep inside the dangerous arena edge. Watch Zelenia’s glowing sword side for Power Break, wait out Shock timers while spread before stepping out of puddles, and weave Thunder Slash cones with Alexandrian Thunder IV. In Phase 2, stand on normal sectors away from red Roseblood Bloom tiles, the center Bleeding circle, Roseblood Drop’s target sector, and Briar Thorns lines.',
      mechanics: [
        {
          id: 'roseblood-bloom',
          name: 'Roseblood Bloom',
          categories: ['arena', 'aoe', 'puddle', 'debuff'],
          severity: 'high',
          summary: true,
          tell: 'The arena splits into six sectors with red floral tiles, a persistent center circle, and rose-marked Alexandrian Thunder III circles (Sphene: "Quickly, away from the sigils!").',
          action:
            'Stand on normal sectors away from red tiles and out of the center circle. Any eligible hit on a red tile explodes across every connected red tile.',
          consequence:
            'Exploding red sectors and Thunder III deal heavy damage and apply Vulnerability Up; stepping in the center circle inflicts heavy Bleeding.',
          roles: {
            tank: 'Hold Zelenia near the center without pulling melee into the persistent Bleeding circle.',
            healer: 'Recover players clipped by sector explosions or center Bleeding.',
            dps: 'Keep uptime from normal sectors outside the center circle.',
          },
          details: [
            'Appears in four Phase 2 patterns: 2 red sectors, 4 red sectors (2 opposite normal), 3 alternating red sectors, and 2 opposite red sectors with Roseblood Drop.',
            'On the 4-red-sector pattern, Alexandrian Thunder III hits two adjacent red sectors, then Power Break cleaves half the arena before the remaining red pair detonates.',
          ],
          uncertain:
            'Sources differ on the initial Alexandrian Thunder III circle count; center puddle radius and Bleeding Esuna cleansability are unverified.',
        },
        {
          id: 'roseblood-drop',
          name: 'Roseblood Drop',
          categories: ['adds', 'arena', 'aoe', 'cone'],
          severity: 'high',
          summary: true,
          tell: 'An untargetable Roseblood Drop orb travels across the arena toward a sector while Roseblood Bloom sectors and boss attacks resolve.',
          action:
            'Track the orb’s target sector—it turns red and connects to adjacent red tiles. Move to a normal sector away from the orb’s destination and dodge the paired attack.',
          consequence:
            'An eligible attack can detonate the orb’s destination and any connected red sectors, damaging players still on them.',
          roles: {
            tank: 'Keep Zelenia steady so the party can rotate cleanly onto the safe normal sector.',
            healer: 'Prepare spot healing for players clipped while dodging paired Power Break or Holy Hazard cleaves.',
            dps: 'Identify the orb’s destination early so you are not trapped when adjacent tiles link.',
          },
          details: [
            'Combines with (1) 3 alternating red sectors + Alexandrian Thunder III + Power Break, (2) 2 opposite red sectors + Holy Hazard (dodge the first cleave in the normal sector opposite the orb’s destination), and (3) 3 alternating red sectors + Alexandrian Thunder IV.',
          ],
          uncertain: 'Exact orb travel speed and overlap timing are not verified from footage or combat logs.',
        },
        {
          id: 'valorous-ascension',
          name: 'Valorous Ascension + Briar Thorns',
          categories: ['raidwide', 'adds', 'line', 'spread'],
          severity: 'high',
          summary: true,
          tell: 'Multi-hit physical raidwide summons four untargetable Briar Thorns in two sequential pairs along the arena edge, telegraphing straight line AoEs.',
          action:
            'Mitigate and heal the raidwide hits, then dodge both Briar Thorn line waves while standing on normal sectors—any red sector crossed by a line explodes.',
          consequence:
            'Thorn lines deal avoidable damage, apply Vulnerability Up, and detonate connected red Roseblood Bloom sectors.',
          roles: {
            tank: 'Mitigate the multi-hit physical raidwide and stay on a normal sector clear of thorn lines.',
            healer: 'Heal the multi-hit raidwide and prepare for overlapping Shock puddles and Power Break on the first cast.',
            dps: 'Stand on a normal sector safe from both pairs of Briar Thorn lines.',
          },
          details: [
            'Valorous Ascension’s raidwide damage itself does not detonate red sectors—only the Briar Thorn line AoEs trigger red tiles.',
            'On its first cast, Shock spread markers resolve after both Briar Thorn line sets, followed by Power Break while puddles still pulse.',
          ],
          uncertain: 'Sources differ on the exact hit count of Valorous Ascension’s physical raidwide.',
        },
        {
          id: 'thunder-slash',
          name: 'Thunder Slash + Alexandrian Thunder IV',
          categories: ['cone', 'donut', 'aoe'],
          severity: 'high',
          summary: true,
          tell: 'Alexandrian Thunder IV spawns a purple circle and purple donut in either in-then-out or out-then-in order; Thunder Slash adds three sequential opposite pairs of 60-degree orange cones.',
          action:
            'For standalone Thunder IV, dodge the first purple ring/circle and swap into its safe spot. During Thunder Slash, start inside the third orange cone while dodging the first Thunder IV hit, then move into the resolved first cone while dodging the second Thunder IV hit.',
          consequence:
            'Taking either the cones or the electric circle/donut deals avoidable damage and applies Vulnerability Up.',
          roles: {
            tank: 'Keep Zelenia centered so melee can weave between the inner and outer Thunder IV safe zones.',
            healer: 'Recover anyone clipped during the quick cone-and-ring swap.',
            dps: 'Keep melee uptime in the first-resolving cone wedge while tracking the Thunder IV order.',
          },
          details: [
            'In Phase 2, Alexandrian Thunder IV repeats alongside three alternating Roseblood Bloom sectors and Roseblood Drop.',
          ],
        },
        {
          id: 'shock',
          name: 'Shock',
          categories: ['spread', 'puddle'],
          severity: 'high',
          summary: true,
          tell: 'Blue spread markers with overhead timers appear on all 8 players (first preceded by "The lightning energy begins to surge..." and Sphene: "You must keep moving!").',
          action:
            'Spread apart and hold position until your overhead timer expires, then step straight out of the pulsating puddle it drops without crossing others’ puddles.',
          consequence:
            'Overlapping spread hits or lingering inside the persistent puddles deals magical damage and applies Vulnerability Up.',
          roles: {
            tank: 'Spread near the front/flank away from melee and step out cleanly once your puddle drops.',
            healer: 'Spot-heal spread damage and avoid walking through other players’ pulsing puddles.',
            dps: 'Do not run in circles before the timer expires—wait out the spread, then move out of your dropped puddle.',
          },
          details: [
            'Later overlaps Valorous Ascension (Briar Thorns) and Power Break: dodge both thorn line waves first, drop puddles cleanly, then dodge Power Break.',
          ],
        },
        {
          id: 'power-break',
          name: 'Power Break',
          categories: ['cleave'],
          severity: 'high',
          summary: true,
          tell: 'Zelenia’s sword glows and is brandished to one side; the half-arena floor telegraph appears late.',
          action:
            'Watch which side her glowing sword is raised toward and cross to the opposite half of the arena immediately.',
          consequence:
            'Waiting for the floor telegraph leaves little time to move; getting hit deals heavy damage and applies Vulnerability Up.',
          roles: {
            tank: 'Keep Zelenia facing predictably so the party can read her sword arm.',
            dps: 'Read the glowing sword side immediately instead of waiting for the late orange telegraph.',
          },
          details: [
            'In Phase 2, Power Break overlaps Roseblood Bloom + Alexandrian Thunder III, Roseblood Drop, and Valorous Ascension + Shock puddles.',
          ],
        },
      ],
    },
  ],
};

const sectorDividers: Effect[] = [0, 60, 120].map((dir) => ({
  kind: 'line',
  from: polar(dir + 180, 50),
  dir,
  width: 0.5,
  length: 100,
  tone: 'neutral',
}));

const centerBleeding: Effect = { kind: 'puddle', at: [0, 0], r: 13, tone: 'fire' };

const sectorFloor = (dir: number, steps?: [number, number]): Effect => ({
  kind: 'cone',
  at: [0, 0],
  dir,
  angle: 60,
  r: 50,
  tone: 'fire',
  steps,
});

const sectorBlast = (dir: number, resolve: number, steps: [number, number]): Effect => ({
  kind: 'cone',
  at: [0, 0],
  dir,
  angle: 60,
  r: 50,
  tone: 'danger',
  resolve,
  steps,
});

// Eight non-overlapping tokens inside the 60-degree SW (210 deg) normal sector, r >= 23 (outside r=13 puddle).
const swFullParty = wholeParty([
  polar(195, 23),
  polar(225, 23),
  polar(191, 34),
  polar(210, 34),
  polar(229, 34),
  polar(190, 44),
  polar(210, 44),
  polar(230, 44),
]);

// Eight non-overlapping tokens inside the 60-degree E (90 deg) normal sector, r >= 23.
const eastFullParty = wholeParty([
  polar(75, 23),
  polar(105, 23),
  polar(71, 34),
  polar(90, 34),
  polar(109, 34),
  polar(70, 44),
  polar(90, 44),
  polar(110, 44),
]);

// Four tokens in NE (30 deg) + four in SW (210 deg), well separated.
const neAndSwParty = wholeParty([
  polar(18, 25),
  polar(42, 25),
  polar(198, 25),
  polar(222, 25),
  polar(16, 39),
  polar(44, 39),
  polar(196, 39),
  polar(224, 39),
]);

// Four tokens in NW (330 deg) + four in SW (210 deg), well separated.
const nwAndSwParty = wholeParty([
  polar(318, 25),
  polar(342, 25),
  polar(198, 25),
  polar(222, 25),
  polar(316, 39),
  polar(344, 39),
  polar(196, 39),
  polar(224, 39),
]);

const rosebloodBloomDiagram: DiagramDef = trialSequence({
  arena,
  captions: [
    'Roseblood Bloom: 4 red tiles, center Bleeding AoE, Thunder III',
    'Struck red tiles explode together; Power Break primed East',
    'Shift to SW normal sector; Power Break and NW/W tiles resolve',
  ],
  entities: [boss([0, 0], 0)],
  frames: [neAndSwParty, neAndSwParty, swFullParty],
  effects: [
    ...sectorDividers,
    centerBleeding,
    ...[90, 150, 270, 330].map((d) => sectorFloor(d)),
    { kind: 'circle', at: polar(90, 32), r: 10, tone: 'poison', resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: polar(150, 32), r: 10, tone: 'poison', resolve: 1, steps: [0, 1] },
    sectorBlast(90, 1, [0, 1]),
    sectorBlast(150, 1, [0, 1]),
    { kind: 'half', at: [0, 0], dir: 90, tone: 'danger', resolve: 2, steps: [1, 2] },
    { kind: 'circle', at: polar(270, 32), r: 10, tone: 'poison', resolve: 2, steps: [1, 2] },
    { kind: 'circle', at: polar(330, 32), r: 10, tone: 'poison', resolve: 2, steps: [1, 2] },
    sectorBlast(270, 2, [1, 2]),
    sectorBlast(330, 2, [1, 2]),
  ],
  note: '4-red-sector pattern with Thunder III and Power Break shown; positions illustrative.',
  alt: 'Zelenia divides the arena into six sectors with four red tiles and a center Bleeding circle. Avoid the center puddle, stand on opposite normal sectors as the East red tiles explode, then move to the southwest normal sector to avoid Power Break and the remaining exploding red tiles.',
});

const dropStartParty = wholeParty([
  polar(78, 26),
  polar(102, 26),
  polar(198, 25),
  polar(222, 25),
  polar(318, 25),
  polar(342, 25),
  polar(196, 39),
  polar(224, 39),
]);

const rosebloodDropDiagram: DiagramDef = trialSequence({
  arena,
  captions: [
    'Roseblood Drop orb travels toward an empty East sector',
    'Orb turns East red, linking NE and SE; move off East',
    'Linked red chain explodes; hold in NW/SW normal sectors',
  ],
  entities: [
    boss([0, 0], 0),
    add('drop', 'Drop', [[-12, 0], [32, 0], [32, 0]]),
  ],
  frames: [dropStartParty, nwAndSwParty, nwAndSwParty],
  effects: [
    ...sectorDividers,
    centerBleeding,
    ...[30, 150, 270].map((d) => sectorFloor(d)),
    sectorFloor(90, [1, 2]),
    { kind: 'arrow', from: [-8, 0], to: [26, 0], steps: [0, 0] },
    { kind: 'circle', at: polar(90, 32), r: 10, tone: 'poison', resolve: 2, steps: [1, 2] },
    sectorBlast(30, 2, [1, 2]),
    sectorBlast(90, 2, [1, 2]),
    sectorBlast(150, 2, [1, 2]),
  ],
  note: 'Sector layout and orb target illustrative; center Bleeding circle also active.',
  alt: 'An untargetable Roseblood Drop orb travels to the East normal sector and turns it red, linking the adjacent northeast and southeast red tiles. Players leave the East sector and stand in the northwest and southwest normal sectors while the connected red chain explodes.',
});

const valorousAscensionDiagram: DiagramDef = trialSequence({
  arena,
  captions: [
    'Valorous Ascension: raidwide + Pair 1 Briar Thorns on East',
    'Pair 1 lines trigger NE/SE red tiles; Pair 2 spawns on West',
    'Move to East normal sector as Pair 2 crosses W red tile',
  ],
  entities: [
    boss([0, 0], 0),
    add('thorn1', 'Thorn', [22, -43], [0, 1]),
    add('thorn2', 'Thorn', [34, -34], [0, 1]),
    add('thorn3', 'Thorn', [-22, -43], [1, 2]),
    add('thorn4', 'Thorn', [-34, -34], [1, 2]),
  ],
  frames: [nwAndSwParty, nwAndSwParty, eastFullParty],
  effects: [
    ...sectorDividers,
    centerBleeding,
    ...[30, 150, 270].map((d) => sectorFloor(d)),
    { kind: 'raidwide', tone: 'warn', resolve: 0, steps: [0, 0] },
    { kind: 'line', from: 'thorn1', dir: 180, width: 9, length: 84, resolve: 1, steps: [0, 1] },
    { kind: 'line', from: 'thorn2', dir: 180, width: 9, length: 68, resolve: 1, steps: [0, 1] },
    sectorBlast(30, 1, [0, 1]),
    sectorBlast(150, 1, [0, 1]),
    { kind: 'line', from: 'thorn3', dir: 180, width: 9, length: 84, resolve: 2, steps: [1, 2] },
    { kind: 'line', from: 'thorn4', dir: 180, width: 9, length: 68, resolve: 2, steps: [1, 2] },
    sectorBlast(270, 2, [1, 2]),
  ],
  note: 'Thorn placement illustrative; first cast also overlaps Shock and Power Break.',
  alt: 'Valorous Ascension deals multi-hit physical raidwide damage and summons four Briar Thorns in two pairs. Wait on northwest and southwest normal sectors while the East pair fires across the northeast and southeast red tiles, then move into the East normal sector as the West pair fires across the West red tile.',
});

const thunderSlashStart = wholeParty([
  polar(285, 34),
  polar(315, 34),
  polar(105, 34),
  polar(135, 34),
  polar(284, 44),
  polar(316, 44),
  polar(104, 44),
  polar(136, 44),
]);

const thunderSlashInner = wholeParty([
  polar(337, 13.5),
  polar(23, 13.5),
  polar(157, 13.5),
  polar(203, 13.5),
  polar(338, 23.5),
  polar(22, 23.5),
  polar(158, 23.5),
  polar(202, 23.5),
]);

const thunderSlashDiagram: DiagramDef = trialSequence({
  arena,
  captions: [
    'Thunder Slash + Thunder IV: start in 3rd cones, outside circle',
    '1st cones and inner circle hit; step into 1st cones',
    '2nd cones and outer donut hit; hold inside 1st cones',
    '3rd cones resolve while party stays safe in 1st cones',
  ],
  entities: [boss([0, 0], 0)],
  frames: [thunderSlashStart, thunderSlashStart, thunderSlashInner, thunderSlashInner],
  keyStep: 2,
  effects: [
    { kind: 'cone', at: [0, 0], dir: 0, angle: 60, r: 50, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'cone', at: [0, 0], dir: 180, angle: 60, r: 50, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'cone', at: [0, 0], dir: 60, angle: 60, r: 50, tone: 'danger', resolve: 2, steps: [0, 2] },
    { kind: 'cone', at: [0, 0], dir: 240, angle: 60, r: 50, tone: 'danger', resolve: 2, steps: [0, 2] },
    { kind: 'cone', at: [0, 0], dir: 120, angle: 60, r: 50, tone: 'danger', resolve: 3, steps: [0, 3] },
    { kind: 'cone', at: [0, 0], dir: 300, angle: 60, r: 50, tone: 'danger', resolve: 3, steps: [0, 3] },
    { kind: 'circle', at: [0, 0], r: 28, tone: 'poison', resolve: 1, steps: [0, 1] },
    { kind: 'donut', at: [0, 0], inner: 28, outer: 55, tone: 'poison', resolve: 2, steps: [1, 2] },
  ],
  note: 'In-then-out Thunder IV order shown; out-then-in starts inside and moves out. Sizes illustrative.',
  alt: 'Three opposite pairs of 60-degree cones cover the arena alongside Alexandrian Thunder IV. Start inside the third cone pair outside the inner circle, then step into the resolved first cone pair inside the donut safe zone as the second cones, outer donut, and third cones resolve.',
});

const shockOuter = ring(8, 34, 22.5);
const shockInner = ring(8, 17, 22.5);

const shockDiagram: DiagramDef = trialSequence({
  arena,
  captions: [
    'Shock: spread apart with blue overhead timers',
    'Markers resolve and drop persistent lightning puddles',
    'Step out of your puddle and avoid others’ while they pulse',
  ],
  entities: [boss([0, 0], 0)],
  frames: [wholeParty(shockOuter), wholeParty(shockOuter), wholeParty(shockInner)],
  effects: [
    ...FULL_PARTY.map((m): Effect => ({
      kind: 'marker',
      marker: 'spread',
      on: m.id,
      r: 8,
      resolve: 1,
      steps: [0, 1],
    })),
    ...shockOuter.map((at): Effect => ({ kind: 'puddle', at, r: 8, tone: 'poison', steps: [1, 2] })),
    ...shockOuter.map((_, i): Effect => ({
      kind: 'arrow',
      from: polar(22.5 + 45 * i, 28),
      to: polar(22.5 + 45 * i, 21),
      steps: [2, 2],
    })),
  ],
  note: 'Later overlaps Briar Thorns lines and Power Break; puddle duration illustrative.',
  alt: 'All eight players spread out with Shock markers and hold until their timers expire, dropping persistent puddles. Everyone then steps clear of the pulsing puddles without crossing another player’s puddle.',
});

const powerBreakSafe = wholeParty([
  [-16, -24],
  [-16, -8],
  [-16, 8],
  [-16, 24],
  [-30, -18],
  [-30, -4],
  [-30, 10],
  [-30, 24],
]);

const powerBreakStart = staging(FULL_PARTY);
const powerBreakDiagram: DiagramDef = {
  arena,
  steps: [
    { caption: 'Power Break: glowing sword held East; floor tell is late', duration: 1900 },
    { caption: 'Cross to the West half away from the sword', duration: 2400 },
  ],
  entities: [
    boss([0, 0], 0),
    ...players(
      FULL_PARTY,
      Object.fromEntries(FULL_PARTY.map((m) => [m.id, [powerBreakStart[m.id]!, powerBreakSafe[m.id]!]])),
    ),
  ],
  effects: [
    { kind: 'half', at: [0, 0], dir: 90, tone: 'danger', resolve: 1 },
    { kind: 'arrow', from: [8, -13], to: [-12, -13], steps: [0, 0] },
    { kind: 'arrow', from: [18, 12], to: [-12, 12], steps: [0, 0] },
  ],
  keyStep: 1,
  note: 'Cleave side matches whichever side Zelenia brandishes her glowing sword.',
  alt: 'Zelenia brandishes her glowing sword to the East, preparing a late-telegraphed half-arena cleave. All eight players move to the West half opposite her sword.',
};

export const recollection = withVisuals(guide, {
  'zelenia/roseblood-bloom': rosebloodBloomDiagram,
  'zelenia/roseblood-drop': rosebloodDropDiagram,
  'zelenia/valorous-ascension': valorousAscensionDiagram,
  'zelenia/thunder-slash': thunderSlashDiagram,
  'zelenia/shock': shockDiagram,
  'zelenia/power-break': powerBreakDiagram,
});
