import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const lodestone = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/138006e2d76/';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/The_Cloud_Deck';
const gamerEscape = 'https://ffxiv.gamerescape.com/wiki/The_Cloud_Deck';

export const cloudDeckMoveset: Moveset = {
  dutyId: 'cloud-deck',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'The Lodestone: Eorzea Database — The Cloud Deck',
      url: lodestone,
      supports:
        'Official duty metadata for The Cloud Deck (Normal): level 80 trial, minimum average item level 495, 8-player full party (2 tanks, 2 healers, 4 DPS), 60-minute time limit.',
      accessed: '2026-12-04',
    },
    {
      title: 'Console Games Wiki: The Cloud Deck',
      url: wiki,
      supports:
        'Patch 5.5 Normal trial Phase 1–3 structure, dual airship platform and teleporter layout, named armored/unarmored casts, and Phase 3 transitions.',
      accessed: researchedOn,
    },
    {
      title: 'Gamer Escape: The Cloud Deck',
      url: gamerEscape,
      supports:
        'Independent Normal trial corroboration of duty info, dual-platform arena and teleporter lockout, Phase 1–3 mechanics, and unarmored dashes/knockbacks.',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Documentary verification plus Astri independent pre-card audit (no raw combat log, video review, or in-game run). Extreme-only elements are deliberately excluded as confirmed Normal entries: Flood Ray (Limit Cut numbered cones), the 11:58 hard enrage timer, Extreme mandatory 4-4 Diamond Rain wipe lethality, and the Extreme spelling Code Chi-Xi-Stigma. Remaining unconfirmed Normal details: exact Normal System Lock teleporter lockout duration, Diamond Rain Normal vulnerability scaling, whether Auri Doomstead requires a tank swap in Normal, and three ambiguous entries left as gaps (Articulated Bits tether variant, Auri Doomvolley, and Phase 2 to Phase 3 named transition cast).',
  audit: {
    on: '2026-12-04',
    by: 'Astri',
    method: 'fresh-session',
    encounters: ['diamond-weapon'],
    added: 0,
    notes:
      "Independent pre-card audit of exact snapshot SHA-256 8d25252dd5a90b420a334c89f9a02684e38484f2459a7e1b5c188702f2a371a2 against Console Games Wiki (explicitly Normal) and official Lodestone duty 138006e2d76. Verified Adamant Sphere in Normal (four circles, two per deck, one player per circle; no invented failure penalty or fixed group assignment), lethal Adamant Purge glow-side crossing via pad early, Code Chi-Xi-Sigma Normal transition, Auri Cyclone blue source knockback (immunity or close-outside alignment along intact deck), Airship's Bane deck evacuation (not Tank LB), lethal ship-edge falls, Phase 3 deck/pad restoration and Articulated Bits overlapping claw sweeps, Diamond Shrapnel chasing two marked players, Homing Laser spread on safe floor, Diamond Flash yellow-chest line stack, Photon Burst tank proximity separation, both Auri Arts tells, and Vertical Cleave side knockback corner alignment. Left System Lock exact duration, Auri Doomstead tank swap, and ambiguous variants unverified; excluded Extreme-only Flood Ray.",
  },
  encounters: [
    {
      encounterId: 'diamond-weapon',
      entries: [
        // Arena & shared mechanics
        {
          kind: 'arena',
          name: 'Dual airship platforms (G-Savior decks)',
          effect:
            'Combat takes place across two floating platforms (west/blue and east/red) suspended over open air; falling off a ship edge is lethal.',
          sources: [wiki, gamerEscape],
          lethal: true,
          covers: 'adamant-purge',
        },
        {
          kind: 'arena',
          name: 'Teleporter pads',
          effect:
            'Pads on each platform that transfer players to the opposite platform to evade platform-wide attacks and reposition.',
          sources: [wiki, gamerEscape],
          covers: 'adamant-purge',
        },
        {
          kind: 'debuff',
          name: 'System Lock / Immobile Suit',
          effect:
            'Temporary teleporter lockout debuff applied upon crossing platforms (originally named Immobile Suit, later renamed System Lock); prevents immediate reuse (exact Normal duration unverified).',
          sources: [wiki, gamerEscape],
          covers: 'adamant-purge',
        },

        // Phase 1: Armored form across dual platforms
        {
          kind: 'cast',
          name: 'Attack (twin tank line auto-attacks)',
          effect:
            'During armored phases (Phases 1 and 3), basic attacks fire straight-line laser cleaves at the top two enmity holders (both tanks); tanks stand apart from each other and away from the party to avoid cleaving allies.',
          sources: [wiki, gamerEscape],
          covers: 'twin-line-autos',
        },
        {
          kind: 'cast',
          name: 'Diamond Rain',
          effect:
            'Unavoidable raid-wide magical AoE hitting the entire party (unlike Extreme, Normal does not enforce lethal 4-4 split punishment; exact Normal platform-count scaling/vulnerability behavior unconfirmed).',
          sources: [wiki, gamerEscape],
          covers: 'diamond-rain-outrage',
        },
        {
          kind: 'cast',
          name: 'Adamant Purge',
          effect:
            'Glowing mechanical claws on one side of Diamond Weapon telegraph a lethal sweep across that deck; cross early via teleporter pad to the opposite safe platform.',
          sources: [wiki, gamerEscape],
          lethal: true,
          covers: 'adamant-purge',
        },
        {
          kind: 'cast',
          name: 'Claw Swipe',
          effect:
            'Platform-clearing claw sweep resolving on the glowing side during Adamant Purge (exact Normal cast-bar separation between Adamant Purge and Claw Swipe unconfirmed).',
          sources: [wiki, gamerEscape],
          lethal: true,
          covers: 'adamant-purge',
        },
        {
          kind: 'cast',
          name: 'Diamond Flash',
          effect:
            "Telegraphed by a yellow glow on Diamond Weapon's chest (often paired with or following Adamant Purge); fires a shared straight-line stack laser at a marked player that the party must line up to soak together.",
          sources: [wiki, gamerEscape],
          covers: 'diamond-flash',
        },
        {
          kind: 'cast',
          name: 'Homing Laser',
          effect:
            'Telegraphed by glowing orange shoulder cannons (paired with or following Adamant Purge); places ordinary spread circle markers on players, requiring everyone to spread on safe floor so circles do not overlap.',
          sources: [wiki, gamerEscape],
          covers: 'homing-laser',
        },
        {
          kind: 'cast',
          name: 'Photon Burst',
          effect:
            'Proximity-based tankbuster markers targeting both tanks; tanks separate from the party and from each other to minimize splash damage.',
          sources: [wiki, gamerEscape],
          covers: 'photon-burst',
        },

        // Phase 2: Unarmored form on a single platform
        {
          kind: 'transition',
          name: 'Code Chi-Xi-Sigma',
          effect:
            'Phase 1-to-Phase 2 transition cast (spelled Code Chi-Xi-Sigma in Normal, vs Code Chi-Xi-Stigma in Extreme) where Diamond Weapon sheds its heavy armor and descends to fight on a single platform.',
          sources: [wiki, gamerEscape],
          covers: 'auri-cyclone',
        },
        {
          kind: 'cast',
          name: 'Auri Cyclone',
          effect:
            'Blue knockback source on the deck right after Code Chi-Xi-Sigma; besides knockback immunity, start close outside the source and align along the intact deck so the push lands safely on board.',
          sources: [wiki, gamerEscape],
          lethal: true,
          covers: 'auri-cyclone',
        },
        {
          kind: 'transition',
          name: "Airship's Bane",
          effect:
            'Targets and destroys one of the two airship platforms, killing anyone remaining on it; evacuate the targeted deck before destruction (do not rely on Tank LB). Confines Phase 2 to the surviving deck until Phase 3.',
          sources: [wiki, gamerEscape],
          lethal: true,
          covers: 'airships-bane',
        },
        {
          kind: 'cast',
          name: 'Outrage',
          effect: 'Unavoidable heavy raid-wide magical AoE cast during the unarmored phase.',
          sources: [wiki, gamerEscape],
          covers: 'diamond-rain-outrage',
        },
        {
          kind: 'cast',
          name: 'Auri Doomstead',
          effect:
            'Heavy physical circular-AoE tankbuster on the main tank; mitigate and stay clear of allies (whether Normal requires a tank swap remains unverified).',
          sources: [wiki, gamerEscape],
          covers: 'auri-doomstead',
        },
        {
          kind: 'cast',
          name: 'Auri Arts',
          effect:
            'Distinguishes two unarmored tells around blue edge orbs: zig-zag ricochet dashes across the deck leaving line AoEs (move to safe side pockets), and an edge leap firing a center line and impact circle (move to outer flanks).',
          sources: [wiki, gamerEscape],
          covers: 'auri-arts',
        },
        {
          kind: 'cast',
          name: 'Vertical Cleave',
          effect:
            "Side-targeted knockback strike following Auri Arts; align along a deck corner rather than getting pushed off the edge, or use Arm's Length / Surecast.",
          sources: [wiki, gamerEscape],
          lethal: true,
          covers: 'vertical-cleave',
        },
        {
          kind: 'add',
          name: 'Articulated Bits',
          effect:
            'Untargetable floating mechanical hands summoned alongside the platform(s) in Phases 2 and 3 that fire linear beam AoEs; in Phase 3 they can overlap Adamant Purge claw sweeps, so avoid beams without crossing into a purged deck.',
          sources: [wiki, gamerEscape],
          covers: 'articulated-bits',
        },
        {
          kind: 'cast',
          name: 'Aetherial Bullet',
          effect:
            'Linear laser/beam AoEs fired by Articulated Bits across lanes or halves of the platform; move to safe lanes without crossing into a purged deck.',
          sources: [wiki, gamerEscape],
          covers: 'articulated-bits',
        },

        // Phase 3: Re-armored return & plausible unconfirmed gaps
        {
          kind: 'transition',
          name: 'Armor re-equip and second platform restoration',
          effect:
            'Phase 2-to-Phase 3 transition where Diamond Weapon re-equips its armor, returns between the decks, and restores the second platform and teleporter pads, looping armored mechanics with Phase 3 additions.',
          sources: [wiki, gamerEscape],
          covers: 'airships-bane',
        },
        {
          kind: 'cast',
          name: 'Diamond Shrapnel',
          effect:
            'Phase 3 attack that follows two marked players repeatedly with chasing circular AoEs; marked players get clear of the group along safe deck edges so explosions do not clip allies.',
          sources: [wiki],
          covers: 'diamond-shrapnel',
        },
        {
          kind: 'cast',
          name: 'Adamant Sphere',
          effect:
            'Verified in Normal: spawns four soak circles across the arena (two on each deck); one player stands inside each circle (no fixed group setup or unverified failure penalty assumed).',
          sources: [wiki],
          covers: 'adamant-sphere',
        },
        {
          kind: 'debuff',
          name: 'Articulated Bits tether variant',
          effect:
            'Plausible gap: Extreme summons tethered Articulated Bits that must be stretched until purple to avoid lethal damage; whether Normal uses only beam-firing Bits (Aetherial Bullet) or includes any tether mechanic remains unverified.',
          sources: [wiki, gamerEscape],
        },
        {
          kind: 'cast',
          name: 'Auri Doomvolley',
          effect:
            'Plausible gap: occasionally referenced in search summaries alongside Auri Doomstead; whether any separate Normal cast exists under this name remains unverified.',
          sources: [wiki],
        },
        {
          kind: 'transition',
          name: 'Phase 2 to Phase 3 named transition cast',
          effect:
            'Plausible gap: whether the return from unarmored Phase 2 to armored Phase 3 has a distinct named cast bar or is a scripted transition remains unverified.',
          sources: [wiki],
        },
      ],
    },
  ],
};
