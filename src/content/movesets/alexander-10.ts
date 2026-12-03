import type { Moveset } from '../moveset';

const CW = 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Breath_of_the_Creator';
const AK = 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-breath-of-the-creator.html';
const CB_TL = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/03-hw/raid/a10n.txt';
const CB_TR = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/03-hw/raid/a10n.ts';
const FF =
  'https://ff14wiki.info/?%E6%A9%9F%E5%B7%A5%E5%9F%8E%E3%82%A2%E3%83%AC%E3%82%AD%E3%82%B5%E3%83%B3%E3%83%80%E3%83%BC%EF%BC%9A%E5%A4%A9%E5%8B%95%E7%B7%A8';
const XIV_ACT =
  'https://v2.xivapi.com/api/sheet/Action?rows=870,1920,4046,4049,4908,6679,6807,6812,6818,6832,6833,6834,6836,6840,6841,6854,6855,6856,6857,6858,6859,6860,6861,6862,6863,6864,6865,6866,6867,7126,7629&fields=Name,Cast100ms,Range,EffectRange,XAxisModifier,CastType';
const XIV_STS =
  'https://v2.xivapi.com/api/sheet/Status?rows=149,202,216,268,280,288,562,714,929,1117&fields=Name,Description,CanDispel,MaxStacks';
const researchedOn = '2026-12-03';

