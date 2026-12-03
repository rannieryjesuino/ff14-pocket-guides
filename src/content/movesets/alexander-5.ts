import type { Moveset } from '../moveset';

const CW = 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Fist_of_the_Son';
const AK = 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-fist-of-the-son.html';
const FF =
  'https://ff14wiki.info/?%E6%A9%9F%E5%B7%A5%E5%9F%8E%E3%82%A2%E3%83%AC%E3%82%AD%E3%82%B5%E3%83%B3%E3%83%80%E3%83%BC%EF%BC%9A%E5%BE%8B%E5%8B%95%E7%B7%A8';
const FW =
  'https://femiwiki.com/w/%EA%B8%B0%EA%B3%B5%EC%84%B1_%EC%95%8C%EB%A0%89%EC%82%B0%EB%8D%94:_%EC%9C%A8%EB%8F%99%ED%8E%B8_1';
const XIV_ACT =
  'https://v2.xivapi.com/api/sheet/Action?rows=5475,5476,5477,5517,5520,5521,5522,5523,5524,5525,5526,5528,5531,5532,5533,5534,5605,5607,5609,5611&fields=Name,Cast100ms,EffectRange,XAxisModifier,CastType,Range';
const XIV_STAT =
  'https://v2.xivapi.com/api/sheet/Status?rows=202,320,566,657,995,996,998,999,1001,1002,1003,1570&fields=Name,Description,CanDispel,MaxStacks';
const researchedOn = '2026-12-03';

