import type { Moveset, MovesetEntry, MovesetKind } from '../moveset';

const researchedOn = '2026-12-06';
const CB_TL =
  'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/06-ew/trial/hydaelyn.txt';
const CB_TR =
  'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/06-ew/trial/hydaelyn.ts';
const CW = 'https://ffxiv.consolegameswiki.com/wiki/The_Mothercrystal';

function entry(
  name: string,
  kind: MovesetKind,
  effect: string,
  sources: string[],
  options?: Pick<MovesetEntry, 'covers' | 'omit' | 'lethal'>,
): MovesetEntry {
  return { name, kind, effect, sources, ...options };
}

export const theMothercrystalMoveset: Moveset = {
  dutyId: 'the-mothercrystal',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'Square Enix Lodestone — The Mothercrystal',
      url: 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/044b34a37ca/',
      supports: 'Official Normal duty title, level, and party-size requirements.',
      accessed: researchedOn,
    },
    {
      title: 'Cactbot — The Mothercrystal (Hydaelyn Normal) timeline',
      url: CB_TL,
      supports:
        'Official English Normal caster/action names, ability IDs, add names (Crystal of Light, Echo of Hydaelyn, Mystic Refulgence), phase branches, and final-phase Lightwave loop (timeline offsets not treated as exact game timings).',
      accessed: researchedOn,
    },
    {
      title: 'Cactbot — The Mothercrystal (Hydaelyn Normal) triggers',
      url: CB_TR,
      supports:
        'Normal ability IDs, stance marker effect 8E1 (1B5 Anthelion/in, 1B4 Highest Holy/out, Dawn Mantle fallback Equinox/intercards), Normal Crystallize Ice/Stone spread/stack variants, tankbuster types, Parhelic Circle safe cue, and 5-hit Echoes stack.',
      accessed: researchedOn,
    },
    {
      title: 'FFXIV Online Wiki (Console Games Wiki) — The Mothercrystal',
      url: CW,
      supports:
        'Independent English Normal encounter description: lethal arena edge, Duty Support Willful/Will to Live buff, Dawn Mantle weapon/color tells, add phase Conviction wipe check and 6 crystals, Hydaelyn\'s Ray, Crystallize timing with Dawn Mantle, Parhelion/Subparhelion, Parhelic Circle, Lightwave, and Echoes.',
      accessed: researchedOn,
    },
  ],
  audit: {
    on: researchedOn,
    by: 'Astri',
    method: 'fresh-session',
    encounters: ['hydaelyn'],
    added: 0,
    notes: 'Cross-checked all stages with Normal Cactbot cast names and marker triggers plus the independent Normal walkthrough; verified red chakrams/in, green staff/out, blue sword shield/intercardinals; Stone stack and Ice spread after the stance hit, six crystals before Conviction, and stay stacked through five Echoes hits before crossing waves.',
  },
  sourceGap:
    'Documentary and Cactbot combat-data research only (no direct live combat log, video review, or current-patch in-game verification). Unconfirmed Normal details preserved as gaps: exact add-phase push trigger (Cactbot timeline notes a possible 70% HP or timed push); exact in-game visual cue on Hydaelyn during the Crystallize cast prior to spread/stack markers appearing during Dawn Mantle; whether the three Lightwave IDs (6693/6694/6695) or three Echoes IDs (65B5/65B6/65B7) encode distinct lane or pattern variants; Exodus raidwide ID discrepancy between hydaelyn.txt (65D2) and a hydaelyn.ts comment (662B); spelling variance between Cactbot/in-game Heros\'s Radiance / Heros\'s Sundering and Console Games Wiki Heroes\'s Radiance / Heroes\'s Sundering; unmapped Cactbot ignored/sync IDs (668F, 6CCE, 6CCF, 65CA, 65D1, 6C54, 6C55, 65B1, 659F, 65A0, 65A1, 65A9, 6E7A, 65AD, 65AE); exact failure debuffs (e.g., whether avoidable Normal AoEs apply Vulnerability Up); and whether any hard enrage exists after the final-phase Lightwave loop.',
  encounters: [
    {
      encounterId: 'hydaelyn',
      entries: [
        // Arena & duty-wide effects
        entry(
          'Outer arena edge (death wall)',
          'arena',
          'Touching the outer edge of the circular arena instantly kills the player (and resets the fight in Duty Support even if Willful stacks remain).',
          [CW],
          { lethal: true, covers: 'arena-edge' },
        ),
        entry(
          'Willful / Will to Live (Duty Support)',
          'debuff',
          'Duty Support only: players start with two stacks of Willful; lethal damage consumes a stack to trigger Will to Live (temporary immobilization and protection from most damage), though touching the arena wall still resets the battle.',
          [CW],
          {
            omit: 'Duty Support NPC-party safety buff only; does not apply in standard 8-player Duty Finder parties (wall contact still resets Duty Support).',
          },
        ),

        // Phase 1 & recurring weapon-stance casts
        entry(
          "Heros's Radiance",
          'cast',
          'Unavoidable raid-wide AoE opening Phase 1 (Cactbot ID 65D7; spelled "Heroes\'s Radiance" on Console Games Wiki).',
          [CB_TL, CB_TR, CW],
          { covers: 'raidwides' },
        ),
        entry(
          'Dawn Mantle',
          'cast',
          'Stance/weapon-change cast (ID 6C0C) with no orange floor telegraph: Hydaelyn switches to Dancer Chakrams (red icon -> Anthelion donut), White Mage Staff (green icon -> Highest Holy point-blank circle), or Paladin Sword & Shield (blue icon -> Equinox cardinal cross).',
          [CB_TL, CB_TR, CW],
          { covers: 'dawn-mantle-anthelion' },
        ),
        entry(
          'Anthelion',
          'cast',
          'Dancer Chakrams (red icon; Cactbot status 8E1 count 1B5) follow-up to Dawn Mantle (ID 65C8): large donut AoE around Hydaelyn; stand inside her hitbox to avoid.',
          [CB_TL, CB_TR, CW],
          { covers: 'dawn-mantle-anthelion' },
        ),
        entry(
          'Highest Holy',
          'cast',
          'White Mage Staff (green icon; Cactbot status 8E1 count 1B4) follow-up to Dawn Mantle (ID 65C7): large point-blank circle AoE under Hydaelyn; move away from her to avoid.',
          [CB_TL, CB_TR, CW],
          { covers: 'dawn-mantle-highest-holy' },
        ),
        entry(
          'Equinox',
          'cast',
          'Paladin Sword & Shield (blue icon; no 8E1 status in Normal) follow-up to Dawn Mantle (ID 65C3): plus/cross-shaped AoE spanning the width of her hitbox along cardinal directions; stand at intercardinals outside melee range.',
          [CB_TL, CB_TR, CW],
          { covers: 'dawn-mantle-equinox' },
        ),
        entry(
          "Mousa's Scorn",
          'cast',
          'Shared tankbuster (ID 65D6) following Anthelion in Dancer stance; both tanks stack together and mitigate.',
          [CB_TL, CB_TR, CW],
          { covers: 'mousas-scorn' },
        ),
        entry(
          "Magos's Radiance",
          'cast',
          'Unavoidable raid-wide AoE (ID 65D8) cast after Highest Holy in Phase 1 and after Parhelic Circle in the final phase.',
          [CB_TL, CB_TR, CW],
          { covers: 'raidwides' },
        ),
        entry(
          "Heros's Sundering",
          'cast',
          'Cone-shaped tankbuster cleave on the main tank (ID 65D5; spelled "Heroes\'s Sundering" on Console Games Wiki), used after Equinox in Phase 1 and the final phase; non-tanks stay clear of the tank.',
          [CB_TL, CB_TR, CW],
          { covers: 'heross-sundering' },
        ),

        // Add phase (Crystals of Light & Echo of Hydaelyn)
        entry(
          'Add phase transition (Crystals of Light)',
          'transition',
          'Hydaelyn becomes untargetable without a cast bar (Cactbot sync 65D3; voiceline "Crystals of Light, to me!") and moves the party onto a rainbow-colored disc arena with six crystals; exact HP or timed push threshold is unconfirmed.',
          [CB_TL, CW],
          { covers: 'crystals-of-light' },
        ),
        entry(
          'Crystal of Light',
          'add',
          'Six targetable crystals spawned around the rainbow disc during the add phase; all six must be destroyed before the Conviction gauge reaches 100.',
          [CB_TL, CW],
          { lethal: true, covers: 'crystals-of-light' },
        ),
        entry(
          'Conviction gauge (100% wipe)',
          'enrage',
          'Add-phase duty gauge that fills until all six Crystals of Light are destroyed; reaching 100 wipes the party.',
          [CW],
          { lethal: true, covers: 'crystals-of-light' },
        ),
        entry(
          'Echo of Hydaelyn',
          'add',
          "Untargetable adds outside the rainbow disc during the add phase that cast Hydaelyn's Ray, Crystallize, Crystalline Stone III, and Crystalline Blizzard III.",
          [CB_TL, CB_TR, CW],
          { covers: 'crystals-of-light' },
        ),
        entry(
          "Hydaelyn's Ray",
          'cast',
          'Proximity-based line attack cast by Echo of Hydaelyn during the add phase (ID 65CC): a bright pulsing orange line cuts across the center of the disc; stand near the outer edge away from the line (without touching the lethal wall) to minimize damage.',
          [CB_TL, CW],
          { covers: 'hydaelyns-ray' },
        ),
        entry(
          'Exodus',
          'transition',
          'Massive uncasted raid-wide AoE ending the add phase and returning the party to the original arena for the final phase (Cactbot sync 65BB -> 65D2; hydaelyn.ts comment also notes 662B); mitigate and heal heavily.',
          [CB_TL, CB_TR, CW],
          { covers: 'crystals-of-light' },
        ),

        // Crystallize (add phase & final phase Normal variants)
        entry(
          'Crystallize',
          'cast',
          'Stores one of two Normal elemental follow-ups: Ice (ID 659C from Hydaelyn / 6CCD from Echo -> Crystalline Blizzard III spread) or Stone (ID 659E from Hydaelyn / 6C51 from Echo -> Crystalline Stone III party stack). In the final phase, cast before Dawn Mantle; markers appear during Dawn Mantle and resolve shortly after the weapon AoE, so dodge Dawn Mantle first then spread or stack.',
          [CB_TL, CB_TR, CW],
          { covers: 'crystallize-stone' },
        ),
        entry(
          'Crystalline Stone III',
          'cast',
          'Normal Stone follow-up to Crystallize (ID 6C59, cast by Echo of Hydaelyn in the add phase and Hydaelyn in the final phase): single party stack marker; group together to share damage (immediately after dodging Dawn Mantle in the final phase).',
          [CB_TL, CB_TR, CW],
          { covers: 'crystallize-stone' },
        ),
        entry(
          'Crystalline Blizzard III',
          'cast',
          'Normal Ice follow-up to Crystallize (ID 6C5A, cast by Echo of Hydaelyn in the add phase and Hydaelyn in the final phase): circular AoE markers on players; spread so circles do not overlap (immediately after dodging Dawn Mantle in the final phase).',
          [CB_TL, CB_TR, CW],
          { covers: 'crystallize-blizzard' },
        ),

        // Final phase unique mechanics & loop
        entry(
          'Parhelic Circle',
          'cast',
          'Spawns a green snowflake-shaped geometric floor pattern (ID 65AC) telegraphing circular Incandescence AoEs at the center and line endpoints; avoid the center and line tips and stand outside the shorter lines.',
          [CB_TL, CB_TR, CW],
          { covers: 'parhelic-circle' },
        ),
        entry(
          'Mystic Refulgence',
          'add',
          'Untargetable light entities spawned by Parhelic Circle (Cactbot sync IDs 65AD/65AE) that detonate Incandescence at the pattern center and line tips.',
          [CB_TL, CB_TR],
          { covers: 'parhelic-circle' },
        ),
        entry(
          'Incandescence',
          'cast',
          'Circular AoE blasts (ID 65CD) fired by Mystic Refulgence at the center and line tips of the Parhelic Circle floor pattern.',
          [CB_TL, CB_TR, CW],
          { covers: 'parhelic-circle' },
        ),
        entry(
          'Parhelion',
          'cast',
          'Launches three sequential sets of chakrams outward from Hydaelyn in line AoEs (ID 65B0; Beacon 65CE) that explode in spawn order with safe gaps between sets; immediately followed by Subparhelion.',
          [CB_TL, CB_TR, CW],
          { covers: 'parhelion-subparhelion' },
        ),
        entry(
          'Subparhelion',
          'cast',
          'Recalls the chakrams placed by Parhelion (ID 6C56; Beacon 65CF) to fire three sequential return line AoEs back through the center, covering the entire arena across the three waves; stand beside the first set and step into its cleared space after it explodes to dodge sets two and three.',
          [CB_TL, CB_TR, CW],
          { covers: 'parhelion-subparhelion' },
        ),
        entry(
          'Beacon',
          'cast',
          'Sequential line AoE blasts fired by the Parhelion chakrams in three ordered waves outward during Parhelion (ID 65CE) and returning through center during Subparhelion (ID 65CF).',
          [CB_TL, CB_TR, CW],
          { covers: 'parhelion-subparhelion' },
        ),
        entry(
          'Radiant Halo',
          'cast',
          'Unavoidable raid-wide AoE (ID 65D0) cast in the final phase after Heros\'s Sundering before the Lightwave loop begins.',
          [CB_TL, CB_TR, CW],
          { covers: 'raidwides' },
        ),
        entry(
          'Lightwave',
          'cast',
          'Spawns four large waves of light at the arena edges (IDs 6693/6694/6695) that slowly sweep across the room in two staggered pairs (two start moving before the other two); move to an unaffected lane or dodge around the waves as they pass (lane/pattern differences among the three IDs are unverified).',
          [CB_TL, CB_TR, CW],
          { covers: 'lightwave-echoes' },
        ),
        entry(
          'Echoes',
          'cast',
          'Multi-hit party stack marker (IDs 65B5/65B6/65B7; 5 hits per Cactbot) cast immediately after Lightwave; stay stacked until all hits finish, then move clear of the approaching lightwaves.',
          [CB_TL, CB_TR, CW],
          { covers: 'lightwave-echoes' },
        ),
        entry(
          'Final phase branching and Lightwave loop',
          'transition',
          'After Exodus, Hydaelyn branches into either Parhelic Circle first or Parhelion/Subparhelion first (performing the other second), converges at Equinox -> Heros\'s Sundering -> Radiant Halo, and then loops Lightwave -> Echoes -> Crystallize + Dawn Mantle (random stance) until defeated; no post-add hard enrage is documented.',
          [CB_TL, CB_TR],
          { covers: 'lightwave-echoes' },
        ),
      ],
    },
  ],
};
