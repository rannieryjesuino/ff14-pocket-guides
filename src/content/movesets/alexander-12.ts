import type { Moveset } from '../moveset';

const CW = 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Soul_of_the_Creator';
const AK = 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-soul-of-the-creator.html';
const CB_TL = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/03-hw/raid/a12n.txt';
const CB_TR = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/03-hw/raid/a12n.ts';
const XIV_ACT =
  'https://v2.xivapi.com/api/sheet/Action?rows=872,6650,6659,6666,6680,6882,6883,6884,6885,6886,6887,6888,6889,6890,6891,6892,6893,6894,6895,6896,6897,6898,6899,6908&fields=Name,Cast100ms,Range,EffectRange,XAxisModifier,CastType';
const XIV_STS =
  'https://v2.xivapi.com/api/sheet/Status?rows=202,562,1016,1019,1074,1119,1121,1122,1138&fields=Name,Description,CanDispel,MaxStacks';
const researchedOn = '2026-12-03';

export const alexander12Moveset: Moveset = {
  dutyId: 'alexander-12',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'Console Games Wiki — Alexander - The Soul of the Creator',
      url: CW,
      supports:
        'Normal-mode (iLvl 230, Patch 3.4) Phase 1–3 structure, three-wave add phase, Divine Judgment Tank LB check, Temporal Stasis + Plaint of Solidarity/Severity, Timegate portals, Gravitational Anomaly, Incinerating Heat, Summon Alexander, and Communion.',
      accessed: researchedOn,
    },
    {
      title: 'Akurōsia — Alexander - The Soul of the Creator combat data',
      url: AK,
      supports:
        'Normal-mode boss/add roster (Alexander Prime, Alexander, Arrhidaeus’s Lanner, The General’s Might, The General’s Wing), action IDs (0x1AE2–0x1AFC, 0x19FA, 0x1A03, 0x1A0A, 0x1A18), and status IDs/durations.',
      accessed: researchedOn,
    },
    {
      title: 'Cactbot — A12 Normal timeline (a12n.txt)',
      url: CB_TL,
      supports:
        'Exact Phase 2 (~75%), Timegate (~50%), and Summon Alexander (~30%) push structure, Communion x4 count, and loop-4 enrage note.',
      accessed: researchedOn,
    },
    {
      title: 'Cactbot — A12 Normal triggers (a12n.ts)',
      url: CB_TR,
      supports:
        'Headmarker IDs (001E Blazing Scourge, 0010 Aggravated Assault, 003E Shared Sentence / Incinerating Heat), 0036 Communion tether, and Divine Judgment Tank Limit Break cue.',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Action sheet (Creator A12 Normal)',
      url: XIV_ACT,
      supports:
        'Verified English action spellings, cast times, ranges, effect radii, and line widths for Normal-mode actions (excluding Savage-only 0x19E7–0x1A17 block except shared Chronofoil, Timegate, Summon Alexander, and Divine Judgment).',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Status sheet (Creator A12 Normal)',
      url: XIV_STS,
      supports:
        'Verified status names, descriptions, max stacks, and Esuna-ability (Bleeding CanDispel=true; Temporal Displacement, Aggravated Assault, Shared Sentence, Vulnerability Up, Magic Vulnerability Up, Damage Down, Magic Damage Up, and Prey CanDispel=false).',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Gamer Escape and Fandom returned HTTP 403 Forbidden and FFXIV.guide returned HTTP 404 Not Found to automated fetches; Console Games Wiki, Akurōsia GitHub mirror, Cactbot a12n.txt/a12n.ts, and XIVAPI v2 Action/Status sheets corroborated the Normal-mode Alexander Prime encounter and separated Savage-only mechanics (The General’s Time / Half Gravity, Radiant Sacrament, Judgment Crystal / Tetrashatter, Inception, Void of Repentance / Repentance, Confession / Holy Bleed, Holy Scourge, Chastening Heat, Defamation, House Arrest, and Restraining Order).',
  audit: {
    on: '2026-12-03',
    by: 'antigravity/subagent (session 0a5d7cc9-a835-4000-aa8a-91c31d8bbf06)',
    method: 'subagent',
    encounters: ['alexander-prime'],
    added: 0,
    notes:
      "All Normal-mode mechanics covered and Savage-only entries properly excluded; refined Divine Judgment hard enrage timing (~13m / pre-Summon Alexander loop 4) and General's Might Smash CastType.",
  },
  encounters: [
    {
      encounterId: 'alexander-prime',
      entries: [
        {
          name: 'Unnamed primary attack (0x1AE2)',
          kind: 'cast',
          effect: 'Instant single-target primary attack on the main tank (logged as Unknown_1AE2 in Akurōsia and ignored in Cactbot); passive tank mitigation.',
          sources: [AK, CB_TL, XIV_ACT],
          omit: 'Standard primary-target auto-attack handled passively by tank mitigation and healer upkeep.',
        },
        {
          name: 'Divine Spear',
          kind: 'cast',
          effect: 'Instant 17y frontal cone cleave (0x1AE3) on the main tank; keep Alexander Prime faced away from the party.',
          sources: [CW, AK, CB_TL, CB_TR, XIV_ACT],
          covers: 'divine-spear',
        },
        {
          name: 'Punishing Heat',
          kind: 'cast',
          effect: '4.0s cast (0x1AE4) hitting the main tank and anyone within 5y for heavy tankbuster damage; mitigate and keep teammates clear.',
          sources: [CW, AK, CB_TL, CB_TR, XIV_ACT],
          covers: 'punishing-heat',
        },
        {
          name: 'Mega Holy',
          kind: 'cast',
          effect: '4.0s cast (0x1AE7) dealing unavoidable 80y raidwide AoE damage; heal and mitigate through.',
          sources: [CW, AK, CB_TL, CB_TR, XIV_ACT],
          covers: 'mega-holy',
        },
        {
          name: 'Sacrament',
          kind: 'cast',
          effect:
            '5.0s cast (0x1AE5) firing four 60y × 16y cross-shaped laser lines (0x1AE6) from the boss’s front, back, and flanks, inflicting Vulnerability Up and 30s Damage Down; stand in the diagonal safe spots relative to the boss’s facing (during Temporal Stasis, Alexander Prime jumps to an edge and aims toward a random player, leaving ~2s after unfreezing to dodge).',
          sources: [CW, AK, CB_TL, CB_TR, XIV_ACT, XIV_STS],
          covers: 'sacrament',
        },
        {
          name: 'Blazing Scourge',
          kind: 'cast',
          effect:
            '3.0s setup cast (0x1AE8) marking two players with round red spread markers (001E) and Prey before detonating 4y circle AoEs (0x1AE9) for heavy damage; marked players spread away from teammates.',
          sources: [CW, AK, CB_TL, CB_TR, XIV_ACT, XIV_STS],
          covers: 'blazing-scourge',
        },
        {
          name: 'Phase 2 add transition (~75% HP)',
          kind: 'transition',
          effect:
            'Around ~75% HP, Alexander Prime becomes untargetable and summons three consecutive add waves before giant Alexander executes Divine Judgment.',
          sources: [CW, CB_TL],
          covers: 'phase-2-adds',
        },
        {
          name: "Arrhidaeus's Lanner",
          kind: 'add',
          effect:
            'Wave 1 spawns two packs of 3 mechanical bird adds (6 total; note CGW typo "Arhidaeus\'s") that only use basic attacks; tanks group them in the center for AoE burn.',
          sources: [CW, AK],
          covers: 'phase-2-adds',
        },
        {
          name: "The General's Might (Smash)",
          kind: 'add',
          effect:
            'Wave 2 spawns 2 heavy adds that strike their primary target with instant single-target heavy tank hits via Smash (0x1AEC; CastType 1, 5y range); each tank grabs one and mitigates.',
          sources: [CW, AK, XIV_ACT],
          covers: 'phase-2-adds',
        },
        {
          name: "The General's Wing (Almost Holy & Will of the Creator)",
          kind: 'add',
          effect:
            'Wave 3 spawns 4 adds at the intercardinals that repeatedly cast 3.0s 80y raidwide Almost Holy (0x1AED) while buffing themselves with stacking Magic Damage Up via Will of the Creator (0x1AEE); focus down 1–2 at a time to stop raid damage from scaling.',
          sources: [CW, AK, XIV_ACT, XIV_STS],
          covers: 'generals-wing',
        },
        {
          name: 'Alexander (giant fortress add)',
          kind: 'add',
          effect:
            'Colossal outer-arena primal construct that executes Divine Judgment at the end of Phase 2 and returns north via Summon Alexander in Phase 3 to channel Communion.',
          sources: [CW, AK, CB_TL, CB_TR],
          covers: 'divine-judgment',
        },
        {
          name: 'Divine Judgment (Phase 2 Tank LB check)',
          kind: 'cast',
          effect:
            'After all add waves die (or if add time expires), giant Alexander counts down 10 seconds (0x1A18) and casts 80y raidwide Divine Judgment (0x1AEF); a tank must activate Limit Break (LB3) with ~4–5s left or the party wipes, signaling Phase 3.',
          sources: [CW, AK, CB_TL, CB_TR, XIV_ACT],
          covers: 'divine-judgment',
          lethal: true,
        },
        {
          name: 'Chronofoil',
          kind: 'cast',
          effect: '3.0s cast (0x19FA) immediately after Phase 3 begins that prepares time-manipulation abilities; deals no damage.',
          sources: [AK, CB_TL, XIV_ACT],
          omit: 'Introductory 3.0s setup cast after Divine Judgment that enables Temporal Stasis with no direct damage or player action.',
        },
        {
          name: 'Temporal Stasis (Temporal Displacement)',
          kind: 'debuff',
          effect:
            '5.0s cast (0x1AF0) freezing all players for 9s with Temporal Displacement (timers paused) while Alexander Prime jumps to an edge for Sacrament and resolves Plaint of Solidarity/Severity; pre-position before the freeze, then dodge Sacrament in the ~2s window after unfreezing.',
          sources: [CW, AK, CB_TL, XIV_ACT, XIV_STS],
          covers: 'temporal-stasis',
        },
        {
          name: 'Plaint of Solidarity (Shared Sentence)',
          kind: 'debuff',
          effect:
            'Marks one player with an orange stack marker (003E) and Shared Sentence before Temporal Stasis, detonating a 4y AoE (0x1AF2) shortly after players freeze and inflicting 2s Magic Vulnerability Up; unmarked players stack on this target before time stops.',
          sources: [CW, AK, CB_TL, CB_TR, XIV_ACT, XIV_STS],
          covers: 'temporal-stasis',
        },
        {
          name: 'Plaint of Severity (Aggravated Assault)',
          kind: 'debuff',
          effect:
            'Marks two players with green spread markers (0010) and Aggravated Assault before Temporal Stasis, hitting each in an AoE (0x1AF1) shortly after players freeze; marked players must stay clear of the Plaint of Solidarity stack and each other or die.',
          sources: [CW, AK, CB_TR, XIV_ACT, XIV_STS],
          covers: 'temporal-stasis',
          lethal: true,
        },
        {
          name: 'Timegate (portals & adds)',
          kind: 'transition',
          effect:
            'Around ~50% HP (4.0s cast 0x1A03), Alexander Prime moves to center and spawns 4 adds that walk into outer-edge portals while the boss continues fighting the outer group; four players (typically DPS) each follow one add into a portal, defeat it (crossing over to help others once theirs dies), and return—failing to kill all 4 in time wipes the raid.',
          sources: [CW, AK, CB_TL, XIV_ACT],
          covers: 'timegate',
          lethal: true,
        },
        {
          name: 'Gravitational Anomaly',
          kind: 'cast',
          effect:
            '3.0s setup (0x1AEA) plus 5.0s cast (0x1AEB) spawning overlapping 8y dark-red AoE circles in a fixed geometric pattern at varying rotations; stand in the small triangular safe gaps near the boss or larger safe pockets along the edge.',
          sources: [CW, AK, CB_TL, XIV_ACT],
          covers: 'gravitational-anomaly',
        },
        {
          name: 'Incinerating Heat',
          kind: 'cast',
          effect: '5.0s cast (0x1AF3) placing an orange stack marker (003E) on a player for a 5y shared AoE; party stacks together to split the damage.',
          sources: [CW, AK, CB_TL, CB_TR, XIV_ACT],
          covers: 'incinerating-heat',
        },
        {
          name: 'Summon Alexander',
          kind: 'transition',
          effect: 'Around ~30% HP (3.0s cast 0x1A0A), Alexander Prime summons giant Alexander to the north side of the arena for the final phase.',
          sources: [CW, AK, CB_TL, XIV_ACT],
          covers: 'communion',
        },
        {
          name: 'Communion',
          kind: 'cast',
          effect:
            'Post-Summon Alexander mechanic where giant Alexander tethers multiple players with red beams (0036) and drops 4 sequential 4y white AoE puddles (0x1AFC) per tethered player while dealing DoT damage (Esuna-able Bleeding); tethered players bait puddles along the arena edge away from allies (can overlap with Temporal Stasis).',
          sources: [CW, AK, CB_TL, CB_TR, XIV_ACT, XIV_STS],
          covers: 'communion',
        },
        {
          name: 'Divine Judgment (loop hard enrage)',
          kind: 'enrage',
          effect:
            'If the encounter drags past ~13 minutes (or stalls for 4 loops before Summon Alexander), Alexander executes an un-survivable Divine Judgment raid wipe.',
          sources: [CB_TL, CB_TR],
          covers: 'divine-judgment-enrage',
          lethal: true,
        },
      ],
    },
  ],
};