export const alexander5Moveset: Moveset = {
  dutyId: 'alexander-5',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'Console Games Wiki — Alexander - The Fist of the Son',
      url: CW,
      supports:
        'Normal-mode (iLvl 200, Patch 3.2) objectives, Giant-form 4x Headache/Concussion tank swap, Aether Converter tower, Red/Violet puddles, Smartbomb counts (1→2→3), Boost bird dodge, Glupgloop marker, and corner adds.',
      accessed: researchedOn,
    },
    {
      title: 'Akurōsia — Alexander - The Fist of the Son combat data',
      url: AK,
      supports:
        'Normal-mode enemy/add roster (Faust, Hummelfaust, Ratfinx Twinkledinks, Aether Converter, Smartbomb, Glassy-Eyed Cobra, Gobbledygroper), exact hex action IDs, and status IDs/durations.',
      accessed: researchedOn,
    },
    {
      title: 'FF14 Online Wiki JP — 機工城アレキサンダー：律動編 (1層：鬼才のラットフィンクス)',
      url: FF,
      supports:
        'Normal-mode twin Faust → Neo-Faust (Hummelfaust) progression, Goblixer Sample gauge refill, confirmation that only Red and Purple puddles are used in Normal, 5-hit Gobswing, and late-phase Cobra/Gobbledygroper spawns.',
      accessed: researchedOn,
    },
    {
      title: 'FemiWiki — 기공성 알렉산더: 율동편 1 (일반 난이도)',
      url: FW,
      supports:
        'Normal-mode Faust and Hummelfaust breakdown (Panzer Vor proximity drop, Kaltstrahl Physical Vulnerability Up, Panzerschreck), East Red / West Purple puddle activation, Goblixer Overgulp/Grumblygut, and Ratfinx phase flow.',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Action sheet (Midas A5 Normal)',
      url: XIV_ACT,
      supports:
        'Exact English action spellings, cast times, effect ranges, line widths, and transformation hotbar actions (Browbeat, Apothecary, Wing Cutter).',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Status sheet (Midas A5 Normal)',
      url: XIV_STAT,
      supports:
        'Exact status names, max stack counts, and Esuna dispel flags (confirming Concussion 0x3E4 and Bleeding 0x140 are CanDispel: False).',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Gamer Escape and Final Fantasy Wiki (Fandom) returned HTTP 403/challenge pages to automated fetches; Cactbot has no Normal-mode a5n timeline/trigger file (only Savage a5s) and ffxiv.guide/hw/a5 returned HTTP 404. Console Games Wiki, Akurōsia GitHub mirror, FF14 Online Wiki JP, FemiWiki, and XIVAPI v2 corroborated the Normal-mode encounters and confirmed Savage-only exclusions (Gobcut, Gobdash, Gobhook, Tetrabomb/Tetra Burst, Glassy-Eyed Minotaur, Gobbledygawker, Yorn Pig, Glassy-Eyed Shabti, Green/Blue Goblixer mechanics, and hard enrage timers).',
  audit: {
    on: '2026-12-03',
    by: 'antigravity/subagent (session 06c22423-7601-438e-8b5a-f800db09a1f9)',
    method: 'subagent',
    encounters: ['hummelfaust', 'ratfinx-twinkledinks'],
    added: 0,
    notes:
      'Verified against CGW, Akurosia, FF14 Wiki JP, FemiWiki, nowff14, ru-eka, and XIVAPI v2; only Red and Violet puddles activate in Normal. Fixed Panzerschreck (0x15E9) to magic, Gobswing (0x1593) to Earth magic with no Stun and 4-5 hit variance, and Shock Therapy 0x159D as the 45y raidwide triggered by 0x159C.',
  },
  encounters: [
    {
      encounterId: 'hummelfaust',
      entries: [
        {
          name: 'Engine Room #334 (pre-boss traversal)',
          kind: 'arena',
          effect:
            'Opening corridor and drop into The Clevering before the mini-boss room; no unique combat mechanics.',
          sources: [CW, FW],
          omit: 'Pre-boss traversal area leading to the Faust and Hummelfaust encounter.',
        },
        {
          name: 'Faust (twin Panzer Dolls)',
          kind: 'add',
          effect:
            'Two Faust adds wait at the start of the mini-boss encounter; tanks pick up one each and face them away while the party burns both down to trigger Hummelfaust.',
          sources: [AK, FF, FW],
          covers: 'twin-fausts',
        },
        {
          name: 'Kaltstrahl (Faust)',
          kind: 'cast',
          effect:
            'Instant 6y frontal cone cleave (0x15E5) aimed at each Faust’s primary enmity target; keep both adds faced away from teammates.',
          sources: [AK, FW, XIV_ACT],
          covers: 'twin-fausts',
        },
        {
          name: 'Hummelfaust spawn & Panzer Vor',
          kind: 'transition',
          effect:
            'Defeating the two Fausts summons Hummelfaust onto a random player’s proximity marker with Panzer Vor (0x15EB, 5.0s cast, 50y proximity-falloff raidwide AoE); move away from the landing marker.',
          sources: [AK, FF, FW, XIV_ACT],
          covers: 'panzer-vor',
        },
        {
          name: 'Kaltstrahl (Hummelfaust)',
          kind: 'cast',
          effect:
            'Instant 6y frontal cone cleave (0x15E7) on Hummelfaust’s main tank inflicting stacking Physical Vulnerability Up (0x291, 20s, un-Esuna-able); keep faced away and tank-swap if stacks build.',
          sources: [AK, FF, FW, XIV_ACT, XIV_STAT],
          covers: 'kaltstrahl',
        },
        {
          name: 'Panzerschreck',
          kind: 'cast',
          effect:
            '4.0s cast 50y unavoidable raidwide magic AoE (0x15E9) used by Hummelfaust if the fight lasts long enough (often skipped in fast Normal roulette clears and unlogged in Akurōsia, Console Games Wiki, and FF14 Online Wiki JP A5N; documented in FemiWiki and the XIVAPI Normal action block); healers keep the party topped.',
          sources: [FW, XIV_ACT],
          covers: 'panzerschreck',
        },
      ],
    },
    {
      encounterId: 'ratfinx-twinkledinks',
      entries: [
        {
          name: 'Aether Converter (Goblixer Sample & Shock Therapy relay)',
          kind: 'arena',
          effect:
            'Central pylon ringed by a purple electric field; briefly stepping inside refills the Goblixer Sample gauge to activate the East Red and West Violet Goblixer puddles (lingering deals periodic lightning damage), and Ratfinx’s Shock Therapy (0x159C) triggers the Converter to pulse Shock Therapy (0x159D, 45y lightning magic raidwide).',
          sources: [CW, AK, FF, FW, XIV_ACT],
          covers: 'goblixer-puddles',
        },
        {
          name: 'Red Goblixer puddle (Bigbulge Goblixer & Browbeat)',
          kind: 'arena',
          effect:
            'East-side red puddle spawned by the Aether Converter; stepping in grants Bigbulge Goblixer (0x3E6, 25s), transforming the player into a sasquatch/gorilla with Browbeat (0x1563, 6y knockback punch to bat Smartbombs away) and Apothecary (0x1564, reverts early).',
          sources: [CW, AK, FF, FW, XIV_ACT, XIV_STAT],
          covers: 'goblixer-puddles',
        },
        {
          name: 'Violet Goblixer puddle (Swiftkicks Goblixer & Wing Cutter)',
          kind: 'arena',
          effect:
            'West-side purple/violet puddle spawned by the Aether Converter; stepping in grants Swiftkicks Goblixer (0x3E7, 25s), transforming the player into a vulture/bird immune to Boost / Gobswing ground slams, with Wing Cutter (0x1565, 6y cone) and Apothecary (0x1564, reverts early).',
          sources: [CW, AK, FF, FW, XIV_ACT, XIV_STAT],
          covers: 'goblixer-puddles',
        },
        {
          name: 'Goblixer Overgulp & Goblixer Grumblygut',
          kind: 'debuff',
          effect:
            'Each Goblixer puddle applies a stack of Goblixer Overgulp (0x3E9, max 12 stacks, ~250–300s timer); letting the timer expire or reaching 12 stacks triggers Goblixer Grumblygut (0x3EA, slow and heavy DoT, unlogged in Akurōsia A5N but documented in FemiWiki and XIVAPI Status sheet) and cancels active transformations.',
          sources: [AK, FW, XIV_STAT],
          covers: 'goblixer-puddles',
        },
        {
          name: 'Guzzle (Giant form transition & Bigbulge Biggerbrain)',
          kind: 'transition',
          effect:
            'Instant self-cast (0x1598) turning Ratfinx giant with Bigbulge Biggerbrain (0x3EB, Damage Up and Damage Taken Reduced), beginning Giant-form mechanics (Gobjab, Gobstraight, and Boost / Gobswing).',
          sources: [AK, FF, FW, XIV_ACT, XIV_STAT],
          covers: 'gobstraight-tank-swap',
        },
        {
          name: 'Relaxant (Normal form transition)',
          kind: 'transition',
          effect:
            'Instant self-cast (0x159B) shrinking Ratfinx back to normal goblin size for Glupgloop, Shock Therapy, Bomb’s Away, and add phases.',
          sources: [AK, FF, FW, XIV_ACT],
          omit: 'Phase transition cast returning Ratfinx to Normal size for Glupgloop, Shock Therapy, Bomb’s Away, and add waves; tracked in Detailed phases.',
        },
        {
          name: 'Gobjab',
          kind: 'cast',
          effect:
            'Instant 10y single-target physical strike (0x1595) executed 4 times in Giant form on the main tank, adding one stack of Headache per hit.',
          sources: [CW, AK, FF, FW, XIV_ACT],
          covers: 'gobstraight-tank-swap',
        },
        {
          name: 'Headache & Concussion',
          kind: 'debuff',
          effect:
            'Gobjab stacks Headache (0x3E3, Damage Dealt Down, up to 4 stacks); at 4 stacks it converts to Concussion (0x3E4, 10s un-Esuna-able stun and increased damage taken), preventing the main tank from mitigating the follow-up Gobstraight.',
          sources: [CW, AK, FF, FW, XIV_STAT],
          covers: 'gobstraight-tank-swap',
          lethal: true,
        },
        {
          name: 'Gobstraight',
          kind: 'cast',
          effect:
            'Instant 40y × 4y line AoE tankbuster (0x1596) with knockback aimed at the highest-enmity target right after Concussion (dealing ~90% max HP or lethal damage to a stunned tank); off-tank provokes at 4 Headache stacks / Concussion, mitigates, and faces it away.',
          sources: [CW, AK, FF, FW, XIV_ACT],
          covers: 'gobstraight-tank-swap',
          lethal: true,
        },
        {
          name: 'Boost & Gobswing',
          kind: 'cast',
          effect:
            '6.0s cast Boost (0x1592) in Giant form followed by 4–5 consecutive 50y arena-wide Earth magic slams Gobswing (0x1593; sources differ between 4 hits in JP walkthroughs and 5 in FF14 Online Wiki JP) dealing heavy damage and stacking Vulnerability Up (0xCA, no Stun in A5N); everyone takes the Violet puddle (Swiftkicks Goblixer) to hover as birds and uses Apothecary afterward.',
          sources: [CW, AK, FF, FW, XIV_ACT, XIV_STAT],
          covers: 'boost-gobswing',
          lethal: true,
        },
        {
          name: 'Glupgloop & Bleeding puddles',
          kind: 'cast',
          effect:
            '3.0s cast (0x159E, 8y AoE) placing a red-orange overhead spread marker on a random player and throwing a potion that leaves a persistent puddle inflicting un-Esuna-able Bleeding (0x140); marked player drops it in an out-of-the-way corner away from center and East/West puddles.',
          sources: [CW, AK, FF, FW, XIV_ACT, XIV_STAT],
          covers: 'glupgloop',
        },
        {
          name: 'Shock Therapy (Ratfinx)',
          kind: 'cast',
          effect:
            '3.0s cast (0x159C) by Ratfinx during Normal-size phases that triggers the central Aether Converter to pulse Shock Therapy (0x159D), a 45y unavoidable lightning magic raidwide; healers keep the party topped.',
          sources: [AK, FF, FW, XIV_ACT],
          covers: 'shock-therapy',
        },
        {
          name: "Bomb's Away",
          kind: 'cast',
          effect:
            '2.0s cast (0x1590) dropping timed Smartbombs into the arena (escalating 1 → 2 → 3 on successive casts); tank Ratfinx in a corner to leave maximum safe space.',
          sources: [CW, AK, FF, FW, XIV_ACT],
          covers: 'smartbomb',
        },
        {
          name: 'Smartbomb (Big Burst)',
          kind: 'add',
          effect:
            'Timed bomb adds that detonate with Big Burst (0x1591, 35y near-arena-wide AoE) dealing heavy fire damage and stacking Vulnerability Up (0xCA); 1–2 players use the Red puddle (Bigbulge Goblixer) to knock each Smartbomb with Browbeat into the opposite corner while the party hugs the far wall.',
          sources: [CW, AK, FF, FW, XIV_ACT, XIV_STAT],
          covers: 'smartbomb',
          lethal: true,
        },
        {
          name: 'Glassy-Eyed Cobra (Steel Scales)',
          kind: 'add',
          effect:
            'Two snake adds spawning in the arena corners; off-tank picks them up while DPS burn/stun them and stop Steel Scales (0x158D, 3.0s cast granting stacking Damage Up 0x236).',
          sources: [CW, AK, FF, FW, XIV_ACT, XIV_STAT],
          covers: 'cobra-adds',
        },
        {
          name: "Gobbledygroper (The Lion's Breath)",
          kind: 'add',
          effect:
            "Winged goblin chimera add spawning later in the fight with heavy auto-attacks and The Lion's Breath (0x1594, instant 6y frontal cone cleave); off-tank picks it up and faces it away from the party while DPS burn it down.",
          sources: [CW, AK, FF, FW, XIV_ACT],
          covers: 'gobbledygroper',
        },
      ],
    },
  ],
};
