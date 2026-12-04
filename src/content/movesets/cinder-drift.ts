import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Cinder_Drift';
const gamerEscape = 'https://ffxiv.gamerescape.com/wiki/Cinder_Drift';
const ffxivWtf = 'https://ffxiv.wtf/trials/cinder-drift/';

export const cinderDriftMoveset: Moveset = {
  dutyId: 'cinder-drift',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'Console Games Wiki: Cinder Drift',
      url: wiki,
      supports:
        'Level 80 Normal trial (Patch 5.2, minimum i455, 8-player full party), Phase 1 circular arena with no death wall, Stamp, ordinary Optimized Ultima raidwide and separate long-cast Phase 1 Optimized Ultima hard enrage, Flexiclaw, Ravensclaw, Retract, clue-specific Undermine (off cracks) vs Liquefaction (on cracks), Helioclaw/Helicoclaw, Ruby Ray, Ravensflight, Ruby Dynamics, Phase 2 checkpoint transition, Negative Personae (without Extreme color debuffs), Raven’s Image adds, Meteor Stream, Magitek Comet proximity boulders + central Magitek Meteor cover, Mark II Magitek Comet/Meteor four-catcher wipe rule, Meteor Project repeated raidwides and lethal third-timer Dalamud Impact wipe, and Outrage.',
      accessed: researchedOn,
    },
    {
      title: 'Gamer Escape: Cinder Drift',
      url: gamerEscape,
      supports:
        'Independent Normal-mode corroboration of Phase 1 Stamp, Optimized Ultima, Flexiclaw, Ravensclaw, Undermine, Liquefaction, Ruby Ray, Ruby Dynamics, plus Phase 2 Magitek Comet proximity boulders, Magitek Meteor line-of-sight cover, Negative Personae / Raven’s Image, Meteor Stream, Mark II Magitek Comet, Meteor Project, and Outrage.',
      accessed: researchedOn,
    },
    {
      title: 'FFXIV.wtf: Cinder Drift',
      url: ffxivWtf,
      supports:
        'Independent Normal-mode corroboration of Phase 1 Stamp, Optimized Ultima, Flexiclaw / Liquefaction (on cracks) / Undermine (off cracks), Ravensclaw, Helicoclaw, Ruby Dynamics followed by dual split stacks, Ravensflight, and Phase 2 Nael transition/checkpoint, Raven’s Image adds, and comet/meteor mechanics.',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Documentary verification plus Astri’s independent 2026-12-04 pre-card audit (no in-game patch verification, raw combat log, or video run). Remaining genuine uncertainties preserved as uncovered inventory gaps: (1) whether ordinary or high-powered Homing Lasers exist as named Normal casts beyond the FFXIV.wtf post-Ruby Dynamics split stacks; (2) exact Normal-mode presence of Spike of Flame, Ruby Claw, Negative Aura, Iron Chariot / Lunar Dynamo, and Bradamante; (3) whether Stamp inflicts any tank-swap debuff in Normal; (4) exact failure lethality of Liquefaction in Normal; (5) exact in-game spelling between Helicoclaw and Helioclaw and between Mark II Magitek Comet and Mark II Magitek Meteor; (6) whether Retract is a named cast bar or solely a stance transition in Normal; (7) whether Phase 2 Normal has an outer fall-off/death wall; and (8) exact Normal phase rotation order and full list of Vulnerability Up sources.',
  audit: {
    on: '2026-12-04',
    by: 'Astri',
    method: 'fresh-session',
    encounters: ['ruby-weapon'],
    added: 2,
    notes:
      'Independent review of pre-card Normal Cinder Drift snapshot SHA-256 51f11dd2d6672a7f587b5ab1c977f24e0015209fc04996c516db9a0b4527dd60 against Console Games Wiki (Cinder_Drift) and FFXIV.wtf (trials/cinder-drift). Confirmed separate long Phase 1 Optimized Ultima hard enrage (added), split Phase 2 Meteor Project into soft repeated raidwides (added) plus lethal third-timer Dalamud Impact wipe, confirmed Mark II Magitek Comet (four moving markers; one catcher per final stopped position; missing one wipes) distinct from Magitek Comet proximity + central Magitek Meteor boulder cover, confirmed clue-specific opposite Flexiclaw responses (Undermine off cracks; Liquefaction on cracks), kept post-Ruby Dynamics split stacks supported by FFXIV.wtf without claiming unverified Homing Lasers cast names, noted Helicoclaw vs Helioclaw and Mark II naming variance, and preserved uncertain Phase 2 Extreme-looking actions only as uncovered gaps. No in-game patch verification.',
  },
  encounters: [
    {
      encounterId: 'ruby-weapon',
      entries: [
        // Phase 1: The Ruby Weapon (Mark III Anti-Eikon Warmachina)
        {
          kind: 'arena',
          name: 'Phase 1 circular platform',
          effect: 'Open circular arena with no outer death wall during Phase 1.',
          sources: [wiki, gamerEscape, ffxivWtf],
          omit: 'Open circular Phase 1 arena with no outer death wall or edge hazard requiring a mechanic response.',
        },
        {
          kind: 'cast',
          name: 'Stamp',
          effect:
            'Heavy single-target tankbuster on the main tank; mitigate and heal. (Extreme-style forced tank-swap debuff is not confirmed in Normal.)',
          sources: [wiki, gamerEscape, ffxivWtf],
          covers: 'stamp',
        },
        {
          kind: 'cast',
          name: 'Optimized Ultima',
          effect:
            'Unavoidable moderate-to-heavy raid-wide magical AoE hitting the entire party (distinct from the separate long-cast Phase 1 hard enrage).',
          sources: [wiki, gamerEscape, ffxivWtf],
          covers: 'optimized-ultima',
        },
        {
          kind: 'enrage',
          name: 'Optimized Ultima (Phase 1 enrage)',
          effect:
            'Separate long-cast Phase 1 hard enrage confirmed by Normal wiki; wipes the party if Phase 1 is not finished in time (distinct from the ordinary Optimized Ultima raidwide).',
          sources: [wiki],
          lethal: true,
          covers: 'optimized-ultima-enrage',
        },
        {
          kind: 'cast',
          name: 'Flexiclaw',
          effect:
            'Ruby Weapon hovers and plunges its claws into the ground, carving eight glowing cracks radiating outward in alternating long and short cardinal/intercardinal lines to set up Ravensclaw and Undermine/Liquefaction.',
          sources: [wiki, gamerEscape, ffxivWtf],
          covers: 'flexiclaw-ravensclaw',
        },
        {
          kind: 'cast',
          name: 'Ravensclaw',
          effect:
            'Follows Flexiclaw by spawning a circular AoE underneath Ruby Weapon plus circular AoE blasts at the outer ends of the eight floor cracks; stand clear of the boss circle and crack endpoints.',
          sources: [wiki, gamerEscape, ffxivWtf],
          covers: 'flexiclaw-ravensclaw',
        },
        {
          kind: 'cast',
          name: 'Retract',
          effect:
            'Ruby Weapon retracts its embedded claws from the floor after Flexiclaw follow-ups and resumes normal combat (whether this is a named cast bar or solely a stance transition in Normal remains unconfirmed).',
          sources: [wiki],
          covers: 'flexiclaw-ravensclaw',
        },
        {
          kind: 'cast',
          name: 'Undermine',
          effect:
            'Clue-specific Flexiclaw follow-up where the glowing floor cracks themselves detonate; move OFF the crack lines and stand safely between them.',
          sources: [wiki, gamerEscape, ffxivWtf],
          covers: 'undermine',
        },
        {
          kind: 'cast',
          name: 'Liquefaction',
          effect:
            'Clue-specific opposite Flexiclaw follow-up that turns the floor into dangerous sinking quicksand except along the solid crack lines; stand ON the crack lines (exact Normal failure lethality vs heavy damage unconfirmed).',
          sources: [wiki, gamerEscape, ffxivWtf],
          covers: 'liquefaction',
        },
        {
          kind: 'cast',
          name: 'Helicoclaw',
          effect:
            'Ruby Weapon hovers and traces radiating spiral/tri-lined paths outward from the center while traveling circle AoEs erupt along the lines; start safe between the lines, wait for blasts to pass, then move inward toward the boss (Console Games Wiki spells this Helioclaw).',
          sources: [wiki, ffxivWtf],
          covers: 'helicoclaw',
        },
        {
          kind: 'cast',
          name: 'Ruby Ray',
          effect:
            'Wide straight-line frontal laser aimed toward a targeted player; move out of the laser path to the sides or behind Ruby Weapon.',
          sources: [wiki, gamerEscape],
          covers: 'ruby-ray',
        },
        {
          kind: 'cast',
          name: 'Ravensflight',
          effect:
            'Ruby Weapon leaps to the arena edge and telegraphs directional arrow paths before dashing repeatedly across the platform; read the path indicators to hold a safe lane and avoid the final center dash.',
          sources: [wiki, ffxivWtf],
          covers: 'ravensflight',
        },
        {
          kind: 'cast',
          name: 'Ruby Dynamics',
          effect:
            'Large arena-wide donut AoE around Ruby Weapon whose safe zone is directly inside the boss’s hitbox; move underneath the boss.',
          sources: [wiki, gamerEscape, ffxivWtf],
          covers: 'ruby-dynamics-stacks',
        },
        {
          kind: 'debuff',
          name: 'Dual stack markers (after Ruby Dynamics)',
          effect:
            'Two party-split stack markers appearing after Ruby Dynamics; split into two groups to share damage (supported by FFXIV.wtf; Normal Console Games Wiki does not name this cast, so High-Powered Homing Lasers is not claimed as a definitive Normal cast name).',
          sources: [ffxivWtf, gamerEscape],
          covers: 'ruby-dynamics-stacks',
        },

        // Phase Transition & Phase 2: Oversoul / Nael van Darnus Simulation (Checkpoint)
        {
          kind: 'transition',
          name: 'Phase 2 transition (Oversoul / checkpoint)',
          effect:
            'Depleting Phase 1 HP triggers a cutscene activating the Oversoul system and shifting to the Nael van Darnus simulation. Acts as a mid-fight checkpoint so Phase 2 wipes restart directly at Phase 2.',
          sources: [wiki, gamerEscape, ffxivWtf],
          covers: 'negative-personae',
        },
        {
          kind: 'arena',
          name: 'Phase 2 arena (Carteneau Flats simulation)',
          effect:
            'Circular arena under Dalamud for Phase 2 (whether Normal mode has an outer fall-off/death wall as in Extreme remains unconfirmed).',
          sources: [wiki, gamerEscape, ffxivWtf],
          covers: 'negative-personae',
        },
        {
          kind: 'cast',
          name: 'Negative Personae',
          effect:
            'Renders the boss untargetable/invulnerable and summons two Raven’s Image adds. In Normal mode, Extreme’s color-matching debuffs (Pall of Rage / Pall of Grief) do not apply.',
          sources: [wiki, gamerEscape, ffxivWtf],
          covers: 'negative-personae',
        },
        {
          kind: 'add',
          name: "Raven's Image",
          effect:
            'Two Nael-themed adds spawned during Negative Personae; each tank picks up one add and separates them so they do not buff each other while the party defeats them.',
          sources: [wiki, gamerEscape, ffxivWtf],
          covers: 'negative-personae',
        },
        {
          kind: 'cast',
          name: 'Meteor Stream',
          effect:
            'Targets DPS players (or random players) with blue circular spread AoE markers during Negative Personae and late Phase 2; spread out to avoid overlapping damage.',
          sources: [wiki, gamerEscape, ffxivWtf],
          covers: 'meteor-stream',
        },
        {
          kind: 'cast',
          name: 'Magitek Comet',
          effect:
            'Spawns four outer proximity impact markers that drop solid comet boulders; start near center if safe to reduce outer proximity impact damage, then keep the fallen boulders for Magitek Meteor cover (separate from catching Mark II comets).',
          sources: [wiki, gamerEscape],
          covers: 'magitek-comet-meteor',
        },
        {
          kind: 'cast',
          name: 'Magitek Meteor',
          effect:
            'Massive central lethal meteor impact following Magitek Comet; hide on the far side of a fallen Magitek Comet boulder relative to the falling central meteor to break line-of-sight.',
          sources: [wiki, gamerEscape],
          lethal: true,
          covers: 'magitek-comet-meteor',
        },
        {
          kind: 'cast',
          name: 'Mark II Magitek Comet',
          effect:
            'Four moving circle markers with arrows; one player catches each only at its final stopped position and holds position under continuous damage until finished while the party burns the comets and heals. Missing even one wipes the party per Normal wiki (sometimes transcribed as Mark II Magitek Meteor).',
          sources: [wiki, gamerEscape],
          lethal: true,
          covers: 'mark-ii-magitek-comet',
        },
        {
          kind: 'cast',
          name: 'Meteor Project (repeated raidwides)',
          effect:
            'Soft repeated raid-wide damage pulses as Dalamud descends during Phase 2, distinct from the final third-timer Dalamud Impact wipe.',
          sources: [wiki, gamerEscape],
          covers: 'meteor-project-outrage',
        },
        {
          kind: 'cast',
          name: 'Outrage',
          effect:
            'Heavy unavoidable raid-wide magical AoE in Phase 2; repeated alongside Meteor Stream near low HP (~20%) as an intense healing/burn check.',
          sources: [wiki, gamerEscape],
          covers: 'meteor-project-outrage',
        },
        {
          kind: 'enrage',
          name: 'Meteor Project — Dalamud Impact (third timer)',
          effect:
            'Third Meteor Project timer completes Dalamud’s descent and triggers a lethal hard wipe per Normal wiki; defeat the boss before the third timer finishes.',
          sources: [wiki, gamerEscape],
          lethal: true,
          covers: 'meteor-project-enrage',
        },

        // Preserved unconfirmed Normal-vs-Extreme gaps (uncovered intentionally; not turned into guide instructions)
        {
          kind: 'cast',
          name: 'Homing Lasers (spread cast name)',
          effect:
            'UNCONFIRMED GAP: Individual spread and High-Powered Homing Lasers cast names surfaced in Gamer Escape summaries, whereas Normal Console Games Wiki does not name them and FFXIV.wtf only supports dual split stacks after Ruby Dynamics.',
          sources: [gamerEscape],
        },
        {
          kind: 'cast',
          name: 'Spike of Flame',
          effect:
            'UNCONFIRMED GAP: Circular floor AoEs tied to ground pattern markers surfaced in wiki search summaries; exact Normal-mode presence and trigger vs Extreme remain unconfirmed.',
          sources: [wiki],
        },
        {
          kind: 'cast',
          name: 'Ruby Claw',
          effect:
            'UNCONFIRMED GAP: Multi-hit tankbuster used by Raven’s Image / Phase 2 in Extreme; whether Raven’s Image or Phase 2 casts Ruby Claw in Normal remains unconfirmed.',
          sources: [wiki],
        },
        {
          kind: 'cast',
          name: 'Negative Aura',
          effect:
            'UNCONFIRMED GAP: Gaze attack inflicting Fear/Terror; confirmed in Extreme, Normal-mode presence remains unconfirmed.',
          sources: [wiki],
        },
        {
          kind: 'cast',
          name: 'Iron Chariot / Lunar Dynamo',
          effect:
            'UNCONFIRMED GAP: Point-blank circle (Iron Chariot) and donut (Lunar Dynamo) Nael casts surfaced across Cinder Drift pages; Normal-mode presence vs Extreme-only remains unconfirmed.',
          sources: [wiki],
        },
        {
          kind: 'cast',
          name: 'Bradamante',
          effect:
            'UNCONFIRMED GAP: Targeted line AoE in Phase 2; confirmed in Extreme, Normal-mode presence remains unconfirmed.',
          sources: [wiki],
        },
      ],
    },
  ],
};
