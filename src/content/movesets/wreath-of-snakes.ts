import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/The_Wreath_of_Snakes';
const ffxivWtf = 'https://ffxiv.wtf/trials/wreath-of-snakes/';
const akurosia = 'https://ffxivguide.akurosia.org/sb/the-wreath-of-snakes.html';
const gamerEscape = 'https://ffxiv.gamerescape.com/wiki/The_Wreath_of_Snakes';

export const wreathOfSnakesMoveset: Moveset = {
  dutyId: 'wreath-of-snakes',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'Console Games Wiki: The Wreath of Snakes',
      url: wiki,
      supports:
        'Level 70 Normal trial phase structure, sigils, Forbidden Arts two-hit line stack, Serpent Descending spread, Serpent Ascending tower soak, Shiki summons, add phase, Strength of Spirit transition, and Phase 2 water/Yama-no-shiki/Blue Orochi mechanics.',
      accessed: researchedOn,
    },
    {
      title: 'FFXIV.wtf: The Wreath of Snakes',
      url: ffxivWtf,
      supports:
        'Independent Normal-mode corroboration of sigil safe zones, Infirm Soul without Cursekeeper swap, two-hit Forbidden Arts, Serpent Ascending tower soak, Shiki add behaviors, and Phase 2 Yama-no-shiki and Blue Orochi responses.',
      accessed: researchedOn,
    },
    {
      title: 'Akurosia: The Wreath of Snakes',
      url: akurosia,
      supports:
        'Regular duty action data registering Dragon’s Wake and Serpent Ascending; does not independently establish every player-facing effect.',
      accessed: researchedOn,
    },
    {
      title: 'Gamer Escape: The Wreath of Snakes',
      url: gamerEscape,
      supports:
        'Corroboration of core Phase 1 casts, Seiryu’s Focus add-phase gauge, Shiki add roster, and Phase 2 Yama-no-shiki / Coursing River mechanics.',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Desk research plus ValerIA independent pre-card audit (no video, raw combat log, or in-game verification). Akurosia duty data registers Dragon’s Wake and Serpent Ascending without independently establishing every effect. Exact player/tower counts, fixed water stun duration, exact Phase 2 rotation order, and Normal behavior for Dragon’s Wake, Stoneskin, Blazing Aramitama, and Great Typhoon remain unconfirmed gaps.',
  audit: {
    on: researchedOn,
    by: 'ValerIA',
    method: 'fresh-session',
    encounters: ['seiryu'],
    added: 1,
    notes:
      'Independent pre-card audit checked full Normal variants against Console Games Wiki, FFXIV.wtf, and Akurosia duty data. Confirmed yin-yang out / serpent-eye close without promising an outer safe zone, two-hit Forbidden Arts, Serpent Descending spread vs Serpent Ascending tower soak (no uncorroborated counts), plain Infirm Soul without forced Cursekeeper swap, distinct Summon Shiki vs dedicated add phase (added entry), Strength of Spirit gauge transition, no unverified 3-second Drowning duration or Force of Nature instant-kill promise, Blue Orochi push then Forbidden Arts regroup without fixed sequence guarantees, and retained Dragon’s Wake, Stoneskin, Blazing Aramitama, and Great Typhoon as genuine unconfirmed gaps.',
  },
  encounters: [
    {
      encounterId: 'seiryu',
      entries: [
        // Phase 1: Humanoid form on the circular platform.
        {
          kind: 'cast',
          name: 'Fifth Element',
          effect: 'Unavoidable raid-wide magical AoE hitting the entire party.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'fifth-element',
        },
        {
          kind: 'cast',
          name: 'Infirm Soul',
          effect: 'Heavy single-target tankbuster on the main tank; Normal mode has no forced Cursekeeper tank swap.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'infirm-soul',
        },
        {
          kind: 'cast',
          name: 'Onmyo Sigil',
          effect:
            'Seiryu teleports and displays a black-and-white yin-yang sigil around himself, telegraphing a point-blank circle AoE; move away from the boss.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'onmyo-sigil',
        },
        {
          kind: 'cast',
          name: 'Serpent-eye Sigil',
          effect:
            'Seiryu teleports and displays a serpent-ring sigil around himself, telegraphing a donut AoE; move close to the boss (do not rely on an outer safe zone).',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'serpent-eye-sigil',
        },
        {
          kind: 'cast',
          name: 'Kuji-kiri',
          effect: 'Covers the floor in a grid of intersecting line AoEs; stand in the safe spaces between lines.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'kuji-kiri',
        },
        {
          kind: 'cast',
          name: 'Serpent Descending',
          effect: 'Places circular AoE spread markers on targeted players; spread apart to avoid overlapping hits.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'serpent-descending',
        },
        {
          kind: 'cast',
          name: 'Serpent Ascending',
          effect:
            'Spawns glowing tower circles on the floor (present in regular walkthrough and duty data); stand inside each circle to soak it.',
          sources: [wiki, ffxivWtf, akurosia],
          covers: 'serpent-ascending',
        },
        {
          kind: 'cast',
          name: 'Forbidden Arts',
          effect:
            'Line-stack marker targeting a player that strikes twice in succession; line up and stay stacked through both hits.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'forbidden-arts',
        },

        // Shiki summons & dedicated add phase.
        {
          kind: 'cast',
          name: 'Summon Shiki',
          effect:
            'Calls Shiki minions (such as wheels, Iwa-no-shiki, or Ten-no-shiki) during active combat; distinct from the dedicated untargetable add phase.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'aka-no-shiki',
        },
        {
          kind: 'add',
          name: 'Aka-no-shiki',
          effect:
            'Red wheel Shiki that tethers to a targeted player and charges in a line with a knockback; bait clear of the blue wheel stack with a safe landing behind you.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'aka-no-shiki',
        },
        {
          kind: 'add',
          name: 'Ao-no-shiki',
          effect:
            'Blue wheel Shiki that tethers to a player for a line-stack attack; the party lines up in its path to share the damage.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'ao-no-shiki',
        },
        {
          kind: 'add',
          name: 'Iwa-no-shiki',
          effect:
            'Edge-jumping stone beast Shiki that performs a point-blank circle AoE around itself followed by a tethered Kanabo cone aimed at a player.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'iwa-no-shiki',
        },
        {
          kind: 'cast',
          name: '10-Tonze Swing',
          effect: 'Point-blank circle AoE centered on Iwa-no-shiki at the arena edge; step out of melee range.',
          sources: [wiki, ffxivWtf],
          covers: 'iwa-no-shiki',
        },
        {
          kind: 'cast',
          name: 'Kanabo',
          effect: 'Tethered cone AoE from Iwa-no-shiki toward a marked player; aim it away from the party toward the edge.',
          sources: [wiki, ffxivWtf],
          covers: 'iwa-no-shiki',
        },
        {
          kind: 'add',
          name: 'Ten-no-shiki',
          effect: 'Flying Shiki that swoop across the arena in wide line AoEs; step out of their flight lanes.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'ten-no-shiki',
        },
        {
          kind: 'transition',
          name: 'Add phase (head Shiki waves)',
          effect:
            'Dedicated intermission where Seiryu retreats and waves of Doro-no-shiki and Numa-no-shiki spawn while his gauge charges.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'head-adds',
        },
        {
          kind: 'add',
          name: 'Doro-no-shiki',
          effect: 'Smaller mud/head adds during the dedicated add phase; explode on death for minor raid-wide damage.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'head-adds',
        },
        {
          kind: 'add',
          name: 'Numa-no-shiki',
          effect:
            'Larger mud/head adds during the dedicated add phase; explode on death for heavy raid-wide damage, so stagger kills while still finishing before the gauge fills.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'head-adds',
        },
        {
          kind: 'enrage',
          name: "Seiryu's Focus",
          effect:
            'Gauge charging during the dedicated add phase; defeat the adds before the gauge fills or Strength of Spirit wipes the party.',
          sources: [wiki, ffxivWtf, gamerEscape],
          lethal: true,
          covers: 'strength-of-spirit',
        },
        {
          kind: 'transition',
          name: 'Strength of Spirit',
          effect:
            'Phase transition attack scaling with the add-phase gauge (wipes at 100%). Damages and knocks the party into the surrounding water as the Phase 2 island forms.',
          sources: [wiki, ffxivWtf, gamerEscape],
          lethal: true,
          covers: 'strength-of-spirit',
        },

        // Phase 2: Serpent form on the water-surrounded island.
        {
          kind: 'arena',
          name: 'Surrounding water',
          effect:
            'Water surrounds the smaller Phase 2 platform; falling or being pushed in applies water hazards, so swim back onto dry land promptly.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'force-of-nature',
        },
        {
          kind: 'debuff',
          name: 'Drowning / Vulnerability Up',
          effect:
            'Water hazard statuses applied while in the Phase 2 water (exact stun duration unverified); swim back onto the platform right away.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'force-of-nature',
        },
        {
          kind: 'add',
          name: 'Yama-no-shiki',
          effect:
            'Giant untargetable Shiki at the edge of the Phase 2 platform that slams alternating arena halves with raised arms and then performs a central knockback punch.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'yama-handprint',
        },
        {
          kind: 'cast',
          name: 'Handprint',
          effect:
            'Yama-no-shiki raises one arm to mark the unsafe half of the platform and slams it, inflicting Blunt Resistance Down; move to the opposite half.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'yama-handprint',
        },
        {
          kind: 'debuff',
          name: 'Blunt Resistance Down',
          effect: 'Debuff inflicted by Yama-no-shiki half-arena slams, greatly increasing damage from subsequent slams.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'yama-handprint',
        },
        {
          kind: 'cast',
          name: 'Force of Nature',
          effect:
            'Subsequent center slam from Yama-no-shiki with an impact circle and outward knockback; stand close to the center ring, outside the impact circle, so the push lands on dry land.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'force-of-nature',
        },
        {
          kind: 'cast',
          name: 'Blue Orochi / Coursing River',
          effect:
            'Charging spectral snakes sweep across the platform with a directional knockback; position to ride the push across dry land, then regroup for Forbidden Arts when applicable.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'blue-orochi',
        },

        // Genuine unconfirmed gaps retained from audit.
        {
          kind: 'transition',
          name: "Dragon's Wake",
          effect:
            'Registered in Akurosia regular duty data and referenced in Gamer Escape summaries, but its exact separate Normal-mode mapping vs Strength of Spirit remains unconfirmed.',
          sources: [akurosia, gamerEscape],
        },
        {
          kind: 'cast',
          name: 'Stoneskin',
          effect:
            'Surfaced in wiki search summaries as an interruptible mud-add shield; Normal-mode presence and behavior remain unconfirmed.',
          sources: [wiki],
        },
        {
          kind: 'cast',
          name: 'Blazing Aramitama',
          effect:
            'Surfaced in wiki search summaries around Seiryu’s Phase 2 empowerment; Normal-mode cast and exact empowered changes remain unconfirmed.',
          sources: [wiki],
        },
        {
          kind: 'cast',
          name: 'Great Typhoon',
          effect:
            'Referenced in Gamer Escape summaries around the outer water ring; exact Normal-mode trigger and behavior remain unconfirmed.',
          sources: [gamerEscape],
        },
      ],
    },
  ],
};
