import { polar } from '../../diagram/geometry';
import {
  FULL_PARTY,
  addsAppear,
  chased,
  circlesUnder,
  cluster,
  enrage,
  inOrOut,
  linesPattern,
  players,
  raidwide,
  ring,
  spreadOut,
  stackOn,
  staging,
  tankbuster,
} from '../../diagram/templates';
import type { ArenaDef, BossEntity, DiagramDef, Effect, Entity, Vec } from '../../diagram/types';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const researchedOn = '2026-12-06';

const ALLIANCE = 'One 8-player party of the 24-player alliance shown.';
const SCHEMATIC = `${ALLIANCE} Positions and sizes are schematic.`;
const circle: ArenaDef = { shape: 'circle' };
const deadlyCircle: ArenaDef = { shape: 'circle', edge: 'deadly' };
const square: ArenaDef = { shape: 'square' };

const baseStaging = staging(FULL_PARTY);
const basePos = FULL_PARTY.map(({ id }) => baseStaging[id]!);

const boss = (pos: Vec | Vec[] = [0, 0], facing?: number | number[]): BossEntity => ({
  kind: 'boss',
  id: 'boss',
  pos,
  facing,
});

const add = (id: string, pos: Vec | Vec[], label: string, steps?: [number, number]): Entity => ({
  kind: 'add',
  id,
  pos,
  label,
  steps,
  size: 3.2,
});

const spotCluster = (at: Vec, r = 6): Vec[] => ring(8, r, 22, at);

const wedgeCluster = (deg: number, r = 28): Vec[] =>
  [-5, -3, -1, 1, 3, 5, -2, 2].map((d, i) => polar(deg + d, r + (i < 6 ? (i % 2 ? 4 : -4) : 9)));

function scene(opts: {
  captions: string[];
  alt: string;
  frames: Vec[][];
  effects: Effect[];
  entities?: Entity[];
  arena?: ArenaDef;
  keyStep?: number;
  note?: string;
}): DiagramDef {
  return {
    arena: opts.arena ?? circle,
    steps: opts.captions.map((caption, i) => ({ caption, duration: i === 0 ? 1900 : 2300 })),
    entities: [
      ...(opts.entities ?? [boss()]),
      ...players(
        FULL_PARTY,
        Object.fromEntries(FULL_PARTY.map(({ id }, i) => [id, opts.frames.map((frame) => frame[i]!)])),
      ),
    ],
    effects: opts.effects,
    alt: opts.alt,
    keyStep: opts.keyStep ?? opts.captions.length - 1,
    note: opts.note ?? SCHEMATIC,
  };
}

const wide = (caption: string, arena: ArenaDef = circle) =>
  raidwide({ caption, arena, note: ALLIANCE });

const buster = (caption: string, alt: string, arena: ArenaDef = circle) =>
  tankbuster({ caption, alt, arena, note: ALLIANCE });

