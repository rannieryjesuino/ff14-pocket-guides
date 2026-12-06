import type { Moveset } from '../moveset';

const researchedOn = '2026-12-05';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Sigmascape_V4.0';
const timeline = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/04-sb/raid/o8n.txt';
const guide = 'https://ffxiv.guide/sb/o8';

// Phase 1 research audited independently by Astri before writing cards.
// Normal-mode only; Savage-exclusive / God Kefka mechanics (e.g., God Kefka
// phase, Forsaken, Trine, Celestriad, Wings of Destruction, Heartless
// Archangel) are excluded, and no adds, Mana Charge/Release, or enrage are
// invented. No in-game or current-patch verification.
export const sigmascapeV4Moveset: Moveset = {
  dutyId: 'sigmascape-v4',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'Console Games Wiki — Sigmascape V4.0',
      url: wiki,
      supports: 'Normal-mode encounter overview, Trickery gimmick, Timely Teleport, Blizzard Blitz, Hyper Drive, and three-tier Statue of the Gods mechanics.',
      accessed: researchedOn,
    },
    {
      title: 'cactbot — Sigmascape V4.0 (Normal) timeline (o8n.txt)',
      url: timeline,
      supports: 'Normal-mode cast names (Hyperdrive, Shockwave, Wave Cannon, Indolent Will, Ave Maria, Ultima Upsurge) and upper-loop structure.',
      accessed: researchedOn,
    },
    {
      title: 'FFXIV Pocket Guide — Sigmascape V4.0 Normal',
      url: guide,
      supports: 'Normal-mode duty info, Flagrant Fire, Thrumming Thunder, Blizzard Blitz, Timely Teleport, Ultima Upsurge, Aero Assault, and Graven Image responses.',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Audited against Console Games Wiki, cactbot o8n.txt timeline, and FFXIV Pocket Guide without in-game play or current-patch verification. Exact failure debuff names, Timely Teleport cone and Middle Tier cast names, exact HP thresholds, and full upper-loop cast ordering remain unverified.',
  audit: {
    on: '2026-12-05',
    by: 'Astri',
    method: 'fresh-session',
    encounters: ['kefka'],
    added: 1,
    notes: 'Audited against Console Games Wiki, cactbot o8n.txt timeline, and FFXIV Pocket Guide before cards. Separated Wave Cannon from Shockwave (+1 entry); renamed Hyper Drive to Hyperdrive; corrected Flagrant Fire fake (single stack), Timely Teleport cone safe spots (near sides of destination), and Aero Assault alignment (in front of boss toward center); confirmed upper-loop with double Ultima Upsurge; removed unconfirmed Mana Charge/Release and confirmed no adds or enrage. Exact failure debuff names and full late cast ordering remain unverified; no in-game or current-patch verification.',
  },
  encounters: [
    {
      encounterId: 'kefka',
      entries: [
        {
          kind: 'arena',
          name: 'Open arena edge',
          effect: 'Circular platform suspended over a bottomless void; falling off the edge causes an instant KO (players can be raised after a short delay).',
          sources: [wiki, guide],
          lethal: true,
          covers: 'aero-assault',
        },
        {
          kind: 'debuff',
          name: 'Trickery (question-mark ? telegraphs)',
          effect: 'Core fight gimmick: attacks or markers showing question marks (?) are fakes requiring special responses (Blizzard Blitz and Thrumming Thunder invert safe/danger zones; Ave Maria inverts gaze; Flagrant Fire fake is a single stack).',
          sources: [wiki, timeline, guide],
          covers: 'blizzard-blitz',
        },
        {
          kind: 'cast',
          name: 'Hyperdrive',
          effect: 'Heavy single-target magic tankbuster on the primary threat target (visualized as heavy weights dropping on the tank; wiki spells it Hyper Drive); mitigate and heal.',
          sources: [wiki, timeline, guide],
          covers: 'hyperdrive',
        },
        {
          kind: 'cast',
          name: 'Ultima Upsurge',
          effect: 'Unavoidable raid-wide magic damage hitting all party members; casts back-to-back (double) in the confirmed upper loop.',
          sources: [wiki, timeline, guide],
          covers: 'ultima-upsurge',
        },
        {
          kind: 'cast',
          name: 'Blizzard Blitz',
          effect: 'Either a large donut AoE (safe inside Kefka’s hitbox) or a point-blank circle AoE around Kefka (safe outside); when accompanied by question marks (?), invert and stand inside the marked AoE zone.',
          sources: [wiki, timeline, guide],
          covers: 'blizzard-blitz',
        },
        {
          kind: 'cast',
          name: 'Flagrant Fire',
          effect: 'Orange markers require players to spread apart; the fake (?) version is a single stack marker on one player rather than generic inversion.',
          sources: [wiki, timeline, guide],
          covers: 'flagrant-fire',
        },
        {
          kind: 'cast',
          name: 'Thrumming Thunder',
          effect: 'Projects intersecting straight-line AoEs across the arena; dodge outside the lines normally, or stand inside the marked lines/intersections if accompanied by question marks (?).',
          sources: [wiki, timeline, guide],
          covers: 'thrumming-thunder',
        },
        {
          kind: 'cast',
          name: 'Timely Teleport',
          effect: 'Kefka floats up as two black-and-white circles appear (one under him, one elsewhere), teleports to the second circle, and follows immediately with a frontal cone or Aero Assault knockback.',
          sources: [wiki, timeline, guide],
          covers: 'timely-teleport',
        },
        {
          kind: 'cast',
          name: 'Timely Teleport — frontal cone follow-up',
          effect: 'Immediate wide frontal cone cleave after Timely Teleport; stand on the near sides of Kefka’s destination circle. Exact cast name is unconfirmed.',
          sources: [wiki, timeline, guide],
          covers: 'timely-teleport',
        },
        {
          kind: 'cast',
          name: 'Aero Assault',
          effect: 'Knockback follow-up after Timely Teleport; stand directly in front of Kefka aligned to be knocked toward the center of the platform (or use knockback immunity).',
          sources: [wiki, timeline, guide],
          lethal: true,
          covers: 'aero-assault',
        },
        {
          kind: 'transition',
          name: 'Graven Image (Statue of the Gods ascent)',
          effect: 'As Kefka’s HP drops, the Statue of the Gods looms behind the platform and ascends across three vertical tiers (Bottom, Middle, Top), leading into the confirmed upper loop. Exact HP thresholds remain unverified.',
          sources: [wiki, timeline, guide],
          covers: 'shockwave',
        },
        {
          kind: 'cast',
          name: 'Shockwave',
          effect: 'Opening/bottom-tier statue hand-orb knockback: a blue orb charges west and either stays or flashes east before pushing across the platform; stand near the orb’s final side to avoid being knocked off.',
          sources: [wiki, timeline, guide],
          lethal: true,
          covers: 'shockwave',
        },
        {
          kind: 'cast',
          name: 'Wave Cannon',
          effect: 'Bottom-tier statue telegraphed line AoEs fired from the center blue orb during the opening statue sequence; dodge out of the lines.',
          sources: [wiki, timeline],
          covers: 'wave-cannon',
        },
        {
          kind: 'arena',
          name: 'Graven Image — Middle Tier (half-arena orb blast)',
          effect: 'The statue charges a purple orb (west) or yellow orb (east) in front of itself, blasting that half of the arena; move to the opposite safe half. Exact cast name unconfirmed.',
          sources: [wiki, guide],
          covers: 'middle-tier',
        },
        {
          kind: 'cast',
          name: 'Indolent Will',
          effect: 'Top-tier Statue of the Gods standard gaze attack telegraphed by a purple eye icon; look away from the statue.',
          sources: [wiki, timeline],
          covers: 'indolent-will',
        },
        {
          kind: 'cast',
          name: 'Ave Maria',
          effect: 'Top-tier Statue of the Gods trick gaze attack telegraphed by a yellow eye icon with a question mark (?); look directly at the statue instead of looking away.',
          sources: [wiki, timeline],
          covers: 'ave-maria',
        },
        {
          kind: 'transition',
          name: 'Upper-loop rotation (double Ultima Upsurge)',
          effect: 'Upper loop confirmed after the statue tiers, including back-to-back double Ultima Upsurge (with no adds or hard enrage); exact full late cast ordering remains unverified.',
          sources: [wiki, timeline, guide],
        },
        {
          kind: 'debuff',
          name: 'Failure penalties (Vulnerability Up / Damage Down — unconfirmed)',
          effect: 'Failing avoidable AoEs or statue gazes applies damage and penalties; exact Normal-mode status effect names, stacking, and cleansability remain unverified.',
          sources: [wiki],
        },
      ],
    },
  ],
};
