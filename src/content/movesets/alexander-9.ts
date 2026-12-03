import type { Moveset } from '../moveset';

const CW = 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Eyes_of_the_Creator';
const AK = 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-eyes-of-the-creator.html';
const FF =
  'https://ff14wiki.info/?%E6%A9%9F%E5%B7%A5%E5%9F%8E%E3%82%A2%E3%83%AC%E3%82%AD%E3%82%B5%E3%83%B3%E3%83%80%E3%83%BC%EF%BC%9A%E5%A4%A9%E5%8B%95%E7%B7%A8';
const XIV_ACT =
  'https://v2.xivapi.com/api/sheet/Action?rows=1929,4055,6702,6703,6704,6911,6912,6914,6915,6916,6917,6918,6919,6922,6923,6924,6925,6926,6927,6928,6929,6930,6931,7173,7174,7175&fields=Name,Cast100ms,EffectRange,XAxisModifier,CastType,Unknown15';
const XIV_STAT =
  'https://v2.xivapi.com/api/sheet/Status?rows=266,350,404,443,503,931,1016,1126,1127,1128,1129,1130,1131&fields=Name,Description,CanDispel,MaxStacks';
const researchedOn = '2026-12-03';

export const alexander9Moveset: Moveset = {
  dutyId: 'alexander-9',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'Console Games Wiki — Alexander - The Eyes of the Creator',
      url: CW,
      supports:
        'Normal-mode (iLvl 230, Patch 3.4) duty flow: Faust Z opening encounter, four-quadrant Lava floor and Burns, Power Generator rules, Full-Metal Faust NW spawn and NW→NE→SW→SE lava order, Scrap, Scrap Burst, Scrapline, Scrapbomb, and Scrap Storm hard enrage.',
      accessed: researchedOn,
    },
    {
      title: 'Akurōsia — Alexander - The Eyes of the Creator combat data',
      url: AK,
      supports:
        'Normal-mode enemy/add roster (Alexandrian Glider, Faust Z, Power Generator, Vangob Scrap, Gobtank Scrap, Panzer Doll Scrap, Scrap rocks, Full-Metal Faust), action IDs, Double Scrapline (0x1B11), Scorched Earth (0x1B0B), and status durations.',
      accessed: researchedOn,
    },
    {
      title: 'FF14 Online Wiki JP — 機工城アレキサンダー：天動編 (1層：リファビッシャー)',
      url: FF,
      supports:
        'Normal-mode Refurbisher 0 mechanics: Power Generator add tether (ignoring enmity), red perimeter wall lava telegraph, Full-Metal Faust lava wipe, Scrap Burst rock LOS, and Left Arm reassembly upgrading Scrapline into full-arena Double Scrapline.',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Action sheet (Creator A9 Normal)',
      url: XIV_ACT,
      supports:
        'Exact English action spellings, cast times (5.0s Normal Scrapline vs 3.0s Savage), effect ranges, line widths, and cast types.',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Status sheet (Creator A9 Normal)',
      url: XIV_STAT,
      supports:
        'Exact status names, stack limits, and Esuna dispel flags (Esuna-able Concussion 0x10A on Scrap Burst; un-Esunable Burns 0x1F7, Transporting 0x194, Damage Down 0x3F8, Blunt Resistance Down 0x3A3, and Reassembly/Operational states).',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Gamer Escape and Final Fantasy Wiki (Fandom) returned HTTP 403 Forbidden to automated fetches; Cactbot has no Normal-mode a9n timeline/trigger file (only Savage a9s) and ffxiv.guide/hw/a9 returned HTTP 404. Console Games Wiki, Akurōsia GitHub mirror, FF14 Online Wiki JP, and XIVAPI v2 corroborated the Normal-mode encounters and confirmed Savage-only exclusions (Acid Rain 0x1C0A, Alarum/Minimum puddles, and Bomb Explosion 0x1A35).',
  encounters: [
    {
      encounterId: 'faust-z',
      entries: [
        {
          name: 'Alexandrian Glider (Glider Ram)',
          kind: 'add',
          effect:
            'Pre-boss approach trash on The Cranial Plate using melee attacks and instant 2y Glider Ram (0x789) before Faust Z.',
          sources: [AK, XIV_ACT],
          omit: 'Pre-boss approach trash before Faust Z with minor unavoidable AoE damage.',
        },
        {
          name: 'Kaltstrahl (Faust Z)',
          kind: 'cast',
          effect:
            'Instant 6y frontal cone tankbuster cleave (0x1AFF) on Faust Z; keep faced away from the party and mitigate (can be shared between both tanks).',
          sources: [CW, AK, XIV_ACT],
          covers: 'kaltstrahl',
        },
        {
          name: 'Panzerschreck (Faust Z)',
          kind: 'cast',
          effect:
            'Instant 100y unavoidable raidwide AoE (0x1B00) cast periodically by Faust Z; healers keep the party topped.',
          sources: [AK, XIV_ACT],
          covers: 'panzerschreck',
        },
      ],
    },
    {
      encounterId: 'refurbisher-0',
      entries: [
        {
          name: 'Four-quadrant arena & Lava floor (Burns)',
          kind: 'arena',
          effect:
            'Life Support is split into four quadrants (NW, NE, SW, SE); glowing red perimeter energy telegraphs which quadrant will drop into molten lava, melting dead scrap corpses inside while inflicting 15s un-Esunable Burns (0x1F7) on players caught in the lava.',
          sources: [CW, AK, FF, XIV_STAT],
          covers: 'lava-quadrants',
          lethal: true,
        },
        {
          name: 'Power Generator (Energy Discharge & Transporting)',
          kind: 'arena',
          effect:
            'Interactable batteries picked up (Transporting 0x194) and placed once next to inactive scrap corpses to pulse 6y Energy Discharge (0x1B0A) and revive them; taking any boss damage (including auto-attacks or Scrap) forces the carrier to drop the battery permanently, so the main tank must not carry.',
          sources: [CW, AK, FF, XIV_ACT, XIV_STAT],
          covers: 'power-generator',
        },
        {
          name: 'Scrap adds (Vangob Scrap, Gobtank Scrap, Panzer Doll Scrap)',
          kind: 'add',
          effect:
            'Revived machina adds that tether to the Power Generator carrier (ignoring enmity) and must be pulled onto the telegraphed upcoming lava quadrant and killed before the floor drops; Gobtank Scrap also uses Snapcannon (0xFD7/0x1B05) and 3.0s Boomcannon (0x1B06).',
          sources: [CW, AK, FF, XIV_ACT],
          covers: 'scrap-adds',
        },
        {
          name: 'Scorched Earth (living add in lava)',
          kind: 'cast',
          effect:
            'Instant 100y AoE (0x1B0B) triggered when a revived scrap add or Full-Metal Faust touches active lava while still alive, inflicting stacking Damage Down (0x3F8, up to 16 stacks, 60s) or wiping the raid if Full-Metal Faust enters lava alive.',
          sources: [CW, AK, FF, XIV_ACT, XIV_STAT],
          covers: 'scorched-earth',
          lethal: true,
        },
        {
          name: 'Stockpile',
          kind: 'cast',
          effect:
            '5.0s 50y boss cast (0x1B0C) that absorbs all un-melted scrap corpses remaining on the arena to grant Damage Up (0x1BB, up to 16 stacks) and reassemble Refurbisher 0, escalating to Double Scrapline and Scrap Storm.',
          sources: [CW, AK, FF, XIV_ACT, XIV_STAT],
          covers: 'stockpile',
          lethal: true,
        },
        {
          name: 'Arm & Hull Reassembly (Right Arm, Left Arm, Heat Shielding)',
          kind: 'debuff',
          effect:
            'Absorption progress from Stockpile triggers Right Arm Reassembly (0x1A2E/0x1B02), Left Arm Reassembly (0x1A2F/0x1B03), and Heat Shielding Reassembly (0x1A30/0x1B04), stacking up to 6 until Right Arm Operational (0x46A), Left Arm Operational (0x46B), or Main Hull Operational (0x469) completes.',
          sources: [CW, AK, XIV_ACT, XIV_STAT],
          covers: 'stockpile',
        },
        {
          name: 'Scrap',
          kind: 'cast',
          effect:
            'Instant 30y × 8y line AoE tankbuster (0x1B0D) aimed at the main tank; face Refurbisher 0 away from the party and Power Generator carriers.',
          sources: [CW, AK, XIV_ACT],
          covers: 'scrap',
        },
        {
          name: 'Scrapline',
          kind: 'cast',
          effect:
            '5.0s cast (0x1B10) firing a 30y 270-degree frontal cone AoE; all players, including tanks, move behind Refurbisher 0 into the 90-degree rear safe spot.',
          sources: [CW, AK, FF, XIV_ACT],
          covers: 'scrapline',
        },
        {
          name: 'Double Scrapline',
          kind: 'cast',
          effect:
            '5.0s cast (0x1B11) striking a full 50y arena circle (no rear safe spot) that replaces Scrapline in Normal mode if Stockpile completes Left Arm Reassembly (Left Arm Operational), wiping or lethally damaging the party.',
          sources: [AK, FF, XIV_ACT, XIV_STAT],
          covers: 'double-scrapline',
          lethal: true,
        },
        {
          name: 'Scrap Bomb',
          kind: 'cast',
          effect:
            'Stack marker on a party member resolving as a 6y shared AoE (0x1B12/0x1B13); stack together to split damage and heal/shield.',
          sources: [CW, AK, XIV_ACT],
          covers: 'scrap-bomb',
        },
        {
          name: 'Scrap Burst & Scrap boulders (Concussion)',
          kind: 'cast',
          effect:
            'Orange markers drop Scrap boulders onto the arena before Refurbisher 0 casts 3.0s Scrap Burst (0x1B0E, 50y line-of-sight AoE); hiding behind a Scrap boulder breaks line of sight to block Scrap Burst damage and Esuna-able 20s Concussion DoT (0x10A), while exposed players take heavy damage and Concussion. (Status 0x15E is 9999s boss invulnerability during Full-Metal Faust; a 15s player buff is unconfirmed.)',
          sources: [CW, AK, FF, XIV_ACT, XIV_STAT],
          covers: 'scrap-burst',
        },
        {
          name: 'Full-Metal Faust',
          kind: 'add',
          effect:
            'Mid-fight priority add spawning in the NW quadrant with proximity landing damage while Refurbisher 0 gains Vulnerability Down (0x15E, invulnerable); quadrants rapidly flood with lava in NW → NE → SW → SE order, so the off-tank pulls it to the SE quadrant to die before touching lava (instant wipe) or Stockpile.',
          sources: [CW, AK, FF, XIV_STAT],
          covers: 'full-metal-faust',
          lethal: true,
        },
        {
          name: 'Kaltstrahl (Full-Metal Faust)',
          kind: 'cast',
          effect:
            'Instant 6y frontal cone cleave (0x1C06) used by Full-Metal Faust that inflicts stacking Blunt Resistance Down (0x3A3, up to 8 stacks, 30s); off-tank faces it away from the party.',
          sources: [AK, XIV_ACT, XIV_STAT],
          covers: 'full-metal-faust',
        },
        {
          name: 'Panzer Vor (Full-Metal Faust)',
          kind: 'cast',
          effect:
            'Full-Metal Faust’s 5.0s proximity-falloff landing AoE (0x1C05, 50y) on spawning in the NW quadrant; move away from the NW corner before impact.',
          sources: [AK, XIV_ACT],
          covers: 'full-metal-faust',
        },
        {
          name: 'Panzerschreck (Full-Metal Faust)',
          kind: 'cast',
          effect:
            'Instant 100y raidwide AoE (0x1C07) cast by Full-Metal Faust during the DPS check.',
          sources: [AK, XIV_ACT],
          covers: 'full-metal-faust',
        },
        {
          name: 'Scrap Storm',
          kind: 'enrage',
          effect:
            '3.0s 50y unavoidable raidwide wipe (0x1B0F) triggered as a hard enrage if Refurbisher 0 absorbs enough scrap via Stockpile to rebuild all body components (Main Hull Operational).',
          sources: [CW, AK, XIV_ACT, XIV_STAT],
          covers: 'scrap-storm',
          lethal: true,
        },
      ],
    },
  ],
  audit: {
    on: '2026-12-03',
    by: 'antigravity/subagent (session 18c2d9a5-b98f-4796-b4fd-4d50940085fd)',
    method: 'subagent',
    encounters: ['faust-z', 'refurbisher-0'],
    added: 0,
    notes:
      'Verified against CGW, Akurosia, FF14 Online Wiki JP, and XIVAPI v2; Savage-only Acid Rain, Alarum/Minimum, Bomb Explosion, and Faust Z Magic Damage Up excluded. Fixed Scrap Burst boulder LoS wording (removed unconfirmed player 15s 0x15E claim) and Panzer Vor (0x1C05) as Full-Metal Faust NW spawn proximity drop.',
  },
};
