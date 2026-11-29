import type { CatalogDuty, RouletteDefinition } from '../types/domain';

/**
 * Official Duty Roulette categories aligned with Dawntrail (Patch 7.x).
 * Extreme, Savage, and Ultimate duties are intentionally NOT assigned to a made-up roulette.
 */
export const ROULETTES: RouletteDefinition[] = [
  {
    id: 'leveling',
    officialName: 'Duty Roulette: Leveling',
    shortName: 'Leveling',
    description: '4-player leveling dungeons (Lv. 15–99) and early 4-player story trials.',
    partySizeLabel: '4 players',
  },
  {
    id: 'high-level-dungeons',
    officialName: 'Duty Roulette: High-level Dungeons',
    shortName: 'High-level Dungeons',
    description: 'Level-cap dungeons from past expansions (merged in Patch 7.0).',
    partySizeLabel: '4 players',
  },
  {
    id: 'main-scenario',
    officialName: 'Duty Roulette: Main Scenario',
    shortName: 'Main Scenario',
    description: 'A Realm Reborn climactic MSQ duties (Castrum Meridianum, Praetorium, Porta Decumana).',
    partySizeLabel: '4 players',
  },
  {
    id: 'trials',
    officialName: 'Duty Roulette: Trials',
    shortName: 'Trials',
    description: 'Normal-difficulty 8-player trials across all expansions.',
    partySizeLabel: '8 players',
  },
  {
    id: 'normal-raids',
    officialName: 'Duty Roulette: Normal Raids',
    shortName: 'Normal Raids',
    description: 'Normal-difficulty 8-player raids (Alexander through current tier).',
    partySizeLabel: '8 players',
  },
  {
    id: 'alliance-raids',
    officialName: 'Duty Roulette: Alliance Raids',
    shortName: 'Alliance Raids',
    description: '24-player alliance raids across three 8-player parties (A / B / C).',
    partySizeLabel: '24 players',
  },
];

/**
 * Duty catalog — intentionally independent from guide publication status.
 * Includes the 5 approved MVP validation duties (with variants) plus a small
 * factual set of catalog-only entries to exercise unavailable coverage,
 * roulette filtering, and unlock tracking without autonomously writing extra guides.
 */
