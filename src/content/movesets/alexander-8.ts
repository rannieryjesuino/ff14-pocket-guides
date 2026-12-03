import type { Moveset } from '../moveset';

const CW = 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Burden_of_the_Son';
const AK = 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-burden-of-the-son.html';
const CB_TXT = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/03-hw/raid/a8n.txt';
const CB_TS = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/03-hw/raid/a8n.ts';
const XIV =
  'https://v2.xivapi.com/api/sheet/Action?rows=5679,5682,5686,5692,5712,5736,5934,5935,5936,5937,5938,5939,5940,5941,5942,5943,5944,5945,5946,5947,5948,5949,5950,5951,5952,5953,5954,5955,5956,5957,5958,5959,5960,5961,5962,5963,5964,5965,5966,5967,5968,5969,5970,5971,5972,5973,5974,5975,5976&fields=Name,Cast100ms,EffectRange,XAxisModifier,CastType,Unknown15';
const XIV_ST =
  'https://v2.xivapi.com/api/sheet/Status?rows=17,67,149,202,285,287,658,1016,1020,1021,1022,1044&fields=Name,CanDispel,MaxStacks,Description';
const researchedOn = '2026-12-03';

export const alexander8Moveset: Moveset = {
  dutyId: 'alexander-8',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'Console Games Wiki — Alexander - The Burden of the Son',
      url: CW,
      supports:
        'Normal-mode (iLvl 200, Patch 3.2) phase progression across Onslaughter, Brawler & Vortexer, Swindler & Blaster, and Brute Justice, including Abbreviated Intermission and 10-second enrage countdown.',
      accessed: researchedOn,
    },
    {
      title: 'Akurōsia — Alexander - The Burden of the Son combat data',
      url: AK,
      supports:
        'Normal-mode enemy/add roster (Onslaughter, Steam Regulator A/B, Steam Gasket, Brawler, Vortexer, Swindler, Blaster, Blaster Mirage, Hidden Mine, Steam Bomb, Brute Justice), action IDs, and status durations.',
      accessed: researchedOn,
    },
    {
      title: 'Cactbot — A8 Normal timeline (a8n.txt)',
      url: CB_TXT,
      supports:
        'Exact Normal-mode timeline sequence, Abbreviated Intermission mechanics, absence of Savage Intermission 2 / Gavel / Winged Justice, and 12-minute auto-clean enrage note.',
      accessed: researchedOn,
    },
    {
      title: 'Cactbot — A8 Normal triggers (a8n.ts)',
      url: CB_TS,
      supports:
        'Headmarker mappings (Enumeration 0040–0042, Long Needle stack 003E, Mirage 0008, Ice Missile 0043), Low/High Arithmeticks callouts, and Long Needle + Flarethrower active-tank overlap.',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Action sheet (Midas A8 Normal)',
      url: XIV,
      supports:
        'Exact English action spellings, cast times, effect ranges, line widths, and cast types across 0x162F–0x1668 and 0x172E–0x1758 including Final Sentence (5975).',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Status sheet (Midas A8 Normal)',
      url: XIV_ST,
      supports:
        'Verified status names, Esuna/CanDispel flags (Paralysis curable; Frostbite, Sludge, Leaden, Magic Vulnerability Up, Vulnerability Up, Damage Down, Stun non-curable), and descriptions.',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Gamer Escape and Fandom returned HTTP 403 Forbidden and ffxiv.guide/hw/a8 failed to fetch; Console Games Wiki, Akurōsia GitHub mirror, Cactbot a8n.txt/a8n.ts, and XIVAPI v2 corroborated the Normal-mode encounter and Savage exclusions.',
  audit: {
    on: '2026-12-03',
    by: 'antigravity/subagent (session 633a93f7-add0-4696-8ceb-fdff4c9cc919)',
    method: 'subagent',
    encounters: ['brute-justice'],
    added: 0,
    notes:
      'All Normal-mode actions/statuses confirmed against CGW, Akurosia, Cactbot a8n.txt/a8n.ts, and XIVAPI v2; Discharge omit confirmed. Fixed 0x1636 proximity telegraph attribution to 100-megatonze Shock, removed Blaster casts from Normal Abbreviated Intermission, and corrected Minefield Steam Bombs to invisible mines.',
  },
  encounters: [
    {
      encounterId: 'brute-justice',
      entries: [
        {
          name: 'Continuous multi-phase encounter (no checkpoint)',
          kind: 'transition',
          effect:
            'Single-arena continuous fight progressing from Onslaughter to Brawler & Vortexer, Swindler & Blaster, and Brute Justice with no mid-fight checkpoint; wiping at any stage resets to Onslaughter.',
          sources: [CW, CB_TXT],
          omit: 'Encounter-wide four-phase progression rule explained in Overview and Detailed phase timeline.',
        },
        {
          name: 'Discharge',
          kind: 'cast',
          effect: 'Instant single-target auto-attack (0x172E) used by Onslaughter on the main tank.',
          sources: [AK, XIV],
          omit: 'Standard un-telegraphed boss auto-attack on the active tank (ignored in Cactbot timeline).',
        },
        {
          name: 'Hydrothermal Missile',
          kind: 'cast',
          effect:
            'Instant 3y AoE magic tankbuster (0x172F) on Onslaughter’s primary target; hits hard alongside Perpetual Ray’s Magic Vulnerability Up and splashes nearby melee.',
          sources: [CW, AK, CB_TS, XIV],
          covers: 'perpetual-ray',
        },
        {
          name: 'Perpetual Ray',
          kind: 'cast',
          effect:
            '4.0s cast (0x1730) dealing heavy single-target magic damage and inflicting Magic Vulnerability Up (~11–12s, non-Esuna-able), making follow-up Hydrothermal Missiles lethal without a tank swap or heavy mitigation.',
          sources: [CW, AK, CB_TS, XIV, XIV_ST],
          covers: 'perpetual-ray',
          lethal: true,
        },
        {
          name: 'Mega Beam (Onslaughter)',
          kind: 'cast',
          effect:
            '4.0s cast (0x1732) firing an untelegraphed 70y × 6y frontal line AoE toward a random player, dealing heavy damage, knockback, and Vulnerability Up; move out of Onslaughter’s front. Also used during Brute Justice’s Abbreviated Intermission.',
          sources: [CW, AK, CB_TS, XIV],
          covers: 'mega-beam',
        },
        {
          name: 'Seed of the Sky',
          kind: 'cast',
          effect:
            '3.0s cast (0x1731) placing 5y AoE circles beneath players that deal heavy damage and inflict Vulnerability Up and Damage Down.',
          sources: [CW, AK, XIV],
          covers: 'seed-of-the-sky',
        },
        {
          name: 'Execution',
          kind: 'cast',
          effect:
            '3.0s cast (0x1632) summoning two Steam Regulator A and two Steam Regulator B adds around the arena.',
          sources: [CW, AK, CB_TS, XIV],
          covers: 'steam-regulators',
        },
        {
          name: 'Steam Regulator A & Steam Regulator B (Retribution)',
          kind: 'add',
          effect:
            'Four stationary adds spawned by Execution; DPS burn them quickly before they trigger Retribution (0x1734/0x1735), a 100y raidwide AoE inflicting stacking Vulnerability Up and Damage Down per surviving regulator.',
          sources: [CW, AK, CB_TXT, XIV],
          covers: 'steam-regulators',
          lethal: true,
        },
        {
          name: 'Discoid',
          kind: 'cast',
          effect:
            '3.0s cast (0x162F) tethering four Steam Gasket orbs to random players; non-tethered players (ideally tanks) intercept the drifting orbs before they reach their tethered targets.',
          sources: [CW, AK, CB_TXT, XIV],
          covers: 'discoid',
          lethal: true,
        },
        {
          name: 'Steam Gasket (Explosion)',
          kind: 'add',
          effect:
            'Drifting orb spawned by Discoid that detonates with Explosion (0x1733, 4y AoE); kills the tethered player on contact, so tanks intercept each orb away from teammates.',
          sources: [CW, AK, XIV],
          covers: 'discoid',
          lethal: true,
        },
        {
          name: 'Brawler & Vortexer',
          kind: 'add',
          effect:
            'First robot duo dropping simultaneously when Onslaughter is defeated; each tank picks up one boss and pulls them to opposite sides of the arena (e.g., east and west) faced away from the party.',
          sources: [CW, AK, CB_TXT],
          covers: 'brawler-vortexer',
        },
        {
          name: 'Magicked Mark (Brawler)',
          kind: 'cast',
          effect: 'Instant single-target magic tankbuster (0x173B) on Brawler’s main target.',
          sources: [CW, AK, XIV],
          covers: 'brawler-vortexer',
        },
        {
          name: 'Attachment (Single Buster & Double Buster)',
          kind: 'cast',
          effect:
            'Brawler equips one or two arm cannons (0x163C) with no ground telegraph: one cannon fires Single Buster (0x173C, 70y × 8y heavy line on the main tank — party steps away), while two cannons fire Double Buster (0x173D, 70y × 16y shared stack line — party stacks in front). Also used in Brute Justice’s Abbreviated Intermission.',
          sources: [CW, AK, CB_TXT, XIV],
          covers: 'attachment',
          lethal: true,
        },
        {
          name: 'Brute Force (Vortexer)',
          kind: 'cast',
          effect: 'Instant single-target tankbuster (0x1744) on Vortexer’s main target.',
          sources: [CW, AK, CB_TXT, XIV],
          covers: 'brawler-vortexer',
        },
        {
          name: 'Ballistic Missile',
          kind: 'cast',
          effect: 'Instant trigger action (0x1650) initiating Vortexer’s Ice Missile and Earth Missile mechanics.',
          sources: [AK, CB_TXT, XIV],
          covers: 'ice-earth-missile',
        },
        {
          name: 'Ice Missile',
          kind: 'cast',
          effect:
            'Marks a player (0043) and drops a 6y persistent ice puddle (0x1746) at their location when the marker expires, dealing damage and inflicting non-Esuna-able Frostbite DoT; drop near the edge.',
          sources: [CW, AK, CB_TS, XIV, XIV_ST],
          covers: 'ice-earth-missile',
        },
        {
          name: 'Earth Missile',
          kind: 'cast',
          effect:
            '3.0s cast (0x1745) dropping a 5y persistent earth/lava puddle under a player; standing in it inflicts non-Esuna-able Sludge DoT and Leaden movement slow.',
          sources: [CW, AK, CB_TXT, XIV, XIV_ST],
          covers: 'ice-earth-missile',
        },
        {
          name: 'Super Cyclone',
          kind: 'cast',
          effect:
            '3.0s cast (0x1747) dealing 80y raidwide wind damage and knocking players back; avoid getting pushed into Ice Missile or Earth Missile puddles (or use Arm’s Length / Surecast).',
          sources: [CW, AK, CB_TS, XIV],
          covers: 'super-cyclone',
        },
        {
          name: 'Swindler & Blaster',
          kind: 'add',
          effect:
            'Second robot duo dropping simultaneously after Brawler & Vortexer fall; tanks pull them to opposite sides (e.g., north and south) so Swindler is kept away from Blaster.',
          sources: [CW, AK, CB_TXT],
          covers: 'swindler-blaster',
        },
        {
          name: 'Allied Arithmeticks',
          kind: 'debuff',
          effect:
            'Status buff (0x3FC) gained by Swindler whenever another boss is nearby, boosting its attributes based on nearby allies; keep Swindler separated from Blaster.',
          sources: [CW, AK, XIV_ST],
          covers: 'swindler-blaster',
        },
        {
          name: 'Brute Force (Blaster)',
          kind: 'cast',
          effect: 'Instant single-target tankbuster (0x1738) on Blaster’s main target.',
          sources: [CW, AK, CB_TXT, XIV],
          covers: 'swindler-blaster',
        },
        {
          name: 'Mind Blast',
          kind: 'cast',
          effect: 'Instant 80y raidwide magic AoE (0x1739) cast repeatedly by Blaster; mitigate and heal through.',
          sources: [CW, AK, CB_TXT, XIV],
          covers: 'raidwides-mind-short',
        },
        {
          name: 'Blaster Mirage (Mirage & Supercharge)',
          kind: 'add',
          effect:
            'Players marked with a blue arrow (0008) have a Blaster Mirage clone drop on them (Mirage, 0x1748, 5y AoE), which then casts 5.0s Supercharge (0x1749, 70y × 5y line dash inflicting Vulnerability Up); dodge out of each clone’s front.',
          sources: [CW, AK, CB_TS, XIV],
          covers: 'blaster-mirage',
        },
        {
          name: 'Magicked Mark (Swindler)',
          kind: 'cast',
          effect: 'Instant single-target magic tankbuster (0x173F) on Swindler’s main target.',
          sources: [CW, AK, CB_TXT, XIV],
          covers: 'swindler-blaster',
        },
        {
          name: 'Height (Low Arithmeticks, High Arithmeticks & Height Error)',
          kind: 'cast',
          effect:
            '5.0s cast (0x1740) checking player elevation while half the floor rises (Magnetic Levitation): stand on HIGH ground with red Low Arithmeticks (0x3FD) and on LOW ground with blue/purple High Arithmeticks (0x3FE), or take heavy Height Error (0x1741) damage and Vulnerability Up. Also occurs during Brute Justice’s Abbreviated Intermission.',
          sources: [CW, AK, CB_TS, XIV, XIV_ST],
          covers: 'height',
        },
        {
          name: 'Enumeration',
          kind: 'cast',
          effect:
            'Marks a player with a 5y circle and 2, 3, or 4 overhead orbs (0040/0041/0042, 0x1742); exactly that number of players must stand inside the circle, or everyone hit takes heavy damage and Vulnerability Up.',
          sources: [CW, AK, CB_TS, XIV],
          covers: 'enumeration',
        },
        {
          name: 'Transform (Brute Justice)',
          kind: 'transition',
          effect:
            'When Swindler & Blaster are defeated, all five robots merge into Brute Justice, landing with Transform (0x1758) for 80y raidwide damage and knockback.',
          sources: [CW, AK, CB_TXT, XIV],
          covers: 'transform-brute-justice',
        },
        {
          name: 'Double Rocket Punch',
          kind: 'cast',
          effect:
            '4.0s cast (0x174E) hitting Brute Justice’s primary target in a 3y shared tankbuster AoE; both tanks stack in front to split damage (or invuln).',
          sources: [CW, AK, CB_TS, XIV],
          covers: 'double-rocket-punch',
          lethal: true,
        },
        {
          name: 'Flarethrower',
          kind: 'cast',
          effect:
            'Instant 31y frontal cone AoE (0x174D) on the active tank; keep Brute Justice faced away from the raid, and the active tank must stay out of the party stack when Flarethrower overlaps Long Needle after J Kick.',
          sources: [CW, AK, CB_TS, XIV],
          covers: 'flarethrower',
        },
        {
          name: 'Missile Command',
          kind: 'cast',
          effect: 'Instant trigger action (0x1668) initiating Brute Justice’s Long Needle and Short Needle volleys.',
          sources: [AK, CB_TXT, XIV],
          covers: 'long-needle',
        },
        {
          name: 'Long Needle',
          kind: 'cast',
          effect:
            '3.0s cast (0x1754/0x1755) placing 6y AoEs under 4 players (inflicting Vulnerability Up and Damage Down) alongside a 6y stack marker (003E) on 1 player; non-active-tank players stack on the marker while dodging the 4 ground AoEs.',
          sources: [CW, AK, CB_TS, XIV],
          covers: 'long-needle',
        },
        {
          name: 'Short Needle',
          kind: 'cast',
          effect: 'Three consecutive 80y raidwide AoE volleys (0x1753, ~6s total); mitigate and heal through.',
          sources: [CW, AK, CB_TS, XIV],
          covers: 'raidwides-mind-short',
        },
        {
          name: 'Apocalyptic Ray',
          kind: 'cast',
          effect:
            '3.0s cast (0x1751) turning Brute Justice toward a player and channeling a ~5s 25y frontal cone laser barrage (0x1752) that deals heavy damage and stacks Vulnerability Up each tick; move behind or beside the boss.',
          sources: [CW, AK, CB_TS, XIV],
          covers: 'apocalyptic-ray',
          lethal: true,
        },
        {
          name: 'Super Jump',
          kind: 'cast',
          effect:
            '4.0s cast (0x1750) leaping onto a targeted player for a 10y splash AoE that inflicts Stun and Vulnerability Up; bait away or spread out.',
          sources: [CW, AK, CB_TS, XIV, XIV_ST],
          covers: 'super-jump',
        },
        {
          name: 'Mega Beam (Brute Justice)',
          kind: 'cast',
          effect:
            '4.0s cast (0x174F) firing an untelegraphed 70y × 6y frontal line AoE toward a random player, dealing heavy damage, knockback, and Vulnerability Up; move out of the boss’s front.',
          sources: [CW, AK, CB_TS, XIV],
          covers: 'mega-beam',
        },
        {
          name: 'J Kick',
          kind: 'cast',
          effect:
            'Brute Justice leaps untargetably off-arena and slams into the center with an 80y raidwide AoE (0x1756); heal through. The first J Kick triggers the Abbreviated Intermission.',
          sources: [CW, AK, CB_TXT, XIV],
          covers: 'transform-brute-justice',
        },
        {
          name: 'Abbreviated Intermission (robot split)',
          kind: 'transition',
          effect:
            'Occurs once after the first J Kick: Brute Justice splits into the robots around the arena where Hidden Mine, Vortexer, Brawler, Onslaughter, and Swindler act in sequence (Minefield, Ice/Earth Missile, Single/Double Buster, 100-megatonze Shock, Height, Mega Beam) before reforming; Blaster has no Mirage/Supercharge casts during Normal’s intermission.',
          sources: [CW, AK, CB_TXT, XIV],
          covers: 'abbreviated-intermission',
        },
        {
          name: 'Hidden Mine & Steam Bomb (Minefield / Mine)',
          kind: 'add',
          effect:
            'During the Abbreviated Intermission, Hidden Mine casts 3.0s Minefield (0x174A, 5y spawn indicators) creating invisible/hidden Steam Bomb landmines on the floor; remember where the indicators appeared and avoid stepping on them, or trigger Mine (0x174B, 12y AoE) inflicting Vulnerability Up and Esuna-able Paralysis.',
          sources: [CW, AK, CB_TXT, XIV, XIV_ST],
          covers: 'hidden-mine',
        },
        {
          name: '100-megatonze Shock',
          kind: 'cast',
          effect:
            'Proximity-falloff AoE telegraph (0x1636, Omen 27 / gl_shipimpact0f) followed by Onslaughter’s 100-megatonze Shock (0x1736, 80y proximity raidwide AoE) during the Abbreviated Intermission; move away from the proximity impact marker to reduce damage.',
          sources: [AK, CB_TXT, XIV],
          covers: '100-megatonze-shock',
        },
        {
          name: 'Final Sentence (hard enrage)',
          kind: 'enrage',
          effect:
            'Hard enrage timer (~10 minutes per CGW; 12-minute overall timeline in Cactbot a8n.txt) that starts a 10-second "auto-clean" countdown and wipes the party with Final Sentence (0x1757).',
          sources: [CW, CB_TXT, XIV],
          covers: 'final-sentence',
          lethal: true,
        },
      ],
    },
  ],
};
