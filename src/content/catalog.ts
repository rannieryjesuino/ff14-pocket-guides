import type { Duty, Expansion, Roulette } from './types';

/**
 * Catalog of duties, independent of guide availability.
 *
 * Includes duties with published guides alongside catalog-only entries so
 * players can browse roulettes, track unlocks and see clearly which guides
 * exist yet. Facts are checked against the community wiki pages cited in each
 * guide and XIVAPI game data.
 */

export const expansions: { id: Expansion; name: string; short: string }[] = [
  { id: 'arr', name: 'A Realm Reborn', short: 'ARR' },
  { id: 'hw', name: 'Heavensward', short: 'HW' },
  { id: 'sb', name: 'Stormblood', short: 'SB' },
  { id: 'shb', name: 'Shadowbringers', short: 'ShB' },
  { id: 'ew', name: 'Endwalker', short: 'EW' },
  { id: 'dt', name: 'Dawntrail', short: 'DT' },
];

export const roulettes: Roulette[] = [
  { id: 'leveling', name: 'Leveling', description: 'Dungeons below the level cap.' },
  { id: 'high-level-dungeons', name: 'High-level Dungeons', description: 'Level 50, 60, 70, 80 and 90 dungeons.' },
  { id: 'main-scenario', name: 'Main Scenario', description: 'Castrum Meridianum, The Praetorium, The Porta Decumana.' },
  { id: 'trials', name: 'Trials', description: 'Normal-difficulty trials you have unlocked.' },
  { id: 'alliance-raids', name: 'Alliance Raids', description: '24-player raids.' },
  { id: 'normal-raids', name: 'Normal Raids', description: '8-player normal raid tiers.' },
];

const dungeon = (
  id: string,
  name: string,
  level: number,
  roulettes: Duty['variants'][number]['roulettes'],
  patch = '2.0',
): Duty => ({
  id,
  type: 'dungeon',
  expansion: 'arr',
  variants: [{ difficulty: 'normal', name, level, partySize: 4, patch, roulettes }],
});

