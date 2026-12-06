import type { Moveset } from '../moveset';

const researchedOn = '2026-12-06';
const timeline = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/06-ew/trial/zodiark.txt';
const triggers = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/06-ew/trial/zodiark.ts';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/The_Dark_Inside';

export const theDarkInsideMoveset: Moveset = {
  dutyId: 'the-dark-inside',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'Square Enix Lodestone — The Dark Inside',
      url: 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/6eed2137942/',
      supports: 'Official Normal duty title, level, and party-size requirements.',
      accessed: researchedOn,
    },
    {
      title: 'Cactbot Normal timeline — zodiark.txt',
      url: timeline,
      supports:
        'Official Normal action names, actor sources (Zodiark, Arcane Sigil, Behemoth, Python), action IDs, phase cutscene sync, overlaps, and late-phase loop ordering; timeline offsets are reference cues, not guaranteed game timings.',
      accessed: researchedOn,
    },
    {
      title: 'Cactbot Normal triggers — zodiark.ts',
      url: triggers,
      supports:
        'Normal StartsUsing trigger IDs (Ania 6B62; Algedon 67D1 NE and 67D2 NW with knockback note), localized official ability/actor names, and explicit unverified TODOs.',
      accessed: researchedOn,
    },
    {
      title: 'FFXIV Online Wiki — The Dark Inside',
      url: wiki,
      supports:
        'Level 83 Patch 6.0 Normal trial metadata, open arena edges, Phase 1/Phase 2 mechanics, Exoterikos triangle/square rune geometry, Paradeigma Behemoth/Python patterns, Astral Flow 90-degree rotation, Triple Esoteric Ray order, Algedon diagonal knockback, Astral Eclipse 3x3 star constellations, and Trimorphos Exoterikos.',
      accessed: researchedOn,
    },
  ],
  audit: {
    on: researchedOn,
    by: 'Astri',
    method: 'fresh-session',
    encounters: ['zodiark'],
    added: 0,
    notes: 'Compared both phases against Cactbot raw cast names, actor triggers, and an independent Normal walkthrough; verified Kokytos, the corner charge and pairings of animal movement/rotation and constellation impacts. No adds gauge or minimum item level documented; retained exact sigil-ID and overlap uncertainties.',
  },
  sourceGap:
    'Local documentary and Cactbot data only; no live combat log, video, or current-patch in-game verification. No targetable add phase, add/duty gauge, wipe checkpoint, or hard enrage is documented in the local Normal sources (all summoned entities are untargetable). Remaining unverified details kept as gaps: exact English shape pairing between Esoteric Dyad (67CB) and Esoteric Sect (67CC) versus the square half-arena and triangle opposite-corners cone runes; whether the late Triple Esoteric Ray overlap is always Esoteric Sect; exact clockwise vs counter-clockwise rotation mapping among Astral Flow IDs (6EC9, 662F, 6630) and the in-game name of its hold-in-place status; phase placement discrepancy for Adikia (67D8, listed under Phase 1 on the wiki but recorded in Phase 2 in zodiark.txt); whether Normal Ania (6B62/67D5/67D4) has AoE splash; hit count of the single unlabeled Phase 2 Styx (67DA) timeline entry; whether Algedon knockback can be negated by knockback immunity; whether Astral Eclipse constellation orders are fixed or random; Vulnerability Up triggers; and unnamed ignored/sync Cactbot IDs (-ii 664F, 6650, 6CD4, 63A8, 67D9, 67DC, 67CE, 67D3; cutscene sync 67DD).',
  encounters: [
    {
      encounterId: 'zodiark',
      entries: [
        {
          kind: 'arena',
          name: 'Open platform edges and boss position',
          effect:
            'Four-sided platform with open edges where falling or being knocked off kills players; Zodiark is confined to a single side of the arena (moving outside the edges for Algedon and Astral Eclipse).',
          sources: [wiki, triggers],
          lethal: true,
          covers: 'algedon',
        },
        {
          kind: 'cast',
          name: 'Kokytos',
          effect:
            'Reduces the entire party to 1 HP (Phase 1 ID 6C27 at fight start; Phase 2 ID 6C5F after Astral Eclipse and Styx); heal the party up before subsequent damage.',
          sources: [wiki, timeline, triggers],
          covers: 'kokytos',
        },
        {
          kind: 'cast',
          name: 'Exoterikos',
          effect:
            'Zodiark fires a color-coded beam to an arena side to spawn an Arcane Sigil (Phase 1 ID 6C36; Phase 2 ID 67C1): purple beam with blue/purple triangle rune creates a wide cone from the marker to the two opposite corners, while red/pink beam with square rune hits the adjacent half of the arena. Later overlaps Paradeigma, Adikia, and Triple Esoteric Ray.',
          sources: [wiki, timeline, triggers],
          covers: 'exoterikos',
        },
        {
          kind: 'add',
          name: 'Arcane Sigil',
          effect:
            'Untargetable edge sigil spawned by Exoterikos, Trimorphos Exoterikos, and Triple Esoteric Ray that resolves Esoteric Dyad (67CB), Esoteric Sect (67CC), and Esoteric Ray (67CA).',
          sources: [timeline, triggers],
          covers: 'exoterikos',
        },
        {
          kind: 'cast',
          name: 'Esoteric Dyad',
          effect:
            'Arcane Sigil AoE (ID 67CB) triggered by Exoterikos and Trimorphos Exoterikos; resolves one of the two documented sigil geometries (adjacent-half square or wide opposite-corners triangle cone; exact English Dyad-vs-Sect shape pairing is not explicitly stated in local sources). Also overlaps Paradeigma and Adikia.',
          sources: [wiki, timeline, triggers],
        },
        {
          kind: 'cast',
          name: 'Esoteric Sect',
          effect:
            'Arcane Sigil AoE (ID 67CC) triggered by Exoterikos and Trimorphos Exoterikos; resolves the other documented sigil geometry (adjacent-half square or wide opposite-corners triangle cone; exact English Dyad-vs-Sect shape pairing is not explicitly stated in local sources). Timeline records Esoteric Sect overlapping Triple Esoteric Ray in Phase 2.',
          sources: [wiki, timeline, triggers],
        },
        {
          kind: 'cast',
          name: 'Ania',
          effect:
            'Moderate-damage tankbuster (StartsUsing ID 6B62; Ability IDs 67D5 in Phase 1 and 67D4 in Phase 2); mitigate and heal the tank (whether Normal Ania has splash damage is not specified in local sources).',
          sources: [wiki, timeline, triggers],
          covers: 'ania',
        },
        {
          kind: 'cast',
          name: 'Paradeigma',
          effect:
            'Summons untargetable Behemoth or Python concepts onto the platform (Phase 1 ID 67C8; Phase 2 ID 67BF). Fires directly in Phase 1 (including overlapping Exoterikos); in Phase 2, most casts are followed by Astral Flow before the summoned attacks resolve.',
          sources: [wiki, timeline],
          covers: 'paradeigma',
        },
        {
          kind: 'add',
          name: 'Behemoth',
          effect:
            'Pair of untargetable concepts summoned by Paradeigma ("A behemoth concept is brought into creation!"), spawning in adjacent or diagonally opposite quadrants to cast Meteoros Eidolon.',
          sources: [wiki, timeline, triggers],
          covers: 'paradeigma',
        },
        {
          kind: 'cast',
          name: 'Meteoros Eidolon',
          effect:
            'Behemoth attack (ID 67C6): two quadrant-sized circle AoEs cover two quadrants of the platform, leaving the other two quadrants safe. In Phase 2, Astral Flow rotates the Behemoths 90 degrees before detonation.',
          sources: [wiki, timeline],
          covers: 'paradeigma',
        },
        {
          kind: 'add',
          name: 'Python',
          effect:
            'Pair of untargetable snake concepts summoned by Paradeigma ("A python concept is brought into creation!") that cast Opheos Eidolon across the platform.',
          sources: [wiki, timeline, triggers],
          covers: 'paradeigma',
        },
        {
          kind: 'cast',
          name: 'Opheos Eidolon',
          effect:
            'Python attack (ID 67C7; timeline notes ACT may occasionally attribute source to Zodiark/Behemoth): two line AoEs across the platform each covering one-quarter of the platform width, leaving safe lanes between and outside the lines. In Phase 2, Astral Flow rotates the Pythons 90 degrees before they fire.',
          sources: [wiki, timeline],
          covers: 'paradeigma',
        },
        {
          kind: 'cast',
          name: 'Phlegethon',
          effect:
            'Three consecutive waves of player-targeted ground AoEs (Phase 1 ID 67D0; Phase 2 ID 67CF; spelled "Phlegeton" in wiki prose); keep moving to avoid. Overlaps Trimorphos Exoterikos in late Phase 2.',
          sources: [wiki, timeline],
          covers: 'phlegethon',
        },
        {
          kind: 'cast',
          name: 'Styx',
          effect:
            'Extremely high-damage multi-hit stack marker hitting repeatedly in a row (Phase 1 ID 67DB x5; Phase 2 ID 67DA x5, plus one timeline entry labeled "Styx" without hit count); stack with mitigation and sustained healing to survive.',
          sources: [wiki, timeline],
          lethal: true,
          covers: 'styx',
        },
        {
          kind: 'transition',
          name: 'Complete Control',
          effect:
            'Phase 1-to-Phase 2 transformation (StartsUsing/Ability ID 6734) during which Zodiark becomes untargetable for a voiced cutscene (timeline sync ID 67DD) before returning targetable with Phase 2 mechanics.',
          sources: [wiki, timeline],
          omit: 'Untargetable voiced transformation cutscene into Phase 2 with no damage or dodge check; noted in the Detailed phase sequence.',
        },
        {
          kind: 'cast',
          name: 'Astral Flow',
          effect:
            'Used after most Phase 2 Paradeigma casts before the summoned animals fire (ID 6EC9; later IDs 662F/6630; exact ID-to-rotation-direction mapping not documented in local sources). Holds all players in place while rotating the platform and active Behemoth/Python attacks 90 degrees; pre-position for the post-rotation safe spot before movement locks.',
          sources: [wiki, timeline, triggers],
          covers: 'astral-flow',
        },
        {
          kind: 'cast',
          name: 'Adikia',
          effect:
            'Two fists strike the left and right sides of the platform as large circles meeting at the center (ID 67D8), leaving safe zones at the north and south. Wiki lists Adikia under Phase 1, while Cactbot timeline records 67D8 in Phase 2 (including overlapping Esoteric Dyad).',
          sources: [wiki, timeline],
          covers: 'adikia',
        },
        {
          kind: 'cast',
          name: 'Triple Esoteric Ray',
          effect:
            'Zodiark cast (ID 67C4) priming three non-lingering lasers across the platform in one of two orders: left and right sides first then center, or center first then left and right sides. Later overlaps Exoterikos (Esoteric Sect).',
          sources: [wiki, timeline, triggers],
          covers: 'triple-esoteric-ray',
        },
        {
          kind: 'cast',
          name: 'Esoteric Ray',
          effect:
            'Two-wave Arcane Sigil laser resolutions (ID 67CA; single action ID for both sides-first and center-first orders) fired during Triple Esoteric Ray; step into the first laser lane as soon as it fires to avoid the follow-up.',
          sources: [wiki, timeline, triggers],
          covers: 'triple-esoteric-ray',
        },
        {
          kind: 'cast',
          name: 'Algedon',
          effect:
            'Zodiark moves to the front-left or front-right corner and strikes diagonally across the entire platform with a very brief ground telegraph, knocking anyone hit off the open platform to their death. ID 67D1 calls NE (NE/SW safe); ID 67D2 calls NW (triggers warn of knockback; NW/SE diagonal counterpart implied by corner tell).',
          sources: [wiki, timeline, triggers],
          lethal: true,
          covers: 'algedon',
        },
        {
          kind: 'cast',
          name: 'Astral Eclipse',
          effect:
            'Zodiark turns untargetable (ID 67C3) and moves counter-clockwise outside the other three platform sides, tethering the center to three sky star constellations in order before returning targetable. Each constellation maps meteor strikes onto a 3x3 grid oriented from the platform: (1) top-right, full middle row, and bottom-left; (2) all four corners; or (3) center plus/cross (top-center, middle row, bottom-center).',
          sources: [wiki, timeline, triggers],
          covers: 'astral-eclipse',
        },
        {
          kind: 'cast',
          name: 'Explosion',
          effect:
            'Three sequential meteor detonations (ID 67CD: Explosion 1, 2, 3) resolving the three Astral Eclipse sky constellations in order; move between safe tiles on the 3x3 grid for each strike.',
          sources: [wiki, timeline],
          covers: 'astral-eclipse',
        },
        {
          kind: 'cast',
          name: 'Trimorphos Exoterikos',
          effect:
            'Phase 2 cast (StartsUsing ID 67C2) placing three sequential Exoterikos sigils (Esoteric Dyad 67CB / Esoteric Sect 67CC), one on each of the three sides of the platform in a random order; dodge each sigil in sequence (later overlaps Phlegethon x3).',
          sources: [wiki, timeline],
          covers: 'trimorphos-exoterikos',
        },
        {
          kind: 'transition',
          name: 'Phase 2 repeat loop',
          effect:
            'After Astral Eclipse, Phase 2 repeats its late sequence (Trimorphos Exoterikos + Phlegethon, Styx, Algedon, Paradeigma + Astral Flow + Opheos Eidolon, Styx, Exoterikos + Triple Esoteric Ray + Esoteric Sect, Ania) without repeating Astral Eclipse until Zodiark is defeated.',
          sources: [wiki, timeline],
          omit: 'Repeats already-documented Phase 2 mechanics (omitting Astral Eclipse) until defeat; noted in the Detailed phase sequence.',
        },
      ],
    },
  ],
};
