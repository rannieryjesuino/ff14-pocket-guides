import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const lodestone = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/cd08ecb15cc';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Castrum_Marinum';
const ffxivWtf = 'https://ffxiv.wtf/trials/castrum-marinum/';
const gamerEscape = 'https://ffxiv.gamerescape.com/wiki/Castrum_Marinum';
const gamepur = 'https://www.gamepur.com/guides/how-to-beat-emerald-weapon-normal-in-final-fantasy-xiv';

export const castrumMarinumMoveset: Moveset = {
  dutyId: 'castrum-marinum',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'The Lodestone — Eorzea Database: Castrum Marinum',
      url: lodestone,
      supports:
        'Official duty confirmation for Castrum Marinum (Normal): level 80, minimum average item level 485, 8-player full party (2 tanks, 2 healers, 4 DPS), 60-minute time limit, Patch 5.4.',
      accessed: '2026-12-04',
    },
    {
      title: 'Console Games Wiki: Castrum Marinum',
      url: wiki,
      supports:
        'Primary Normal trial reference covering Phase 1 (circular arena fatal drop, Emerald Shot, Emerald Beam with rotating cones/rings and outer floor collapse, Magitek Magnetism, Optimized Ultima, Emerald Hands donut and later semicircle orb overlap with Sidescathe, Divide Et Impera, Pulse Laser, Drop-Down knockback), Phase 2 checkpoint transition, and Phase 2 (square lethal energy wall, Divide Et Impera #2 with directed cones, Primus/Secundus/Tertius Terminus Est, and Legio Phantasmatis with Black Wolf’s Image and three imperial firing lines).',
      accessed: researchedOn,
    },
    {
      title: 'FFXIV.wtf: Castrum Marinum',
      url: ffxivWtf,
      supports:
        'Independent Normal trial reference reviewed during Astri’s pre-card audit on 2026-12-04 confirming Phase 1 and Phase 2 Normal mechanics, arena hazards, and phase transition/checkpoint.',
      accessed: '2026-12-04',
    },
    {
      title: 'Gamer Escape: Castrum Marinum',
      url: gamerEscape,
      supports:
        'Independent Normal trial corroboration of Phase 1 (Emerald Shot, Emerald Beam, outer edge fall-off, Magitek Magnetism, Optimized Ultima, Split, Sidescathe, Emerald Crusher knockback, Emerald Hands donut, Aetheroplasm Orbs with Vulnerability Up, Pulse Laser, Divide Et Impera), Phase 1-to-2 transition, and Phase 2 (instant-death wall, Divide Et Impera with baited cones, Primus/Secundus/Tertius Terminus Est, Legio Phantasmatis, Black Wolf’s Image, and Rank and File with Vulnerability Up).',
      accessed: researchedOn,
    },
    {
      title: 'Gamepur: How to beat Emerald Weapon (Normal) in Final Fantasy XIV',
      url: gamepur,
      supports:
        'Independent Normal trial walkthrough corroborating Phase 1 (Emerald Shot, Emerald Beam and outer platform collapse, Magitek Magnetism, Optimized Ultima, Sidescathe, blue knockback circle, gloved hands donut, Pulse Laser) and Phase 2 (checkpoint, deadly blue boundary flames, Divide Et Impera, Primus/Secundus/Tertius Terminus Est, and Legio Phantasmatis with Black Wolf’s Image and firing-line safe lanes).',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Desk research plus Astri’s independent pre-card audit on 2026-12-04 (no video playback, raw combat log, or in-game run). Remaining genuine uncertainties and plausible gaps for Normal: exact cast-bar name (if any) for the Phase 1 Emerald Hands donut (whether Bit Storm appears on the Normal cast bar), the Phase 1 edge knockback ("Drop-Down" on Console Games Wiki vs "Emerald Crusher" on Gamer Escape), the Phase 1-to-2 transition, and the Phase 2 imperial firing lines ("Rank and File" on Gamer Escape); whether the outer circular floor collapses after the first Emerald Beam (Gamer Escape) or second Emerald Beam (Gamepur); exact Phase 1 and Phase 2 cast rotation order, repeat counts, and HP triggers; whether Phase 1 Divide Et Impera is always single-target and whether Phase 2 Divide Et Impera is single-tank or shared; exact number of players marked by Secundus Terminus Est; whether Black Wolf’s Image has any Normal named casts beyond auto-attacks and firing lines; the full list of Normal attacks applying Vulnerability Up (kept uncovered as a gap); and whether Normal has a hard enrage or additional rare-phase casts.',
  audit: {
    on: '2026-12-04',
    by: 'Astri',
    method: 'fresh-session',
    encounters: ['emerald-weapon'],
    added: 0,
    notes:
      'Independent pre-card audit of Normal snapshot SHA-256 618b0610a61074d40d6e41ab9fdfc3e474441bd9c8f2ef957ec3b42c69180d17 against Console Games Wiki Normal, FFXIV.wtf Normal, and official Lodestone duty cd08ecb15cc. Confirmed Phase 1 lethal circular drop vs. later shrinking rim; Emerald Beam following live rotation indicator and weaving outward pulses without forcing direction or collapse order; Magitek Magnetism same-repels / opposite-attracts with final vectors keeping the party outside blast circles; Sidescathe opposite safe half with crossing orbs and ensuing knockback threat; Drop-Down close to source angled across intact floor or knockback immunity; Phase 2 checkpoint and lethal square perimeter wall; Primus arrow columns knocking anyone clipped while avoiding hazard circles and the wall; Secundus + cardinal / x diagonal placement away from center to leave exits; Tertius three sword pairs firing in drop order (start in 3rd pair’s lane then shift into resolved 1st lane); Rank and File three sequential single-gap rows using consistent facing-relative orientation while main tank controls Black Wolf’s Image; separate Phase 2 Divide Et Impera tankbuster + cones; no invented enrage or Extreme variations; preserved uncertain exact order, names, and Vulnerability Up details as gaps.',
  },
  encounters: [
    {
      encounterId: 'emerald-weapon',
      entries: [
        // Phase 1: Circular Arena (The Emerald Weapon)
        {
          kind: 'arena',
          name: 'Circular arena fatal outer drop',
          effect:
            'Phase 1 takes place on a circular platform surrounded by a fatal drop; walking or being knocked over the outer edge causes an immediate KO (players can be raised after a brief delay).',
          sources: [wiki, ffxivWtf, gamerEscape, gamepur],
          lethal: true,
          covers: 'emerald-beam',
        },
        {
          kind: 'cast',
          name: 'Emerald Shot',
          effect:
            'Single-target tankbuster aimed at the primary tank early in Phase 1; mitigate with defensive cooldowns (Gamer Escape notes it is used once in Normal).',
          sources: [wiki, ffxivWtf, gamerEscape, gamepur],
          covers: 'emerald-shot',
        },
        {
          kind: 'cast',
          name: 'Emerald Beam',
          effect:
            'Projects two opposing front-and-rear conal laser AoEs that rotate according to the live directional marker (clockwise or counter-clockwise), accompanied by a point-blank AoE under the boss and outward-traveling ring pulses. Follow the rotation marker behind the beams while weaving between the outward pulses.',
          sources: [wiki, ffxivWtf, gamerEscape, gamepur],
          covers: 'emerald-beam',
        },
        {
          kind: 'arena',
          name: 'Outer arena floor collapse',
          effect:
            'After Emerald Beam concludes, the outer rim of the circular platform collapses, permanently shrinking the playable floor for the remainder of Phase 1 (exact collapse order—after the first vs. second Emerald Beam—is left open).',
          sources: [wiki, ffxivWtf, gamerEscape, gamepur],
          lethal: true,
          covers: 'emerald-beam',
        },
        {
          kind: 'cast',
          name: 'Magitek Magnetism',
          effect:
            'Spawns explosive mines telegraphed by large circular AoEs, with pairs tethered by + or - magnetic polarity symbols. Same poles repel and opposite poles attract; read the final mine vectors and stand outside the resulting blast circles.',
          sources: [wiki, ffxivWtf, gamerEscape, gamepur],
          covers: 'magitek-magnetism',
        },
        {
          kind: 'cast',
          name: 'Optimized Ultima',
          effect:
            'Unavoidable raid-wide magical damage hitting the entire party; mitigate and heal through (used in Phase 1 and recurs in Phase 2).',
          sources: [wiki, ffxivWtf, gamerEscape, gamepur],
          covers: 'optimized-ultima',
        },
        {
          kind: 'cast',
          name: 'Emerald Hands (donut AoE)',
          effect:
            'Summons floating mechanical hands around the Emerald Weapon, followed shortly by a donut AoE around the arena; move inside the boss’s hitbox to avoid damage (exact Normal cast-bar name, if any, is unconfirmed).',
          sources: [wiki, ffxivWtf, gamerEscape, gamepur],
          covers: 'emerald-hands-donut',
        },
        {
          kind: 'cast',
          name: 'Divide Et Impera (Phase 1)',
          effect:
            'Heavy tankbuster marked with a red circular indicator on the primary tank in Phase 1; mitigate heavily.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'divide-et-impera-p1',
        },
        {
          kind: 'cast',
          name: 'Pulse Laser',
          effect:
            'Targets three random players with sequential straight-line AoE lasers; dodge clear of the line telegraphs and avoid lining them up through allies.',
          sources: [wiki, ffxivWtf, gamerEscape, gamepur],
          covers: 'pulse-laser',
        },
        {
          kind: 'cast',
          name: 'Split',
          effect:
            'Separates the Emerald Weapon’s upper and lower halves to execute follow-up mechanics such as Sidescathe and the edge knockback landing.',
          sources: [ffxivWtf, gamerEscape],
          omit: 'Prelude separation cast whose follow-ups each have their own card (Sidescathe and Drop-Down / Emerald Crusher).',
        },
        {
          kind: 'cast',
          name: 'Sidescathe',
          effect:
            'Massive 180-degree half-arena cleave targeting one side of the platform (telegraphed by glowing wing lights on the danger side); move to the opposite safe half while watching for crossing Emerald Hands orbs and the ensuing knockback threat.',
          sources: [wiki, ffxivWtf, gamerEscape, gamepur],
          covers: 'sidescathe-and-orbs',
        },
        {
          kind: 'cast',
          name: 'Drop-Down / Emerald Crusher',
          effect:
            'Blue knockback telegraph along the arena edge where the lower half lands, pushing players across the platform; stand close to the knockback source angled across intact floor—or use valid knockback immunity (Arm’s Length / Surecast)—to avoid being knocked off the lethal rim. Labelled "Drop-Down" on Console Games Wiki and "Emerald Crusher" on Gamer Escape.',
          sources: [wiki, ffxivWtf, gamerEscape, gamepur],
          lethal: true,
          covers: 'drop-down-emerald-crusher',
        },
        {
          kind: 'add',
          name: 'Emerald Hands / Aetheroplasm Orbs',
          effect:
            'Untargetable mechanical hands form a semicircle outside half of the arena and launch slow-moving glowing orbs across the platform (overlapping with Sidescathe before the ensuing knockback threat). Contact detonates an orb in a larger AoE and inflicts Vulnerability Up; dodge between orbs while staying on the safe half.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'sidescathe-and-orbs',
        },

        // Phase 1 -> Phase 2 Transition
        {
          kind: 'transition',
          name: 'Phase 2 transition and checkpoint',
          effect:
            'Defeating the Emerald Weapon in Phase 1 transitions the encounter into Phase 2 on a new square platform and sets a checkpoint so any wipe in Phase 2 restarts at Phase 2 rather than Phase 1.',
          sources: [wiki, ffxivWtf, gamerEscape, gamepur],
          covers: 'phase-2-transition',
        },

        // Phase 2: Square Arena
        {
          kind: 'arena',
          name: 'Square arena lethal perimeter wall',
          effect:
            'Phase 2 takes place on a square platform surrounded by a glowing blue energy wall; touching or being pushed into the wall causes instant death.',
          sources: [wiki, ffxivWtf, gamerEscape, gamepur],
          lethal: true,
          covers: 'phase-2-transition',
        },
        {
          kind: 'cast',
          name: 'Divide Et Impera (Phase 2)',
          effect:
            'Upgraded Phase 2 red-marked tankbuster on the primary tank that simultaneously emits directed conal AoEs toward all other party members; tank mitigates away from the group while non-tanks spread out to avoid overlapping cones.',
          sources: [wiki, ffxivWtf, gamerEscape, gamepur],
          covers: 'divide-et-impera-p2',
        },
        {
          kind: 'cast',
          name: 'Primus Terminus Est',
          effect:
            'Marks three players with bright blue directional arrow columns alongside ground hazard circles on one side of the room. Each column knocks back anyone clipped along its direction; marked players position near a wall (without touching the lethal border) with clear landing space away from hazard circles and teammates, while unmarked players step clear of every column.',
          sources: [wiki, ffxivWtf, gamerEscape, gamepur],
          lethal: true,
          covers: 'primus-terminus-est',
        },
        {
          kind: 'cast',
          name: 'Secundus Terminus Est',
          effect:
            'Marks players with + (cardinal) or x (diagonal) markers that fire matching straight-line ground AoEs from each marked player’s location after a delay; place markers away from the center (such as + on intercardinals and x on cardinals) to leave clean exits, then move out before impact.',
          sources: [wiki, ffxivWtf, gamerEscape, gamepur],
          covers: 'secundus-terminus-est',
        },
        {
          kind: 'cast',
          name: 'Tertius Terminus Est',
          effect:
            'Drops three pairs of swords sequentially onto the arena; only after all three pairs land do they detonate into x-shaped straight-line AoEs in drop order. Start in the last (third) pair’s lane while the first resolves, then shift into the resolved first lane before the second and third detonate.',
          sources: [wiki, ffxivWtf, gamerEscape, gamepur],
          covers: 'tertius-terminus-est',
        },
        {
          kind: 'cast',
          name: 'Legio Phantasmatis',
          effect:
            'The Emerald Weapon leaves the battlefield and summons the Black Wolf’s Image add along with rows of imperial soldier illusions outside one arena edge.',
          sources: [wiki, ffxivWtf, gamerEscape, gamepur],
          covers: 'legio-phantasmatis',
        },
        {
          kind: 'add',
          name: "Black Wolf's Image",
          effect:
            'Targetable apparition of the Black Wolf (Gaius van Baelsar) spawned during Legio Phantasmatis. The main tank picks it up and controls it while the party burns it down and dodges the sequential imperial firing lines.',
          sources: [wiki, ffxivWtf, gamerEscape, gamepur],
          covers: 'legio-phantasmatis',
        },
        {
          kind: 'cast',
          name: 'Rank and File (Imperial firing lines)',
          effect:
            'Three rows of golden imperial soldier illusions line up along one arena edge using the same facing-relative orientation and fire sequential straight-line AoEs across the platform in spawn order, with one soldier missing from each row. Stand in the first row’s gap, then sidestep into the second and third rows’ gaps in order; getting hit deals heavy damage and inflicts Vulnerability Up.',
          sources: [wiki, ffxivWtf, gamerEscape, gamepur],
          covers: 'legio-phantasmatis',
        },

        // Shared Debuff (preserved as an uncovered gap)
        {
          kind: 'debuff',
          name: 'Vulnerability Up',
          effect:
            'Damage-taken debuff documented on avoidable Normal hits such as Aetheroplasm Orbs and Rank and File firing lines; the complete list of applying Normal attacks remains unconfirmed.',
          sources: [gamerEscape],
        },
      ],
    },
  ],
};
