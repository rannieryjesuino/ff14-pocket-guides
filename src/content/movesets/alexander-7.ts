import type { Moveset } from '../moveset';

const CW = 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Arm_of_the_Son';
const AK = 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-arm-of-the-son.html';
const FF =
  'https://ff14wiki.info/?%E6%A9%9F%E5%B7%A5%E5%9F%8E%E3%82%A2%E3%83%AC%E3%82%AD%E3%82%B5%E3%83%B3%E3%83%80%E3%83%BC%EF%BC%9A%E5%BE%8B%E5%8B%95%E7%B7%A8';
const XIV =
  'https://v2.xivapi.com/api/sheet/Action?rows=3821,5566,5567,5568,5569,5570,5612,5613,5614,5615,5616,5811,5812,5813,5814,5815,5816,5843,5844&fields=Name,Cast100ms,EffectRange,XAxisModifier,CastType,Unknown15';
const XIV_STATUS =
  'https://v2.xivapi.com/api/sheet/Status?rows=149,285,482,487,624,643,657,666,677,938,1010,1012,1042,1049,1051,1054&fields=Name,CanDispel,MaxStacks,Description';
const researchedOn = '2026-12-03';

export const alexander7Moveset: Moveset = {
  dutyId: 'alexander-7',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'Console Games Wiki — Alexander - The Arm of the Son',
      url: CW,
      supports:
        'Normal-mode (iLvl 200, Patch 3.2) objectives, floor spikes, Quickthinx Allthoughts casts, four sequential corner cages, Panzer/Sturm Dolls, Shanoa & True Heart, Weight of the World, and low-DPS tethered Bomb.',
      accessed: researchedOn,
    },
    {
      title: 'Akurōsia — Alexander - The Arm of the Son combat data',
      url: AK,
      supports:
        'Normal-mode action IDs (15BD–15C2, 15EC–15F0, EED, 16B4–16B8, 16D3–16D4), pre-boss and boss add roster (Midan Tinkerer/Brandisher/Ambusher, Lumbertype Magitek Vangob G-III, Padlock, Panzer Doll, Sturm Doll, Shanoa, True Heart, Weight of the World), and status IDs/durations.',
      accessed: researchedOn,
    },
    {
      title: 'FF14 Online Wiki JP — 機工城アレキサンダー：律動編 (3層)',
      url: FF,
      supports:
        'Cross-check of Normal-mode pre-boss pipe split, sequential Red/Purple/White/Green cage order, Lumbertype Magitek Vangob G-III (III号ゴブリガードL型) in the white cage, Panzer Doll priority over Sturm Doll, and True Heart stun vulnerability.',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Action sheet (Midas A7 Normal)',
      url: XIV,
      supports:
        'Exact English action spellings, cast times, effect ranges, and line widths for Normal-mode actions (Zoomdoom through Perfect Landing, Undying Affection, Corporal Punishment, Sizzlebeam, Sizzlespark, Uplander Doom, Explosion, Cermet Drill, Panzerfaust, Kugelblitz, Self-detonate, and Breakblocks).',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Status sheet (Midas A7 Normal debuffs)',
      url: XIV_STATUS,
      supports:
        'Exact debuff descriptions, stack caps, and CanDispel (Esuna) flags for Flesh Wound, Vulnerability Up, Physical Vulnerability Up, Electrocution, Bleeding, Fetters, Prey, Direct Attack, Pyretic, Throttle, Frostbite, Deep Freeze, Concentrated Poison, Paralysis, and High Wire.',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Cactbot has no Normal-mode file for A7 (a7n.ts returned HTTP 404; only Savage a7s.ts/a7s.txt exist), and Gamer Escape and Fandom returned HTTP 403 Forbidden to automated fetches; Console Games Wiki, Akurōsia GitHub mirror, FF14 Online Wiki JP, and XIVAPI v2 corroborated the Normal-mode encounter.',
  audit: {
    on: '2026-12-03',
    by: 'antigravity/subagent (session 94f9ffef-281f-48b1-ab4d-90be044ad9bb)',
    method: 'subagent',
    encounters: ['quickthinx-allthoughts'],
    added: 0,
    notes:
      'All Normal-mode entries verified against CGW, Akurosia, FF14 Wiki JP, and XIVAPI v2; Savage-only double-tether jails, Searing Wind, Electrocution Field, and 10s Sizzlespark enrage excluded. Clarified Direct Attack (duel status vs cage untargetability), Corporal Punishment (ground circles without visible castbar), and roulette-skipped Purple Cage / Bomb.',
  },
  encounters: [
    {
      encounterId: 'quickthinx-allthoughts',
      entries: [
        {
          name: 'Pre-boss pipe trash (Midan Tinkerer, Brandisher, Ambusher)',
          kind: 'add',
          effect:
            'Pre-boss Upper Arm / Illuminus pipe-split trash (Midan Tinkerer with Goblin Rush, Midan Brandisher with 3.0s 20y Brainhurt Breakblock inflicting Magic Vulnerability Down, Midan Ambusher with 3.0s 20y Bodyhurt Breakblock inflicting Physical Vulnerability Down) cleared before dropping into the electrocution gallery.',
          sources: [CW, AK, FF, XIV],
          omit: 'Pre-boss corridor traversal trash cleared before the Quickthinx Allthoughts arena.',
        },
        {
          name: 'Floor spikes (Flesh Wound & Vulnerability Up)',
          kind: 'arena',
          effect:
            'Spiked floor panels in the electrocution gallery stay raised for most of the fight, inflicting un-Esunable Flesh Wound (DoT) and Vulnerability Up while standing on them; they retract temporarily during Shanoa / Weight of the World phases.',
          sources: [CW, AK, FF, XIV_STATUS],
          covers: 'floor-spikes',
        },
        {
          name: 'Uplander Doom',
          kind: 'cast',
          effect:
            'Multi-hit physical tankbuster on the main enmity target (minimum 4 hits, increasing in hit count as the fight continues; 15F0 instant / EED 2.0s cast variation), inflicting stacking un-Esunable Physical Vulnerability Up (20s); mitigate heavily or tank-swap at high stacks.',
          sources: [CW, AK, FF, XIV, XIV_STATUS],
          lethal: true,
          covers: 'uplander-doom',
        },
        {
          name: 'Sizzlespark',
          kind: 'cast',
          effect:
            '4.0s cast (15EF) firing an unavoidable 80y raidwide magic AoE; heal through (Normal mode has no Savage Lightning Resistance Down stacks).',
          sources: [CW, AK, FF, XIV],
          covers: 'sizzlespark',
        },
        {
          name: 'Sizzlebeam',
          kind: 'cast',
          effect:
            '2.0s cast (15EE) after marking a random player with a purple headmarker; Quickthinx turns toward them and fires a 60y × 6y line AoE dealing magic damage and inflicting un-Esunable Electrocution (15s DoT). Marked player moves aside and allies step out of the beam.',
          sources: [CW, AK, FF, XIV, XIV_STATUS],
          covers: 'sizzlebeam',
        },
        {
          name: 'Corporal Punishment',
          kind: 'cast',
          effect:
            'Telegraphed yellow 8y circle hammer AoEs (3.0s 15ED in XIVAPI data, but no visible boss castbar — watch the yellow ground circles instead); getting hit drains 1,500 MP and inflicts stacking un-Esunable Bleeding (60s, max 8 stacks). Step out of the yellow circles.',
          sources: [CW, AK, FF, XIV, XIV_STATUS],
          covers: 'corporal-punishment',
        },
        {
          name: 'Zoomdoom (Flashthoom, Gobbie Grab & Gobbie Lob)',
          kind: 'cast',
          effect:
            '3.0s cast (15BE) targeting one Prey-marked player (one cage at a time sequentially in Normal, with no Savage tether jail or Stickyloom); Quickthinx rushes in, stuns (Flashthoom, 6y), grabs (Gobbie Grab / Fetters, 6y), and throws anyone caught into a corner cage (Gobbie Lob) before returning (Perfect Landing). Allies must stay clear of the marked player; jailed players cannot be targeted or healed from outside due to the cage barrier (Direct Attack only enables the prisoner and cage add to damage each other).',
          sources: [CW, AK, FF, XIV, XIV_STATUS],
          covers: 'zoomdoom',
        },
        {
          name: 'Red Cage (Pyretic & Padlock)',
          kind: 'add',
          effect:
            'Usually targets a DPS; inflicts un-Esunable Pyretic (fire damage on every movement or action) inside the red corner cage while a Padlock add spawns outside. The trapped player must stand completely still and cease all actions until outside teammates destroy the Padlock.',
          sources: [CW, AK, FF, XIV_STATUS],
          lethal: true,
          covers: 'red-cage',
        },
        {
          name: 'Purple Cage (Throttle & Alarum)',
          kind: 'add',
          effect:
            'Usually targets a DPS; inflicts the Doom-type debuff Throttle inside the purple corner cage alongside an Alarum add. The trapped player must defeat the Alarum before Throttle expires or suffer immediate KO (often skipped by high party DPS and absent from Akurōsia combat logs; confirmed via CGW, FF14 Online Wiki JP, and XIVAPI v2).',
          sources: [CW, FF, XIV_STATUS],
          lethal: true,
          covers: 'purple-cage',
        },
        {
          name: 'White Cage (Frostbite, Deep Freeze & Lumbertype Magitek Vangob G-III)',
          kind: 'add',
          effect:
            'Usually targets the off-tank; inflicts un-Esunable Frostbite DoT and spawns a Lumbertype Magitek Vangob G-III using Cermet Drill (6y × 5y line) and a knockback attack. Touching cage walls inflicts 8s un-Esunable Deep Freeze (unable to act + DoT); keep the add between yourself and a wall while killing it to escape.',
          sources: [CW, AK, FF, XIV, XIV_STATUS],
          lethal: true,
          covers: 'white-cage',
        },
        {
          name: 'Green Cage (Gas vent & Concentrated Poison)',
          kind: 'arena',
          effect:
            'Usually targets a healer; a noxious gas vent emits poison inside the green corner cage. Standing on the vent confines un-Esunable Concentrated Poison (DoT + reduced healing magic recovery) to the trapped player (who self-heals until freed); leaving the vent uncovered applies Concentrated Poison to the entire party outside.',
          sources: [CW, AK, FF, XIV_STATUS],
          lethal: true,
          covers: 'green-cage',
        },
        {
          name: 'Panzer Doll & Sturm Doll (Panzerfaust & Self-detonate)',
          kind: 'add',
          effect:
            'Spawn on the central platform during cage mechanics (Panzer Doll with Panzerfaust; Sturm Doll). Off-tank picks them up and DPS burn them quickly (prioritizing Panzer Doll), as leaving them alive too long triggers Self-detonate (100y AoE) dealing massive/lethal raidwide damage.',
          sources: [CW, AK, FF, XIV],
          lethal: true,
          covers: 'panzer-sturm-dolls',
        },
        {
          name: 'Kugelblitz (Sturm Doll)',
          kind: 'cast',
          effect:
            '4.0s stunnable cast (16B7) by Sturm Doll dealing 100y raidwide damage and inflicting Esuna-able Paralysis (15s) and un-Esunable Bleeding (60s); interrupt immediately with Stun.',
          sources: [CW, AK, FF, XIV, XIV_STATUS],
          covers: 'kugelblitz',
        },
        {
          name: 'Shanoa & True Heart (Undying Affection & High Wire)',
          kind: 'add',
          effect:
            'When floor spikes retract, untargetable black cat Shanoa roams the arena and casts 3.0s Undying Affection (15EC) to spawn a True Heart add that drifts toward Quickthinx. If True Heart reaches Quickthinx, it heals him substantially and grants stacking High Wire (60s, max 8 stacks, greatly increasing damage output); main tank pulls Quickthinx away while DPS focus True Heart (vulnerable to Stun).',
          sources: [CW, AK, FF, XIV, XIV_STATUS],
          covers: 'shanoa-true-heart',
        },
        {
          name: 'Weight of the World',
          kind: 'arena',
          effect:
            'During Shanoa / True Heart phases, an untargetable giant steel ball drops and rolls across the arena (one ball in Normal, unlike Savage’s two balls). Contact triggers attack (16B6) dealing 9,999 damage and a knockback; steer clear of its path.',
          sources: [CW, AK, FF, XIV],
          lethal: true,
          covers: 'weight-of-the-world',
        },
        {
          name: 'Bomb & Explosion (tethered)',
          kind: 'add',
          effect:
            'If party DPS is low, a tethered Bomb drops and chases one player before detonating with Explosion (16B3, 12y circle AoE; Normal has no Savage 8-player chained Bombs or Magic Vulnerability Up stacks). Absent from Akurōsia combat logs; confirmed via CGW and XIVAPI v2, while some JP guides report up to 5 tethered Bombs in late phase vs CGW’s single Bomb. Tethered player drags the Bomb into a corner away from teammates.',
          sources: [CW, FF, XIV],
          covers: 'tethered-bomb',
        },
      ],
    },
  ],
};
