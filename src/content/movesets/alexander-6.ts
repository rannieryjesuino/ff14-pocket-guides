import type { Moveset } from '../moveset';

const CW = 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Cuff_of_the_Son';
const AK = 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-cuff-of-the-son.html';
const CB = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/03-hw/raid/a6n.txt';
const XIV =
  'https://v2.xivapi.com/api/sheet/Action?rows=1919,1920,1929,4908,5620,5633,5653,5659,5666,5898,5899,5901,5902,5906,5907,5909,5911,5912,5913,5915,5916,5917,5918,5919,5921,5922,5924,5926,5927,5928&fields=Name,Cast100ms,EffectRange,XAxisModifier,CastType';
const XIV_STATUS =
  'https://v2.xivapi.com/api/sheet/Status?rows=17,67,202,285,287,657,658,714,1021,1022,1023&fields=Name,Description,CanDispel,MaxStacks';
const researchedOn = '2026-12-03';

export const alexander6Moveset: Moveset = {
  dutyId: 'alexander-6',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'Console Games Wiki — Alexander - The Cuff of the Son',
      url: CW,
      supports:
        'Normal-mode walkthrough for Serviceway #763 trash, Blaster, Brawler, Swindler, and Vortexer, including tank-swap thresholds and Ultra Flash line-of-sight.',
      accessed: researchedOn,
    },
    {
      title: 'Akurōsia — Alexander - The Cuff of the Son combat data',
      url: AK,
      supports:
        'Normal-mode (iLvl 200, Patch 3.2) boss action IDs, add roster (Steam Bomb, Blaster Mirage, Waterspout, Gelid Gaol, trash), and status IDs/durations.',
      accessed: researchedOn,
    },
    {
      title: 'Cactbot — A6 Normal timeline (a6n.txt)',
      url: CB,
      supports:
        'Exact Normal-mode ability order, loop timings across Machinery Bays 67–70, and verification that Savage mechanics/adds are absent.',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Action sheet (Midas A6 Normal)',
      url: XIV,
      supports:
        'Verified English action spellings, cast times, effect ranges, line widths, and cast types for all A6 Normal boss and trash actions.',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Status sheet (Midas A6 Normal)',
      url: XIV_STATUS,
      supports:
        'Verified English status names, descriptions, max stack counts, and Esuna dispellability (Paralysis CanDispel=true; Leaden/Arithmeticks/Compressed Water/Vulns CanDispel=false).',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Gamer Escape returned HTTP 403 Forbidden (Cloudflare challenge) and ffxiv.guide/hw/a6 returned HTTP 404 Not Found; Console Games Wiki, Akurōsia GitHub mirror, Cactbot a6n.txt, and XIVAPI v2 Action/Status sheets corroborated all four Normal-mode encounters and confirmed Savage-only exclusions.',
  audit: {
    on: '2026-12-03',
    by: 'antigravity/subagent (session 92d1c027-b788-4b25-850c-2cd819ccc34d)',
    method: 'subagent',
    encounters: ['blaster', 'brawler', 'swindler', 'vortexer'],
    added: 1,
    notes:
      'Normal-vs-Savage splits verified against a6n.txt/a6n.ts, a6s.txt, Akurosia, CGW, and XIVAPI v2. Refined Mind Blast Savage contrast; added Vortexer Earth Missile puddle debuff Leaden (0x43).',
  },
  encounters: [
    {
      encounterId: 'blaster',
      entries: [
        {
          name: 'Serviceway #763 trash packs (Midan Soldier, Midan Glider, Boomtype Magitek Gobwalker G-VII, Clockwork Alarum)',
          kind: 'add',
          effect:
            'Two pre-boss corridor trash packs (Clockwork Alarum alert, Midan Soldiers with Goblin Rush, Midan Gliders with Glider Ram, and Boomtype Magitek Gobwalker G-VII with Snapcannon and Vulnerability Up–stacking Meltyspume) that must be cleared to enter Machinery Bay 67.',
          sources: [CW, AK, XIV, XIV_STATUS],
          omit: 'Pre-boss corridor trash before Machinery Bay 67; clear both packs to unlock the Blaster arena.',
        },
        {
          name: 'Brute Force',
          kind: 'cast',
          effect: 'Instant single-target physical tankbuster hit on the main tank; no tank-swap debuff in Normal.',
          sources: [AK, CB, XIV],
          covers: 'brute-force',
        },
        {
          name: 'Mind Blast',
          kind: 'cast',
          effect:
            'Instant 80y unavoidable raidwide magic AoE; Normal lacks Savage’s interruptible cast and 5-Mirage Mind Blast (Damage Down add phase), Hidden Minefield, Blinder, and Power Tackle.',
          sources: [AK, CB, XIV],
          covers: 'mind-blast',
        },
        {
          name: 'Ballistic Missile',
          kind: 'cast',
          effect: 'Uncasted missile-launch prelude (0x15F4) immediately preceding Minefield in the Blaster timeline.',
          sources: [AK, CB, XIV],
          omit: 'Internal missile-launch prelude before Minefield with no separate player resolution in Normal.',
        },
        {
          name: 'Minefield',
          kind: 'cast',
          effect:
            '3.0s cast deploying visible Steam Bomb proximity mines around the arena; tank adjusts Blaster away from mines so melee keep safe uptime (Hidden Minefield is Savage-only).',
          sources: [CW, AK, CB, XIV],
          covers: 'minefield',
        },
        {
          name: 'Steam Bomb (Mine)',
          kind: 'add',
          effect:
            'Armed floor mine that detonates in a 12y AoE (Mine, 0x170E) when stepped near, dealing damage with knockback and inflicting 45s Vulnerability Up (0xCA) and Esuna-able Paralysis (0x11).',
          sources: [CW, AK, XIV, XIV_STATUS],
          covers: 'minefield',
        },
        {
          name: 'Mirage',
          kind: 'cast',
          effect:
            'Marks 4 players and drops Blaster Mirage clones onto their positions (5y AoE), inflicting damage and Vulnerability Up if drops overlap; spread out (ideally along a line or edge).',
          sources: [CW, AK, CB, XIV, XIV_STATUS],
          covers: 'mirage-supercharge',
        },
        {
          name: 'Blaster Mirage',
          kind: 'add',
          effect:
            'Untargetable clone dropped on each Mirage target that faces a direction and prepares Supercharge (does not cast Mind Blast, Blinder, or Power Tackle in Normal).',
          sources: [CW, AK, CB],
          covers: 'mirage-supercharge',
        },
        {
          name: 'Supercharge',
          kind: 'cast',
          effect:
            '5.0s cast by each Blaster Mirage dashing in a 70y × 5y line along its facing direction, dealing damage and inflicting 45s Vulnerability Up (0xCA); sidestep each clone line.',
          sources: [CW, AK, CB, XIV, XIV_STATUS],
          covers: 'mirage-supercharge',
        },
      ],
    },
    {
      encounterId: 'brawler',
      entries: [
        {
          name: 'Magicked Mark',
          kind: 'cast',
          effect:
            'Instant single-target magic tankbuster on the main tank that inflicts stacking Magic Vulnerability Up.',
          sources: [CW, AK, CB, XIV],
          covers: 'magicked-mark',
        },
        {
          name: 'Magic Vulnerability Up (tank swap)',
          kind: 'debuff',
          effect:
            '~40s non-Esuna-able debuff (0x292, up to 16 stacks) applied by Magicked Mark; tanks should swap after 3–4 stacks.',
          sources: [CW, AK, XIV_STATUS],
          covers: 'magicked-mark',
        },
        {
          name: 'Attachment',
          kind: 'transition',
          effect:
            'Uncasted weapon-swap stance (0x1601) transforming Brawler’s arms into a single cannon, double cannons, or a drill to telegraph the upcoming attack ~6s later (Normal has no Double Drill or Power Plasma orb phase).',
          sources: [CW, AK, CB, XIV],
          covers: 'double-buster',
        },
        {
          name: 'Single Buster',
          kind: 'cast',
          effect:
            'Triggered when Brawler equips a single arm cannon; fires an instant 70y × 8y frontal laser line AoE at the main tank, who faces it away from the party and mitigates solo.',
          sources: [CW, AK, CB, XIV],
          covers: 'single-buster',
        },
        {
          name: 'Double Buster',
          kind: 'cast',
          effect:
            'Triggered when Brawler equips cannons on both arms; fires an instant 70y × 16y shared frontal laser line AoE whose lethal solo damage bypasses tank invulnerabilities—the tank must stack with the party to split the hit.',
          sources: [CW, AK, CB, XIV],
          covers: 'double-buster',
          lethal: true,
        },
        {
          name: 'Rocket Drill',
          kind: 'cast',
          effect:
            'Triggered when Brawler equips a drill arm; hits a random player with a proximity-falloff line/impact attack whose damage decreases with distance—spread out and move away from Brawler.',
          sources: [CW, AK, CB, XIV],
          covers: 'rocket-drill',
        },
      ],
    },
    {
      encounterId: 'swindler',
      entries: [
        {
          name: 'Magicked Mark',
          kind: 'cast',
          effect:
            'Instant single-target tankbuster on the main tank; inflicts no Magic Vulnerability Up in Normal (tanks only need to swap if one accrues Vulnerability Up from Height Error).',
          sources: [CW, AK, CB, XIV],
          covers: 'magicked-mark',
        },
        {
          name: 'Height',
          kind: 'cast',
          effect:
            '5.0s cast raising half the arena floor tiles (glowing red) into a checkerboard of high and low elevations while assigning Low Arithmeticks or High Arithmeticks (Normal has no Gobwalker/Midan Gunner add waves).',
          sources: [CW, AK, CB, XIV],
          covers: 'height',
        },
        {
          name: 'Low Arithmeticks & High Arithmeticks',
          kind: 'debuff',
          effect:
            '8s non-Esuna-able elevation debuffs: Low Arithmeticks (0x3FD, red, vulnerable on low ground) requires standing on a raised red tile; High Arithmeticks (0x3FE, purple, vulnerable on high ground) requires standing on a lowered tile.',
          sources: [CW, AK, XIV_STATUS],
          covers: 'height',
        },
        {
          name: 'Height Error',
          kind: 'cast',
          effect:
            'Instant punishment hit (0x171D) on any player at the wrong elevation when Height resolves, dealing substantial damage and inflicting 60s Vulnerability Up (0xCA).',
          sources: [CW, AK, CB, XIV, XIV_STATUS],
          covers: 'height',
        },
        {
          name: 'Bio-arithmeticks',
          kind: 'cast',
          effect: '3.0s cast firing an 80y unavoidable raidwide magic AoE; heal through.',
          sources: [CW, AK, CB, XIV],
          covers: 'bio-arithmeticks',
        },
        {
          name: 'Enumeration',
          kind: 'cast',
          effect:
            'Places glowing orb headmarkers (2, 3, or 4 orbs) above targeted players before detonating a 5y circle; exactly that number of players must stand inside the ring to split and nullify the damage, or victims take damage and 60s Vulnerability Up (0xCA).',
          sources: [CW, AK, CB, XIV, XIV_STATUS],
          covers: 'enumeration',
        },
      ],
    },
    {
      encounterId: 'vortexer',
      entries: [
        {
          name: 'Brute Force',
          kind: 'cast',
          effect:
            'Instant single-target physical tankbuster on the main tank that inflicts stacking Physical Vulnerability Up.',
          sources: [CW, AK, CB, XIV],
          covers: 'brute-force',
        },
        {
          name: 'Physical Vulnerability Up (tank swap)',
          kind: 'debuff',
          effect:
            '~40s non-Esuna-able debuff (0x291, up to 16 stacks) applied by Brute Force; tanks should swap after 2 stacks.',
          sources: [CW, AK, XIV_STATUS],
          covers: 'brute-force',
        },
        {
          name: 'Elemental Jammer',
          kind: 'cast',
          effect:
            '3.0s cast inflicting Compressed Water on one player (Normal has no Compressed Lightning or Crashing Thunder).',
          sources: [CW, AK, CB, XIV],
          covers: 'crashing-wave',
        },
        {
          name: 'Compressed Water',
          kind: 'debuff',
          effect:
            '21s non-Esuna-able blue-ring debuff (0x3FF) that detonates as Crashing Wave on expiration to spawn a Waterspout at the player’s position.',
          sources: [CW, AK, XIV_STATUS],
          covers: 'crashing-wave',
        },
        {
          name: 'Ballistic Missile',
          kind: 'cast',
          effect:
            'Uncasted missile-launch prelude (0x1622) preceding Earth Missile and Ice Missile in the Vortexer rotation.',
          sources: [AK, CB, XIV],
          omit: 'Internal missile-launch prelude before Earth Missile and Ice Missile with no separate player resolution in Normal.',
        },
        {
          name: 'Earth Missile',
          kind: 'cast',
          effect:
            '3.0s cast dropping 5y lava/earth hazard pools that inflict Sludge (0x11F, earth DoT) and Leaden (0x43, slow) if stood in (Normal has no Fire Beam combo); dodge telegraphs and keep pools away from the Waterspout/ice cover.',
          sources: [CW, AK, CB, XIV, XIV_STATUS],
          covers: 'earth-missile',
        },
        {
          name: 'Leaden',
          kind: 'debuff',
          effect:
            'Non-Esuna-able slow (0x43 / Status 67) inflicted alongside Sludge (0x11F) while standing in Earth Missile lava/earth puddles.',
          sources: [AK, XIV_STATUS],
          covers: 'earth-missile',
        },
        {
          name: 'Super Cyclone',
          kind: 'cast',
          effect:
            '3.0s cast 80y raidwide wind AoE with knockback, occurring twice per rotation (before Crashing Wave and before Ultra Flash); angle toward safe space or use knockback immunity.',
          sources: [CW, AK, CB, XIV],
          covers: 'super-cyclone',
        },
        {
          name: 'Crashing Wave',
          kind: 'cast',
          effect:
            'Instant 8y water AoE triggered when Compressed Water expires, summoning a Waterspout where the marked player stands.',
          sources: [CW, AK, CB, XIV],
          covers: 'crashing-wave',
        },
        {
          name: 'Waterspout',
          kind: 'add',
          effect:
            'Water sprite/tornado spawned by Crashing Wave that must be clipped by an Ice Missile ring to freeze into a Gelid Gaol ice boulder.',
          sources: [CW, AK],
          covers: 'crashing-wave',
        },
        {
          name: 'Ice Missile',
          kind: 'cast',
          effect:
            'Instant 6y ice AoEs on marked players leaving Frostbite (0x11D) ice rings; at least one target must overlap their ring onto the Waterspout to freeze it into a Gelid Gaol.',
          sources: [CW, AK, CB, XIV, XIV_STATUS],
          covers: 'ice-missile',
        },
        {
          name: 'Gelid Gaol',
          kind: 'arena',
          effect:
            'Ice boulder formed when an Ice Missile freezes the Waterspout; blocks line-of-sight against Ultra Flash.',
          sources: [CW, AK],
          covers: 'ultra-flash',
        },
        {
          name: 'Ultra Flash',
          kind: 'cast',
          effect:
            '8.0s cast 80y raidwide wipe attack; all players must break line-of-sight by hiding behind the frozen Gelid Gaol ice boulder before the cast completes.',
          sources: [CW, AK, CB, XIV],
          covers: 'ultra-flash',
          lethal: true,
        },
      ],
    },
  ],
};