const guide: Guide = {
  dutyId: 'the-puppets-bunker',
  difficulty: 'normal',
  sources: [
    {
      title: "Cactbot — The Puppets' Bunker raidboss timeline",
      url: 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/05-shb/alliance/the_puppets_bunker.txt',
      supports: 'Caster and action chronology, phase transitions, Light Artillery Unit interlude, and add/clone cast sources (timeline offsets not treated as exact timings).',
      accessed: researchedOn,
    },
    {
      title: "Cactbot — The Puppets' Bunker raidboss triggers",
      url: 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/05-shb/alliance/the_puppets_bunker.ts',
      supports: 'Log trigger verification of action shapes, headmarkers, interruptible casts, directional tells, and target roles.',
      accessed: researchedOn,
    },
    {
      title: "攻略:ark — 人形タチノ軍事基地 (The Puppets' Bunker)",
      url: 'https://ff14a.net/raids-the-puppets-bunker',
      supports: 'Independent firsthand Japanese guide covering arena layouts, visual tells, safe zones, pod monitor tethers, and Compound 2P transfers.',
      accessed: researchedOn,
    },
    {
      title: "FFXIV Online Community Wiki — The Puppets' Bunker",
      url: 'https://ffxiv.consolegameswiki.com/wiki/The_Puppets%27_Bunker',
      supports: 'Official English boss names, duty details, status names, add checks, and mechanic descriptions.',
      accessed: researchedOn,
    },
    {
      title: "Square Enix Lodestone Eorzea Database — The Puppets' Bunker",
      url: 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/889b8d8cfa4/',
      supports: 'Duty metadata reference (Patch 5.3, Level 80, 24-player Shadowbringers alliance raid).',
      accessed: researchedOn,
    },
  ],
  validation: {
    status: 'approved',
    reviewedBy: 'Ranniery',
    aiAssisted: true,
    patchVerified: null,
    researchedOn,
    notes:
      "Draft covering all six encounters from the Astri-audited moveset inventory. Light Artillery Units, Superior Flight Units, and 905P remain partial due to unconfirmed casts in local sources (Long-Barreled Laser, Authorization: No Restrictions, Surface Missile Impact, Anti-Personnel Missile, and Chemical Burn vs. Chemical Conflagration failure distinction). Minor cross-source differences (Collider Cannons 5 vs. 6 cones, Life's Last Song 5 vs. 6 rings, Surface Laser chasing vs. lingering, 905P High-Powered Laser tank targets, and Forced Transfer/Transport naming) are flagged in the affected cards.",
  },
  encounters: [
    {
      id: '813p-aegis-unit',
      name: '813P-operated Aegis Unit',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Fight around the central hub without falling off the outer rim. Read narrowing cone overlaps, tilted wings, and expanding glyph ring gaps.',
      mechanics: [
        {
          id: 'beam-cannons',
          name: 'Maneuver: Beam Cannons',
          tell: 'Five wide cones overlap around 813P and slowly narrow inward.',
          categories: ['cone', 'knockback', 'arena'],
          severity: 'lethal',
          summary: true,
          action: 'Move to the narrowest initial cone overlap, then stand in that widening gap.',
          consequence: 'Heavy damage and knockback that can push players off the deadly outer edge.',
          details: [
            'Stay closer to the central hub where the narrowing cone edges are easier to read and knockback is less likely to reach the rim.',
          ],
        },
        {
          id: 'swoop',
          name: 'Aerial Support: Swoop',
          tell: 'Three untargetable Flight Units appear on the rim facing across the arena.',
          categories: ['line', 'knockback', 'adds'],
          severity: 'lethal',
          summary: true,
          action: 'Check the Flight Units on the rim and move out of their straight flight paths.',
          consequence: 'Flight Path deals high damage and knockback that can throw players off the arena.',
        },
        {
          id: 'lifes-last-song',
          name: "Program: Life's Last Song",
          tell: 'Golden glyph rings with three open gaps expand outward from the center.',
          categories: ['cone', 'arena'],
          severity: 'high',
          summary: true,
          action: 'Step into an open ring gap, wait for that floor blast to resolve, then shift to the next gap.',
          details: [
            'The ring itself does not deal damage until it reaches the outer rim and blasts everywhere outside the three gaps.',
            'The first cast sends three rings; later Singing Rotation loops send consecutive overlapping rings.',
          ],
          uncertain: 'Cactbot logs 5 rings in later Singing Rotation loops while Console Games Wiki reports 6.',
        },
        {
          id: 'refraction-cannons',
          name: 'Maneuver: Refraction Cannons',
          tell: '813P tilts its wings to expose cannons along the lowered side.',
          categories: ['cone', 'cleave'],
          severity: 'high',
          summary: true,
          action: 'Move behind the raised wing opposite the exposed cannons.',
          details: ['The cones fire without ground telegraphs on the cannon side.'],
        },
        {
          id: 'collider-cannons',
          name: 'Maneuver: Collider Cannons',
          tell: 'Evenly spaced red cones rotate around the boss, slow down, and lock.',
          categories: ['cone', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Stay near the hub until the cones slow, then step into a gap between them.',
          uncertain: '攻略:ark describes 5 rotating cones while Console Games Wiki describes 6.',
        },
        {
          id: 'surface-laser',
          name: 'Firing Order: Surface Laser',
          tell: 'A red arrow marks one random player per party.',
          categories: ['puddle', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Lead the laser away from allies, keep moving during rapid hits, and avoid lingering laser zones.',
          uncertain: '攻略:ark and Cactbot describe 10 chasing hits while Console Games Wiki describes a stationary lingering AoE.',
        },
        {
          id: 'bombardment',
          name: 'Aerial Support: Bombardment',
          tell: 'Three targetable Flight Units spawn around the arena and begin casting Maneuver: Saturation Bombing.',
          categories: ['adds', 'raidwide'],
          severity: 'high',
          summary: true,
          action: 'Each alliance destroys its assigned Flight Unit before Saturation Bombing finishes.',
          consequence: 'Any surviving Flight Unit finishes Maneuver: Saturation Bombing for heavy alliance-wide damage.',
        },
        {
          id: 'high-powered-laser',
          name: 'Firing Order: High-Powered Laser',
          tell: 'A stack marker appears on one random player in each party during Bombardment.',
          categories: ['stack'],
          severity: 'high',
          summary: true,
          action: 'Stack with your party on the marked player while burning the add.',
        },
        {
          id: 'anti-personnel-laser',
          name: 'Firing Order: Anti-Personnel Laser',
          tell: 'Red-and-black hazard-stripe tankbuster indicators mark the alliance tanks.',
          categories: ['tankbuster', 'aoe'],
          severity: 'moderate',
          summary: false,
          action: 'Tanks mitigate and take the AoE buster away from other players.',
          roles: {
            tank: 'Mitigate and step clear of the party.',
            healer: 'Heal the marked tanks after the hit.',
          },
        },
        {
          id: 'diffusion-cannon',
          name: 'Maneuver: Diffusion Cannon',
          tell: '813P charges an alliance-wide blast.',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: false,
          action: 'Mitigate and heal the unavoidable alliance-wide damage.',
          roles: {
            healer: 'Top off the party after the raidwide.',
          },
        },
      ],
      phases: [
        {
          id: 'opening',
          name: 'Opening cannons & Swoop',
          order: 'variable',
          sequence: [
            { mechanic: 'anti-personnel-laser' },
            { mechanic: 'beam-cannons' },
            { mechanic: 'collider-cannons' },
            { mechanic: 'surface-laser' },
            { mechanic: 'swoop' },
            { mechanic: 'refraction-cannons' },
          ],
        },
        {
          id: 'bombardment',
          name: 'Aerial Support: Bombardment',
          order: 'variable',
          sequence: [
            { mechanic: 'bombardment' },
            { mechanic: 'surface-laser' },
            { mechanic: 'high-powered-laser' },
          ],
        },
        {
          id: 'singing-loop',
          name: 'Singing Rotation loop',
          order: 'variable',
          sequence: [
            { mechanic: 'lifes-last-song' },
            { mechanic: 'swoop' },
            { mechanic: 'refraction-cannons' },
            { mechanic: 'collider-cannons' },
            { mechanic: 'beam-cannons' },
          ],
        },
      ],
    },
    {
      id: 'light-artillery-units',
      name: 'Light Artillery Units',
      subtitle: 'Sunken Detritus — Interlude',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Three Light Artillery Units fight alongside YoRHa close-combat adds. Interrupt Maneuver: Volt Array, spread Homing Missiles, and defeat the units before Initiate Self-Destruct.',
      mechanics: [
        {
          id: 'initiate-self-destruct',
          name: 'Initiate Self-Destruct',
          tell: 'Surviving Light Artillery Units begin a long self-destruct cast late in the pull.',
          categories: ['enrage', 'adds'],
          severity: 'lethal',
          summary: true,
          action: 'Defeat all Light Artillery Units before Initiate Self-Destruct completes.',
          consequence: 'Self-destruct enrage explosion from surviving units.',
          uncertain: 'Exact cast duration and damage/wipe threshold are unverified in local prose beyond Cactbot timeline placement.',
        },
        {
          id: 'volt-array',
          name: 'Maneuver: Volt Array',
          tell: 'Interruptible cast bar on multiple Light Artillery Units simultaneously.',
          categories: ['raidwide', 'adds'],
          severity: 'high',
          summary: true,
          action: 'Interrupt every casting Light Artillery Unit to prevent heavy raidwide damage.',
          roles: {
            tank: 'Use Interject on an assigned Light Artillery Unit.',
            dps: 'Physical ranged DPS use Head Graze on extra casters.',
            healer: 'Prepare heals if any cast goes uninterrupted.',
          },
        },
        {
          id: 'homing-missile-impact',
          name: 'Homing Missile Impact',
          tell: 'Purple spread headmarkers appear on targeted players after Authorization: No Restrictions.',
          categories: ['spread'],
          severity: 'high',
          summary: true,
          action: 'Spread apart so missile blasts do not overlap allies.',
        },
        {
          id: 'martial-arm',
          name: 'Maneuver: Martial Arm',
          tell: 'Light Artillery Units target tanks with a single-target cast.',
          categories: ['tankbuster'],
          severity: 'moderate',
          summary: false,
          action: 'Mitigate and heal the single-target tankbusters (no cleave).',
          roles: {
            tank: 'Use mitigation on Maneuver: Martial Arm.',
            healer: 'Heal tanks taking the buster.',
          },
        },
      ],
      phases: [
        {
          id: 'sunken-detritus',
          name: 'Sunken Detritus encounter',
          order: 'variable',
          sequence: [
            { mechanic: 'volt-array' },
            { mechanic: 'homing-missile-impact' },
            { mechanic: 'martial-arm' },
            { note: 'Unconfirmed in local prose: Maneuver: Long-Barreled Laser, Authorization: No Restrictions, Surface Missile Impact, and close-combat add casts.' },
            { mechanic: 'initiate-self-destruct' },
          ],
        },
      ],
    },
    {
      id: 'superior-flight-units',
      name: 'Superior Flight Units (A-lpha / B-eta / C-hi)',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Each alliance fights its tethered Flight Unit under Shield Protocol. Aim line stacks away from other parties and read sword positions for Sharp Turn and Sliding Swipe.',
      mechanics: [
        {
          id: 'high-powered-laser',
          name: 'Maneuver: High-Powered Laser',
          tell: 'Line-stack markers appear on one random player in each party.',
          categories: ['stack', 'line', 'debuff'],
          severity: 'lethal',
          summary: true,
          action: 'Stack in a line with your own party and point the laser outward away from the other two alliances.',
          consequence: 'Applies brief Magic Vulnerability Up; taking more than one party laser is fatal.',
        },
        {
          id: 'sharp-turn',
          name: 'Formation: Sharp Turn',
          tell: 'All three pilots tether in a triangle and hold blades on the same side.',
          categories: ['line', 'arena'],
          severity: 'high',
          summary: true,
          action: 'Move to the blade-free side: blades in right hand -> move inside; blades in left hand -> move outside.',
        },
        {
          id: 'sliding-swipe',
          name: 'Formation: Sliding Swipe',
          tell: 'Two huge Incendiary Barrage circles cover two-thirds of the room while units angle blades on one side.',
          categories: ['aoe', 'cleave'],
          severity: 'high',
          summary: true,
          action: 'Move to the open third, watch each unit’s angled blade, and cross to its blade-free side for each pass.',
          details: [
            'Living units strafe sequentially (A-lpha, B-eta, C-hi); defeating a unit removes its pass.',
          ],
        },
        {
          id: 'lethal-revolution',
          name: 'Formation: Air Raid / Lethal Revolution',
          tell: 'Floor arrows show a ring path as Flight Units drop large circle AoEs and begin orbiting.',
          categories: ['aoe'],
          severity: 'high',
          summary: true,
          action: 'Stand beside the starting floor arrow and chase behind the moving edge blasts.',
        },
        {
          id: 'shield-protocol',
          name: 'Apply Shield Protocol',
          tell: 'Opening tethers assign Shield Protocol A, B, or C to each alliance.',
          categories: ['debuff', 'tether', 'adds'],
          severity: 'high',
          summary: true,
          action: 'Focus your alliance’s matching unit (A -> A-lpha, B -> B-eta, C -> C-hi) until your debuff clears.',
          details: [
            'Process of Elimination heavily reduces damage from other parties until your own Flight Unit is destroyed.',
          ],
        },
        {
          id: 'incendiary-bombing',
          name: 'Maneuver: Incendiary Bombing',
          tell: 'Red arrows mark two players per party while smaller circles appear under two others.',
          categories: ['puddle', 'aoe', 'debuff'],
          severity: 'high',
          summary: true,
          action: 'Take red-arrow fire puddles away from the group and dodge the ground circles.',
          consequence: 'Standing in the fire puddle inflicts a persistent Burns DoT.',
          details: [
            'Maneuver: Area Bombardment repeats this red-arrow puddle combo alongside additional ground and targeted AoEs.',
          ],
        },
        {
          id: 'high-order-explosive-blast',
          name: 'Maneuver: High-Order Explosive Blast',
          tell: 'Starburst AoEs appear under two random players per party and leave bombs behind.',
          categories: ['line', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Step out of the initial starbursts and dodge between the short 8-way rays from each bomb.',
        },
        {
          id: 'missile-command',
          name: 'Maneuver: Missile Command',
          tell: 'All living Flight Units cast Maneuver: Missile Command.',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: false,
          action: 'Mitigate and heal consecutive raidwide hits (one hit per living Flight Unit).',
          roles: {
            healer: 'Expect up to three consecutive raidwides while all units live.',
          },
        },
        {
          id: 'precision-guided-missile',
          name: 'Maneuver: Precision Guided Missile',
          tell: 'Flight Units target their alliance tanks.',
          categories: ['tankbuster', 'aoe'],
          severity: 'moderate',
          summary: false,
          action: 'Tanks mitigate and step clear of the party for the AoE tankbuster.',
          roles: {
            tank: 'Mitigate and isolate from non-tanks.',
            healer: 'Heal all three alliance tanks.',
          },
        },
      ],
      phases: [
        {
          id: 'opening-formations',
          name: 'Shield Protocol & opening formations',
          order: 'variable',
          sequence: [
            { mechanic: 'shield-protocol' },
            { mechanic: 'missile-command' },
            { mechanic: 'incendiary-bombing' },
            { mechanic: 'high-powered-laser' },
            { mechanic: 'sharp-turn' },
            { mechanic: 'precision-guided-missile' },
            { mechanic: 'lethal-revolution' },
            { mechanic: 'sliding-swipe' },
          ],
        },
        {
          id: 'bombardment-loop',
          name: 'Area Bombardment & repeats',
          order: 'variable',
          sequence: [
            { mechanic: 'incendiary-bombing' },
            { mechanic: 'high-order-explosive-blast' },
            { mechanic: 'sharp-turn' },
            { mechanic: 'sliding-swipe' },
            { note: 'Unconfirmed in prose: Anti-Personnel Missile logged during later Sliding Swipe and Area Bombardment windows.' },
          ],
        },
      ],
    },
    {
      id: '905p-heavy-artillery-unit',
      name: '905P-operated Heavy Artillery Unit',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview:
        'Read the central laser turret heights, follow wall monitor tethers to R010/R030 Pods, and put at least three players into each Synthesize Compound tower.',
      mechanics: [
        {
          id: 'activate-laser-turret',
          name: 'Operation: Activate Laser Turret',
          tell: 'Central turret arms light up either upper or lower red segments.',
          categories: ['cone', 'arena'],
          severity: 'high',
          summary: true,
          action: 'Stand at the outer edge of an Upper Laser sector, then cross into the adjacent Lower Laser sector once it ends.',
          details: [
            'Lower-lit turrets fire a lingering full cone; upper-lit turrets fire three staggered stages moving outward from center to edge.',
          ],
        },
        {
          id: 'pod-program',
          name: 'Operation: Pod Program',
          tell: 'Outer wall monitors show R010 (line) or R030 (circle) and tether to rim Pods.',
          categories: ['line', 'aoe', 'tether', 'adds'],
          severity: 'high',
          summary: true,
          action: 'Trace each monitor tether to its Pod and stand near the wall between two adjacent R010 Pods.',
          details: [
            'The first two sets tether straight across; later mixed sets shift tethers clockwise or counterclockwise to adjacent Pods.',
          ],
        },
        {
          id: 'synthesize-compound',
          name: 'Operation: Synthesize Compound',
          tell: 'Monitors tether to yellow multi-player soak circles around the arena.',
          categories: ['tower', 'raidwide'],
          severity: 'high',
          summary: true,
          action: 'Put at least three players in every yellow circle until it turns blue.',
          uncertain: 'Timeline logs Chemical Burn on the first set and Chemical Conflagration on the second; exact soaked vs. unsoaked failure distinction is unconfirmed in local prose.',
        },
        {
          id: 'impact-crusher-revolving-laser',
          name: 'Maneuver: Impact Crusher / Revolving Laser',
          tell: '905P leaps across the arena three times before casting Maneuver: Revolving Laser.',
          categories: ['aoe', 'donut'],
          severity: 'high',
          summary: true,
          action: 'Move near the third jump target, then step immediately into 905P’s hitbox for Revolving Laser.',
        },
        {
          id: 'unconventional-voltage',
          name: 'Maneuver: Unconventional Voltage',
          tell: 'Four random players receive large red cone markers.',
          categories: ['cone', 'spread'],
          severity: 'high',
          summary: true,
          action: 'Marked players spread out and hold still so cones do not overlap allies.',
        },
        {
          id: 'suppressive-unit',
          name: 'Operation: Activate Suppressive Unit',
          tell: 'Outer wall cannons fire slow-moving pink energy orbs inward toward the center.',
          categories: ['arena', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Watch the incoming orb lanes and dodge around them as they cross the ring.',
        },
        {
          id: 'high-powered-laser',
          name: 'Maneuver: High-Powered Laser',
          tell: 'Square yellow-and-black hazard indicators mark tanks sequentially.',
          categories: ['tankbuster', 'line'],
          severity: 'high',
          summary: true,
          action: 'Marked tanks point the line tankbusters away from the rest of the alliance.',
          uncertain: 'Console Games Wiki, 攻略:ark, and Cactbot timeline (x2) state the two off-tanks are targeted, whereas a Cactbot trigger comment says all tanks sequentially.',
        },
        {
          id: 'energy-bombardment',
          name: 'Energy Bombardment',
          tell: '905P launches clusters of pink orbs into the air.',
          categories: ['aoe'],
          severity: 'moderate',
          summary: false,
          action: 'Step out of the sequential ground circle AoEs under players.',
        },
        {
          id: 'volt-array',
          name: 'Maneuver: Volt Array',
          tell: '905P casts Maneuver: Volt Array.',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: false,
          action: 'Mitigate and heal the heavy alliance-wide damage.',
        },
      ],
      phases: [
        {
          id: 'turrets-and-voltage',
          name: 'Laser turrets & Impact Crusher',
          order: 'variable',
          sequence: [
            { mechanic: 'volt-array' },
            { mechanic: 'activate-laser-turret' },
            { mechanic: 'high-powered-laser' },
            { mechanic: 'unconventional-voltage' },
            { mechanic: 'energy-bombardment' },
            { mechanic: 'impact-crusher-revolving-laser' },
          ],
        },
        {
          id: '21o-data-and-pods',
          name: 'Self-Consciousness Data & Pods',
          order: 'variable',
          sequence: [
            { mechanic: 'suppressive-unit' },
            { mechanic: 'pod-program' },
            { mechanic: 'synthesize-compound' },
            { mechanic: 'activate-laser-turret' },
            { note: 'Chemical Burn and Chemical Conflagration resolve after Operation: Synthesize Compound.' },
          ],
        },
      ],
    },
    {
      id: 'the-compound',
      name: 'The Compound',
      subtitle: 'The Bridge — Prelude',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Read laser tells cleanly (line = sides, ring = in), spread Mechanical Contusion marks away from ground circles, and stand in the center gap during Incongruous Spin.',
      mechanics: [
        {
          id: 'incongruous-spin',
          name: 'Incongruous Spin',
          tell: 'The Compound vanishes and two split copies appear on perpendicular edges with center gaps.',
          categories: ['line', 'arena'],
          severity: 'high',
          summary: true,
          action: 'Stand in the intersection of both copies’ open center lanes across both dashes.',
        },
        {
          id: 'mechanical-dissection',
          name: 'Mechanical Dissection',
          tell: 'A vertically rotating red laser cuts through The Compound.',
          categories: ['line'],
          severity: 'high',
          summary: true,
          action: 'Move to either side clear of the center line.',
        },
        {
          id: 'mechanical-decapitation',
          name: 'Mechanical Decapitation',
          tell: 'A ring AoE forms around the outside of The Compound.',
          categories: ['donut'],
          severity: 'high',
          summary: true,
          action: 'Move inside The Compound’s hitbox.',
        },
        {
          id: 'mechanical-contusion',
          name: 'Mechanical Contusion',
          tell: 'Six players get spread markers while six ground circles appear under others.',
          categories: ['spread', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Dodge the ground circles and spread marked circles apart.',
        },
        {
          id: 'mechanical-laceration',
          name: 'Mechanical Laceration',
          tell: 'The Compound casts Mechanical Laceration.',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: false,
          action: 'Mitigate and heal the alliance-wide damage.',
          details: ['Defeating The Compound triggers a final scripted Mechanical Laceration and transition cutscene into Compound 2P.'],
        },
      ],
      phases: [
        {
          id: 'opening-lasers',
          name: 'Dissection, Decapitation & Contusion',
          order: 'variable',
          sequence: [
            { mechanic: 'mechanical-laceration' },
            { mechanic: 'mechanical-decapitation' },
            { mechanic: 'mechanical-dissection' },
            { mechanic: 'mechanical-contusion' },
          ],
        },
        {
          id: 'spin-and-transition',
          name: 'Incongruous Spin loop',
          order: 'variable',
          sequence: [
            { mechanic: 'incongruous-spin' },
            { mechanic: 'mechanical-laceration' },
            { mechanic: 'mechanical-decapitation' },
            { mechanic: 'mechanical-contusion' },
            { mechanic: 'mechanical-dissection' },
          ],
        },
      ],
    },
    {
      id: 'compound-2p',
      name: 'Compound 2P',
      subtitle: 'The Bridge — Checkpoint',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Read 2P’s sword stances for Prime Blade, follow blue sparks on Forced Transfer tethers to find where bosses, clones, towers, and Pods actually resolve, and never overlap R012 hits.',
      mechanics: [
        {
          id: 'r012-laser',
          name: 'Compound Pod: R012 / R012: Laser',
          tell: 'Four Compound Pods drop inside the arena, marking all three alliance tanks with busters plus non-tank spreads and ground circles.',
          categories: ['tankbuster', 'spread', 'aoe', 'debuff', 'adds'],
          severity: 'lethal',
          summary: true,
          action: 'Tanks take busters away from everyone; non-tanks dodge ground circles and spread purple markers apart.',
          consequence: 'All hits apply brief Magic Vulnerability Up; overlapping any two hits is lethal.',
          roles: {
            tank: 'Move your tankbuster circle clear of the raid and other tanks.',
            healer: 'Watch tank HP and stay clear of ground circles and spreads.',
            dps: 'Dodge ground circles and keep spread markers separated.',
          },
        },
        {
          id: 'prime-blade',
          name: 'Prime Blade & Forced Transfer',
          tell: '2P holds her sword to the side (out), overhead (behind), or planted (in); golden rings may tether her.',
          categories: ['aoe', 'donut', 'cone', 'tether'],
          severity: 'high',
          summary: true,
          action: 'Trace the sparking Forced Transfer tether to 2P’s destination, then dodge Out (side), Behind (overhead), or In (planted).',
          details: [
            'Rings without blue traveling sparks drop Relentless Spiral AoEs instead of teleporting 2P.',
          ],
        },
        {
          id: 'reproduce',
          name: 'Reproduce (Puppet 2P)',
          tell: 'Tethered Puppet 2P clones spawn at the corners and mimic 2P’s Prime Blade after she resolves it.',
          categories: ['adds', 'aoe', 'donut', 'tether'],
          severity: 'high',
          summary: true,
          action: 'Resolve 2P’s Prime Blade, track any sparking Forced Transfer on the clones, then dodge the clones’ matching In or Out.',
          uncertain: 'Local sources document clones mimicking Prime Blade (In/Out); whether clones ever mimic Prime Blade (Behind) is unconfirmed.',
        },
        {
          id: 'energy-compression',
          name: 'Energy Compression',
          tell: 'Six meteor soak towers appear on the floor; later casts tether them to golden rings.',
          categories: ['tower', 'tether', 'arena'],
          severity: 'high',
          summary: true,
          action: 'Put one player in each tower; on later casts, follow the sparking Forced Transfer tether to soak the shifted towers.',
          uncertain: 'Exact damage/debuff penalty for unsoaked Explosion hits is unconfirmed in local sources.',
        },
        {
          id: 'r011-laser',
          name: 'Compound Pod: R011 / R011: Laser',
          tell: 'Six Pods spawn on the edges for a 4×4 laser grid; some tether to golden Forced Transfer rings.',
          categories: ['line', 'tether', 'adds'],
          severity: 'high',
          summary: true,
          action: 'Track where tethered Pods transfer via sparking rings and stand in a lane intersection clear of all six lines.',
        },
        {
          id: 'four-parts-resolve',
          name: 'Four Parts Resolve',
          tell: 'Four random players are numbered 1–4.',
          categories: ['aoe', 'line', 'spread'],
          severity: 'high',
          summary: true,
          action: 'Players #1 and #3 spread out for jumps; #2 and #4 aim their follow-up line cleaves away from the raid.',
        },
        {
          id: 'three-parts-disdain',
          name: 'Three Parts Disdain',
          tell: 'A stack marker appears on one random player.',
          categories: ['stack', 'knockback'],
          severity: 'high',
          summary: true,
          action: 'Stack away from the arena edges and absorb three hits with knockback.',
          details: [
            'Leave enough room behind the stack for all three knocks, or use knockback prevention before the final hit.',
          ],
        },
        {
          id: 'relentless-spiral',
          name: 'Relentless Spiral',
          tell: 'Sets of large circle AoEs spawn beneath random players or at sparkless Forced Transfer rings.',
          categories: ['aoe'],
          severity: 'moderate',
          summary: false,
          action: 'Move out of the ground circle AoEs.',
        },
        {
          id: 'centrifugal-slice',
          name: 'Centrifugal Slice',
          tell: 'Compound 2P casts Centrifugal Slice.',
          categories: ['raidwide'],
          severity: 'moderate',
          summary: false,
          action: 'Mitigate and heal the heavy alliance-wide raidwide.',
        },
      ],
      phases: [
        {
          id: 'blades-and-pods',
          name: 'Prime Blade, R012 & Four Parts',
          order: 'variable',
          sequence: [
            { mechanic: 'centrifugal-slice' },
            { mechanic: 'relentless-spiral' },
            { mechanic: 'prime-blade' },
            { mechanic: 'three-parts-disdain' },
            { mechanic: 'r012-laser' },
            { mechanic: 'four-parts-resolve' },
          ],
        },
        {
          id: 'clones-towers-loop',
          name: 'Reproduce, Energy Compression & R011',
          order: 'variable',
          sequence: [
            { mechanic: 'reproduce' },
            { mechanic: 'energy-compression' },
            { mechanic: 'r011-laser' },
            { mechanic: 'prime-blade' },
            { mechanic: 'three-parts-disdain' },
            { mechanic: 'four-parts-resolve' },
          ],
        },
      ],
    },
  ],
};

const visuals: Record<string, DiagramDef> = {
  // ── 813P-operated Aegis Unit ──
  '813p-aegis-unit/beam-cannons': scene({
    arena: deadlyCircle,
    captions: ['Beam Cannons: five cones overlap', 'Stand in the narrowest gap as cones shrink'],
    alt: 'Five wide cones overlap around 813P on a deadly-edge ring arena, then narrow inward. Move toward the narrowest initial overlap near the hub so you end in the safe gap without getting knocked off.',
    frames: [basePos, wedgeCluster(180, 24)],
    effects: [
      ...[0, 72, 144, 216, 288].map((dir): Effect => ({ kind: 'cone', at: 'boss', dir, angle: 66, r: 52, steps: [0, 0] })),
      ...[0, 72, 144, 216, 288].map((dir): Effect => ({ kind: 'cone', at: 'boss', dir, angle: 42, r: 52, steps: [1, 1], resolve: 1 })),
    ],
    note: `${ALLIANCE} Five schematic cones shown.`,
  }),

  '813p-aegis-unit/swoop': scene({
    arena: deadlyCircle,
    captions: ['Flight Units line up on the rim', 'Step out of their straight flight paths'],
    alt: 'Three untargetable Flight Units appear along the outer rim and swoop across the arena in wide line AoEs that knock back. Move into an open lane clear of all three paths.',
    entities: [
      boss(),
      add('fu1', [-44, -22], 'Flight Unit'),
      add('fu2', [-44, 2], 'Flight Unit'),
      add('fu3', [-22, -44], 'Flight Unit'),
    ],
    frames: [basePos, spotCluster([18, 24], 7)],
    effects: [
      { kind: 'line', from: 'fu1', dir: 90, width: 12, length: 92, resolve: 1 },
      { kind: 'line', from: 'fu2', dir: 90, width: 12, length: 92, resolve: 1 },
      { kind: 'line', from: 'fu3', dir: 180, width: 12, length: 92, resolve: 1 },
    ],
  }),

  '813p-aegis-unit/lifes-last-song': scene({
    arena: deadlyCircle,
    captions: ["Life's Last Song: stand in ring 1 gap", 'Wait for ring 1 blast to resolve', 'Step into ring 2 open gap'],
    alt: 'Expanding glyph rings leave three open gaps. Stand in a ring 1 gap until the blast resolves, then step into the next ring gap.',
    frames: [basePos, wedgeCluster(120, 26), wedgeCluster(180, 26)],
    effects: [
      ...[60, 180, 300].map((dir): Effect => ({ kind: 'cone', at: 'boss', dir, angle: 90, r: 52, steps: [0, 1], resolve: 1 })),
      ...[0, 120, 240].map((dir): Effect => ({ kind: 'cone', at: 'boss', dir, angle: 90, r: 52, steps: [1, 2], resolve: 2 })),
    ],
    note: `${ALLIANCE} Two consecutive ring blasts shown.`,
  }),

  '813p-aegis-unit/refraction-cannons': scene({
    arena: deadlyCircle,
    captions: ['Wings tilt to expose cannons on one side', 'Move behind the raised opposite wing'],
    alt: '813P tilts its wings and fires untelegraphed cones from the cannon side. Move behind the opposite raised wing.',
    frames: [basePos, wedgeCluster(210, 28)],
    effects: [30, 150, 270].map((dir): Effect => ({ kind: 'cone', at: 'boss', dir, angle: 60, r: 52, resolve: 1 })),
  }),

  '813p-aegis-unit/collider-cannons': scene({
    arena: deadlyCircle,
    captions: ['Collider Cannons rotate around the hub', 'Step into a gap once the cones stop'],
    alt: 'Evenly spaced red cones rotate around 813P, slow down, and lock before firing. Stay near the center and step into a safe gap once they stop.',
    frames: [basePos, wedgeCluster(208, 28)],
    effects: [0, 72, 144, 216, 288].map((dir): Effect => ({
      kind: 'cone',
      at: 'boss',
      dir: [dir, dir + 28],
      angle: 36,
      r: 52,
      resolve: 1,
    })),
    note: `${ALLIANCE} Five rotating cones shown (CW reports six).`,
  }),

  '813p-aegis-unit/surface-laser': chased({
    target: 'd4',
    r: 8,
    arena: deadlyCircle,
    captions: ['Surface Laser marks one player per party', 'Lead the laser away from allies', 'Keep moving clear of ground hits'],
    alt: 'A red arrow marks one player per party for rapid Surface Laser impacts. Run along open floor away from allies and avoid leaving lasers on the party.',
    note: `${ALLIANCE} Chasing path illustrated for one marked player.`,
  }),

  '813p-aegis-unit/bombardment': addsAppear({
    arena: deadlyCircle,
    adds: [
      { id: 'f1', pos: polar(0, 34), label: 'Flight Unit' },
      { id: 'f2', pos: polar(120, 34), label: 'Flight Unit' },
      { id: 'f3', pos: polar(240, 34), label: 'Flight Unit' },
    ],
    moves: Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, spotCluster(polar(120, 27), 5)[i]!])),
    captions: ['Bombardment summons three Flight Units', 'Each alliance burns its add before cast'],
    alt: 'Three targetable Flight Units spawn around the rim casting Maneuver: Saturation Bombing. Each alliance focuses and destroys its assigned unit.',
    note: `${ALLIANCE} One party focusing one Flight Unit shown.`,
  }),

  '813p-aegis-unit/high-powered-laser': stackOn({
    target: 'h1',
    at: [0, 22],
    arena: deadlyCircle,
    captions: ['High-Powered Laser marks one per party', 'Stack with your party to share damage'],
    alt: 'A stack marker appears on one player in each party during Bombardment. Gather on your party stack marker.',
    note: ALLIANCE,
  }),

  '813p-aegis-unit/anti-personnel-laser': buster(
    'Anti-Personnel Laser: tanks isolate AoE hit',
    'Red-and-black tankbuster markers target the alliance tanks. Tanks mitigate and stay clear of non-tanks.',
    deadlyCircle,
  ),

  '813p-aegis-unit/diffusion-cannon': wide('Diffusion Cannon: mitigate and heal raidwide', deadlyCircle),

  // ── Light Artillery Units ──
  'light-artillery-units/initiate-self-destruct': enrage({
    caption: 'Initiate Self-Destruct: kill units first',
    arena: square,
    alt: 'Surviving Light Artillery Units cast Initiate Self-Destruct as a late enrage. Defeat all units before the cast finishes.',
    note: ALLIANCE,
  }),

  'light-artillery-units/volt-array': addsAppear({
    arena: square,
    bossAt: null,
    adds: [
      { id: 'u1', pos: [-26, -16], label: 'Artillery' },
      { id: 'u2', pos: [0, -24], label: 'Artillery' },
      { id: 'u3', pos: [26, -16], label: 'Artillery' },
    ],
    moves: {
      t1: [-22, -8],
      t2: [0, -14],
      d3: [22, -8],
    },
    captions: ['Units cast interruptible Volt Array', 'Tanks and ranged interrupt every caster'],
    alt: 'Three Light Artillery Units simultaneously cast interruptible Maneuver: Volt Array. Tanks and physical ranged DPS interrupt the casts.',
    note: `${ALLIANCE} Accompanying close-combat adds not shown.`,
  }),

  'light-artillery-units/homing-missile-impact': spreadOut({
    arena: square,
    targets: ['t1', 'h1', 'd1', 'd3'],
    r: 9,
    captions: ['Homing Missile marks players to spread', 'Spread out so blasts do not overlap'],
    alt: 'Spread headmarkers appear on targeted players after Authorization: No Restrictions. Move apart so circles do not overlap.',
    note: ALLIANCE,
  }),

  'light-artillery-units/martial-arm': buster(
    'Martial Arm: mitigate single-target buster',
    'Light Artillery Units hit tanks with single-target Maneuver: Martial Arm. Mitigate and heal the marked tanks.',
    square,
  ),

  // ── Superior Flight Units ──
  'superior-flight-units/high-powered-laser': scene({
    captions: ['High-Powered Laser marks three line stacks', 'Line up and point away from other parties'],
    alt: 'Each Flight Unit marks one party with a line stack that applies Magic Vulnerability Up. Each party aligns its stack outward away from the other two alliances.',
    entities: [boss([0, -10], 180), add('alpha', [-30, 10], 'A-lpha'), add('chi', [30, 10], 'C-hi')],
    frames: [
      basePos,
      [
        [0, 6],
        [0, 11],
        [0, 16],
        [0, 21],
        [0, 26],
        [0, 31],
        [-3, 18],
        [3, 18],
      ],
    ],
    effects: [
      { kind: 'marker', marker: 'line-stack', on: 'h1', resolve: 1 },
      { kind: 'line', from: [0, -10], dir: 180, width: 10, length: 56, tone: 'safe', resolve: 1 },
      { kind: 'line', from: 'alpha', dir: 250, width: 10, length: 45, resolve: 1 },
      { kind: 'line', from: 'chi', dir: 110, width: 10, length: 45, resolve: 1 },
    ],
    note: `${ALLIANCE} Neighboring alliances aim their lines outward.`,
  }),

  'superior-flight-units/sharp-turn': scene({
    captions: ['Pilots tether and ready swords on one side', 'Move inside (right hand) or out (left hand)'],
    alt: 'Three tethered Flight Units hold swords on the same side before charging across the arena. Right-hand blades make the center safe; left-hand blades make the outer edge safe.',
    entities: [
      add('u1', [0, -34], 'A-lpha'),
      add('u2', [30, 18], 'B-eta'),
      add('u3', [-30, 18], 'C-hi'),
    ],
    frames: [basePos, spotCluster([0, 0], 9)],
    effects: [
      { kind: 'tether', from: 'u1', to: 'u2', tone: 'warn', steps: [0, 0] },
      { kind: 'tether', from: 'u2', to: 'u3', tone: 'warn', steps: [0, 0] },
      { kind: 'tether', from: 'u3', to: 'u1', tone: 'warn', steps: [0, 0] },
      { kind: 'donut', at: [0, 0], inner: 18, outer: 52, resolve: 1 },
    ],
    note: `${ALLIANCE} Right-hand blade safe inside shown; left-hand reverses outside.`,
  }),

  'superior-flight-units/sliding-swipe': scene({
    captions: ['Barrage seals two-thirds of the room', 'Stay on blade-free side for Swipe 1', 'Cross sides for the next unit swipe'],
    alt: 'Incendiary Barrage covers two-thirds of the arena while living Flight Units strafe the safe third one after another. Cross to each unit’s blade-free side in sequence.',
    entities: [
      add('sw1', [-16, -42], 'A-lpha'),
      add('sw2', [16, -42], 'B-eta'),
    ],
    frames: [basePos, spotCluster([18, -22], 6), spotCluster([-18, -22], 6)],
    effects: [
      { kind: 'circle', at: [-26, 22], r: 28, steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: [26, 22], r: 28, steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [-16, -48], dir: 180, width: 32, length: 60, steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [16, -48], dir: 180, width: 32, length: 60, steps: [1, 2], resolve: 2 },
    ],
    note: `${ALLIANCE} Sequential A-lpha then B-eta passes illustrated.`,
  }),

  'superior-flight-units/lethal-revolution': scene({
    captions: ['Air Raid transitions into edge blasts', 'Wait beside the starting floor arrow', 'Chase behind the orbiting circles'],
    alt: 'Floor arrows indicate where Lethal Revolution circles travel around the outer edge. Wait beside the starting arrow and chase behind the detonations.',
    frames: [basePos, spotCluster([2, -26], 5), spotCluster([22, -20], 5)],
    effects: [
      { kind: 'circle', at: [24, -22], r: 14, steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: [32, 6], r: 14, steps: [1, 2], resolve: 2 },
      { kind: 'arrow', from: [2, -26], to: [22, -20], steps: [1, 2] },
    ],
  }),

  'superior-flight-units/shield-protocol': addsAppear({
    bossAt: null,
    adds: [
      { id: 'a', pos: [-30, 16], label: 'A-lpha' },
      { id: 'b', pos: [0, -24], label: 'B-eta' },
      { id: 'c', pos: [30, 16], label: 'C-hi' },
    ],
    moves: Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, spotCluster([0, -11], 6)[i]!])),
    captions: ['Shield Protocol tethers each alliance', 'Attack your party’s assigned Flight Unit'],
    alt: 'Three Superior Flight Units apply Shield Protocol A, B, and C to the alliances. Each party focuses its matching unit until its debuff clears.',
    note: `${ALLIANCE} Alliance B focusing B-eta shown.`,
  }),

  'superior-flight-units/incendiary-bombing': circlesUnder({
    targets: ['d3', 'd4'],
    r: 9,
    tone: 'fire',
    captions: ['Incendiary arrows drop fire puddles', 'Bait puddles outside and dodge ground AoEs'],
    alt: 'Red arrows mark two players per party to drop lingering Burns puddles alongside smaller ground AoEs. Place puddles out of the raid and step clear.',
    note: ALLIANCE,
  }),

  'superior-flight-units/high-order-explosive-blast': scene({
    captions: ['Starburst bombs drop under marked players', 'Dodge between the 8-way blast rays'],
    alt: 'Starburst AoEs leave bombs that fire eight short rays along their points. Step out of the starbursts and stand between adjacent rays.',
    entities: [boss([0, -34], 180), add('b1', [-20, 16], 'Bomb'), add('b2', [20, 16], 'Bomb')],
    frames: [basePos, spotCluster([0, -18], 7)],
    effects: [
      ...[0, 45, 90, 135, 180, 225, 270, 315].map((dir): Effect => ({ kind: 'line', from: 'b1', dir, width: 3.5, length: 17, resolve: 1 })),
      ...[0, 45, 90, 135, 180, 225, 270, 315].map((dir): Effect => ({ kind: 'line', from: 'b2', dir, width: 3.5, length: 17, resolve: 1 })),
    ],
  }),

  'superior-flight-units/missile-command': wide('Missile Command: heal up to 3 raidwide hits'),

  'superior-flight-units/precision-guided-missile': buster(
    'Precision Guided Missile: tanks isolate busters',
    'All three Superior Flight Units hit their tanks with AoE tankbusters. Tanks mitigate and keep away from allies.',
  ),

  // ── 905P-operated Heavy Artillery Unit ──
  '905p-heavy-artillery-unit/activate-laser-turret': scene({
    captions: ['Turrets light upper or lower segments', 'Start at outer edge of Upper Laser', 'Step into Lower sector after it clears'],
    alt: 'Lower-lit laser turrets fire a lingering full cone while upper-lit turrets step outward in three stages. Wait at the outer edge of an Upper Laser sector, then step into the adjacent Lower Laser sector once it ends.',
    frames: [
      basePos,
      [-5, -3, -1, 1, 3, 5, -2, 2].map((d, i) => polar(210 + d, 40 + (i % 2) * 3)),
      wedgeCluster(150, 34),
    ],
    effects: [
      ...[30, 150, 270].map((dir): Effect => ({ kind: 'cone', at: 'boss', dir, angle: 60, r: 50, steps: [0, 1], resolve: 1 })),
      ...[90, 210, 330].map((dir): Effect => ({ kind: 'cone', at: 'boss', dir, angle: 60, r: 30, steps: [0, 1], resolve: 1 })),
      ...[90, 210, 330].map((dir): Effect => ({ kind: 'cone', at: 'boss', dir, angle: 60, r: 50, steps: [1, 2], resolve: 2 })),
    ],
  }),

  '905p-heavy-artillery-unit/pod-program': scene({
    captions: ['Wall screens tether R010/R030 to Pods', 'Stand near wall between two R010 Pods'],
    alt: 'Wall monitors display R010 or R030 and tether straight or shifted to perimeter Pods. Stand near the outer wall between two adjacent R010 line-firing Pods.',
    entities: [
      boss(),
      add('p0', polar(0, 42), 'R030'),
      add('p1', polar(60, 42), 'R030'),
      add('p2', polar(120, 42), 'R010'),
      add('p3', polar(180, 42), 'R010'),
      add('p4', polar(240, 42), 'R030'),
      add('p5', polar(300, 42), 'R030'),
    ],
    frames: [basePos, wedgeCluster(150, 36)],
    effects: [
      { kind: 'tether', from: 'p1', to: 'p2', tone: 'warn', steps: [0, 0] },
      { kind: 'tether', from: 'p2', to: 'p3', tone: 'warn', steps: [0, 0] },
      { kind: 'circle', at: 'p0', r: 18, resolve: 1 },
      { kind: 'circle', at: 'p1', r: 18, resolve: 1 },
      { kind: 'circle', at: 'p4', r: 18, resolve: 1 },
      { kind: 'circle', at: 'p5', r: 18, resolve: 1 },
      { kind: 'line', from: 'p2', dir: 300, width: 10, length: 84, resolve: 1 },
      { kind: 'line', from: 'p3', dir: 0, width: 10, length: 84, resolve: 1 },
    ],
    note: `${ALLIANCE} Mixed shifted R010/R030 pattern shown.`,
  }),

  '905p-heavy-artillery-unit/synthesize-compound': scene({
    captions: ['Synthesize Compound spawns yellow towers', 'Put 3+ players per tower until blue'],
    alt: 'Monitors tether to yellow soak circles. At least three players must stand in each circle until it turns blue.',
    frames: [
      basePos,
      [
        [-22, 16],
        [22, 16],
        [-18, 20],
        [18, 20],
        [-22, 24],
        [22, 24],
        [-18, 16],
        [18, 16],
      ],
    ],
    effects: [
      { kind: 'tower', at: [-20, 20], r: 10, tone: 'warn', steps: [0, 0] },
      { kind: 'tower', at: [20, 20], r: 10, tone: 'warn', steps: [0, 0] },
      { kind: 'tower', at: [-20, 20], r: 10, tone: 'safe', steps: [1, 1], resolve: 1 },
      { kind: 'tower', at: [20, 20], r: 10, tone: 'safe', steps: [1, 1], resolve: 1 },
    ],
    note: `${ALLIANCE} Two illustrative towers shown.`,
  }),

  '905p-heavy-artillery-unit/impact-crusher-revolving-laser': scene({
    captions: ['905P leaps across three impact spots', 'Stay clear of the three jump slams', 'Get inside 905P for Revolving Laser'],
    alt: '905P performs three Impact Crusher jumps and immediately casts Revolving Laser. Stay clear of the third jump, then move directly under 905P.',
    entities: [boss([[0, -24], [0, 22], [0, 22]])],
    frames: [basePos, spotCluster([-22, 18], 6), cluster(8, [0, 22], 5)],
    effects: [
      { kind: 'circle', at: [0, -24], r: 13, steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: [22, 0], r: 13, steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: [0, 22], r: 13, steps: [0, 1], resolve: 1 },
      { kind: 'donut', at: 'boss', inner: 13, outer: 75, steps: [1, 2], resolve: 2 },
    ],
  }),

  '905p-heavy-artillery-unit/unconventional-voltage': scene({
    captions: ['Voltage marks four players with cones', 'Spread cones apart and hold still'],
    alt: 'Four random players are marked for boss-centered cone AoEs. Marked players spread out without overlapping allies.',
    frames: [
      basePos,
      [
        polar(0, 22),
        polar(90, 22),
        polar(180, 22),
        polar(270, 22),
        polar(45, 34),
        polar(135, 34),
        polar(225, 34),
        polar(315, 34),
      ],
    ],
    effects: [45, 135, 225, 315].map((dir): Effect => ({
      kind: 'cone',
      at: 'boss',
      dir,
      angle: 32,
      r: 50,
      resolve: 1,
    })),
  }),

  '905p-heavy-artillery-unit/suppressive-unit': scene({
    captions: ['Wall cannons fire slow energy orbs', 'Dodge incoming orb lanes across ring'],
    alt: 'Wall cannons fire slow pink orbs inward toward the center that explode on contact. Move through open space clear of the orb paths.',
    entities: [
      boss(),
      add('o1', [[-36, -16], [-18, -8]], 'Orb'),
      add('o2', [[36, -16], [18, -8]], 'Orb'),
      add('o3', [[0, 42], [0, 22]], 'Orb'),
    ],
    frames: [basePos, spotCluster([-20, 20], 6)],
    effects: [
      { kind: 'circle', at: 'o1', r: 6, resolve: 1 },
      { kind: 'circle', at: 'o2', r: 6, resolve: 1 },
      { kind: 'circle', at: 'o3', r: 6, resolve: 1 },
    ],
  }),

  '905p-heavy-artillery-unit/high-powered-laser': scene({
    captions: ['Square markers target tanks sequentially', 'Point line tankbusters away from raid'],
    alt: 'Yellow-and-black square markers target tanks sequentially for line tankbusters. Tanks aim the lines outward away from the alliance.',
    frames: [
      basePos,
      [[-20, -20], [20, -20], ...ring(6, 8, 0, [0, 24])],
    ],
    effects: [
      { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 1 },
      { kind: 'marker', marker: 'tankbuster', on: 't2', resolve: 1 },
      { kind: 'line', from: 'boss', dir: 315, width: 10, length: 50, resolve: 1 },
      { kind: 'line', from: 'boss', dir: 45, width: 10, length: 50, resolve: 1 },
    ],
    note: `${ALLIANCE} Two tanks aiming lines outward shown.`,
  }),

  '905p-heavy-artillery-unit/energy-bombardment': circlesUnder({
    targets: ['h2', 'd2', 'd4'],
    r: 7,
    captions: ['Energy Bombardment rains ground circles', 'Step clear of sequential orb impacts'],
    alt: 'Clusters of pink orbs drop sequential ground circle AoEs beneath random players. Keep moving out of telegraphed circles.',
    note: ALLIANCE,
  }),

  '905p-heavy-artillery-unit/volt-array': wide('Volt Array: mitigate and heal raidwide'),

  // ── The Compound ──
  'the-compound/incongruous-spin': scene({
    arena: square,
    captions: ['Two split copies fire along edge lanes', 'Stand in the intersecting center gap'],
    alt: 'Two split copies appear on perpendicular edges, leaving a safe center lane each while firing lasers down their flanks. Stand where both center lanes cross.',
    entities: [add('c1', [-46, 0], 'Copy'), add('c2', [0, -46], 'Copy')],
    frames: [basePos, spotCluster([0, 0], 6)],
    effects: [
      { kind: 'line', from: [-50, -31], dir: 90, width: 38, length: 100, resolve: 1 },
      { kind: 'line', from: [-50, 31], dir: 90, width: 38, length: 100, resolve: 1 },
      { kind: 'line', from: [-31, -50], dir: 180, width: 38, length: 100, resolve: 1 },
      { kind: 'line', from: [31, -50], dir: 180, width: 38, length: 100, resolve: 1 },
    ],
  }),

  'the-compound/mechanical-dissection': linesPattern({
    arena: square,
    lines: [{ from: [0, -50], dir: 180, width: 22, length: 100 }],
    safe: {
      t1: [-28, -20],
      t2: [28, -20],
      h1: [-28, 0],
      h2: [28, 0],
      d1: [-28, 16],
      d2: [28, 16],
      d3: [-28, 30],
      d4: [28, 30],
    },
    captions: ['Vertical red laser lines up center', 'Move to either side of the boss'],
    alt: 'Mechanical Dissection fires a wide straight line through The Compound. Move out to either side.',
    note: ALLIANCE,
  }),

  'the-compound/mechanical-decapitation': inOrOut({
    shape: 'donut',
    r: 14,
    arena: square,
    captions: ['Mechanical Decapitation forms outer ring', 'Move inside The Compound hitbox'],
    alt: 'Mechanical Decapitation hits everywhere outside The Compound’s hitbox. Move close inside the hitbox.',
    note: ALLIANCE,
  }),

  'the-compound/mechanical-contusion': scene({
    arena: square,
    captions: ['Contusion marks spreads and floor circles', 'Dodge ground circles and spread apart'],
    alt: 'Six players receive spread markers while ground circles spawn under six others. Step out of floor circles and spread marked players apart.',
    frames: [
      basePos,
      [
        [-34, -30],
        [0, -24],
        [-34, 4],
        [0, 34],
        [34, -30],
        [-34, 24],
        [34, 4],
        [34, 30],
      ],
    ],
    effects: [
      { kind: 'circle', at: [-14, 14], r: 8, resolve: 1 },
      { kind: 'circle', at: [14, 14], r: 8, resolve: 1 },
      { kind: 'marker', marker: 'spread', on: 't1', r: 8, resolve: 1 },
      { kind: 'marker', marker: 'spread', on: 'h1', r: 8, resolve: 1 },
      { kind: 'marker', marker: 'spread', on: 'd1', r: 8, resolve: 1 },
      { kind: 'marker', marker: 'spread', on: 'd4', r: 8, resolve: 1 },
    ],
  }),

  'the-compound/mechanical-laceration': wide('Mechanical Laceration: heal raidwide', square),

  // ── Compound 2P ──
  'compound-2p/r012-laser': scene({
    arena: square,
    captions: ['R012 marks tanks, spreads, and circles', 'Keep every AoE separated (vuln up)'],
    alt: 'Four Compound Pods trigger spread headmarkers, ground circles, and AoE tankbusters on each alliance tank. Separate all hits because every hit inflicts Magic Vulnerability Up.',
    entities: [
      boss(),
      add('p1', [-22, -22], 'Pod'),
      add('p2', [22, -22], 'Pod'),
      add('p3', [-22, 22], 'Pod'),
      add('p4', [22, 22], 'Pod'),
    ],
    frames: [
      basePos,
      [
        [-36, -34],
        [36, -34],
        [-36, 2],
        [0, -34],
        [36, 2],
        [0, 34],
        [-34, 34],
        [34, 34],
      ],
    ],
    effects: [
      { kind: 'circle', at: [-12, 0], r: 7, resolve: 1 },
      { kind: 'circle', at: [12, 0], r: 7, resolve: 1 },
      { kind: 'marker', marker: 'tankbuster', on: 't1', r: 8, resolve: 1 },
      { kind: 'marker', marker: 'tankbuster', on: 't2', r: 8, resolve: 1 },
      { kind: 'marker', marker: 'spread', on: 'h1', r: 8, resolve: 1 },
      { kind: 'marker', marker: 'spread', on: 'd1', r: 8, resolve: 1 },
      { kind: 'marker', marker: 'spread', on: 'd3', r: 8, resolve: 1 },
      { kind: 'marker', marker: 'spread', on: 'd4', r: 8, resolve: 1 },
    ],
    note: `${ALLIANCE} Each alliance tank receives a tankbuster in 24-player combat.`,
  }),

  'compound-2p/prime-blade': scene({
    arena: square,
    captions: ['2P shows sword stance and ring tethers', 'Sparkless ring drops Relentless Spiral', 'Resolve Prime Blade at sparking ring'],
    alt: 'Compound 2P teleports to the ring tethered with blue sparks while sparkless rings leave Relentless Spiral circles. Read her sword stance (side=out, overhead=behind, planted=in) at the destination.',
    entities: [
      boss([[0, 0], [24, -20], [24, -20]]),
      add('r1', [24, -20], 'Sparks', [0, 1]),
      add('r2', [-24, -20], 'Decoy', [0, 1]),
    ],
    frames: [basePos, spotCluster([24, -20], 5), spotCluster([24, -20], 5)],
    effects: [
      { kind: 'tether', from: 'boss', to: 'r1', tone: 'safe', steps: [0, 0] },
      { kind: 'tether', from: 'boss', to: 'r2', tone: 'danger', steps: [0, 0] },
      { kind: 'circle', at: [-24, -20], r: 12, steps: [0, 1], resolve: 1 },
      { kind: 'donut', at: 'boss', inner: 13, outer: 110, steps: [1, 2], resolve: 2 },
    ],
    note: `${ALLIANCE} Planted-sword In stance illustrated.`,
  }),

  'compound-2p/reproduce': scene({
    arena: square,
    captions: ['Reproduce spawns tethered Puppet 2P', 'Dodge 2P Prime Blade first', 'Move for clone mimic (track transfers)'],
    alt: 'Tethered Puppet 2P clones mimic Compound 2P’s Prime Blade In or Out after she casts it, and may relocate via sparking Forced Transfer rings.',
    entities: [
      boss(),
      add('c1', [-30, -30], 'Puppet'),
      add('c2', [30, -30], 'Puppet'),
      add('c3', [-30, 30], 'Puppet'),
      add('c4', [30, 30], 'Puppet'),
    ],
    frames: [basePos, spotCluster([0, 0], 5), spotCluster([30, 30], 5)],
    effects: [
      { kind: 'tether', from: 'boss', to: 'c1', tone: 'warn', steps: [0, 0] },
      { kind: 'tether', from: 'boss', to: 'c2', tone: 'warn', steps: [0, 0] },
      { kind: 'tether', from: 'boss', to: 'c3', tone: 'warn', steps: [0, 0] },
      { kind: 'tether', from: 'boss', to: 'c4', tone: 'warn', steps: [0, 0] },
      { kind: 'donut', at: 'boss', inner: 13, outer: 85, steps: [0, 1], resolve: 1 },
      { kind: 'donut', at: 'c4', inner: 13, outer: 110, steps: [1, 2], resolve: 2 },
    ],
    note: `${ALLIANCE} Planted-sword In mimic illustrated.`,
  }),

  'compound-2p/energy-compression': scene({
    arena: square,
    captions: ['Meteor towers spawn (opener stays put)', 'Soak initial towers one player each', 'Later casts shift along spark tethers'],
    alt: 'Six meteor towers require one player each. The opening cast resolves in place; later casts shift towers to golden rings linked by blue sparks.',
    entities: [
      boss(),
      add('t1a', [-22, 16], 'Tower', [0, 1]),
      add('t2a', [22, 16], 'Tower', [0, 1]),
      add('d1t', [-22, -16], 'Sparks', [1, 2]),
      add('d2t', [22, -16], 'Sparks', [1, 2]),
    ],
    frames: [
      basePos,
      [
        [-8, 6],
        [8, 6],
        [-12, 26],
        [12, 26],
        [-22, 16],
        [22, 16],
        [-22, -4],
        [22, -4],
      ],
      [
        [-8, 6],
        [8, 6],
        [-12, 26],
        [12, 26],
        [-22, 16],
        [22, 16],
        [-22, -16],
        [22, -16],
      ],
    ],
    effects: [
      { kind: 'tower', at: [-22, 16], r: 7, steps: [0, 1], resolve: 1 },
      { kind: 'tower', at: [22, 16], r: 7, steps: [0, 1], resolve: 1 },
      { kind: 'tether', from: 'd1t', to: 't1a', tone: 'safe', steps: [1, 1] },
      { kind: 'tether', from: 'd2t', to: 't2a', tone: 'safe', steps: [1, 1] },
      { kind: 'tower', at: [-22, -16], r: 7, tone: 'safe', steps: [1, 2], resolve: 2 },
      { kind: 'tower', at: [22, -16], r: 7, tone: 'safe', steps: [1, 2], resolve: 2 },
    ],
    note: `${ALLIANCE} Two of six towers shown for initial and shifted soaks.`,
  }),

  'compound-2p/r011-laser': scene({
    arena: square,
    captions: ['Six R011 Pods form a 4×4 laser grid', 'Trace spark tethers on shifted Pods', 'Stand in the open grid lane intersection'],
    alt: 'Six perimeter Compound Pods cross the arena in a 4×4 grid after selected Pods relocate to sparking Forced Transfer rings. Move to an empty lane intersection.',
    entities: [
      boss(),
      add('n1', [-37.5, -46], 'Pod'),
      add('n2', [-12.5, -46], 'Pod'),
      add('n3', [[12.5, -46], [37.5, -46], [37.5, -46]], 'Pod'),
      add('n3t', [37.5, -46], 'Sparks', [0, 1]),
      add('w1', [-46, -37.5], 'Pod'),
      add('w2', [-46, -12.5], 'Pod'),
      add('w3', [-46, 12.5], 'Pod'),
    ],
    frames: [basePos, spotCluster([12.5, 37.5], 5), spotCluster([12.5, 37.5], 5)],
    effects: [
      { kind: 'tether', from: 'n3', to: 'n3t', tone: 'safe', steps: [0, 1] },
      { kind: 'line', from: 'n1', dir: 180, width: 20, length: 96, steps: [1, 2], resolve: 2 },
      { kind: 'line', from: 'n2', dir: 180, width: 20, length: 96, steps: [1, 2], resolve: 2 },
      { kind: 'line', from: 'n3', dir: 180, width: 20, length: 96, steps: [1, 2], resolve: 2 },
      { kind: 'line', from: 'w1', dir: 90, width: 20, length: 96, steps: [1, 2], resolve: 2 },
      { kind: 'line', from: 'w2', dir: 90, width: 20, length: 96, steps: [1, 2], resolve: 2 },
      { kind: 'line', from: 'w3', dir: 90, width: 20, length: 96, steps: [1, 2], resolve: 2 },
    ],
  }),

  'compound-2p/four-parts-resolve': scene({
    arena: square,
    captions: ['Four players are marked 1 through 4', '2P jumps #1 and cleaves #2 in line', '2P jumps #3 and cleaves #4 next'],
    alt: 'Compound 2P targets players 1–4 in order, leaping onto #1 and #3 with circle AoEs and firing line cleaves through #2 and #4. Spread marks to corners and stay out of the lines.',
    frames: [
      basePos,
      [
        [-8, 12],
        [8, 12],
        [-4, 18],
        [4, 18],
        [-32, -26],
        [32, -26],
        [-32, 26],
        [32, 26],
      ],
      [
        [-8, -10],
        [8, -10],
        [-4, -4],
        [4, -4],
        [-32, -26],
        [32, -26],
        [-32, 26],
        [32, 26],
      ],
    ],
    effects: [
      { kind: 'circle', at: 'd1', r: 12, steps: [0, 1], resolve: 1 },
      { kind: 'line', from: [-32, -26], dir: 90, width: 10, length: 80, steps: [0, 1], resolve: 1 },
      { kind: 'circle', at: 'd3', r: 12, steps: [1, 2], resolve: 2 },
      { kind: 'line', from: [-32, 26], dir: 90, width: 10, length: 80, steps: [1, 2], resolve: 2 },
    ],
  }),

  'compound-2p/three-parts-disdain': stackOn({
    target: 'h1',
    at: [0, 8],
    arena: square,
    captions: ['Three Parts Disdain marks one player', 'Stack away from edges for 3 knocks'],
    alt: 'A stack marker hits three times and knocks stacked players back. Gather away from arena edges or use knockback prevention.',
    note: ALLIANCE,
  }),

  'compound-2p/relentless-spiral': circlesUnder({
    arena: square,
    targets: ['h2', 'd2', 'd4'],
    r: 9,
    captions: ['Relentless Spiral places floor circles', 'Move out of the expanding spirals'],
    alt: 'Large ground circles spawn beneath random players and at sparkless Forced Transfer rings. Step out before they explode.',
    note: ALLIANCE,
  }),

  'compound-2p/centrifugal-slice': wide('Centrifugal Slice: heal heavy raidwide', square),
};

export const thePuppetsBunker: Guide = withVisuals(guide, visuals);
