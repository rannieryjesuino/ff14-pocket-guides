import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const lodestone = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/6b31d339381/';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/The_Dying_Gasp';
const thonky = 'https://www.thonky.com/final-fantasy-xiv/duties/the-dying-gasp';
const gamerEscape = 'https://ffxiv.gamerescape.com/wiki/The_Dying_Gasp';

export const dyingGaspMoveset: Moveset = {
  dutyId: 'dying-gasp',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'The Lodestone — Eorzea Database: The Dying Gasp',
      url: lodestone,
      supports:
        'Official duty classification (The Dying Gasp, Trials), Level 80 sync, average item level 410, 60-minute time limit, 1–8 player party (2 Tanks, 2 Healers, 4 DPS), The Echo on wipe, and Phoenix Down restriction.',
      accessed: researchedOn,
    },
    {
      title: 'Console Games Wiki: The Dying Gasp',
      url: wiki,
      supports:
        'Patch 5.0 Normal trial Phase 1 (Ravenous Assault, Bad Faith, Double, Dark Eruption, Shadowspread, Broken Faith), Phase 1 railing vs Phase 2 unrailed edge fall-off, add phase (five waves of Shadow of the Ancients, Fervor of the Ancients lethal max, gauge-scaled Ancient Dark IV), Phase 2 (Titanomachy, Shadowstream, Polydegmon\'s Predation, Echoes of the Lost, Dual Strike spread markers, Hellborn Yawp tank cones, Wall of the Lost center knockback, five Doom circles, Captivity / Aetherial Gaol / Chorus of the Lost), and finale (Life in Captivity / individual-KO Active Time Maneuver, The Dark Devours, Black Cauldron).',
      accessed: researchedOn,
    },
    {
      title: 'Thonky: The Dying Gasp — Trial Guide',
      url: thonky,
      supports:
        'Independent Normal trial walkthrough corroborating Phase 1 (Ravenous Assault, Bad Faith, Dark Eruption, Broken Faith, Shadow Spread), Phase 2 wipe checkpoint, Titanomachy, Shadowstream / Shadow Stream, center-safe flank attack (flagged Purgation alias vs Predation), Echoes of the Lost / Echo of the Lost, Hellborn Yawp, Dual Strike, Wall of the Lost, Captivity / Aetherial Gaol / Chorus of the Lost, Doom glowing discs, Life in Captivity / Active Time Maneuver, The Dark Devours, and Black Cauldron enrage.',
      accessed: researchedOn,
    },
    {
      title: 'Gamer Escape: The Dying Gasp',
      url: gamerEscape,
      supports:
        'Independent Normal trial wiki corroborating Patch 5.0 Level 80 item level 410 scope, Bad Faith, Shadowspread, Shadow of the Ancients / Fervor of the Ancients, Phase 2 mechanics (Shadowstream, Dual Strike, Hellborn Yawp, Captivity / Aetherial Gaol / Chorus of the Lost, Doom), Life in Captivity, and Black Cauldron; also notes uncorroborated add casts and Light in the Dark buff.',
      accessed: researchedOn,
    },
  ],
  audit: {
    on: '2026-12-04',
    by: 'Astri',
    method: 'fresh-session',
    encounters: ['hades'],
    added: 0,
    notes:
      "Independent pre-card audit of snapshot SHA-256 14b3407af2f2faa1c2bd5973ee72ff2971c32bc3fd120e569c53694ebef9dba5 against Console Games Wiki (The Dying Gasp) and Normal companion references. Corrected center-safe attack to Polydegmon's Predation (inverse of Shadowstream; flagged Purgation alias), aligned Normal naming for Shadowstream / Echoes of the Lost, replaced Wail of the Lost with Wall of the Lost (center knockback with lethal Phase 2 open edges vs Phase 1 railing), corrected Dual Strike from double tankbuster to two spread markers and later overlapping ordinary/tethered spread patterns while keeping Hellborn Yawp as the two highest-enmity tank cones, confirmed Fervor max wipe and gauge-scaled Ancient Dark IV with spread-vs-stack split during adds, confirmed Gaol KO before Chorus of the Lost and five Doom circles (one per), clarified Finale ATM failure as individual KO (not whole-party wipe), confirmed The Dark Devours repeated damage/darkness push and Black Cauldron hard enrage, and kept exact timings and unidentified add casts marked partial.",
  },
  sourceGap:
    'Documentary verification and independent pre-card audit only (no raw combat log, video, or in-game run). Remaining genuine uncertainties left marked partial: exact HP transition thresholds and cast timings; unidentified/uncorroborated Normal add-phase casts (Ancient Aero, Ancient Water III, Ancient Darkness); uncorroborated single-source buff naming (Light in the Dark); exact Dark Eruption marker count (5 cited by wiki); whether Captivity creates one shared Aetherial Gaol or separate gaols per target; unnamed auto-attacks; and the complete list of Normal Vulnerability Up triggers.',
  encounters: [
    {
      encounterId: 'hades',
      entries: [
        // Phase 1: Humanoid Form (Hades)
        {
          kind: 'cast',
          name: 'Ravenous Assault',
          effect:
            'Heavy single-target tankbuster slashing the highest-enmity tank; mitigate and heal (double-hit tank swap is Extreme-only).',
          sources: [wiki, thonky],
          covers: 'ravenous-assault',
        },
        {
          kind: 'cast',
          name: 'Bad Faith',
          effect:
            'Spawns a dividing wall across the arena with directional spikes/arrows on each half firing line AoEs across the platform; stand behind the non-spiked safe side.',
          sources: [wiki, thonky, gamerEscape],
          covers: 'bad-faith',
        },
        {
          kind: 'cast',
          name: 'Double',
          effect:
            'Self-buff cast causing Hades\'s next Dark Eruption or Shadowspread to execute twice in succession.',
          sources: [wiki],
          covers: 'dark-eruption',
        },
        {
          kind: 'cast',
          name: 'Dark Eruption',
          effect:
            'Marks random players (wiki cites 5) with spread AoE circles that leave ground AoEs beneath their feet; spread apart and move out, repeating a second drop when modified by Double.',
          sources: [wiki, thonky],
          covers: 'dark-eruption',
        },
        {
          kind: 'cast',
          name: 'Shadowspread',
          effect:
            'Fires multiple directional conal AoEs outward from Hades; when modified by Double, a second wave of cones hits the previously safe gaps, requiring players to step into cleared lanes.',
          sources: [wiki, thonky, gamerEscape],
          covers: 'shadowspread',
        },
        {
          kind: 'cast',
          name: 'Broken Faith',
          effect:
            'Drops large glowing discs onto orange-red floor markers that detonate in wide circles, dealing heavy damage and inflicting Vulnerability Up if hit.',
          sources: [wiki, thonky],
          covers: 'broken-faith',
        },
        {
          kind: 'arena',
          name: 'Arena railing & edge hazard',
          effect:
            'Phase 1 has a protective outer railing preventing falls; Phase 2 removes the railing so falling or being knocked over the edge kills the player.',
          sources: [wiki, gamerEscape],
          lethal: true,
          covers: 'wall-of-the-lost',
        },

        // Add Phase / Intermission
        {
          kind: 'transition',
          name: 'Phase 1 to Add Phase / Transformation transition',
          effect:
            'At low HP (exact threshold unconfirmed), Hades turns untargetable and transitions through the Shadow of the Ancients add phase before assuming his Phase 2 form.',
          sources: [wiki, gamerEscape],
          covers: 'shadow-of-the-ancients',
        },
        {
          kind: 'add',
          name: 'Shadow of the Ancients',
          effect:
            'Waves of Ascian shadow adds (five waves cited on Console Games Wiki) spawned while Hades is untargetable; defeat them before Fervor of the Ancients maxes while splitting spread markers away from the group stack.',
          sources: [wiki, gamerEscape],
          covers: 'shadow-of-the-ancients',
        },
        {
          kind: 'enrage',
          name: 'Fervor of the Ancients',
          effect:
            'Duty gauge that fills while Shadow of the Ancients adds remain alive; reaching max (100) is lethal and wipes the party via Ancient Dark IV.',
          sources: [wiki, gamerEscape],
          lethal: true,
          covers: 'shadow-of-the-ancients',
        },
        {
          kind: 'cast',
          name: 'Ancient Aero',
          effect:
            'Linear AoE attack reported during the Shadow of the Ancients add phase (uncorroborated Normal add cast; kept partial).',
          sources: [gamerEscape],
        },
        {
          kind: 'cast',
          name: 'Ancient Water III',
          effect:
            'Stack marker attack reported during the Shadow of the Ancients add phase (uncorroborated Normal add cast; kept partial).',
          sources: [gamerEscape],
        },
        {
          kind: 'cast',
          name: 'Ancient Darkness',
          effect:
            'Spread circle AoE marker reported during the Shadow of the Ancients add phase (uncorroborated Normal add cast; kept partial).',
          sources: [gamerEscape],
        },
        {
          kind: 'cast',
          name: 'Ancient Dark IV',
          effect:
            'Gauge-scaled party raidwide concluding the add phase; lethal and wipes the party if Fervor of the Ancients reaches max.',
          sources: [wiki, thonky],
          lethal: true,
          covers: 'shadow-of-the-ancients',
        },

        // Phase 2: Giant / True Form (Hades)
        {
          kind: 'transition',
          name: 'Phase 2 transformation & wipe checkpoint',
          effect:
            'Hades assumes his massive form anchored at the north edge with a non-directional hitbox and open platform edges; wiping in Phase 2 restarts the party at Phase 2 rather than Phase 1.',
          sources: [wiki, thonky],
          covers: 'titanomachy',
        },
        {
          kind: 'cast',
          name: 'Titanomachy',
          effect: 'Frequent heavy unavoidable raidwide dark magic damage.',
          sources: [wiki, thonky],
          covers: 'titanomachy',
        },
        {
          kind: 'cast',
          name: 'Shadowstream',
          effect:
            'Wide straight-line AoE down the center of the platform, telegraphed by a purple orb in front of Hades; move to the east or west flanks (also written Shadow Stream).',
          sources: [wiki, thonky, gamerEscape],
          covers: 'shadowstream',
        },
        {
          kind: 'cast',
          name: "Polydegmon's Predation",
          effect:
            "Inverse of Shadowstream: cleaves the east and west outer flanks of the platform, leaving a narrow north-to-south center safe lane (some guides/Extreme call this Polydegmon's Purgation).",
          sources: [wiki, thonky, gamerEscape],
          covers: 'polydegmons-predation',
        },
        {
          kind: 'cast',
          name: 'Echoes of the Lost',
          effect:
            'Hades stretches one giant arm across a side of the arena and sweeps across; run and stand behind the raised arm to avoid the sweep and Vulnerability Up (also written Echo of the Lost).',
          sources: [wiki, thonky, gamerEscape],
          covers: 'echoes-of-the-lost',
        },
        {
          kind: 'cast',
          name: 'Dual Strike',
          effect:
            'Places two spread markers on players and later overlapping ordinary and tethered spread patterns; spread markers safely apart from allies (not a confirmed double tankbuster in Normal).',
          sources: [wiki, thonky, gamerEscape],
          covers: 'dual-strike',
        },
        {
          kind: 'cast',
          name: 'Hellborn Yawp',
          effect:
            'Two wide cones targeting the two highest-enmity players (tanks); tanks direct the cones away from the rest of the party.',
          sources: [wiki, thonky, gamerEscape],
          covers: 'hellborn-yawp',
        },
        {
          kind: 'cast',
          name: 'Wall of the Lost',
          effect:
            'Center knockback during Phase 2; stand close to the center origin or use knockback immunity (Arm\'s Length / Surecast) to avoid lethal fall-off over the unrailed edges.',
          sources: [wiki, thonky],
          lethal: true,
          covers: 'wall-of-the-lost',
        },
        {
          kind: 'cast',
          name: 'Captivity',
          effect:
            'Targets two random players with tracking AoE circles; after a delay, trapped targets (and anyone overlapping) are pulled to the center and encased in an Aetherial Gaol.',
          sources: [wiki, thonky, gamerEscape],
          covers: 'captivity',
        },
        {
          kind: 'add',
          name: 'Aetherial Gaol',
          effect:
            'Targetable dark orb trapping Captivity victims in mid-air; free party members must destroy it before Chorus of the Lost finishes (exact shared vs separate gaol count unconfirmed).',
          sources: [wiki, thonky, gamerEscape],
          lethal: true,
          covers: 'captivity',
        },
        {
          kind: 'cast',
          name: 'Chorus of the Lost',
          effect:
            'Cast following Captivity that kills trapped players if the Aetherial Gaol is not destroyed before the cast finishes.',
          sources: [wiki, thonky, gamerEscape],
          lethal: true,
          covers: 'captivity',
        },
        {
          kind: 'debuff',
          name: 'Doom',
          effect:
            'Arena darkens and afflicts the party with unavoidable Doom; fill all indicated glowing floor circles (one player per circle; Normal wiki cites five) before the timer expires to cleanse.',
          sources: [wiki, thonky, gamerEscape],
          lethal: true,
          covers: 'doom',
        },
        {
          kind: 'debuff',
          name: 'Vulnerability Up',
          effect:
            'Stacking damage-taken debuff inflicted by avoidable AoEs such as Broken Faith and Echoes of the Lost (full Normal trigger list unconfirmed).',
          sources: [wiki, gamerEscape],
          covers: 'broken-faith',
        },

        // Finale (End of Phase 2)
        {
          kind: 'transition',
          name: 'Life in Captivity',
          effect:
            'Late Phase 2 cast (exact HP threshold unconfirmed) that binds all players in chains and initiates an Active Time Maneuver.',
          sources: [wiki, thonky, gamerEscape],
          covers: 'life-in-captivity',
        },
        {
          kind: 'transition',
          name: 'Active Time Maneuver',
          effect:
            'Following Life in Captivity, mash inputs to fill the gauge and break free; failure individually KOs the player (not the same whole-group wipe rule as The Seat of Sacrifice).',
          sources: [wiki, thonky],
          lethal: true,
          covers: 'life-in-captivity',
        },
        {
          kind: 'debuff',
          name: 'Light in the Dark',
          effect:
            'Party damage and healing buff reported upon breaking free from the Active Time Maneuver (single-source buff name awaiting corroboration; kept partial).',
          sources: [gamerEscape],
        },
        {
          kind: 'cast',
          name: 'The Dark Devours',
          effect:
            'Repeated raidwide damage and darkness push during the finale burn after the Active Time Maneuver.',
          sources: [wiki, thonky],
          covers: 'black-cauldron',
        },
        {
          kind: 'enrage',
          name: 'Black Cauldron',
          effect:
            'Final hard enrage cast during the finale burn; defeat Hades before the cast finishes or the party wipes.',
          sources: [wiki, thonky, gamerEscape],
          lethal: true,
          covers: 'black-cauldron',
        },
      ],
    },
  ],
};