export const CATALOG_DUTIES: CatalogDuty[] = [
  // =========================================================================
  // 1. Approved MVP Validation Duty: Dungeon & simple mechanics
  // =========================================================================
  {
    id: 'the-aurum-vale',
    officialName: 'The Aurum Vale',
    contentType: 'dungeon',
    expansion: 'arr',
    summaryTagline: 'Eat Morbol Fruits at 2–3 stacks and watch Coincounter telegraphs.',
    artPath: './art/duty-aurum-vale.jpg',
    artAccent: '#eab308',
    variants: [
      {
        id: 'normal',
        difficulty: 'normal',
        officialName: 'The Aurum Vale',
        level: 47,
        patch: '2.0',
        partySize: 4,
        roulettes: ['leveling'],
        guideId: 'the-aurum-vale:normal',
        bossNames: ['Locksmith', 'Coincounter', "Miser's Mistress"],
      },
    ],
  },

  // =========================================================================
  // 2. Approved MVP Validation Duty: Alliance raid, multiple bosses, group duties
  // =========================================================================
  {
    id: 'dun-scaith',
    officialName: 'Dun Scaith',
    contentType: 'alliance-raid',
    expansion: 'hw',
    summaryTagline: '24-player Void Ark finale: ice knockbacks, Esuna Doom, shadows & gates.',
    artPath: './art/duty-dun-scaith.jpg',
    artAccent: '#a855f7',
    variants: [
      {
        id: 'normal',
        difficulty: 'normal',
        officialName: 'Dun Scaith',
        level: 60,
        itemLevel: 235,
        patch: '3.5',
        partySize: 24,
        roulettes: ['alliance-raids'],
        guideId: 'dun-scaith:normal',
        bossNames: ['Deathgaze Hollow', 'Ferdiad Hollow', 'Scathach', 'Diabolos Hollow'],
      },
    ],
  },

  // =========================================================================
  // 3. Approved MVP Validation Duty: Trial + Extreme variant
  // =========================================================================
  {
    id: 'the-dancing-plague',
    officialName: 'The Dancing Plague',
    shortName: 'Titania',
    contentType: 'trial',
    expansion: 'shb',
    summaryTagline: 'Fae King Titania: water puddles, Phantom Rune in/out, brambles & tether swaps.',
    artPath: './art/duty-dancing-plague.jpg',
    artAccent: '#38bdf8',
    variants: [
      {
        id: 'normal',
        difficulty: 'normal',
        officialName: 'The Dancing Plague',
        level: 73,
        patch: '5.0',
        partySize: 8,
        roulettes: ['trials'],
        guideId: 'the-dancing-plague:normal',
        bossNames: ['Titania'],
      },
      {
        id: 'extreme',
        difficulty: 'extreme',
        officialName: 'The Dancing Plague (Extreme)',
        level: 80,
        itemLevel: 430,
        patch: '5.0',
        partySize: 8,
        roulettes: [],
        guideId: 'the-dancing-plague:extreme',
        bossNames: ['Titania'],
      },
    ],
  },

  // =========================================================================
  // 4. Approved MVP Validation Duty: Normal raid + Savage variant
  // =========================================================================
  {
    id: 'asphodelos-the-first-circle',
    officialName: 'Asphodelos: The First Circle',
    shortName: 'P1N / P1S',
    contentType: 'normal-raid',
    expansion: 'ew',
    summaryTagline: 'Erichthonios: flail safespots, element-swapping Intemperance & Shackles.',
    artPath: './art/duty-asphodelos.jpg',
    artAccent: '#f43f5e',
    variants: [
      {
        id: 'normal',
        difficulty: 'normal',
        officialName: 'Asphodelos: The First Circle',
        level: 90,
        itemLevel: 565,
        patch: '6.01',
        partySize: 8,
        roulettes: ['normal-raids'],
        guideId: 'asphodelos-the-first-circle:normal',
        bossNames: ['Erichthonios'],
      },
      {
        id: 'savage',
        difficulty: 'savage',
        officialName: 'Asphodelos: The First Circle (Savage)',
        level: 90,
        itemLevel: 570,
        patch: '6.05',
        partySize: 8,
        roulettes: [],
        guideId: 'asphodelos-the-first-circle:savage',
        bossNames: ['Erichthonios'],
      },
    ],
  },

  // =========================================================================
  // 5. Approved MVP Validation Duty: Ultimate multi-phase raid
  // =========================================================================
  {
    id: 'the-weapons-refrain-ultimate',
    officialName: "The Weapon's Refrain (Ultimate)",
    shortName: 'UWU',
    contentType: 'ultimate-raid',
    expansion: 'sb',
    summaryTagline: 'Awaken Garuda, Ifrit, and Titan to survive the Ultima Weapon gauntlets.',
    artPath: './art/duty-weapons-refrain.jpg',
    artAccent: '#d4a853',
    variants: [
      {
        id: 'ultimate',
        difficulty: 'ultimate',
        officialName: "The Weapon's Refrain (Ultimate)",
        level: 70,
        itemLevel: 370,
        patch: '4.31',
        partySize: 8,
        roulettes: [],
        guideId: 'the-weapons-refrain-ultimate:ultimate',
        bossNames: ['Garuda', 'Ifrit', 'Titan', 'The Ultima Weapon'],
      },
    ],
  },

  // =========================================================================
  // Catalog-Only Entries (Unavailable Guides — proves catalog independence)
  // =========================================================================
  {
    id: 'sastasha',
    officialName: 'Sastasha',
    contentType: 'dungeon',
    expansion: 'arr',
    summaryTagline: 'Entry-level pirate cove dungeon in Western La Noscea.',
    variants: [
      {
        id: 'normal',
        difficulty: 'normal',
        officialName: 'Sastasha',
        level: 15,
        patch: '2.0',
        partySize: 4,
        roulettes: ['leveling'],
        bossNames: ['Chopper', 'Captain Madison', 'Denn the Orcatoothed'],
      },
    ],
  },
  {
    id: 'castrum-meridianum',
    officialName: 'Castrum Meridianum',
    contentType: 'dungeon',
    expansion: 'arr',
    summaryTagline: 'Imperial stronghold assault in the A Realm Reborn finale.',
    variants: [
      {
        id: 'normal',
        difficulty: 'normal',
        officialName: 'Castrum Meridianum',
        level: 50,
        patch: '2.0',
        partySize: 4,
        roulettes: ['main-scenario'],
        bossNames: ['The Black Eft', 'Magitek Vanguard F-1', 'Livia sas Junius'],
      },
    ],
  },
  {
    id: 'the-twinning',
    officialName: 'The Twinning',
    contentType: 'dungeon',
    expansion: 'shb',
    summaryTagline: 'Optional Lv. 80 Crystal Tower laboratory dungeon.',
    variants: [
      {
        id: 'normal',
        difficulty: 'normal',
        officialName: 'The Twinning',
        level: 80,
        itemLevel: 410,
        patch: '5.0',
        partySize: 4,
        roulettes: ['high-level-dungeons'],
        bossNames: ['Alpha Zaghnal', 'Mithridates', 'The Tycoon'],
      },
    ],
  },
  {
    id: 'the-labyrinth-of-the-ancients',
    officialName: 'The Labyrinth of the Ancients',
    contentType: 'alliance-raid',
    expansion: 'arr',
    summaryTagline: 'First Crystal Tower 24-player alliance raid.',
    variants: [
      {
        id: 'normal',
        difficulty: 'normal',
        officialName: 'The Labyrinth of the Ancients',
        level: 50,
        itemLevel: 50,
        patch: '2.1',
        partySize: 24,
        roulettes: ['alliance-raids'],
        bossNames: ['Bone Dragon', 'Thanatos', 'King Behemoth', 'Phlegethon'],
      },
    ],
  },
  {
    id: 'aac-light-heavyweight-m1',
    officialName: 'AAC Light-heavyweight M1',
    shortName: 'M1N / M1S',
    contentType: 'normal-raid',
    expansion: 'dt',
    summaryTagline: 'First Arcadion ring match against Black Cat.',
    variants: [
      {
        id: 'normal',
        difficulty: 'normal',
        officialName: 'AAC Light-heavyweight M1',
        level: 100,
        itemLevel: 685,
        patch: '7.01',
        partySize: 8,
        roulettes: ['normal-raids'],
        bossNames: ['Black Cat'],
      },
      {
        id: 'savage',
        difficulty: 'savage',
        officialName: 'AAC Light-heavyweight M1 (Savage)',
        level: 100,
        itemLevel: 700,
        patch: '7.05',
        partySize: 8,
        roulettes: [],
        bossNames: ['Black Cat'],
      },
    ],
  },
];
