import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const lodestoneDuty = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/a8b065d443b/';
const lodestoneSite = 'https://na.finalfantasyxiv.com/lodestone/';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/The_Great_Hunt';
const wtf = 'https://ffxiv.wtf/trials/great-hunt/';

export const greatHuntMoveset: Moveset = {
  dutyId: 'great-hunt',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'The Lodestone: The Great Hunt',
      url: lodestoneDuty,
      supports:
        'Official regular trial identity (Patch 4.36), level 70 sync, minimum average item level 320, 60-minute timer, Rathalos boss, and confirmed 1–8 player party composition (2 Tanks, 2 Healers, 4 DPS).',
      accessed: researchedOn,
    },
    {
      title: 'The Lodestone — Monster Hunter: World Crossover Announcement',
      url: lodestoneSite,
      supports:
        'Official confirmation that regular The Great Hunt is an 8-player trial while The Great Hunt (Extreme) is the 4-player variant with restricted faints.',
      accessed: researchedOn,
    },
    {
      title: 'Console Games Wiki: The Great Hunt',
      url: wiki,
      supports:
        'Normal-mode three-phase flow (Grounded, Adds/Garula, Airborne), Ground vs Airborne Fireball contrast, Steppe wildlife and Garula tanking/mount ATM, Garula corpse cover for King of the Skies, Scalebound and 10 Mega Potions, and Down Gauge / Wyvern’s Tail.',
      accessed: researchedOn,
    },
    {
      title: 'FFXIV.wtf: The Great Hunt',
      url: wtf,
      supports:
        'Independent walkthrough corroboration of animation/facing tells (Rush, Mangle/Tail Smash, Tail Swing, Flaming Recoil), Ground vs Airborne Fireball behavior, Garula corpse shelter, and airborne phase rules.',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Documentary research and independent pre-card audit only (no raw combat log, gameplay video timing check, or in-game verification). Exact Normal cast/damage details for Roar, Sweeping Flames, Arena flame wall contact, Burn/Poison/Stun trigger rates and cleansability, exact HP transition percentages, exact tail-break damage bonus, and any hard enrage beyond King of the Skies remain unconfirmed and are kept as open gaps or omitted from claims.',
  audit: {
    on: '2026-12-03',
    by: 'ValerIA',
    method: 'fresh-session',
    encounters: ['rathalos'],
    added: 2,
    notes:
      'Independent pre-card audit of Normal The Great Hunt against official Lodestone / launch announcement, Console Games Wiki Normal page, and Normal walkthrough/target record. Confirmed 8-player Normal party (not Extreme 4). Added distinct Airborne Fireball (stack marker + lingering flames) separate from Ground Fireball (marked player spreads away), and added explicit Garula corpse cover entry for King of the Skies. Confirmed tanks cannot tank Rathalos but must tank Steppe wildlife and Garula away from the group and mounted rider, healers can heal the rider before Scalebound, Scalebound suppresses regular HP recovery in Normal airborne phase (10 Mega Potions; shields mitigate without restoring HP; no Extreme death limit or invented cleanses), and removed unconfirmed 30% tail bonus, debuff rates, cardinal rules, and hard enrage claims.',
  },
  encounters: [
    {
      encounterId: 'rathalos',
      entries: [
        // Encounter-wide Monster Hunter rules and arena elements
        {
          name: 'Enmity immunity / animation tells',
          kind: 'arena',
          effect:
            'Rathalos ignores traditional tank enmity and targets party members dynamically. Read his facing and wind-up animations to dodge charges, tail strikes, and fire breath.',
          sources: [wiki, wtf],
          covers: 'rush',
        },
        {
          name: 'Mega Potion',
          kind: 'arena',
          effect:
            'Duty Action providing limited self-healing charges (Normal sources report 10 Mega Potions) to recover HP during the airborne Scalebound phase before dropping too low.',
          sources: [wiki, wtf],
          covers: 'scalebound-potions',
        },
        {
          name: 'Arena flame wall',
          kind: 'arena',
          effect:
            'Flames ring the outer edge of the arena during the airborne phase; exact Normal contact damage/status remains unconfirmed.',
          sources: [wiki],
        },

        // Phase 1: Grounded
        {
          name: 'Roar',
          kind: 'cast',
          effect:
            'Arena-wide sound attack listed on wiki; exact Normal damage and disruption/stun behavior remain unconfirmed.',
          sources: [wiki],
        },
        {
          name: 'Mangle',
          kind: 'cast',
          effect:
            'Frontal bite/fire attack signaled by Rathalos’s facing and wind-up; move to his flanks rather than standing in front.',
          sources: [wiki, wtf],
          covers: 'mangle-tail-smash',
        },
        {
          name: 'Tail Smash',
          kind: 'cast',
          effect:
            'Rear tail strike used alongside frontal attacks; stand on Rathalos’s flanks instead of directly in front or behind him.',
          sources: [wiki, wtf],
          covers: 'mangle-tail-smash',
        },
        {
          name: 'Tail Swing',
          kind: 'cast',
          effect:
            'Wide sweeping tail arc around Rathalos’s flanks and rear signaled by his head/neck turn; step clear of the sweep.',
          sources: [wiki, wtf],
          covers: 'tail-swing',
        },
        {
          name: 'Rush',
          kind: 'cast',
          effect:
            'Rathalos turns to face a party member, poses with a roar tell, and charges straight forward; sidestep perpendicular to his facing line.',
          sources: [wiki, wtf],
          covers: 'rush',
        },
        {
          name: 'Flaming Recoil / Evasive Breath',
          kind: 'cast',
          effect:
            'Rathalos turns toward a target and blasts fire straight ahead while leaping backward; move off his front axis.',
          sources: [wiki, wtf],
          covers: 'flaming-recoil',
        },
        {
          name: 'Sweeping Flames',
          kind: 'cast',
          effect:
            'Frontal-cone fire breath cited in wiki summaries; exact Normal cast name and distinction from Mangle / Flaming Recoil remain unconfirmed.',
          sources: [wiki],
        },
        {
          name: 'Fireball (Ground — spread)',
          kind: 'cast',
          effect:
            'During the ground phase, one player is marked for a targeted Fireball; the marked player moves away from allies so the blast does not clip the party.',
          sources: [wiki, wtf],
          covers: 'fireball-ground',
        },
        {
          name: 'Burn',
          kind: 'debuff',
          effect:
            'Fire damage-over-time debuff associated with fire hits; exact Normal application rate, triggers, and cleansability remain unconfirmed.',
          sources: [wtf],
        },
        {
          name: 'Poison',
          kind: 'debuff',
          effect:
            'Damage-over-time debuff associated with claw/charge hits; exact Normal application rate, triggers, and cleansability remain unconfirmed.',
          sources: [wiki],
        },
        {
          name: 'Stun (consecutive hits)',
          kind: 'debuff',
          effect:
            'Repeated direct hits can inflict Stun; exact Normal buildup threshold and rate remain unconfirmed.',
          sources: [wiki],
        },

        // Phase 2: Adds / Garula intermission
        {
          name: 'Adds phase transition',
          kind: 'transition',
          effect:
            'Mid-fight intermission where local Azim Steppe wildlife and a Garula enter the arena alongside Rathalos.',
          sources: [wiki, wtf],
          covers: 'garula-intermission',
        },
        {
          name: 'Steppe Coeurl',
          kind: 'add',
          effect:
            'Wildlife add during the intermission; tanks pick up adds and hold them away from the group and mounted player.',
          sources: [wiki],
          covers: 'garula-intermission',
        },
        {
          name: 'Steppe Sheep',
          kind: 'add',
          effect:
            'Wildlife add appearing during the intermission; tanks gather wildlife away from the party and mounted rider.',
          sources: [wiki],
          covers: 'garula-intermission',
        },
        {
          name: 'Steppe Yamaa',
          kind: 'add',
          effect:
            'Wildlife add appearing during the intermission; tanks gather wildlife away from the party and mounted rider.',
          sources: [wiki],
          covers: 'garula-intermission',
        },
        {
          name: 'Garula',
          kind: 'add',
          effect:
            'Priority large add in the intermission; a tank holds it away from the group and mounted player while the party focuses it down quickly before King of the Skies.',
          sources: [wiki, wtf],
          lethal: true,
          covers: 'garula-intermission',
        },
        {
          name: 'Mount Rathalos (Active Time Maneuver)',
          kind: 'arena',
          effect:
            'One player interacts to mount Rathalos and completes the Active Time Maneuver while allies defeat the Garula; healers can still heal the rider before Scalebound begins. Failing the mount check can wipe the party.',
          sources: [wiki, wtf],
          lethal: true,
          covers: 'garula-intermission',
        },
        {
          name: 'Garula corpse cover',
          kind: 'arena',
          effect:
            'The defeated Garula leaves a corpse on the arena; every player must shelter directly behind it on the side away from Rathalos to survive King of the Skies.',
          sources: [wiki, wtf],
          lethal: true,
          covers: 'king-of-the-skies',
        },
        {
          name: 'King of the Skies',
          kind: 'enrage',
          effect:
            'Massive arena-wide fiery breath ending the Garula intermission; shelter behind the defeated Garula’s corpse on the side away from Rathalos. Failing the Garula DPS check or mount ATM can wipe the party.',
          sources: [wiki, wtf],
          lethal: true,
          covers: 'king-of-the-skies',
        },

        // Phase 3: Airborne / Flying phase & Tail break
        {
          name: 'Airborne phase transition',
          kind: 'transition',
          effect:
            'After King of the Skies, Rathalos takes flight, applies Scalebound, switches Fireball to a stack marker with lingering flames, and introduces the Down Gauge.',
          sources: [wiki, wtf],
          covers: 'scalebound-potions',
        },
        {
          name: 'Scalebound',
          kind: 'debuff',
          effect:
            'Airborne-phase status that suppresses regular HP recovery from healing spells and abilities; rely on Duty Action Mega Potions before HP gets too low. Shields can still mitigate incoming damage without restoring HP.',
          sources: [wiki, wtf],
          covers: 'scalebound-potions',
        },
        {
          name: 'Fireball (Airborne — stack & lingering flames)',
          kind: 'cast',
          effect:
            'While airborne, Fireball puts a stack marker on one player; gather on the marked player to share the hit, then immediately move out of the lingering flame puddle left on impact.',
          sources: [wiki, wtf],
          covers: 'fireball-airborne',
        },
        {
          name: 'Down Gauge / Knockdown',
          kind: 'transition',
          effect:
            'Landing hits on airborne Rathalos builds the Down Gauge; filling it knocks him prone to the ground, opening a burst damage window.',
          sources: [wiki, wtf],
          covers: 'down-gauge-tail',
        },
        {
          name: "Wyvern's Tail",
          kind: 'add',
          effect:
            'Targetable tail exposed during knockdown windows in the airborne phase; focus the tail when targetable alongside burst damage on Rathalos (exact HP bonus not asserted without direct log verification).',
          sources: [wiki, wtf],
          covers: 'down-gauge-tail',
        },
      ],
    },
  ],
};