export const duties: Duty[] = [
  { id: 'aac-heavyweight-m4', type: 'normal-raid', expansion: 'dt', bosses: ['Lindwurm'], variants: [{ difficulty: 'normal', name: 'AAC Heavyweight M4', shortName: 'M12N', level: 100, itemLevel: 745, partySize: 8, patch: '7.4', roulettes: ['normal-raids'] }] },
  { id: 'aac-heavyweight-m3', type: 'normal-raid', expansion: 'dt', bosses: ['The Tyrant'], variants: [{ difficulty: 'normal', name: 'AAC Heavyweight M3', shortName: 'M11N', level: 100, itemLevel: 745, partySize: 8, patch: '7.4', roulettes: ['normal-raids'] }] },
  { id: 'aac-heavyweight-m2', type: 'normal-raid', expansion: 'dt', bosses: ['The Xtremes'], variants: [{ difficulty: 'normal', name: 'AAC Heavyweight M2', shortName: 'M10N', level: 100, itemLevel: 745, partySize: 8, patch: '7.4', roulettes: ['normal-raids'] }] },
  { id: 'aac-cruiserweight-m4', type: 'normal-raid', expansion: 'dt', bosses: ['Howling Blade'], variants: [{ difficulty: 'normal', name: 'AAC Cruiserweight M4', shortName: 'M8N', level: 100, itemLevel: 715, partySize: 8, patch: '7.2', roulettes: ['normal-raids'] }] },
  { id: 'aac-heavyweight-m1', type: 'normal-raid', expansion: 'dt', bosses: ['Vamp Fatale'], variants: [{ difficulty: 'normal', name: 'AAC Heavyweight M1', shortName: 'M9N', level: 100, itemLevel: 745, partySize: 8, patch: '7.4', roulettes: ['normal-raids'] }] },
  { id: 'aac-cruiserweight-m3', type: 'normal-raid', expansion: 'dt', bosses: ['Brute Abombinator'], variants: [{ difficulty: 'normal', name: 'AAC Cruiserweight M3', shortName: 'M7N', level: 100, itemLevel: 715, partySize: 8, patch: '7.2', roulettes: ['normal-raids'] }] },
  { id: 'aac-cruiserweight-m2', type: 'normal-raid', expansion: 'dt', bosses: ['Sugar Riot'], variants: [{ difficulty: 'normal', name: 'AAC Cruiserweight M2', shortName: 'M6N', level: 100, itemLevel: 715, partySize: 8, patch: '7.2', roulettes: ['normal-raids'] }] },
  { id: 'aac-cruiserweight-m1', type: 'normal-raid', expansion: 'dt', bosses: ['Dancing Green'], variants: [{ difficulty: 'normal', name: 'AAC Cruiserweight M1', shortName: 'M5N', level: 100, itemLevel: 715, partySize: 8, patch: '7.2', roulettes: ['normal-raids'] }] },
  { id: 'aac-light-heavyweight-m4', type: 'normal-raid', expansion: 'dt', bosses: ['Wicked Thunder'], variants: [{ difficulty: 'normal', name: 'AAC Light-heavyweight M4', shortName: 'M4N', level: 100, itemLevel: 685, partySize: 8, patch: '7.01', roulettes: ['normal-raids'] }] },
  { id: 'aac-light-heavyweight-m3', type: 'normal-raid', expansion: 'dt', bosses: ['Brute Bomber'], variants: [{ difficulty: 'normal', name: 'AAC Light-heavyweight M3', shortName: 'M3N', level: 100, itemLevel: 685, partySize: 8, patch: '7.01', roulettes: ['normal-raids'] }] },
  { id: 'aac-light-heavyweight-m2', type: 'normal-raid', expansion: 'dt', bosses: ['Honey B. Lovely'], variants: [{ difficulty: 'normal', name: 'AAC Light-heavyweight M2', shortName: 'M2N', level: 100, itemLevel: 685, partySize: 8, patch: '7.01', roulettes: ['normal-raids'] }] },
  { id: 'aac-light-heavyweight-m1', type: 'normal-raid', expansion: 'dt', bosses: ['Black Cat'], variants: [{ difficulty: 'normal', name: 'AAC Light-heavyweight M1', shortName: 'M1N', level: 100, partySize: 8, patch: '7.01', roulettes: ['normal-raids'] }] },
  { id: 'the-unmaking', type: 'trial', expansion: 'dt', bosses: ['Enuo'], variants: [{ difficulty: 'normal', name: 'The Unmaking', level: 100, partySize: 8, patch: '7.5', roulettes: ['trials'] }] },
  { id: 'hell-on-rails', type: 'trial', expansion: 'dt', bosses: ['Doomtrain'], variants: [{ difficulty: 'normal', name: 'Hell on Rails', level: 100, partySize: 8, patch: '7.4', roulettes: ['trials'] }] },
  { id: 'the-interphos', type: 'trial', expansion: 'dt', bosses: ['Queen Eternal'], variants: [{ difficulty: 'normal', name: 'The Interphos', level: 100, itemLevel: 670, partySize: 8, patch: '7.0', roulettes: ['trials'] }] },
  { id: 'worqor-lar-dor', type: 'trial', expansion: 'dt', bosses: ['Valigarmanda'], variants: [{ difficulty: 'normal', name: 'Worqor Lar Dor', level: 93, partySize: 8, patch: '7.0', roulettes: ['trials'] }] },
  { id: 'everkeep', type: 'trial', expansion: 'dt', bosses: ['Zoraal Ja'], variants: [{ difficulty: 'normal', name: 'Everkeep', level: 99, itemLevel: 680, partySize: 8, patch: '7.0', roulettes: ['trials'] }] },
  {
    id: 'jeuno-the-first-walk',
    type: 'alliance-raid',
    expansion: 'dt',
    bosses: [
      'Despot',
      'Prishe of the Distant Chains',
      'Fafnir the Forgotten',
      'Ark Angel MR',
      'Ark Angel EV',
      'Ark Angel HM',
      'Ark Angel GK',
      'Ark Angel TT',
      'Shadow Lord',
    ],
    variants: [
      {
        difficulty: 'normal',
        name: 'Jeuno: The First Walk',
        level: 100,
        itemLevel: 695,
        partySize: 24,
        patch: '7.1',
        roulettes: ['alliance-raids'],
      },
    ],
  },
  {
    id: 'san-doria-the-second-walk',
    type: 'alliance-raid',
    expansion: 'dt',
    bosses: ['Faithbound Kirin', 'Ultima, the Feared', 'Omega, the One', "Kam'lanaut", "Legacy of the Zilart: Eald'narche"],
    variants: [
      {
        difficulty: 'normal',
        name: "San d'Oria: The Second Walk",
        level: 100,
        itemLevel: 725,
        partySize: 24,
        patch: '7.3',
        roulettes: ['alliance-raids'],
      },
    ],
  },
  {
    id: 'windurst-the-third-walk',
    type: 'alliance-raid',
    expansion: 'dt',
    bosses: [
      'Shantotto the Demon',
      'Medusa Swarmsinger',
      'Alexander Resurrected',
      "Aw'aern",
      'Promathia',
      'Shinryu Paradox',
      'Hollow King',
    ],
    variants: [
      {
        difficulty: 'normal',
        name: 'Windurst: The Third Walk',
        level: 100,
        itemLevel: 755,
        partySize: 24,
        patch: '7.5',
        roulettes: ['alliance-raids'],
      },
    ],
  },
  // Dawntrail Trials (verified Normal variants)
  { id: 'recollection', type: 'trial', expansion: 'dt', bosses: ['Zelenia'], variants: [{ difficulty: 'normal', name: 'Recollection', level: 100, itemLevel: 715, partySize: 8, patch: '7.2', roulettes: ['trials'] }] },
  { id: 'the-ageless-necropolis', type: 'trial', expansion: 'dt', bosses: ['Necron'], variants: [{ difficulty: 'normal', name: 'The Ageless Necropolis', level: 100, itemLevel: 725, partySize: 8, patch: '7.3', roulettes: ['trials'] }] },
  {
    id: 'the-windward-wilds',
    type: 'trial',
    expansion: 'dt',
    bosses: ['Guardian Arkveld'],
    variants: [
      {
        difficulty: 'normal',
        name: 'The Windward Wilds',
        level: 100,
        itemLevel: 725,
        partySize: 8,
        patch: '7.35',
        roulettes: ['trials'],
      },
    ],
  },
  // ── A Realm Reborn dungeons (Leveling) ──
  dungeon('sastasha', 'Sastasha', 15, ['leveling']),
  dungeon('tam-tara-deepcroft', 'The Tam-Tara Deepcroft', 16, ['leveling']),
  dungeon('copperbell-mines', 'Copperbell Mines', 17, ['leveling']),
  dungeon('halatali', 'Halatali', 20, ['leveling']),
  dungeon('toto-rak', 'The Thousand Maws of Toto-Rak', 24, ['leveling']),
  dungeon('haukke-manor', 'Haukke Manor', 28, ['leveling']),
  dungeon('brayflox', "Brayflox's Longstop", 32, ['leveling']),
  dungeon('qarn', 'The Sunken Temple of Qarn', 35, ['leveling']),
  dungeon('cutters-cry', "Cutter's Cry", 38, ['leveling']),
  dungeon('stone-vigil', 'The Stone Vigil', 41, ['leveling']),
  dungeon('dzemael-darkhold', 'Dzemael Darkhold', 44, ['leveling']),
  {
    id: 'aurum-vale',
    type: 'dungeon',
    expansion: 'arr',
    variants: [
      { difficulty: 'normal', name: 'The Aurum Vale', level: 47, partySize: 4, patch: '2.0', roulettes: ['leveling'] },
    ],
  },
  // ── Level 50 dungeons ──
  dungeon('wanderers-palace', "The Wanderer's Palace", 50, ['high-level-dungeons']),
  dungeon('amdapor-keep', 'Amdapor Keep', 50, ['high-level-dungeons']),
  dungeon('castrum-meridianum', 'Castrum Meridianum', 50, ['main-scenario']),
  dungeon('praetorium', 'The Praetorium', 50, ['main-scenario']),

  // ── Trials ──
  ...(
    [
      ['bowl-of-embers', 'The Bowl of Embers', 20, 49],
      ['navel', 'The Navel', 34, 57],
      ['howling-eye', 'The Howling Eye', 44, 52],
    ] as const
  ).map(
    ([id, name, level, hardItemLevel]): Duty => ({
      id,
      type: 'trial',
      expansion: 'arr',
      variants: [
        { difficulty: 'normal', name, level, partySize: 4, patch: '2.0', roulettes: ['leveling'] },
        { difficulty: 'hard', name: `${name} (Hard)`, level: 50, itemLevel: hardItemLevel, partySize: 8, patch: '2.0', roulettes: ['trials'] },
      ],
    }),
  ),
  {
    id: 'porta-decumana',
    type: 'trial',
    expansion: 'arr',
    variants: [
      { difficulty: 'normal', name: 'The Porta Decumana', level: 50, partySize: 8, patch: '2.0', roulettes: ['main-scenario'] },
    ],
  },
  {
    id: 'thornmarch',
    type: 'trial',
    expansion: 'arr',
    bosses: ['Good King Moggle Mog XII'],
    variants: [
      { difficulty: 'hard', name: 'Thornmarch (Hard)', level: 50, itemLevel: 54, partySize: 8, patch: '2.1', roulettes: ['trials'] },
    ],
  },
  {
    id: 'chimera',
    type: 'trial',
    expansion: 'arr',
    bosses: ['Dhorme Chimera'],
    variants: [
      { difficulty: 'normal', name: 'A Relic Reborn: The Chimera', level: 50, itemLevel: 52, partySize: 8, patch: '2.16', roulettes: ['trials'] },
    ],
  },
  ...(
    [
      ["hydra", "A Relic Reborn: The Hydra", "Hydra", "normal", 52, "2.16"],
      ["whorleater", "The Whorleater (Hard)", "Leviathan", "hard", 60, "2.2"],
      ["battle-on-the-big-bridge", "Battle on the Big Bridge", "Gilgamesh", "normal", 50, "2.2"],
      ["striking-tree", "The Striking Tree (Hard)", "Ramuh", "hard", 65, "2.3"],
      ["akh-afah-amphitheatre", "The Akh Afah Amphitheatre (Hard)", "Shiva", "hard", 80, "2.4"],
      ["dragons-neck", "The Dragon's Neck", "Ultros & Typhon", "normal", 80, "2.4"],
      ["chrysalis", "The Chrysalis", "Nabriales", "normal", 90, "2.5"],
      ["battle-in-the-big-keep", "Battle in the Big Keep", "Gilgamesh & Enkidu", "normal", 90, "2.5"],
    ] as const
  ).map(([id, name, boss, difficulty, itemLevel, patch]): Duty => ({
    id,
    type: 'trial',
    expansion: 'arr',
    bosses: [boss],
    variants: [{ difficulty, name, level: 50, itemLevel, partySize: 8, patch, roulettes: ['trials'] }],
  })),
  ...(
    [
      ['thok-ast-thok', 'Thok ast Thok (Hard)', 'Ravana', 'hard', 53, undefined, '3.0'],
      ['limitless-blue', 'The Limitless Blue (Hard)', 'Bismarck', 'hard', 57, undefined, '3.0'],
      ['singularity-reactor', 'The Singularity Reactor', 'King Thordan', 'normal', 60, 142, '3.0'],
      ['containment-bay-s1t7', 'Containment Bay S1T7', 'Sephirot', 'normal', 60, 190, '3.2'],
      ['final-steps-of-faith', 'The Final Steps of Faith', 'Nidhogg', 'normal', 60, 205, '3.3'],
      ['containment-bay-p1t6', 'Containment Bay P1T6', 'Sophia', 'normal', 60, 220, '3.4'],
      ['containment-bay-z1t9', 'Containment Bay Z1T9', 'Zurvan', 'normal', 60, 235, '3.5'],
    ] as const
  ).map(([id, name, boss, difficulty, level, itemLevel, patch]): Duty => ({
    id,
    type: 'trial',
    expansion: 'hw',
    bosses: [boss],
    variants: [{ difficulty, name, level, itemLevel, partySize: 8, patch, roulettes: ['trials'] }],
  })),
  {
    id: 'royal-menagerie', type: 'trial', expansion: 'sb', bosses: ['Shinryu'],
    variants: [{ difficulty: 'normal', name: 'The Royal Menagerie', level: 70, itemLevel: 280, partySize: 8, patch: '4.0', roulettes: ['trials'] }],
  },
  {
    id: 'pool-of-tribute', type: 'trial', expansion: 'sb', bosses: ['Susano'],
    variants: [{ difficulty: 'normal', name: 'The Pool of Tribute', level: 63, partySize: 8, patch: '4.0', roulettes: ['trials'] }],
  },
  {
    id: 'emanation',
    type: 'trial',
    expansion: 'sb',
    bosses: ['Lakshmi'],
    variants: [
      { difficulty: 'normal', name: 'Emanation', level: 67, partySize: 8, patch: '4.0', roulettes: ['trials'] },
    ],
  },
  {
    id: 'jade-stoa',
    type: 'trial',
    expansion: 'sb',
    bosses: ['Byakko'],
    variants: [
      { difficulty: 'normal', name: 'The Jade Stoa', level: 70, itemLevel: 325, partySize: 8, patch: '4.2', roulettes: ['trials'] },
    ],
  },
  {
    id: 'wreath-of-snakes',
    type: 'trial',
    expansion: 'sb',
    bosses: ['Seiryu'],
    variants: [
      { difficulty: 'normal', name: 'The Wreath of Snakes', level: 70, partySize: 8, patch: '4.5', roulettes: ['trials'] },
    ],
  },
  {
    id: 'hells-kier',
    type: 'trial',
    expansion: 'sb',
    bosses: ['Suzaku'],
    variants: [
      { difficulty: 'normal', name: "Hells' Kier", level: 70, partySize: 8, patch: '4.4', roulettes: ['trials'] },
    ],
  },
  {
    id: 'castrum-fluminis',
    type: 'trial',
    expansion: 'sb',
    bosses: ['Tsukuyomi'],
    variants: [
      { difficulty: 'normal', name: 'Castrum Fluminis', level: 70, itemLevel: 335, partySize: 8, patch: '4.3', roulettes: ['trials'] },
    ],
  },
  {
    id: 'great-hunt',
    type: 'trial',
    expansion: 'sb',
    bosses: ['Rathalos'],
    variants: [
      { difficulty: 'normal', name: 'The Great Hunt', level: 70, itemLevel: 320, partySize: 8, patch: '4.36', roulettes: ['trials'] },
    ],
  },
  {
    id: 'kugane-ohashi',
    type: 'trial',
    expansion: 'sb',
    bosses: ['Yojimbo'],
    variants: [
      {
        difficulty: 'normal',
        name: 'Kugane Ohashi',
        level: 70,
        itemLevel: 365,
        partySize: 8,
        patch: '4.56',
        roulettes: ['trials'],
      },
    ],
  },
  {
    id: 'seat-of-sacrifice', type: 'trial', expansion: 'shb', bosses: ['Warrior of Light'],
    variants: [{ difficulty: 'normal', name: 'The Seat of Sacrifice', level: 80, itemLevel: 465, partySize: 8, patch: '5.3', roulettes: ['trials'] }],
  },
  {
    id: 'dancing-plague',
    type: 'trial',
    expansion: 'shb',
    variants: [
      { difficulty: 'normal', name: 'The Dancing Plague', level: 73, partySize: 8, patch: '5.0', roulettes: ['trials'] },
      {
        difficulty: 'extreme',
        name: 'The Dancing Plague (Extreme)',
        shortName: 'Titania EX',
        level: 80,
        itemLevel: 430,
        partySize: 8,
        patch: '5.0',
        roulettes: [],
      },
    ],
  },
  {
    id: 'crown-of-the-immaculate',
    type: 'trial',
    expansion: 'shb',
    variants: [
      { difficulty: 'normal', name: 'The Crown of the Immaculate', level: 79, partySize: 8, patch: '5.0', roulettes: ['trials'] },
    ],
  },
  {
    id: 'dying-gasp',
    type: 'trial',
    expansion: 'shb',
    variants: [{ difficulty: 'normal', name: 'The Dying Gasp', level: 80, partySize: 8, patch: '5.0', roulettes: ['trials'] }],
  },
  {
    id: 'cinder-drift',
    type: 'trial',
    expansion: 'shb',
    bosses: ['Ruby Weapon'],
    variants: [
      {
        difficulty: 'normal',
        name: 'Cinder Drift',
        level: 80,
        itemLevel: 455,
        partySize: 8,
        patch: '5.2',
        roulettes: ['trials'],
      },
    ],
  },
  {
    id: 'cloud-deck',
    type: 'trial',
    expansion: 'shb',
    bosses: ['Diamond Weapon'],
    variants: [
      {
        difficulty: 'normal',
        name: 'The Cloud Deck',
        level: 80,
        itemLevel: 495,
        partySize: 8,
        patch: '5.5',
        roulettes: ['trials'],
      },
    ],
  },
  {
    id: 'castrum-marinum',
    type: 'trial',
    expansion: 'shb',
    bosses: ['The Emerald Weapon'],
    variants: [
      {
        difficulty: 'normal',
        name: 'Castrum Marinum',
        level: 80,
        itemLevel: 485,
        partySize: 8,
        patch: '5.4',
        roulettes: ['trials'],
      },
    ],
  },
  {
    id: 'the-dark-inside',
    type: 'trial',
    expansion: 'ew',
    bosses: ['Zodiark'],
    variants: [
      {
        difficulty: 'normal',
        name: 'The Dark Inside',
        level: 83,
        partySize: 8,
        patch: '6.0',
        roulettes: ['trials'],
      },
    ],
  },
  {
    id: 'the-mothercrystal',
    type: 'trial',
    expansion: 'ew',
    bosses: ['Hydaelyn'],
    variants: [
      {
        difficulty: 'normal',
        name: 'The Mothercrystal',
        level: 89,
        partySize: 8,
        patch: '6.0',
        roulettes: ['trials'],
      },
    ],
  },
  {
    id: 'the-final-day',
    type: 'trial',
    expansion: 'ew',
    bosses: ['The Endsinger'],
    variants: [
      {
        difficulty: 'normal',
        name: 'The Final Day',
        level: 90,
        itemLevel: 540,
        partySize: 8,
        patch: '6.0',
        roulettes: ['trials'],
      },
    ],
  },

  // ── Alliance raids ──
  {
    id: 'labyrinth-of-the-ancients',
    type: 'alliance-raid',
    expansion: 'arr',
    variants: [
      { difficulty: 'normal', name: 'The Labyrinth of the Ancients', shortName: 'LotA', level: 50, itemLevel: 50, partySize: 24, patch: '2.1', roulettes: ['alliance-raids'] },
    ],
  },
  {
    id: 'syrcus-tower',
    type: 'alliance-raid',
    expansion: 'arr',
    variants: [
      { difficulty: 'normal', name: 'Syrcus Tower', shortName: 'ST', level: 50, itemLevel: 70, partySize: 24, patch: '2.3', roulettes: ['alliance-raids'] },
    ],
  },
  {
    id: 'world-of-darkness',
    type: 'alliance-raid',
    expansion: 'arr',
    variants: [
      {
        difficulty: 'normal',
        name: 'The World of Darkness',
        shortName: 'WoD',
        level: 50,
        itemLevel: 90,
        partySize: 24,
        patch: '2.5',
        roulettes: ['alliance-raids'],
      },
    ],
  },
  {
    id: 'void-ark',
    type: 'alliance-raid',
    expansion: 'hw',
    variants: [
      {
        difficulty: 'normal',
        name: 'The Void Ark',
        shortName: 'VA',
        level: 60,
        itemLevel: 175,
        partySize: 24,
        patch: '3.1',
        roulettes: ['alliance-raids'],
      },
    ],
  },
  {
    id: 'weeping-city',
    type: 'alliance-raid',
    expansion: 'hw',
    variants: [
      {
        difficulty: 'normal',
        name: 'The Weeping City of Mhach',
        shortName: 'WC',
        level: 60,
        itemLevel: 205,
        partySize: 24,
        patch: '3.3',
        roulettes: ['alliance-raids'],
      },
    ],
  },
  {
    id: 'dun-scaith',
    type: 'alliance-raid',
    expansion: 'hw',
    variants: [
      { difficulty: 'normal', name: 'Dun Scaith', level: 60, itemLevel: 235, partySize: 24, patch: '3.5', roulettes: ['alliance-raids'] },
    ],
  },
  {
    id: 'royal-city-of-rabanastre',
    type: 'alliance-raid',
    expansion: 'sb',
    variants: [
      {
        difficulty: 'normal',
        name: 'The Royal City of Rabanastre',
        shortName: 'Rabanastre',
        level: 70,
        itemLevel: 305,
        partySize: 24,
        patch: '4.1',
        roulettes: ['alliance-raids'],
      },
    ],
  },

  {
    id: 'ridorana-lighthouse',
    type: 'alliance-raid',
    expansion: 'sb',
    variants: [
      {
        difficulty: 'normal',
        name: 'The Ridorana Lighthouse',
        shortName: 'Ridorana',
        level: 70,
        itemLevel: 335,
        partySize: 24,
        patch: '4.3',
        roulettes: ['alliance-raids'],
      },
    ],
  },

  {
    id: 'orbonne-monastery',
    type: 'alliance-raid',
    expansion: 'sb',
    variants: [
      {
        difficulty: 'normal',
        name: 'The Orbonne Monastery',
        shortName: 'Orbonne',
        level: 70,
        itemLevel: 365,
        partySize: 24,
        patch: '4.5',
        roulettes: ['alliance-raids'],
      },
    ],
  },
  {
    id: 'the-copied-factory',
    type: 'alliance-raid',
    expansion: 'shb',
    bosses: ['Serial-jointed Command Model', 'Hobbes', 'Engels', '9S-operated Walking Fortress'],
    variants: [
      {
        difficulty: 'normal',
        name: 'The Copied Factory',
        shortName: 'CF',
        level: 80,
        itemLevel: 435,
        partySize: 24,
        patch: '5.1',
        roulettes: ['alliance-raids'],
      },
    ],
  },

  {
    id: 'the-puppets-bunker',
    type: 'alliance-raid',
    expansion: 'shb',
    bosses: [
      '813P-operated Aegis Unit',
      'Light Artillery Units',
      '724P-operated Superior Flight Unit (A-lpha)',
      '767P-operated Superior Flight Unit (B-eta)',
      '772P-operated Superior Flight Unit (C-hi)',
      '905P-operated Heavy Artillery Unit',
      'The Compound',
      'Compound 2P',
    ],
    variants: [
      {
        difficulty: 'normal',
        name: "The Puppets' Bunker",
        shortName: 'Puppets Bunker',
        level: 80,
        itemLevel: 465,
        partySize: 24,
        patch: '5.3',
        roulettes: ['alliance-raids'],
      },
    ],
  },

  {
    id: 'the-tower-at-paradigms-breach',
    type: 'alliance-raid',
    expansion: 'shb',
    variants: [
      {
        difficulty: 'normal',
        name: "The Tower at Paradigm's Breach",
        shortName: "Paradigm's Breach",
        level: 80,
        itemLevel: 495,
        partySize: 24,
        patch: '5.5',
        roulettes: ['alliance-raids'],
      },
    ],
  },
  {
    id: 'aglaia',
    type: 'alliance-raid',
    expansion: 'ew',
    bosses: ['Byregot', "Rhalgr's Emissary", 'Rhalgr', 'Lion of Aglaia', 'Lioness of Aglaia', 'Azeyma', "Nald'thal"],
    variants: [
      {
        difficulty: 'normal',
        name: 'Aglaia',
        level: 90,
        itemLevel: 565,
        partySize: 24,
        patch: '6.1',
        roulettes: ['alliance-raids'],
      },
    ],
  },

  {
    id: 'euphrosyne',
    type: 'alliance-raid',
    expansion: 'ew',
    bosses: ['Nophica', 'Althyk', 'Nymeia', 'Halone', 'Menphina'],
    variants: [
      {
        difficulty: 'normal',
        name: 'Euphrosyne',
        level: 90,
        itemLevel: 595,
        partySize: 24,
        patch: '6.3',
        roulettes: ['alliance-raids'],
      },
    ],
  },

  {
    id: 'thaleia',
    type: 'alliance-raid',
    expansion: 'ew',
    bosses: ['Thaliak', 'Llymlaen', 'Oschon', 'Eulogia'],
    variants: [
      {
        difficulty: 'normal',
        name: 'Thaleia',
        level: 90,
        itemLevel: 625,
        partySize: 24,
        patch: '6.5',
        roulettes: ['alliance-raids'],
      },
    ],
  },

  // ── Normal raids (Alexander: Gordias) ──
  {
    id: 'alexander-1',
    type: 'normal-raid',
    expansion: 'hw',
    bosses: ['Faust', 'Oppressor', 'Oppressor 0.5'],
    variants: [
      {
        difficulty: 'normal',
        name: 'Alexander - The Fist of the Father',
        shortName: 'A1N',
        level: 60,
        itemLevel: 170,
        partySize: 8,
        patch: '3.01',
        roulettes: ['normal-raids'],
      },
    ],
  },
  {
    id: 'alexander-2',
    type: 'normal-raid',
    expansion: 'hw',
    bosses: ['Hangar 12 Gauntlet', 'Magitek Gobwidow G-IX', 'Jagd Doll'],
    variants: [
      {
        difficulty: 'normal',
        name: 'Alexander - The Cuff of the Father',
        shortName: 'A2N',
        level: 60,
        itemLevel: 170,
        partySize: 8,
        patch: '3.01',
        roulettes: ['normal-raids'],
      },
    ],
  },
  {
    id: 'alexander-3',
    type: 'normal-raid',
    expansion: 'hw',
    bosses: ['Living Liquid', 'Liquid Limb'],
    variants: [
      {
        difficulty: 'normal',
        name: 'Alexander - The Arm of the Father',
        shortName: 'A3N',
        level: 60,
        itemLevel: 170,
        partySize: 8,
        patch: '3.01',
        roulettes: ['normal-raids'],
      },
    ],
  },
  {
    id: 'alexander-4',
    type: 'normal-raid',
    expansion: 'hw',
    bosses: ['The Manipulator'],
    variants: [
      {
        difficulty: 'normal',
        name: 'Alexander - The Burden of the Father',
        shortName: 'A4N',
        level: 60,
        itemLevel: 170,
        partySize: 8,
        patch: '3.01',
        roulettes: ['normal-raids'],
      },
    ],
  },

  // ── Normal raids (Alexander: Midas) ──
  {
    id: 'alexander-5',
    type: 'normal-raid',
    expansion: 'hw',
    bosses: ['Faust', 'Hummelfaust', 'Ratfinx Twinkledinks'],
    variants: [
      {
        difficulty: 'normal',
        name: 'Alexander - The Fist of the Son',
        shortName: 'A5N',
        level: 60,
        itemLevel: 200,
        partySize: 8,
        patch: '3.2',
        roulettes: ['normal-raids'],
      },
    ],
  },
  {
    id: 'alexander-6',
    type: 'normal-raid',
    expansion: 'hw',
    bosses: ['Blaster', 'Brawler', 'Swindler', 'Vortexer'],
    variants: [
      {
        difficulty: 'normal',
        name: 'Alexander - The Cuff of the Son',
        shortName: 'A6N',
        level: 60,
        itemLevel: 200,
        partySize: 8,
        patch: '3.2',
        roulettes: ['normal-raids'],
      },
    ],
  },
  {
    id: 'alexander-7',
    type: 'normal-raid',
    expansion: 'hw',
    bosses: ['Quickthinx Allthoughts'],
    variants: [
      {
        difficulty: 'normal',
        name: 'Alexander - The Arm of the Son',
        shortName: 'A7N',
        level: 60,
        itemLevel: 200,
        partySize: 8,
        patch: '3.2',
        roulettes: ['normal-raids'],
      },
    ],
  },
  {
    id: 'alexander-8',
    type: 'normal-raid',
    expansion: 'hw',
    bosses: ['Onslaughter', 'Brawler', 'Vortexer', 'Swindler', 'Blaster', 'Brute Justice'],
    variants: [
      {
        difficulty: 'normal',
        name: 'Alexander - The Burden of the Son',
        shortName: 'A8N',
        level: 60,
        itemLevel: 200,
        partySize: 8,
        patch: '3.2',
        roulettes: ['normal-raids'],
      },
    ],
  },

  // ── Normal raids (Alexander: The Creator) ──
  {
    id: 'alexander-9',
    type: 'normal-raid',
    expansion: 'hw',
    bosses: ['Faust Z', 'Refurbisher 0', 'Full-Metal Faust'],
    variants: [
      {
        difficulty: 'normal',
        name: 'Alexander - The Eyes of the Creator',
        shortName: 'A9N',
        level: 60,
        itemLevel: 230,
        partySize: 8,
        patch: '3.4',
        roulettes: ['normal-raids'],
      },
    ],
  },
  {
    id: 'alexander-10',
    type: 'normal-raid',
    expansion: 'hw',
    bosses: ['Lamebrix Strikebocks'],
    variants: [
      {
        difficulty: 'normal',
        name: 'Alexander - The Breath of the Creator',
        shortName: 'A10N',
        level: 60,
        itemLevel: 230,
        partySize: 8,
        patch: '3.4',
        roulettes: ['normal-raids'],
      },
    ],
  },
  {
    id: 'alexander-11',
    type: 'normal-raid',
    expansion: 'hw',
    bosses: ['Cruise Chaser'],
    variants: [
      {
        difficulty: 'normal',
        name: 'Alexander - The Heart of the Creator',
        shortName: 'A11N',
        level: 60,
        itemLevel: 230,
        partySize: 8,
        patch: '3.4',
        roulettes: ['normal-raids'],
      },
    ],
  },
  {
    id: 'alexander-12',
    type: 'normal-raid',
    expansion: 'hw',
    bosses: ['Alexander Prime'],
    variants: [
      {
        difficulty: 'normal',
        name: 'Alexander - The Soul of the Creator',
        shortName: 'A12N',
        level: 60,
        itemLevel: 230,
        partySize: 8,
        patch: '3.4',
        roulettes: ['normal-raids'],
      },
    ],
  },

  { id: 'deltascape-v1', type: 'normal-raid', expansion: 'sb', bosses: ['Alte Roite'], variants: [{ difficulty: 'normal', name: 'Deltascape V1.0', shortName: 'O1N', level: 70, itemLevel: 295, partySize: 8, patch: '4.01', roulettes: ['normal-raids'] }] },
  { id: 'deltascape-v2', type: 'normal-raid', expansion: 'sb', bosses: ['Catastrophe'], variants: [{ difficulty: 'normal', name: 'Deltascape V2.0', shortName: 'O2N', level: 70, itemLevel: 295, partySize: 8, patch: '4.01', roulettes: ['normal-raids'] }] },
  { id: 'deltascape-v4', type: 'normal-raid', expansion: 'sb', bosses: ['Exdeath'], variants: [{ difficulty: 'normal', name: 'Deltascape V4.0', shortName: 'O4N', level: 70, itemLevel: 295, partySize: 8, patch: '4.01', roulettes: ['normal-raids'] }] },
  { id: 'sigmascape-v1', type: 'normal-raid', expansion: 'sb', bosses: ['Phantom Train'], variants: [{ difficulty: 'normal', name: 'Sigmascape V1.0', shortName: 'O5N', level: 70, itemLevel: 325, partySize: 8, patch: '4.2', roulettes: ['normal-raids'] }] },
  { id: 'sigmascape-v2', type: 'normal-raid', expansion: 'sb', bosses: ['Chadarnook'], variants: [{ difficulty: 'normal', name: 'Sigmascape V2.0', shortName: 'O6N', level: 70, itemLevel: 325, partySize: 8, patch: '4.2', roulettes: ['normal-raids'] }] },
  { id: 'sigmascape-v3', type: 'normal-raid', expansion: 'sb', bosses: ['Guardian'], variants: [{ difficulty: 'normal', name: 'Sigmascape V3.0', shortName: 'O7N', level: 70, itemLevel: 325, partySize: 8, patch: '4.2', roulettes: ['normal-raids'] }] },
  { id: 'sigmascape-v4', type: 'normal-raid', expansion: 'sb', bosses: ['Kefka'], variants: [{ difficulty: 'normal', name: 'Sigmascape V4.0', shortName: 'O8N', level: 70, itemLevel: 325, partySize: 8, patch: '4.2', roulettes: ['normal-raids'] }] },
  { id: 'alphascape-v2', type: 'normal-raid', expansion: 'sb', bosses: ["Midgardsormr"], variants: [{ difficulty: 'normal', name: 'Alphascape V2.0', shortName: 'O10N', level: 70, itemLevel: 355, partySize: 8, patch: '4.4', roulettes: ['normal-raids'] }] },
  { id: 'alphascape-v3', type: 'normal-raid', expansion: 'sb', bosses: ["Omega"], variants: [{ difficulty: 'normal', name: 'Alphascape V3.0', shortName: 'O11N', level: 70, itemLevel: 355, partySize: 8, patch: '4.4', roulettes: ['normal-raids'] }] },
  { id: 'alphascape-v4', type: 'normal-raid', expansion: 'sb', bosses: ["Omega-M & Omega-F"], variants: [{ difficulty: 'normal', name: 'Alphascape V4.0', shortName: 'O12N', level: 70, itemLevel: 355, partySize: 8, patch: '4.4', roulettes: ['normal-raids'] }] },
  { id: 'alphascape-v1', type: 'normal-raid', expansion: 'sb', bosses: ['Chaos'], variants: [{ difficulty: 'normal', name: 'Alphascape V1.0', shortName: 'O9N', level: 70, itemLevel: 355, partySize: 8, patch: '4.4', roulettes: ['normal-raids'] }] },
  { id: 'deltascape-v3', type: 'normal-raid', expansion: 'sb', bosses: ['Halicarnassus'], variants: [{ difficulty: 'normal', name: 'Deltascape V3.0', shortName: 'O3N', level: 70, itemLevel: 295, partySize: 8, patch: '4.01', roulettes: ['normal-raids'] }] },

  // ── Normal raids (Eden's Gate) ──
  {
    id: 'edens-gate-resurrection',
    type: 'normal-raid',
    expansion: 'shb',
    bosses: ['Eden Prime'],
    variants: [
      {
        difficulty: 'normal',
        name: "Eden's Gate: Resurrection",
        shortName: 'E1N',
        level: 80,
        itemLevel: 425,
        partySize: 8,
        patch: '5.01',
        roulettes: ['normal-raids'],
      },
    ],
  },

  // ── Normal raids (Eden's Gate) ──
  {
    id: 'edens-gate-descent',
    type: 'normal-raid',
    expansion: 'shb',
    bosses: ['Voidwalker'],
    variants: [
      {
        difficulty: 'normal',
        name: "Eden's Gate: Descent",
        shortName: 'E2N',
        level: 80,
        itemLevel: 425,
        partySize: 8,
        patch: '5.01',
        roulettes: ['normal-raids'],
      },
    ],
  },

  // ── Normal raids (Eden's Gate) ──
  {
    id: 'edens-gate-inundation',
    type: 'normal-raid',
    expansion: 'shb',
    bosses: ['Leviathan'],
    variants: [
      {
        difficulty: 'normal',
        name: "Eden's Gate: Inundation",
        shortName: 'E3N',
        level: 80,
        itemLevel: 425,
        partySize: 8,
        patch: '5.01',
        roulettes: ['normal-raids'],
      },
    ],
  },

  { id: 'edens-gate-sepulture', type: 'normal-raid', expansion: 'shb', bosses: ['Titan'], variants: [{ difficulty: 'normal', name: "Eden's Gate: Sepulture", shortName: 'E4N', level: 80, itemLevel: 425, partySize: 8, patch: '5.01', roulettes: ['normal-raids'] }] },

  { id: 'edens-verse-fulmination', type: 'normal-raid', expansion: 'shb', bosses: ['Ramuh'], variants: [{ difficulty: 'normal', name: "Eden's Verse: Fulmination", shortName: 'E5N', level: 80, itemLevel: 455, partySize: 8, patch: '5.2', roulettes: ['normal-raids'] }] },

  { id: 'edens-verse-furor', type: 'normal-raid', expansion: 'shb', bosses: ['Garuda', 'Ifrit', 'Raktapaksa'], variants: [{ difficulty: 'normal', name: "Eden's Verse: Furor", shortName: 'E6N', level: 80, itemLevel: 455, partySize: 8, patch: '5.2', roulettes: ['normal-raids'] }] },

  // ── Normal raids (Eden's Verse) ──
  {
    id: 'edens-verse-iconoclasm',
    type: 'normal-raid',
    expansion: 'shb',
    bosses: ['Idol of Darkness'],
    variants: [
      {
        difficulty: 'normal',
        name: "Eden's Verse: Iconoclasm",
        shortName: 'E7N',
        level: 80,
        itemLevel: 455,
        partySize: 8,
        patch: '5.2',
        roulettes: ['normal-raids'],
      },
    ],
  },

  // ── Normal raids (Eden's Verse) ──
  {
    id: 'edens-verse-refulgence',
    type: 'normal-raid',
    expansion: 'shb',
    bosses: ['Shiva'],
    variants: [
      {
        difficulty: 'normal',
        name: "Eden's Verse: Refulgence",
        shortName: 'E8N',
        level: 80,
        itemLevel: 455,
        partySize: 8,
        patch: '5.2',
        roulettes: ['normal-raids'],
      },
    ],
  },

  // ── Normal raids (Eden's Promise) ──
  {
    id: 'edens-promise-umbra',
    type: 'normal-raid',
    expansion: 'shb',
    bosses: ['Cloud of Darkness'],
    variants: [
      {
        difficulty: 'normal',
        name: "Eden's Promise: Umbra",
        shortName: 'E9N',
        level: 80,
        itemLevel: 485,
        partySize: 8,
        patch: '5.4',
        roulettes: ['normal-raids'],
      },
    ],
  },

  { id: 'edens-promise-litany', type: 'normal-raid', expansion: 'shb', bosses: ['Shadowkeeper'], variants: [{ difficulty: 'normal', name: "Eden's Promise: Litany", shortName: 'E10N', level: 80, itemLevel: 485, partySize: 8, patch: '5.4', roulettes: ['normal-raids'] }] },

  { id: 'edens-promise-anamorphosis', type: 'normal-raid', expansion: 'shb', bosses: ['Fatebreaker'], variants: [{ difficulty: 'normal', name: "Eden's Promise: Anamorphosis", shortName: 'E11N', level: 80, itemLevel: 485, partySize: 8, patch: '5.4', roulettes: ['normal-raids'] }] },

  { id: 'edens-promise-eternity', type: 'normal-raid', expansion: 'shb', bosses: ["Eden's Promise"], variants: [{ difficulty: 'normal', name: "Eden's Promise: Eternity", shortName: 'E12N', level: 80, itemLevel: 485, partySize: 8, patch: '5.4', roulettes: ['normal-raids'] }] },

  { id: 'storms-crown', type: 'trial', expansion: 'ew', bosses: ['Barbariccia'], variants: [{ difficulty: 'normal', name: "Storm's Crown", level: 90, partySize: 8, patch: '6.2', roulettes: ['trials'] }] },

  { id: 'mount-ordeals', type: 'trial', expansion: 'ew', bosses: ['Rubicante'], variants: [{ difficulty: 'normal', name: 'Mount Ordeals', level: 90, partySize: 8, patch: '6.3', roulettes: ['trials'] }] },

  { id: 'the-voidcast-dais', type: 'trial', expansion: 'ew', bosses: ['Golbez'], variants: [{ difficulty: 'normal', name: 'The Voidcast Dais', level: 90, partySize: 8, patch: '6.4', roulettes: ['trials'] }] },

  { id: 'the-abyssal-fracture', type: 'trial', expansion: 'ew', bosses: ['Zeromus'], variants: [{ difficulty: 'normal', name: 'The Abyssal Fracture', level: 90, partySize: 8, patch: '6.5', roulettes: ['trials'] }] },

  { id: 'the-gilded-araya', type: 'trial', expansion: 'ew', bosses: ['Asura'], variants: [{ difficulty: 'normal', name: 'The Gilded Araya', level: 90, partySize: 8, patch: '6.55', roulettes: ['trials'] }] },

  { id: 'abyssos-6', type: 'normal-raid', expansion: 'ew', bosses: ['Hegemone'], variants: [{ difficulty: 'normal', name: 'Abyssos: The Sixth Circle', shortName: 'P6N', level: 90, partySize: 8, patch: '6.2', roulettes: ['normal-raids'] }] },

  { id: 'abyssos-7', type: 'normal-raid', expansion: 'ew', bosses: ['Agdistis'], variants: [{ difficulty: 'normal', name: 'Abyssos: The Seventh Circle', shortName: 'P7N', level: 90, partySize: 8, patch: '6.2', roulettes: ['normal-raids'] }] },

  { id: 'abyssos-8', type: 'normal-raid', expansion: 'ew', bosses: ['Hephaistos'], variants: [{ difficulty: 'normal', name: 'Abyssos: The Eighth Circle', shortName: 'P8N', level: 90, partySize: 8, patch: '6.2', roulettes: ['normal-raids'] }] },

  { id: 'anabaseios-12', type: 'normal-raid', expansion: 'ew', bosses: ['Athena'], variants: [{ difficulty: 'normal', name: 'Anabaseios: The Twelfth Circle', shortName: 'P12N', level: 90, itemLevel: 615, partySize: 8, patch: '6.4', roulettes: ['normal-raids'] }] },

  // ── Normal raids (Pandæmonium: Asphodelos) ──
  ...(
    [
      ['asphodelos-1', 'First', 'P1', 565, 570],
      ['asphodelos-2', 'Second', 'P2', undefined, undefined],
      ['asphodelos-3', 'Third', 'P3', 565, undefined],
      ['asphodelos-4', 'Fourth', 'P4', 565, undefined],
    ] as const
  ).map(
    ([id, ordinal, short, ilN, ilS]): Duty => ({
      id,
      type: 'normal-raid',
      expansion: 'ew',
      variants: [
        {
          difficulty: 'normal',
          name: `Asphodelos: The ${ordinal} Circle`,
          shortName: `${short}N`,
          level: 90,
          itemLevel: ilN,
          partySize: 8,
          patch: '6.01',
          roulettes: ['normal-raids'],
        },
        {
          difficulty: 'savage',
          name: `Asphodelos: The ${ordinal} Circle (Savage)`,
          shortName: `${short}S`,
          level: 90,
          itemLevel: ilS,
          partySize: 8,
          patch: '6.05',
          roulettes: [],
        },
      ],
    }),
  ),

  // ── Normal raids (Pandæmonium: Abyssos) ──
  {
    id: 'abyssos-5',
    type: 'normal-raid',
    expansion: 'ew',
    bosses: ['Proto-Carbuncle'],
    variants: [
      {
        difficulty: 'normal',
        name: 'Abyssos: The Fifth Circle',
        shortName: 'P5N',
        level: 90,
        itemLevel: 585,
        partySize: 8,
        patch: '6.2',
        roulettes: ['normal-raids'],
      },
    ],
  },
  {
    id: 'anabaseios-11',
    type: 'normal-raid',
    expansion: 'ew',
    bosses: ['Themis'],
    variants: [{ difficulty: 'normal', name: 'Anabaseios: The Eleventh Circle', shortName: 'P11N', level: 90, itemLevel: 615, partySize: 8, patch: '6.4', roulettes: ['normal-raids'] }],
  },

  // ── Normal raids (Pandæmonium: Anabaseios) ──
  {
    id: 'anabaseios-9',
    type: 'normal-raid',
    expansion: 'ew',
    bosses: ['Kokytos'],
    variants: [
      {
        difficulty: 'normal',
        name: 'Anabaseios: The Ninth Circle',
        shortName: 'P9N',
        level: 90,
        itemLevel: 615,
        partySize: 8,
        patch: '6.4',
        roulettes: ['normal-raids'],
      },
    ],
  },

  {
    id: 'anabaseios-10',
    type: 'normal-raid',
    expansion: 'ew',
    bosses: ['Pandæmonium'],
    variants: [
      {
        difficulty: 'normal',
        name: 'Anabaseios: The Tenth Circle',
        shortName: 'P10N',
        level: 90,
        itemLevel: 615,
        partySize: 8,
        patch: '6.4',
        roulettes: ['normal-raids'],
      },
    ],
  },

  // ── Ultimate ──
  ...(
    [
      ['ucob', 'The Unending Coil of Bahamut (Ultimate)', 'UCoB', 70, 'sb', '4.11', undefined],
      ['uwu', "The Weapon's Refrain (Ultimate)", 'UWU', 70, 'sb', '4.31', 375],
      ['tea', 'The Epic of Alexander (Ultimate)', 'TEA', 80, 'shb', '5.11', undefined],
      ['dsr', "Dragonsong's Reprise (Ultimate)", 'DSR', 90, 'ew', '6.11', undefined],
      ['top', 'The Omega Protocol (Ultimate)', 'TOP', 90, 'ew', '6.31', undefined],
      ['fru', 'Futures Rewritten (Ultimate)', 'FRU', 100, 'dt', '7.11', undefined],
    ] as const
  ).map(
    ([id, name, shortName, level, expansion, patch, itemLevel]): Duty => ({
      id,
      type: 'ultimate',
      expansion,
      variants: [{ difficulty: 'ultimate', name, shortName, level, itemLevel, partySize: 8, patch, roulettes: [] }],
    }),
  ),
];