export const alexander10Moveset: Moveset = {
  dutyId: 'alexander-10',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'Console Games Wiki — Alexander - The Breath of the Creator',
      url: CW,
      supports:
        'Normal-mode (iLvl 230, Patch 3.4) duty objectives, electric side tiles (un-Esunable Paralysis), three floor trap buttons (spikes, spike balls, side spikes), Gobpress R-VI steamroller intermission, Buzzsaw lanes, Single Charge in/out, Prey tether/line intercept, and boss dialogue.',
      accessed: researchedOn,
    },
    {
      title: 'Akurōsia — Alexander - The Breath of the Creator combat data',
      url: AK,
      supports:
        'Normal-mode pre-boss trash and boss/add roster (Lamebrix Strikebocks, Gobpress R-VI, Weight of the World, Blizzard Arrow, Buzzsaw, Alexandrian Slider/Collider/Strider/Hider, Boomtype Magitek Gobwalker G-VII), Normal action IDs (0x1A17, 0x1A97, 0x1A9C, 0x1AA2, 0x1AB0–0x1AB1, 0x1AB4, 0x1AB8–0x1AB9, 0x1AC6–0x1AD2, 0x1DCD), and status IDs/durations.',
      accessed: researchedOn,
    },
    {
      title: 'Cactbot — A10 Normal timeline (a10n.txt)',
      url: CB_TL,
      supports:
        'Normal-mode rotation, Gobpress R-VI intermission (~105s) and Damage Up / Steam Roller enrage loop, Buzzsaw 3-hit Laceration waves, and late-fight Goblin of Fortune (Gobbieboom, 0x1AD3 at ~465s).',
      accessed: researchedOn,
    },
    {
      title: 'Cactbot — A10 Normal triggers (a10n.ts)',
      url: CB_TR,
      supports:
        'Normal-mode headmarkers (0017 Gobslash Slicetops Prey laser, 0019 Critical Wrath spread, 003E Bomb Toss stack), Single Charge In/Out (0x1AB8/0x1AB9), and Trap IDs (0x1AB0 Ceiling Weight, 0x1AB1 Frost Lasers).',
      accessed: researchedOn,
    },
    {
      title: 'FF14 Online Wiki JP — 機工城アレキサンダー：天動編',
      url: FF,
      supports:
        'Cross-check of Normal-mode 3 floor traps (Spikes, Iron Ball, Ice), Buzzsaw trigger dialogue, Gobpress R-VI pushback/invulnerable phase, and Single Charge quote tells.',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Action sheet (Creator A10 Normal)',
      url: XIV_ACT,
      supports:
        'Verified English action spellings, cast times, ranges, effect radii, and line widths for Normal-mode actions (separating Savage-only 0x1A8B–0x1AAC block such as Double/Triple Charge, Brighteyes, Discharge, Gobsnick Leghops, Gobslice Mooncrops, Gobspin Zoomdrops, and Lameprix Strikedocks).',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Status sheet (Creator A10 Normal)',
      url: XIV_STS,
      supports:
        'Verified status names, max stacks, and Esuna-ability (Frostbite 0x10C CanDispel=true; Paralysis 0xD8, Stun 0x95, Electrocution 0x120, Bind 0x118, Stab Wound 0x45D, Prey 0x232, Vulnerability Up 0xCA/0x2CA, and Vulnerability Down 0x3A1 CanDispel=false).',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Gamer Escape and Fandom returned HTTP 403 Forbidden and FFXIV.guide / Game8 JP old links returned HTTP 404 Not Found to automated fetches; Console Games Wiki, Akurōsia GitHub mirror, Cactbot a10n.txt/a10n.ts, FF14 Online Wiki JP, and XIVAPI v2 Action/Status sheets corroborated the Normal-mode Lamebrix Strikebocks encounter and separated Savage-only (A10S) mechanics (Brighteyes, Discharge, Gobsnick Leghops / Extreme Caution, Gobslice Mooncrops, Gobspin Zoomdrops, Double/Triple Charge, Lameprix Strikedocks / Gobswish Spraymops, and Hedge Gobknight).',
  encounters: [
    {
      encounterId: 'lamebrix-strikebocks',
      entries: [
        {
          name: 'Pre-boss corridor trash (Slickred Drainage Ducts & Danglylimbs)',
          kind: 'add',
          effect:
            'Corridor trash packs before The Excruciationator (Alexandrian Slider and Alexandrian Hider casting 5.0s 20y Gobskin Vulnerability Down; Alexandrian Collider casting 1.0s Sniper Shot; Alexandrian Strider using instant Goblin Rush; Boomtype Magitek Gobwalker G-VII using Snapcannon and Meltyspume stacking Vulnerability Up).',
          sources: [CW, AK, XIV_ACT, XIV_STS],
          omit: 'Pre-boss corridor trash packs before entering Lamebrix Strikebocks’s boss arena.',
        },
        {
          name: 'Unnamed primary attack (0x0366)',
          kind: 'cast',
          effect: 'Instant single-target melee auto-attack on the main tank.',
          sources: [AK, XIV_ACT],
          omit: 'Standard primary-target auto-attack handled passively by tank mitigation and healer upkeep.',
        },
        {
          name: 'Electrified arena perimeter',
          kind: 'arena',
          effect:
            'Electric side tiles lining the east and west edges of the arena inflict Stun, Electrocution DoT, and un-Esunable 15s Paralysis (CanDispel=false); stay on the central floor and avoid stepping or getting knocked onto the electric sides.',
          sources: [CW, AK, FF, XIV_STS],
          lethal: true,
          covers: 'electrified-perimeter',
        },
        {
          name: 'Three center trap buttons (player & boss triggers)',
          kind: 'arena',
          effect:
            'Three circular floor switches down the center lane (closest/south, middle, furthest/north) that activate their respective arena trap shortly after any player steps on them or when Lamebrix leaps onto one (0x1AA2); avoid stepping on buttons and tank the boss between switches.',
          sources: [CW, AK, CB_TL, FF, XIV_ACT],
          covers: 'trap-buttons',
        },
        {
          name: 'Goblin Rush',
          kind: 'cast',
          effect: 'Frequent instant 3-hit tank mini-buster (0x1A17) on the main tank; maintain steady tank mitigation and healing.',
          sources: [AK, CB_TL, CB_TR, XIV_ACT],
          covers: 'goblin-rush',
        },
        {
          name: 'Gobrush Rushgob',
          kind: 'cast',
          effect: '5.0s cast heavy tankbuster (0x1ACF) on the main tank; mitigate and top off the tank.',
          sources: [AK, CB_TL, CB_TR, XIV_ACT],
          covers: 'gobrush-rushgob',
        },
        {
          name: 'Gobsway Rumblerocks',
          kind: 'cast',
          effect:
            'Instant 50y unavoidable raidwide AoE (0x1AD0), frequently cast twice in succession and repeated during the Gobpress R-VI intermission; heal and mitigate through.',
          sources: [AK, CB_TL, CB_TR, XIV_ACT],
          covers: 'gobsway-rumblerocks',
        },
        {
          name: 'Illuminati Hand Cannon',
          kind: 'cast',
          effect: '3.0s cast (0x1AD2) firing a telegraphed 50y × 6y line AoE aimed at a random player; sidestep out of the orange line.',
          sources: [AK, CB_TL, FF, XIV_ACT],
          covers: 'illuminati-hand-cannon',
        },
        {
          name: 'Gobslash Slicetops (Prey & proximity laser)',
          kind: 'debuff',
          effect:
            'Marks a random player with Prey (0x232, 6s), headmarker 0017, and a spiky tether before firing a 50y × 4y proximity-damage line AoE (0x1AD1 / 0x1DCD); marked player moves away from Lamebrix, allies stay out of the line, and the off-tank can stand in line between Lamebrix and the target to intercept the blow.',
          sources: [CW, AK, CB_TL, CB_TR, FF, XIV_ACT, XIV_STS],
          covers: 'gobslash-slicetops',
        },
        {
          name: 'Single Charge (Gobswipe Conklops & Gobspin Whooshdrops)',
          kind: 'cast',
          effect:
            '4.3s cast (0x1A97) preceded by an overhead marker and dialogue indicating whether to move in or out: green ring (0x1AB8, "Uplanders think they are safe in farplace? Think again!") triggers Gobswipe Conklops (0x1ACB), a 50y donut AoE safe inside Lamebrix’s hitbox; red arrow (0x1AB9, "Shkoh! Uplander comes close, gets special surprise!") triggers Gobspin Whooshdrops (0x1ACC), an 8y point-blank circle AoE around the boss. Getting hit also inflicts stacking Vulnerability Up (0xCA).',
          sources: [CW, AK, CB_TL, CB_TR, FF, XIV_ACT, XIV_STS],
          covers: 'single-charge',
        },
        {
          name: 'Trap: Floor Spikes (south button)',
          kind: 'arena',
          effect:
            'Players can still step on the closest/south floor button in Normal to trigger floor spikes, dealing damage and inflicting Bind (0x118) and 30s Stab Wound bleed (0x45D); Lamebrix only boss-casts Trap 0x1AB0 and 0x1AB1 in Normal (the 0x1AB2 boss cast is Savage-only).',
          sources: [CW, AK, FF, XIV_ACT, XIV_STS],
          covers: 'trap-floor-spikes',
        },
        {
          name: 'Trap: Ceiling Weight (Weight of the World & Impact)',
          kind: 'add',
          effect:
            'Triggering the middle floor button (Trap 0x1AB0, 2.8s cast) drops three Weight of the World spiked balls onto the button row, detonating instant 4y circle Impact AoEs (0x1AC6) that inflict 90s stacking Vulnerability Up (0xCA, max 8 stacks); stand off to the sides or between buttons.',
          sources: [CW, AK, CB_TL, CB_TR, FF, XIV_ACT, XIV_STS],
          covers: 'trap-ceiling-weight',
        },
        {
          name: 'Trap: Frost Lasers (Blizzard Arrow & Frostbite)',
          kind: 'add',
          effect:
            'Triggering the furthest/north floor button (Trap 0x1AB1, 2.8s cast) activates Blizzard Arrow turrets along the outer lanes, firing instant 50y × 4y Frostbite line AoEs (0x1AC7) down the sides and inflicting Esuna-able 15s Frostbite DoT (0x10C, CanDispel=true); stand in row with the center buttons.',
          sources: [CW, AK, CB_TL, CB_TR, FF, XIV_ACT, XIV_STS],
          covers: 'trap-frost-lasers',
        },
        {
          name: 'Gobpress R-VI intermission transition',
          kind: 'transition',
          effect:
            'Around ~105s into the fight, Lamebrix jumps off-arena (0x1AA2), becomes untargetable/invulnerable, and deploys Gobpress R-VI at the opposite end of the platform.',
          sources: [CW, AK, CB_TL, FF, XIV_ACT],
          covers: 'gobpress-steam-roller',
        },
        {
          name: 'Gobpress R-VI & Steam Roller',
          kind: 'add',
          effect:
            'Giant steamroller DPS-check add that advances down the arena during the intermission while casting 14.0s Steam Roller (0x1AC9 / 0x1ACA / 0x1AB4, 23y × 20y line AoE pushing players back toward the next button as it advances) alongside Gobsway Rumblerocks, Illuminati Hand Cannon, Critical Wrath, and Bomb Toss; destroy Gobpress R-VI before it reaches Lamebrix.',
          sources: [CW, AK, CB_TL, FF, XIV_ACT],
          lethal: true,
          covers: 'gobpress-steam-roller',
        },
        {
          name: 'Steam Roller (intermission enrage)',
          kind: 'enrage',
          effect:
            'If Gobpress R-VI is not destroyed in time (~203s in the Cactbot timeline), it gains a Damage Up buff and loops Steam Roller (0x1ACA) and Gobsway Rumblerocks to wipe the party.',
          sources: [CW, CB_TL, XIV_ACT],
          lethal: true,
          covers: 'steam-roller-enrage',
        },
        {
          name: 'Critical Wrath',
          kind: 'debuff',
          effect:
            'Setup cast (0x1A9C) placing purple spread markers (0019) on players before instant 4y circle AoEs (0x1ACD) resolve; spread apart during Gobpress R-VI and later phases so blasts do not overlap.',
          sources: [AK, CB_TL, CB_TR, XIV_ACT],
          covers: 'critical-wrath',
        },
        {
          name: 'Bomb Toss',
          kind: 'cast',
          effect:
            '5.0s cast (0x1ACE) placing an orange stack marker (003E) on a player for a 6y shared AoE; stack together to split the damage.',
          sources: [AK, CB_TL, CB_TR, XIV_ACT],
          covers: 'bomb-toss',
        },
        {
          name: 'Buzzsaw (Laceration)',
          kind: 'add',
          effect:
            'Later in the fight (signaled by "Illuminati give Lamebrix toys. Lamebrix likes funplaying with toys!"), Buzzsaw blades appear on the sides and fire 3 consecutive instant 10y × 4y Laceration line slashes (0x1AC8) across the three button lanes, dealing heavy damage and knocking around anyone hit; stand between buttons.',
          sources: [CW, AK, CB_TL, CB_TR, FF, XIV_ACT],
          covers: 'buzzsaw-laceration',
        },
        {
          name: 'Goblin of Fortune (Gobbieboom)',
          kind: 'add',
          effect:
            'Rarely seen late-fight add (~465s in Cactbot timeline, skipped by most geared roulette groups) that casts 5.0s 50y raidwide Gobbieboom (0x1AD3) if not burned down quickly.',
          sources: [CB_TL, CB_TR, XIV_ACT],
          covers: 'goblin-of-fortune',
        },
      ],
    },
  ],
  audit: {
    on: '2026-12-03',
    by: 'antigravity/subagent (session b6c35d1e-eb7f-4c11-a26e-c0dcaf1068ce)',
    method: 'subagent',
    encounters: ['lamebrix-strikebocks'],
    added: 0,
    notes:
      'All Normal-mode entries verified against CGW, Cactbot a10n, Akurosia, FF14 Online Wiki JP, and XIVAPI v2; Savage-only mechanics cleanly excluded. Clarified that south floor spikes are player-triggered in Normal (0x1AB2 boss cast is Savage-only) and Single Charge hits apply Vulnerability Up.',
  },
};
