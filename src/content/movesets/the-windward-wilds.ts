import type { Moveset } from '../moveset';

const researchedOn = '2026-12-07';
const lodestone = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/5c0593fafa3/';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/The_Windward_Wilds';
const icy = 'https://www.icy-veins.com/ffxiv/the-windward-wilds-trial-guide';
const timeline = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/07-dt/trial/arkveld.txt';
const wtf = 'https://ffxiv.wtf/trials/the-windward-wilds/';

export const theWindwardWildsMoveset: Moveset = {
  dutyId: 'the-windward-wilds',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'The Lodestone — The Windward Wilds',
      url: lodestone,
      supports:
        'Official duty metadata: Level 100 trial, average item level 725, 60-minute timer, 1–8 players (2 Tanks, 2 Healers, 4 DPS), unrestricted parties disallowed, Echo on wipe, Phoenix Down disallowed, Guardian Arkveld boss, and grilled meat / mega potion duty flavor.',
      accessed: researchedOn,
    },
    {
      title: 'Final Fantasy XIV Online Wiki — The Windward Wilds',
      url: wiki,
      supports:
        'Patch 7.35 Normal trial metadata, encounter-wide buffs/actions (Well-done, Steak; 10 Mega Potions), no-cast-bar rule, full Normal mechanic sequence, emote tells, tower/crystal/exaflare interactions, Guardian Will, and accelerated late repeats.',
      accessed: researchedOn,
    },
    {
      title: 'FFXIV.wtf — The Windward Wilds',
      url: wtf,
      supports:
        'Independent Normal walkthrough corroborating no cast bars, Well-done, Steak (~5,000 HP/3s HoT), 10 Mega Potions, Roar, Wyvern’s Siegeflight (Red/White cracks), Rush, Chainblade Blow, Chainblade Charge stack, and Tank/Normal towers.',
      accessed: researchedOn,
    },
    { title: 'Icy Veins — The Windward Wilds Trial Guide', url: icy, accessed: researchedOn, supports: 'Independent Normal tells, tower count and timing variability, exaflares, Wild Energy, Forged Fury and rotating beam.' },
    { title: 'Cactbot — Guardian Arkveld Normal timeline', url: timeline, accessed: researchedOn, supports: 'Normal action-name evidence; not used to infer uncertain effects or promise fixed timings.' },
  ],
  audit: {
    on: researchedOn, by: 'Astri independent source audit', method: 'fresh-session', encounters: ['guardian-arkveld'], added: 5,
    notes: 'Cross-checked Normal wiki and Icy Veins plus Normal Cactbot. Added timeline-backed cast labels for five unresolved effects; use visual tells rather than a fixed number of baited tower circles.',
  },
  sourceGap:
    'Written Normal sources and the public Cactbot Normal timeline only; no in-game or video verification. Tower circle counts and stack target role differ by written source; the action markers are enough. Five timeline cast labels lack an independent visual/ID mapping and are tracked separately, not used as solutions. Exact timings, late transition threshold, wall lethality and a hard enrage are unverified.',
  encounters: [
    {
      encounterId: 'guardian-arkveld',
      entries: [
        // Encounter-wide rules, arena, and duty buffs/actions
        {
          name: 'Animation-based tells (no cast bars)',
          kind: 'arena',
          effect:
            'Guardian Arkveld displays no cast bars; read boss limb/body animations, colored ground cracks, battle log emotes, and standard overhead markers before late ground telegraphs appear.',
          sources: [wiki, wtf],
        },
        {
          name: 'Arena boundary AoE',
          kind: 'arena',
          effect:
            'The arena perimeter is surrounded by a dangerous AoE; avoid stepping into the edge (exact Normal boundary damage or instant-kill behavior is undocumented).',
          sources: [wiki],
        },
        {
          name: 'Mega Potion',
          kind: 'arena',
          effect:
            'Duty Action granting 10 charges that restore the user’s HP to full after a lengthy animation delay; optional in Normal because regular healing is not suppressed.',
          sources: [wiki, wtf, lodestone],
        },
        {
          name: 'Well-done, Steak',
          kind: 'debuff',
          effect:
            'Encounter-long buff (persisting through death) that increases maximum HP and grants passive healing-over-time (reported as ~5,000 HP every 3s by FFXIV.wtf).',
          sources: [wiki, wtf, lodestone],
          omit: 'Passive encounter-wide buff persisting through death; requires no player activation.',
        },
        {
          name: 'Vulnerability Up',
          kind: 'debuff',
          effect:
            '1-minute stacking debuff inflicted on players hit by avoidable AoEs.',
          sources: [wiki],
          omit: 'Standard 1-minute stacking avoidable-AoE penalty; prevented by dodging the underlying mechanics rather than a separate cleanse or action.',
        },

        // Core early & recurring mechanics
        {
          name: 'Roar',
          kind: 'cast',
          effect:
            'Boss rears back / roars (noted as at a wall for a few seconds on wiki) before dealing heavy magical party-wide damage; heal and mitigate.',
          sources: [wiki, wtf],
        },
        {
          name: 'Chainblade Blow (raised-claw cleave)',
          kind: 'cast',
          effect:
            'Boss raises one claw to signal a wide, late-telegraphed line AoE hitting that side and through its hitbox; move to the opposite flank. FFXIV.wtf names a raised-arm attack "Chainblade Blow" and describes a half-room cleave followed by an uncorroborated large ground AoE.',
          sources: [wiki, icy, timeline],
        },
        {
          name: 'Half-room cleave (raised head/body)',
          kind: 'cast',
          effect:
            'Boss raises its head and one side of its body toward one direction to signal a late-telegraphed half-room cleave on that side; move to the opposite half. Precedes Rear tail line AoE per wiki (FFXIV.wtf may conflate this with Chainblade Blow).',
          sources: [wiki, wtf],
          covers: 'half-room-cleave-tail',
        },
        {
          name: 'Steeltail Thrust (rear tail line)',
          kind: 'cast',
          effect:
            'Following the half-room cleave, boss raises its tail to signal a narrow, late-telegraphed line AoE behind it; step off its rear axis (wiki-only; omitted by FFXIV.wtf).',
          sources: [wiki, icy, timeline],
          covers: 'half-room-cleave-tail',
        },
        {
          name: "Wyvern's Siegeflight (Charge + White / Red cracks)",
          kind: 'cast',
          effect:
            'Boss jumps to an arena edge and charges across to the opposite side, damaging its path and leaving colored ground cracks: White cracks fire a late-telegraphed center line AoE (sides safe); Red cracks fire two wide side line AoEs (narrow middle safe). Named "Wyvern’s Siegeflight" by FFXIV.wtf.',
          sources: [wiki, wtf],
          covers: 'wyverns-siegeflight',
        },
        {
          name: 'Cascading line AoEs',
          kind: 'cast',
          effect:
            'A telegraphed line AoE with outward arrows appears and cascades outward in both directions as late-telegraphed line AoEs; step out of the initial lane, then move back into cleared space (wiki-only).',
          sources: [wiki],
        },
        {
          name: 'Red clouds (cascading line follow-up)',
          kind: 'arena',
          effect:
            'In later uses of Cascading line AoEs, lines hitting red clouds at the arena edges cause the clouds to emit a follow-up set of cascading line AoEs across the entire arena (wiki-only; exact cloud placement and timing unverified).',
          sources: [wiki],
        },
        {
          name: 'Rush / Multiple charges + concentric donut AoEs',
          kind: 'cast',
          effect:
            'Boss shows three sequential line charge telegraphs, each ending with a brief circle telegraph with outward arrows; charges and late epicenter circles then resolve in order and cascade outward as concentric donut AoEs. Dodge the three charge paths, then step into each resolved center as its donut expands. Named "Rush" by FFXIV.wtf.',
          sources: [wiki, wtf],
          covers: 'rush-donut-charges',
        },
        {
          name: 'Chainblade Charge / Stack marker',
          kind: 'cast',
          effect:
            'Overhead stack marker requiring the party to group together to share damage. Sources differ on target (wiki reports a random player; FFXIV.wtf names it "Chainblade Charge" on a random healer).',
          sources: [wiki, wtf],
        },

        // Towers, Crystals, and Exaflares sequence
        {
          name: 'Towers (tankbuster + normal soak towers)',
          kind: 'arena',
          effect:
            'Wiki reports six towers total—two opposite tankbuster towers (for tanks with mitigation) and four normal towers—which leave white crystal formations on resolution; FFXIV.wtf inconsistently lists six small cardinal towers plus two large tank towers.',
          sources: [wiki, icy],
          covers: 'towers-baited-aoes',
        },
        {
          name: 'Baited circle AoEs (during towers)',
          kind: 'cast',
          effect:
            'While towers are active, players receive repeated targeted circle AoEs. Drop the telegraphed circles away from the towers until they finish, then move in to soak. Normal sources disagree on the exact number of sets.',
          sources: [wiki, icy],
          covers: 'towers-baited-aoes',
        },
        {
          name: 'White crystal formations',
          kind: 'arena',
          effect:
            'White crystal formations remain where towers resolved (larger towers create larger crystals) and explode as late-telegraphed point-blank AoEs scaled to crystal size when struck by the first set of exaflares (wiki-only).',
          sources: [wiki, icy],
          covers: 'wild-energy-exaflares',
        },
        {
          name: 'Wyvern’s Vengeance (exaflares)',
          kind: 'cast',
          effect:
            'Signaled by "Guardian Arkveld gathers energy..."; four sets of four moving circle ("exaflare") telegraphs spawn from the center, alternating between cardinals and intercardinals, with the first set detonating the white crystal formations (wiki-only).',
          sources: [wiki, icy],
          covers: 'wild-energy-exaflares',
        },
        {
          name: 'Wild Energy spreads / Magic Vulnerability Up',
          kind: 'debuff',
          effect:
            'During subsequent exaflare sets, random players receive spread AoE markers that inflict Magic Vulnerability Up; overlapping these spread hits is lethal (wiki-only).',
          sources: [wiki, icy, timeline],
          lethal: true,
          covers: 'wild-energy-exaflares',
        },

        // Transition / late-phase mechanics
        {
          name: 'Forged Fury (multi-hit raidwide)',
          kind: 'cast',
          effect:
            'Signaled by "Guardian Arkveld brings its might to bear!"; deals multiple unavoidable hits requiring healing and mitigation and applies Guardian Will. Exact damage schools are not used as a cue.',
          sources: [wiki, icy, timeline],
        },
        {
          name: 'Guardian Will',
          kind: 'debuff',
          effect:
            'Permanent debuff inflicted by the multi-hit raidwide for the remainder of the fight, increasing damage taken and causing damage-over-time (wiki-only).',
          sources: [wiki, icy],
        },
        {
          name: 'Wyvern’s Weal (rotating line) + spread',
          kind: 'cast',
          effect:
            'Boss spawns a purple line AoE telegraph with directional arrows showing its rotation; move behind the rotating arrows as it sweeps, then spread out as every player receives a spread AoE marker (wiki-only).',
          sources: [wiki, icy, timeline],
          covers: 'wyverns-weal',
        },
        {
          name: 'Aetheric Resonance (AB4C)',
          kind: 'cast',
          effect: 'The Normal Cactbot timeline records an action during the tower-to-crystal sequence. Its precise ground tell and effect mapping are not independently established.',
          sources: [timeline],
        },
        {
          name: 'Guardian Resonance (AB3C / AB4D / AB4E / B00E)',
          kind: 'cast',
          effect: 'The Normal Cactbot timeline records an action at Siegeflight and later during the tower-to-crystal sequence. Its precise ground tell and effect mapping are not independently established.',
          sources: [timeline],
        },
        {
          name: 'Wyvern\'s Ouroblade',
          kind: 'cast',
          effect: 'The Normal Cactbot timeline records a recurring named action after Chainblade Charge and again late. Its precise ground tell and effect mapping are not independently established.',
          sources: [timeline],
        },
        {
          name: 'Wyvern\'s Rattle (AB64)',
          kind: 'cast',
          effect: 'The Normal Cactbot timeline records an early follow-up near Siegeflight. Its precise ground tell and effect mapping are not independently established.',
          sources: [timeline],
        },
        {
          name: 'Wrathful Rattle (AB67)',
          kind: 'cast',
          effect: 'The Normal Cactbot timeline records a named late-phase action. Its precise ground tell and effect mapping are not independently established.',
          sources: [timeline],
        },
        {
          name: 'Accelerated phase overlaps / repeats',
          kind: 'transition',
          effect:
            'Mechanics repeat with faster-paced overlaps until Guardian Arkveld is defeated; exact late sequence, HP thresholds, and any hard enrage remain undocumented in written sources (wiki-only).',
          sources: [wiki],
        },
      ],
    },
  ],
};
