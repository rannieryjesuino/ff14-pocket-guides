import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const lodestone = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/?category2=4&q=Kugane+Ohashi';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Kugane_Ohashi';
const ffxivWtf = 'https://ffxiv.wtf/trials/kugane-ohashi/';
const gamerEscape = 'https://ffxiv.gamerescape.com/wiki/Kugane_Ohashi';

export const kuganeOhashiMoveset: Moveset = {
  dutyId: 'kugane-ohashi',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'The Lodestone: Eorzea Database — Kugane Ohashi',
      url: lodestone,
      supports:
        'Official duty name (Kugane Ohashi), Trial classification, Level 70 sync, minimum average item level 365, 60-minute time limit, and 8-player party size (1–8; standard 2 Tanks, 2 Healers, 4 DPS).',
      accessed: researchedOn,
    },
    {
      title: 'Console Games Wiki: Kugane Ohashi',
      url: wiki,
      supports:
        'Patch 4.56 Normal 8-player trial overview, Yojimbo-to-Gilgamesh four-phase progression, Icewind/Gekko pairing, and named mechanics across Phases 1–4.',
      accessed: researchedOn,
    },
    {
      title: 'FFXIV.wtf: Kugane Ohashi',
      url: ffxivWtf,
      supports:
        'Independent Normal trial reference reviewed during pre-card audit confirming Kugane Ohashi (Lv. 70) mechanics distinct from Kugane Castle and earlier Gilgamesh trials.',
      accessed: researchedOn,
    },
    {
      title: 'Gamer Escape: Kugane Ohashi',
      url: gamerEscape,
      supports:
        "Phase breakdown (Phases 1–4), Icewind/Gekko pairing, Tiny Song, Dragon's Head/Dragon Night, Enchain/Iron Chains/Hells' Gate, Masamune/Zanma Zanmai/Epic Stormsplitter, Embodiment/Divine Epicness/Ame-no-Murakumo/Giga Jump, and Electrogenetic Force patterns.",
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Documentary verification only (no raw combat log, video, or in-game run). The direct Lodestone duty permalink hash could not be confirmed via search (using the Eorzea Database Trials search URL). Zanmato is called out in boss dialogue here rather than verified as an independent cast; exact HP phase thresholds (80%/50%/~40%), Dragon\'s Head contact debuff, Divine Epicness 100% wipe behavior, unnamed auto-attacks, and late-phase rotation order remain unconfirmed.',
  audit: {
    on: researchedOn,
    by: 'ValerIA',
    method: 'fresh-session',
    encounters: ['yojimbo'],
    added: 0,
    notes:
      "Independent pre-card audit against the full Console Games Wiki and FFXIV.wtf Kugane Ohashi duty pages and official Lv. 70 Patch 4.56 8-player Normal scope (distinct from Kugane Castle and earlier Gilgamesh trials). Confirmed opening blue butterflies bait together then dodge out (not stack to soak), Metta-giri raidwide, Icewind/Gekko pairing without fixed target count (stay in donut pocket unless grid shift requires moving), Tiny Song pairing to prevent Minimum (not toad), Dragon's Head gaps before Dragon Night, Bitter End frontal tank cleave, Embodiment corner separation and Divine Epicness scaling without claiming a guaranteed 100% wipe, Giga Jump flare away from party, Enchain move-away before bind with Hells' Gate killing still-chained players rather than conflating full wipe, Masamune -> 1 HP Zanma Zanmai -> Epic Stormsplitter (out of center blue line first, then enter center strip), and separated Zanmato dialogue callout from borrowed Wakizashi/Daigoro material.",
  },
  encounters: [
    {
      encounterId: 'yojimbo',
      entries: [
        // Phase 1: Yojimbo
        {
          kind: 'cast',
          name: 'Inoshikacho',
          effect:
            'Opening blue butterflies target random players and drop large circular ground AoEs; bait them together, then move out of the resulting circles before impact (do not stack to soak).',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'inoshikacho',
        },
        {
          kind: 'cast',
          name: 'Metta-giri',
          effect: 'Moderate unavoidable group-wide damage during the opening phase.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'metta-giri',
        },
        {
          kind: 'cast',
          name: 'Zanmato (dialogue callout)',
          effect:
            'Called out in boss dialogue during Kugane Ohashi, but not verified as an independent cast (kept separate from borrowed Kugane Castle / FFX Wakizashi and Daigoro material).',
          sources: [wiki],
        },
        {
          kind: 'transition',
          name: 'Yojimbo to Gilgamesh transition',
          effect:
            'Around 80% HP, Yojimbo moves to the center and reveals himself as Gilgamesh, beginning Phase 2. Exact HP threshold unconfirmed.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'inoshikacho',
        },

        // Phase 2: Gilgamesh
        {
          kind: 'cast',
          name: 'Bitter End',
          effect: 'Heavy frontal tank cleave aimed at the active tank; keep the boss faced away from the party.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'bitter-end',
        },
        {
          kind: 'cast',
          name: 'Icewind',
          effect:
            'Crisscrossing white line AoEs paired with Gekko, followed by shifted lines covering prior safe spaces; ensure spacing and re-read the line grid.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'icewind-gekko',
        },
        {
          kind: 'cast',
          name: 'Gekko',
          effect:
            'Initial white spread circles resolve and leave pink donut AoEs; spread with clear spacing, then stay inside your own safe donut pocket unless a shifting Icewind line demands moving.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'icewind-gekko',
        },
        {
          kind: 'cast',
          name: 'Tiny Song',
          effect:
            'Marks players who must stand with at least one ally to avoid Minimum; use pairs whenever a full stack conflicts with another tell.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'tiny-song',
        },
        {
          kind: 'debuff',
          name: 'Minimum',
          effect: 'Shrinking debuff inflicted when a Tiny Song target resolves alone without at least one ally (Minimum, not toad).',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'tiny-song',
        },
        {
          kind: 'add',
          name: "Dragon's Head",
          effect:
            'Ghostly floating dragon heads spawn along one wall and glide across the arena; stand in the gaps between heads to avoid damage and debuffs.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'dragons-head',
        },
        {
          kind: 'cast',
          name: 'Dragon Night',
          effect: "Moderate arena-wide AoE triggered after the Dragon's Head line crosses the floor; heal the party.",
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'dragons-head',
        },
        {
          kind: 'cast',
          name: 'Enchain',
          effect:
            'Targets tanks and healers to bind them in Iron Chains; marked players move away from the boss before binding so the chains weaken and DPS can free them.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'enchain',
        },
        {
          kind: 'add',
          name: 'Iron Chains',
          effect: "Targetable chains binding Enchain targets; DPS must destroy every chain before Hells' Gate finishes.",
          sources: [wiki, ffxivWtf, gamerEscape],
          lethal: true,
          covers: 'enchain',
        },
        {
          kind: 'enrage',
          name: "Hells' Gate",
          effect: 'Cast immediately after Enchain; kills any player still trapped in Iron Chains when the cast completes.',
          sources: [wiki, ffxivWtf, gamerEscape],
          lethal: true,
          covers: 'enchain',
        },
        {
          kind: 'cast',
          name: 'Masamune',
          effect: 'Long line AoE along which Gilgamesh charges across the arena, immediately leading into Zanma Zanmai.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'zanma-stormsplitter',
        },
        {
          kind: 'cast',
          name: 'Zanma Zanmai',
          effect: 'Drops all party members to 1 HP right after Masamune; heal immediately before Epic Stormsplitter resolves.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'zanma-stormsplitter',
        },
        {
          kind: 'cast',
          name: 'Epic Stormsplitter',
          effect:
            'Follows Zanma Zanmai: leave the initial blue center line first, then step into that cleared center strip once it hits so the secondary side AoEs miss.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'zanma-stormsplitter',
        },

        // Phase 3: Embodiment add phase
        {
          kind: 'transition',
          name: 'Embodiment phase transition',
          effect:
            'Gilgamesh leaps away and marks both tanks with Flare proximity markers to open the Embodiment add phase. Exact HP threshold (~40–50%) unconfirmed.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'embodiment',
        },
        {
          kind: 'add',
          name: 'Embodiment',
          effect:
            'Two adds drop onto the Flare-marked tanks; tanks separate to opposite corners for proximity damage and keep the adds apart so they remain vulnerable while the party burns them down.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'embodiment',
        },
        {
          kind: 'arena',
          name: 'Divine Epicness',
          effect:
            'Phase 3 duty gauge that fills while Embodiment adds stay alive and scales Ame-no-Murakumo raidwide damage; defeat adds quickly (do not assume a guaranteed 100% wipe without independent evidence).',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'embodiment',
        },
        {
          kind: 'cast',
          name: 'Ame-no-Murakumo',
          effect:
            'Massive central sword cleave/raidwide after the Embodiment phase; damage increases closer to the center and scales with the Divine Epicness gauge.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'embodiment',
        },
        {
          kind: 'cast',
          name: 'Giga Jump',
          effect:
            'Follows Ame-no-Murakumo: marks a Flare target (main tank) and leaps onto them; take the Flare away from the party to reduce proximity damage and open Phase 4.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'giga-jump',
        },

        // Phase 4: Final phase
        {
          kind: 'transition',
          name: 'Final phase transition',
          effect: 'After Giga Jump, Phase 2 mechanics return alongside Electrogenetic Force and overlapping floor hazards until defeat.',
          sources: [wiki, ffxivWtf, gamerEscape],
          covers: 'electrogenetic-force',
        },
        {
          kind: 'cast',
          name: 'Electrogenetic Force',
          effect:
            'Heavy-damage purple lightning-orb mechanic: either blankets the arena leaving a single safe pocket, or drops orbs onto random players alongside other hazards; multiple hits or taking a hit at low HP is fatal.',
          sources: [wiki, ffxivWtf, gamerEscape],
          lethal: true,
          covers: 'electrogenetic-force',
        },
      ],
    },
  ],
};
