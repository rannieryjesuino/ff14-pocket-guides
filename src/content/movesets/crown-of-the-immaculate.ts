import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/The_Crown_of_the_Immaculate';
const gamerEscape = 'https://ffxiv.gamerescape.com/wiki/The_Crown_of_the_Immaculate';
const ffxivWtf = 'https://ffxiv.wtf/trials/crown-of-the-immaculate/';
const thonky = 'https://www.thonky.com/final-fantasy-xiv/duties/the-crown-of-the-immaculate';

export const crownOfTheImmaculateMoveset: Moveset = {
  dutyId: 'crown-of-the-immaculate',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'Console Games Wiki: The Crown of the Immaculate',
      url: wiki,
      supports:
        'Normal trial Phase 1 (Realmrazer, Heavenly Host with Forgiven Venery and Forgiven Shame, Scold’s Bridle, Holy Sword, Day Break, Sinsphere, Enthrall, Guiding Light, Vauthry’s Blessing, Exalted Wing, Exalted Plumes / Down for the Count), Phase 2 checkpoint, enclosed arena, Righteous Bolt, Winged Reprobation, Rightful Reprobation (Physical Vulnerability Up), Soul and Body, Shadowreaver, Flaming Sword add phase & Immaculate Authority gauge, God Ray, Light Pillar, and Beatific Vision.',
      accessed: researchedOn,
    },
    {
      title: 'Gamer Escape: The Crown of the Immaculate',
      url: gamerEscape,
      supports:
        'Independent corroboration of Phase 1 Vauthry/Innocence abilities and adds (Realmrazer, Heavenly Host, Forgiven Shame / Scold’s Bridle, Forgiven Venery / Holy Sword, Day Break, Sinsphere, Enthrall, Guiding Light, Exalted Wing/Plumes), Phase 2 checkpoint, Righteous Bolt, Winged Reprobation stationary/spinning sword patterns, Shadowreaver, ~60% HP Flaming Sword / Immaculate Authority add phase with shielded Forgiven Venery & Forgiven Shame, layered conal AoEs (God Ray), Light Pillar, Beatific Vision, and Extreme-only exclusion of Starbirth.',
      accessed: researchedOn,
    },
    {
      title: 'FFXIV.wtf: The Crown of the Immaculate',
      url: ffxivWtf,
      supports:
        'Independent Normal quick-reference corroboration of Phase 1 (Realmrazer, Heavenly Host, Sinsphere, Daybreak, Enthrall, Exalted Wing, Exalted Plumes) and Phase 2 (Righteous Bolt, Winged Reprobation, Rightful Reprobation, rotating swords, Drop of Light, Shadowreaver).',
      accessed: researchedOn,
    },
    {
      title: 'Thonky: The Crown of the Immaculate Guide',
      url: thonky,
      supports:
        'Independent Normal walkthrough corroboration of Phase 1 adds, meteor soaks, gaze, Guiding Light, Exalted Wing/Plumes transition, Phase 2 checkpoint, enclosed arena, Righteous Bolt, Winged Reprobation, Rightful Reprobation, Flaming Sword, God Ray, Light Pillar, Phase 3 Drop of Light player-targeted spread circles, and ordinary Beatific Vision proximity charge.',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Desk research and Astri independent pre-card audit only (no video, raw combat log, or in-game check). Extreme-only mechanics (such as Starbirth orbs and Extreme-specific Winged Reprobation tether/cross baits) are excluded. Remaining honest gaps preserved after audit: (1) exact Phase 1 boss target nameplate (Innocence vs Vauthry) and exact in-game spelling of Daybreak vs Day Break; (2) exact Normal cast-bar mapping between Soul and Body and Winged Reprobation for the S-shaped rotating lanes; (3) exact late Phase 2/3 mechanic order and Flaming Sword HP trigger (~60% HP per Gamer Escape); (4) unconfirmed Normal presence/details for Down for the Count (single-source duration), Guilty Verdict (Slashing Resistance Down), and Manacle; (5) full list of Normal attacks applying Physical Vulnerability Up or Vulnerability Up; and (6) whether Normal has any hard final enrage beyond the Immaculate Authority 100% gauge wipe.',
  audit: {
    on: '2026-12-04',
    by: 'Astri',
    method: 'fresh-session',
    encounters: ['innocence'],
    added: 0,
    notes:
      'Independent audit of pre-card Normal inventory snapshot SHA-256 beda68f513e6fbb6ae3bbafa404d727df5a3c8eb0606766bea2a5062e682e43c against Console Games Wiki and Thonky (fixed URL with "the-"). Dropped generic Lodestone index as direct evidence; confirmed Drop of Light as Normal Phase 3 spread circles (without inventing fixed targets); clarified Rightful Reprobation as outward lines followed by floating swords repeating the same lanes (safe gaps stay safe until replay ends, shown separately from S-shaped rotating lanes); confirmed Sinsphere + Enthrall as one player per circle while facing away; removed enrage wording from ordinary Beatific Vision (move far perpendicular to centerline); confirmed Flaming Sword tethered Forgiven Shame sequence then exposed Venery with gauge-scaled lethal raidwide; confirmed God Ray sequence and Light Pillar line stack; confirmed Righteous Bolt as highest-enmity tankbuster with no inferred lightning vuln/swap on Normal; preserved uncertain names, exact late timing, and variant-specific mappings as gaps.',
  },
  encounters: [
    {
      encounterId: 'innocence',
      entries: [
        // Phase 1: Initial Form (Vauthry / Innocence)
        {
          kind: 'cast',
          name: 'Realmrazer',
          effect: 'Unavoidable moderate party-wide magical AoE damage.',
          sources: [wiki, gamerEscape, ffxivWtf, thonky],
          covers: 'realmrazer',
        },
        {
          kind: 'cast',
          name: 'Heavenly Host',
          effect:
            'Summons Sin Eater adds (one Forgiven Venery and four Forgiven Shame). Off-tank picks up the adds so the party can burn them down quickly.',
          sources: [wiki, gamerEscape, ffxivWtf, thonky],
          covers: 'heavenly-host',
        },
        {
          kind: 'add',
          name: 'Forgiven Venery',
          effect:
            'Larger Sin Eater add summoned during Heavenly Host (and again as a shielded center add during Flaming Sword); casts Holy Sword on its tank.',
          sources: [wiki, gamerEscape, ffxivWtf, thonky],
          covers: 'heavenly-host',
        },
        {
          kind: 'add',
          name: 'Forgiven Shame',
          effect:
            'Four smaller Sin Eater adds summoned during Heavenly Host (and again during Flaming Sword); cast Scold’s Bridle repeatedly for party-wide damage.',
          sources: [wiki, gamerEscape, ffxivWtf, thonky],
          covers: 'heavenly-host',
        },
        {
          kind: 'cast',
          name: "Scold's Bridle",
          effect: 'Party-wide AoE damage cast repeatedly by Forgiven Shame adds until defeated.',
          sources: [wiki, gamerEscape, thonky],
          covers: 'heavenly-host',
        },
        {
          kind: 'cast',
          name: 'Holy Sword',
          effect:
            'Single-target tankbuster cast by Forgiven Venery during Phase 1; also referenced during the Flaming Sword tether-sacrifice sequence.',
          sources: [wiki, gamerEscape, thonky],
          covers: 'heavenly-host',
        },
        {
          kind: 'cast',
          name: 'Daybreak',
          effect:
            'Ground-targeted circular AoE markers placed beneath players (noted as beneath each DPS on Console Games Wiki/Gamer Escape; spelling varies between Daybreak and Day Break). Step out of the circles.',
          sources: [wiki, gamerEscape, ffxivWtf, thonky],
          covers: 'daybreak',
        },
        {
          kind: 'cast',
          name: 'Sinsphere',
          effect:
            'Spawns four falling-orb meteor circles across the arena simultaneously with Enthrall; place one player inside each circle while facing away from Innocence.',
          sources: [wiki, gamerEscape, ffxivWtf, thonky],
          covers: 'sinsphere-enthrall',
        },
        {
          kind: 'cast',
          name: 'Enthrall',
          effect:
            'Gaze attack cast simultaneously with Sinsphere; look away from Innocence (including while soaking a Sinsphere circle) before the cast finishes to avoid Confusion.',
          sources: [wiki, gamerEscape, ffxivWtf, thonky],
          covers: 'sinsphere-enthrall',
        },
        {
          kind: 'debuff',
          name: 'Confusion',
          effect:
            'Debuff inflicted by looking at the boss during Enthrall, causing affected players to lose control and attack allies.',
          sources: [wiki, gamerEscape, ffxivWtf, thonky],
          covers: 'sinsphere-enthrall',
        },
        {
          kind: 'cast',
          name: 'Guiding Light',
          effect:
            'Used after the second wave of Heavenly Host adds, empowering remaining adds with Vauthry’s Blessing.',
          sources: [wiki, gamerEscape, thonky],
          covers: 'heavenly-host',
        },
        {
          kind: 'debuff',
          name: "Vauthry's Blessing",
          effect: 'Buff applied to Phase 1 adds by Guiding Light, increasing their damage output.',
          sources: [wiki, gamerEscape],
          covers: 'heavenly-host',
        },
        {
          kind: 'transition',
          name: 'Exalted Wing',
          effect:
            'Moderate party-wide AoE damage signaling the end of Phase 1, repeating until the boss drops below ~3% HP.',
          sources: [wiki, gamerEscape, ffxivWtf, thonky],
          covers: 'exalted-transition',
        },
        {
          kind: 'transition',
          name: 'Exalted Plumes',
          effect:
            'Final party-wide AoE hit concluding Phase 1; triggers transformation into Phase 2, fully heals the boss, and sets the Normal-mode checkpoint (wipes in Phase 2 restart at Phase 2).',
          sources: [wiki, gamerEscape, ffxivWtf, thonky],
          covers: 'exalted-transition',
        },
        {
          kind: 'debuff',
          name: 'Down for the Count',
          effect:
            'Brief stun noted on Exalted Plumes during the Phase 1-to-Phase 2 transition in Console Games Wiki; exact duration remains unconfirmed.',
          sources: [wiki],
        },

        // Phase 2: Transformed Innocence (Post-Checkpoint)
        {
          kind: 'arena',
          name: 'Enclosed circular arena',
          effect:
            'The Normal trial takes place on a walled circular platform; players cannot fall off the edge.',
          sources: [wiki, thonky],
          omit: 'Walled circular platform with no fall-off hazard in Normal; noted in the encounter overview.',
        },
        {
          kind: 'cast',
          name: 'Righteous Bolt',
          effect:
            'Heavy single-target tankbuster targeting the highest-enmity player. Main tank mitigates and healers spot-heal; no lightning vulnerability debuff or tank swap is inferred on Normal.',
          sources: [wiki, gamerEscape, ffxivWtf, thonky],
          covers: 'righteous-bolt',
        },
        {
          kind: 'cast',
          name: 'Shadowreaver',
          effect: 'Heavy unavoidable party-wide magical AoE damage in Phase 2 and Phase 3.',
          sources: [wiki, gamerEscape, ffxivWtf],
          covers: 'shadowreaver',
        },
        {
          kind: 'cast',
          name: 'Winged Reprobation',
          effect:
            'Summons paired floating swords that fire sequential line AoEs across the arena; move into safe lanes between projected lines (shown separately from Rightful Reprobation and the S-shaped rotating lanes).',
          sources: [wiki, gamerEscape, ffxivWtf, thonky],
          covers: 'winged-reprobation',
        },
        {
          kind: 'cast',
          name: 'Rightful Reprobation',
          effect:
            'Innocence fires outward line AoEs from center, then floating swords repeat the exact same lanes. Safe gaps remain safe; do not move back into resolved lines until the replay finishes (shown separately from S-shaped rotating lanes).',
          sources: [wiki, gamerEscape, ffxivWtf, thonky],
          covers: 'rightful-reprobation',
        },
        {
          kind: 'debuff',
          name: 'Physical Vulnerability Up',
          effect:
            'Debuff inflicted on players hit by Rightful Reprobation sword lines; full list of Normal attacks applying vulnerability stacks remains unconfirmed.',
          sources: [wiki],
          covers: 'rightful-reprobation',
        },
        {
          kind: 'cast',
          name: 'Soul and Body',
          effect:
            'S-shaped rotating ground AoE lanes (shown separately from Rightful Reprobation). Listed under Phase 2 on Console Games Wiki, while Gamer Escape and Thonky describe the spinning S-shaped sword pattern under Winged Reprobation; exact Normal cast-bar mapping remains uncertain.',
          sources: [wiki, gamerEscape, thonky],
          covers: 'rotating-swords',
        },

        // Flaming Sword Intermission / Add Phase
        {
          kind: 'transition',
          name: 'Flaming Sword',
          effect:
            'Add-phase intermission (~60% HP per Gamer Escape) where Innocence becomes untargetable and builds Immaculate Authority: kill tethered Forgiven Shame adds in sequence to drop Forgiven Venery’s shield, then kill the exposed Venery before the gauge-scaled lethal raidwide fires.',
          sources: [wiki, gamerEscape, thonky],
          lethal: true,
          covers: 'flaming-sword',
        },
        {
          kind: 'enrage',
          name: 'Immaculate Authority',
          effect:
            'Duty gauge charging during the Flaming Sword add phase; kill the tethered Forgiven Shame adds and exposed Forgiven Venery before the gauge reaches 100% or Flaming Sword wipes the party.',
          sources: [wiki, gamerEscape],
          lethal: true,
          covers: 'flaming-sword',
        },

        // Phase 3 / Post-Add Mechanics
        {
          kind: 'cast',
          name: 'God Ray',
          effect:
            'Sequential expanding conal AoEs cast from center across three waves; wait in safe wedges between cones and step into cleared cones as subsequent waves fire.',
          sources: [wiki, gamerEscape, thonky],
          covers: 'god-ray',
        },
        {
          kind: 'cast',
          name: 'Light Pillar',
          effect:
            'Line stack marker targeting a random player; the party lines up together along the beam path to share the damage.',
          sources: [wiki, gamerEscape, thonky],
          covers: 'light-pillar',
        },
        {
          kind: 'cast',
          name: 'Drop of Light',
          effect:
            'Player-targeted spread circles in Phase 3 (explicitly documented on Thonky without fixed player targets); marked players spread apart to avoid overlapping AoE hits.',
          sources: [thonky, ffxivWtf, gamerEscape],
          covers: 'drop-of-light',
        },
        {
          kind: 'cast',
          name: 'Beatific Vision',
          effect:
            'Innocence leaps to the edge of the arena and charges along the centerline, dealing proximity-based line damage. Move far perpendicular to the centerline toward the side walls.',
          sources: [wiki, gamerEscape, thonky],
          covers: 'beatific-vision',
        },

        // Preserved Unconfirmed Normal Gaps
        {
          kind: 'cast',
          name: 'Guilty Verdict',
          effect:
            'Surfaced in Console Games Wiki summaries as the Forgiven Venery sacrifice cast during Flaming Sword when a tethered Forgiven Shame is not killed in time (dealing raid damage and Slashing Resistance Down); Normal-mode presence remains unconfirmed.',
          sources: [wiki],
        },
        {
          kind: 'cast',
          name: 'Manacle',
          effect:
            'Surfaced in Console Games Wiki summaries as a ground-targeted circle AoE cast by Forgiven Shame during Flaming Sword; Normal-mode presence remains unconfirmed.',
          sources: [wiki],
        },
      ],
    },
  ],
};
