import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const lodestone = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Castrum_Fluminis';
const wtf = 'https://ffxiv.wtf/trials/castrum-fluminis/';
const thonky = 'https://www.thonky.com/final-fantasy-xiv/duties/castrum-fluminis';
const gamerEscape = 'https://ffxiv.gamerescape.com/wiki/Castrum_Fluminis';

export const castrumFluminisMoveset: Moveset = {
  dutyId: 'castrum-fluminis',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'The Lodestone — Eorzea Database: Castrum Fluminis',
      url: lodestone,
      supports:
        'Official duty confirmation for Castrum Fluminis (Normal): level 70, average item level 335, 8-player full party (2 tanks, 2 healers, 4 DPS), Patch 4.3.',
      accessed: researchedOn,
    },
    {
      title: 'Console Games Wiki: Castrum Fluminis',
      url: wiki,
      supports:
        'Normal story trial phase breakdown, Torment Unto Death, Reprimand, Zashiki-asobi / Tsuki-no-Maiogi, Nightfall (line stack Lead of the Underworld and cone Steel of the Underworld), Midnight Haze / To Ashes, Phase 2 specters and 100% Suffering wipe, Selenomancy, and later blade/stack mechanics.',
      accessed: researchedOn,
    },
    {
      title: 'FFXIV.wtf: Castrum Fluminis',
      url: wtf,
      supports:
        'Normal trial Phase 1–3 structure, Torment Unto Death, Reprimand, Nightfall gun/spear cues, sequential fan AoEs, Nightbloom with Down for the Count, Phase 2 Suffering gauge and Specter of Zenos knockback/stun, Selenomancy, Dark/Bright Blade, and Lunacy.',
      accessed: researchedOn,
    },
    {
      title: 'Thonky: Castrum Fluminis Guide',
      url: thonky,
      supports:
        'Corroboration across Phases 1–4: Torment Unto Death, Zashiki-asobi, Nightfall (line stack Lead of the Underworld, Midnight Haze, Reprimand, cones), Phase 2 Suffering gauge and Specter of Zenos, Phase 3 Selenomancy (5-stack death rule and donut AoEs), and Phase 4 Lunacy plus Dark Blade / Bright Blade.',
      accessed: researchedOn,
    },
    {
      title: 'Gamer Escape: Castrum Fluminis',
      url: gamerEscape,
      supports:
        'Corroboration of Torment Unto Death, Reprimand, Tsuki-no-Maiogi Vulnerability Up, Specter of Gosetsu and Yotsuyu past specters, Lunar Halo donut AoEs, Antitwilight / Perilune, Dance of the Dead, and Lunacy.',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Desk research and independent pre-card audit only (no video, raw combat log, or in-game check). Search returned redirect URLs for the Lodestone duty page so the specific duty hash slug is not yet pinned beyond the Eorzea Database duty index. Remaining genuine uncertainties: no fixed full Nightfall sequence in Normal; exact To Ashes damage severity; Down for the Count exact duration and whether it recurs after Phase 2; exact Phase 2 specter wave order and add-specific casts; whether Specter of Gosetsu has any interactive requirement; whether Antitwilight / Perilune have any Normal effect beyond raidwide damage and clearing Selenomancy; Dance of the Dead exact HP trigger; Lunacy exact hit count (kept variable-free); full list of Normal attacks applying Vulnerability Up; and whether Normal has a hard final enrage or additional rare-phase casts.',
  audit: {
    on: '2026-12-03',
    by: 'ValerIA',
    method: 'fresh-session',
    encounters: ['tsukuyomi'],
    added: 0,
    notes:
      'Independent pre-card audit of the Normal Castrum Fluminis moveset against Console Games Wiki Normal, Thonky Castrum Fluminis, and FFXIV.wtf Normal pages. Confirmed Torment Unto Death as a frontal tank cone to face away, sequential fan eruptions (start near a late fan then enter the cleared center), Lead of the Underworld as a line stack, Steel of the Underworld as a frontal cone with no fixed full Nightfall sequence, Midnight Haze two adds before To Ashes without inventing precise damage, 100% Suffering gauge wipe with scaled Nightbloom, no invented Gosetsu heal assignment, safe handling of Specter of Zenos without Extreme-only Dispersivity claims, swapping lunar floor at ~3 stacks and staying on the opposite color until the next tick visibly clears stacks (crossing alone does not clear), Lunar Halo donuts without fixed counts, Antitwilight/Perilune as clear/raidwide without unproven Extreme color restrictions, Dark/Bright Blade following the visible cleave safe side without fixed sides or uncorroborated Extreme proximity combos, and variable-free Lunacy stay-stacked guidance.',
  },
  encounters: [
    {
      encounterId: 'tsukuyomi',
      entries: [
        // Phase 1: Tsukuyomi (Opening)
        {
          kind: 'cast',
          name: 'Torment Unto Death',
          effect:
            'Heavy frontal cone tankbuster targeting the highest-enmity player. Main tank mitigates and faces Tsukuyomi away; everyone else stays out of the front.',
          sources: [wiki, wtf, thonky, gamerEscape],
          covers: 'torment-unto-death',
        },
        {
          kind: 'cast',
          name: 'Reprimand',
          effect: 'Unavoidable raidwide magical damage hitting the entire party.',
          sources: [wiki, wtf, thonky, gamerEscape],
          covers: 'reprimand',
        },
        {
          kind: 'cast',
          name: 'Zashiki-asobi',
          effect:
            'Summons paper fans (Tsuki-no-Maiogi) across the arena—center first, then outer ring—that erupt in appearance order. Start near a late-appearing outer fan, then move into the cleared center right after the center fan explodes.',
          sources: [wiki, wtf, thonky, gamerEscape],
          covers: 'zashiki-asobi',
        },
        {
          kind: 'add',
          name: 'Tsuki-no-Maiogi',
          effect:
            'Untargetable paper fans spawned by Zashiki-asobi that erupt sequentially in circular AoEs in appearance order, dealing heavy damage and inflicting Vulnerability Up if hit.',
          sources: [wiki, gamerEscape, wtf, thonky],
          covers: 'zashiki-asobi',
        },
        {
          kind: 'cast',
          name: 'Nightfall',
          effect:
            'Weapon-invocation cast signaling a follow-up attack such as Steel of the Underworld (spear frontal cone) or Lead of the Underworld (gun line stack). No fixed full Nightfall sequence is assumed in Normal.',
          sources: [wiki, wtf, thonky],
          omit: 'Weapon-change prelude cast whose two confirmed Normal follow-ups each have their own card (Lead of the Underworld and Steel of the Underworld); no fixed full Nightfall sequence is assumed.',
        },
        {
          kind: 'cast',
          name: 'Steel of the Underworld',
          effect:
            'Nightfall spear follow-up executing a wide frontal cone AoE. Move to Tsukuyomi’s sides or behind her.',
          sources: [wiki, wtf, thonky],
          covers: 'steel-of-the-underworld',
        },
        {
          kind: 'cast',
          name: 'Lead of the Underworld',
          effect:
            'Nightfall gun follow-up placing a line stack marker on a player (confirmed by Thonky and Console Games Wiki Normal). Line up together with the marked player to split the damage.',
          sources: [wiki, wtf, thonky],
          covers: 'lead-of-the-underworld',
        },
        {
          kind: 'add',
          name: 'Midnight Haze',
          effect:
            'Spawns two dark haze adds on opposite sides of the arena that move toward each other; destroy both before they meet or cast To Ashes.',
          sources: [wiki, thonky],
          covers: 'midnight-haze',
        },
        {
          kind: 'cast',
          name: 'To Ashes',
          effect:
            'Cast triggered if the two Midnight Haze adds are not defeated before meeting; exact damage severity in Normal is unconfirmed.',
          sources: [wiki],
          covers: 'midnight-haze',
        },
        {
          kind: 'transition',
          name: 'Nightbloom',
          effect:
            'Heavy raidwide magical attack concluding Phase 1 and recurring at the end of Phase 2 with damage scaled by the Suffering gauge.',
          sources: [wtf, thonky, wiki, gamerEscape],
          covers: 'nightbloom',
        },
        {
          kind: 'debuff',
          name: 'Down for the Count',
          effect:
            'Brief stun noted on Nightbloom during the Phase 1 transition in FFXIV.wtf; exact duration and whether it recurs after Phase 2 remain unconfirmed.',
          sources: [wtf],
        },

        // Phase 2: Add Phase (Yotsuyu's Memories)
        {
          kind: 'transition',
          name: "Phase 2 add transition (Yotsuyu's memories)",
          effect:
            'Tsukuyomi becomes untargetable while tethered specter waves spawn around Yotsuyu; clearing the adds ends the intermission into a scaled Nightbloom and Phase 3.',
          sources: [wiki, wtf, thonky, gamerEscape],
          covers: 'suffering-adds',
        },
        {
          kind: 'enrage',
          name: 'Suffering gauge',
          effect:
            'Duty gauge that fills while tethered specter adds remain alive in Phase 2. Normal wiki confirms reaching 100% wipes the party; lower gauge levels scale down the phase-ending Nightbloom.',
          sources: [wtf, thonky, wiki],
          lethal: true,
          covers: 'suffering-adds',
        },
        {
          kind: 'add',
          name: 'Specter adds (Matriarch, Patriarch, Asahi, Homeland)',
          effect:
            'Waves of hostile specters from Yotsuyu’s past that tether to Yotsuyu and build the Suffering gauge until defeated. Kill tethered specters promptly; exact wave order and individual add casts remain unconfirmed in Normal.',
          sources: [wiki, wtf, gamerEscape],
          covers: 'suffering-adds',
        },
        {
          kind: 'add',
          name: 'Specter of Zenos',
          effect:
            'Final Phase 2 add wave opponent that concludes the phase with a knockback and stun before returning to Tsukuyomi. Handle safely and avoid importing Extreme-only Dispersivity claims.',
          sources: [wtf, gamerEscape, thonky, wiki],
          covers: 'suffering-adds',
        },
        {
          kind: 'add',
          name: 'Specter of Gosetsu',
          effect:
            'Friendly apparition appearing in the final add wave to guard Yotsuyu and engage the Specter of Zenos. No player heal assignment is established for Normal.',
          sources: [gamerEscape, wiki, wtf],
          covers: 'suffering-adds',
        },

        // Phase 3: Selenomancy (Lunar Arena Split)
        {
          kind: 'arena',
          name: 'Selenomancy',
          effect:
            'Splits the arena floor into light (white) and dark (black) halves, periodically stacking lunar debuffs based on which color a player stands on.',
          sources: [wiki, wtf, thonky, gamerEscape],
          covers: 'selenomancy',
        },
        {
          kind: 'debuff',
          name: 'Moonlit / Moonshadowed',
          effect:
            'Stacking debuffs applied periodically on the white (Moonlit) or black (Moonshadowed) floor half. Reaching 5 stacks kills the player / inflicts Doom. Swap at about 3 stacks and stay on the opposite color until the next tick visibly clears existing stacks—crossing alone does not clear them.',
          sources: [wiki, thonky, wtf, gamerEscape],
          lethal: true,
          covers: 'selenomancy',
        },
        {
          kind: 'add',
          name: 'Lunar Halo',
          effect:
            'Untargetable Moonlight orbs spawning during Selenomancy that execute donut-shaped AoEs. Move inside an orb’s safe center circle (no fixed orb count assumed).',
          sources: [gamerEscape, thonky, wiki],
          covers: 'lunar-halo',
        },
        {
          kind: 'cast',
          name: 'Antitwilight / Perilune',
          effect:
            'Raidwide magical casts that clear the Selenomancy split-arena floor effect. Treated as a floor clear and raidwide without unproven Extreme color-matching restrictions.',
          sources: [gamerEscape, wiki],
          covers: 'antitwilight-perilune',
        },

        // Phase 4 / Final Phase
        {
          kind: 'transition',
          name: 'Dance of the Dead',
          effect:
            'Heavy raidwide magical attack signaling the transition into the final phase. Exact Normal HP threshold remains unconfirmed.',
          sources: [gamerEscape, wiki, wtf],
          covers: 'dance-of-the-dead',
        },
        {
          kind: 'cast',
          name: 'Dark Blade',
          effect:
            'Wide cleave covering more than half of the arena (paired with Bright Blade). Follow the visible cleave safe side; do not assume a fixed side or Extreme proximity combos in Normal.',
          sources: [thonky, wtf, wiki],
          covers: 'dark-bright-blade',
        },
        {
          kind: 'cast',
          name: 'Bright Blade',
          effect:
            'Opposite wide cleave covering more than half of the arena (paired with Dark Blade). Follow the visible cleave safe side; do not assume a fixed side or Extreme proximity combos in Normal.',
          sources: [thonky, wtf],
          covers: 'dark-bright-blade',
        },
        {
          kind: 'cast',
          name: 'Lunacy',
          effect:
            'Multi-hit stack marker targeting a random player. Group on the marked player and stay stacked through the entire multi-hit stream (exact hit count left variable-free).',
          sources: [thonky, gamerEscape, wtf, wiki],
          covers: 'lunacy',
        },
        {
          kind: 'debuff',
          name: 'Vulnerability Up',
          effect:
            'Damage-taken debuff inflicted by failing avoidable AoEs such as Tsuki-no-Maiogi fan eruptions; full list of applying Normal attacks remains unconfirmed.',
          sources: [gamerEscape, wiki],
          covers: 'zashiki-asobi',
        },
      ],
    },
  ],
};
