import type { Moveset } from '../moveset';

const CW = 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Heart_of_the_Creator';
const AK = 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-heart-of-the-creator.html';
const FF =
  'https://ff14wiki.info/?%E6%A9%9F%E5%B7%A5%E5%9F%8E%E3%82%A2%E3%83%AC%E3%82%AD%E3%82%B5%E3%83%B3%E3%83%80%E3%83%BC%EF%BC%9A%E5%A4%A9%E5%8B%95%E7%B7%A8';
const XIV =
  'https://v2.xivapi.com/api/sheet/Action?rows=6681,6723,6724,6725,6726,6727,6728,6729,6733,6734,6735,6736,6737,6738,6739,6740,6741,6742,6743,6744,6745,6748,6749,6750,6751,6752,6784,6829,6850,6851&fields=Name,Cast100ms,EffectRange,XAxisModifier,CastType,Unknown15';
const researchedOn = '2026-12-03';

export const alexander11Moveset: Moveset = {
  dutyId: 'alexander-11',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'Console Games Wiki — Alexander - The Heart of the Creator',
      url: CW,
      supports:
        'Normal-mode Cruise Chaser Phase 1 & Phase 2 mechanics (Optical Sight modes, Photon, Propeller Wind, GA-100, E.D.D., duct boarding Active Time Maneuver, Lapis Lazuli, Eternal Darkness, Claster adds, Plasma Shield, and Prey).',
      accessed: researchedOn,
    },
    {
      title: 'Akurōsia — Alexander - The Heart of the Creator combat data',
      url: AK,
      supports:
        'Normal-mode enemy/add roster (Cruise Chaser, Actuator, Actuator 0, Claster, E.D.D., Lapis Lazuli, Electromagnetic Coil, Plasma Shield), action IDs (0x1A19, 0x1A43–0x1A60, 0x1A80, 0x1AAD, 0x1AC2–0x1AC3), and status IDs (Confused, Burns, Electrocution, Passenger, Directional Invincibility, Prey).',
      accessed: researchedOn,
    },
    {
      title: 'FF14 Online Wiki JP — 機工城アレキサンダー：天動編 (天動編3：クルーズチェイサー)',
      url: FF,
      supports:
        'Normal-mode timeline details including Spin Crusher, Left/Right Laser Sword wide flanks, Electromagnetic Coil post-Propeller Wind self-detonation, Phase 2 fiery rim hazard, persistent Burns from Eternal Darkness, and Blassty Charge after Plasma Shield.',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Action sheet (Creator A11 Normal)',
      url: XIV,
      supports:
        'Verified English action spellings, cast times, effect ranges, line widths, and separation of Normal-mode action block (6723–6752 + 6681/6784/6829/6850–6851) from Savage-only actions (6753–6788 excluding Limit Cut).',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Gamer Escape and Fandom returned HTTP 403 Forbidden, and neither Cactbot a11n.ts nor FFXIV.guide /hw/a11 exists (HTTP 404). Console Games Wiki, Akurōsia GitHub mirror, FF14 Online Wiki JP, and XIVAPI v2 corroborated the Normal-mode encounter; Cactbot a11s.ts/a11s.txt was checked solely to confirm Laser X Sword, Whirlwind, Alpha Sword, Super Blassty Charge, Plasmasphere (Aetheroplasm), and 1–8 numbered Limit Cut are Savage-only.',
  audit: {
    on: '2026-12-03',
    by: 'antigravity/subagent (session ff193e12-fc34-426a-b620-51491f005e52)',
    method: 'subagent',
    encounters: ['cruise-chaser'],
    added: 0,
    notes:
      'All Normal-mode Cruise Chaser mechanics verified against CGW, Akurosia, FF14 Wiki JP, and XIVAPI v2; Savage-only Laser X Sword, Whirlwind, 1-8 Limit Cut, Plasmasphere, and Overboost excluded. Removed lethal:true from Propeller Wind and E.D.D. Self-detonate in Normal, tightened Laser Sword angle to 210 deg, and clarified Hawk Blaster vs Super Hawk Blaster.',
  },
  encounters: [
    {
      encounterId: 'cruise-chaser',
      entries: [
        {
          name: 'Actuator & Actuator 0 (Thrown Flames)',
          kind: 'add',
          effect:
            'Pre-boss corridor trash ("Clear the Power Supply Line") casting 3.0s 6y/10y Thrown Flames cones (6850/6851); tanks pull and AoE down while dodging cones.',
          sources: [CW, AK, XIV],
          omit: 'Pre-boss Power Supply Line corridor trash before Cruise Chaser; standard tank-and-spank pulls with small dodgeable cones.',
        },
        {
          name: 'Left Laser Sword & Right Laser Sword',
          kind: 'cast',
          effect:
            '2.5s casts (6750/6749) sweeping a 210° arc (gl_fan210_1bf) on Cruise Chaser’s left or right side, dealing heavy damage and inflicting 90s Vulnerability Up; move to the boss’s opposite flank.',
          sources: [AK, FF, XIV],
          covers: 'laser-sword',
        },
        {
          name: 'Spin Crusher',
          kind: 'cast',
          effect:
            '2.5s frontal cone cleave (6752) on the main tank with knockback; keep Cruise Chaser faced away from the party and avoid standing in front.',
          sources: [AK, FF, XIV],
          covers: 'spin-crusher',
        },
        {
          name: 'Optical Sight (spread markers / Hawk Blaster)',
          kind: 'cast',
          effect:
            '2.0s Optical Sight (6738) marks 4–5 players with green overhead triangles followed by telegraphed 3.0s 10y Hawk Blaster circles (6739) and instant untelegraphed Super Hawk Blaster (6740) follow-ups that inflict Vulnerability Up; spread out without overlapping.',
          sources: [CW, AK, FF, XIV],
          covers: 'optical-sight-spread',
        },
        {
          name: 'Optical Sight (center blast / Hawk Blaster)',
          kind: 'cast',
          effect:
            '2.0s Optical Sight (6737) places a giant light circle in the middle followed by 4.0s 18y Hawk Blaster (6741) inflicting Vulnerability Up; move to the outer ring (staying inside the fiery perimeter in Phase 2).',
          sources: [CW, AK, FF, XIV],
          covers: 'optical-sight-center',
        },
        {
          name: 'Optical Sight (clockwise ring / Super Hawk Blaster)',
          kind: 'cast',
          effect:
            '2.0s Optical Sight (6736) triggers sequential 10y Hawk Blaster (6739) / Super Hawk Blaster (6740) blasts clockwise around the outer ring and finishes in the center; wait in the middle, then step into the first outer spot once it detonates.',
          sources: [CW, AK, FF, XIV],
          covers: 'optical-sight-ring',
        },
        {
          name: 'E.D.D. (Beam Saber & Self-detonate)',
          kind: 'add',
          effect:
            'Flying add (spawns in Phase 1 and again below ~10% HP in Phase 2) picked up by the off-tank; fires 12y × 3y Beam Saber line attacks (6723–6725) and knockbacks, then casts 3.0s 50y Self-detonate (6726) dealing heavy raidwide damage and 90s Vulnerability Up if not defeated in time.',
          sources: [CW, AK, FF, XIV],
          covers: 'edd-add',
        },
        {
          name: 'Photon',
          kind: 'cast',
          effect:
            '3.0s cast (6742/6743) dropping 4 party members to critically low (1) HP; healers top targeted players immediately before subsequent AoE damage.',
          sources: [CW, FF, XIV],
          covers: 'photon',
        },
        {
          name: 'Electromagnetic Coil (Plummet & self-detonation)',
          kind: 'arena',
          effect:
            'Round pillar adds dropped onto ground telegraphs via 3.0s 5y Plummet (6727) to provide line-of-sight cover against Propeller Wind, then self-detonating for roomwide damage after a delay.',
          sources: [CW, AK, FF, XIV],
          covers: 'propeller-wind',
        },
        {
          name: 'Propeller Wind (Confused)',
          kind: 'cast',
          effect:
            '7.0s 50y arena-wide cast (6744) dealing moderate damage and inflicting 15s Esuna-able Confused (causing players to attack allies or walk into hazards); hide behind an Electromagnetic Coil pillar to break line of sight.',
          sources: [CW, AK, FF, XIV],
          covers: 'propeller-wind',
        },
        {
          name: 'GA-100',
          kind: 'cast',
          effect:
            '8.0s proximity-falloff marker (6745) targeting the off-tank (enmity #2); the marked player runs to an empty corner far from the party to reduce raidwide damage.',
          sources: [CW, AK, FF, XIV],
          covers: 'ga-100',
        },
        {
          name: 'Blastoff & Active Time Maneuver (Transform / Board & Disembark)',
          kind: 'transition',
          effect:
            'Around ~50% HP, Cruise Chaser centers, knocks players back with instant 15y Blastoff (6728), and casts Transform (6729) into cruiser form; click one of the 4 glowing ducts immediately to gain Passenger and hit the Disembark Active Time Maneuver button before the bar expires (Blassty Blaster 6733 / 9.0s Perfect Landing 6735) or die/wipe.',
          sources: [CW, AK, FF, XIV],
          covers: 'blastoff-atm',
          lethal: true,
        },
        {
          name: 'Burning arena perimeter (Electrocution)',
          kind: 'arena',
          effect:
            'After Perfect Landing, the outer rim of the arena becomes a permanent fiery hazard inflicting un-cleansable Electrocution DoT; avoid stepping onto the outer edge while dodging Phase 2 mechanics.',
          sources: [AK, FF],
          covers: 'burning-perimeter',
          lethal: true,
        },
        {
          name: 'Limit Cut (Invincibility)',
          kind: 'transition',
          effect:
            '2.0s cast (6784) causing Cruise Chaser to glow red and gain Invincibility while summoning Lapis Lazuli orbs or deploying Plasma Shield (no 1–8 numbered Alpha Sword dashes in Normal mode).',
          sources: [CW, AK, FF, XIV],
          covers: 'lapis-lazuli',
        },
        {
          name: 'Lapis Lazuli (4 orbs)',
          kind: 'add',
          effect:
            'Four large purple orbs spawned during the first Phase 2 Limit Cut (with 3.0s 40y Self-detonate 6829); DPS must destroy all four before Eternal Darkness resolves or the raid wipes.',
          sources: [CW, AK, FF, XIV],
          covers: 'lapis-lazuli',
          lethal: true,
        },
        {
          name: 'Eternal Darkness (Burns)',
          kind: 'enrage',
          effect:
            '8.0s arena-wide cast (6681) that wipes the party if any Lapis Lazuli orb survives, and otherwise deals heavy raidwide damage while inflicting permanent un-cleansable Burns DoT (persisting through death) for the remainder of the fight.',
          sources: [CW, AK, FF, XIV],
          covers: 'eternal-darkness',
          lethal: true,
        },
        {
          name: 'Claster (Assault Cannon)',
          kind: 'add',
          effect:
            'Untargetable flying machina adds appearing alongside Phase 2 Optical Sight patterns to fire 45y × 2y Assault Cannon line AoEs (6748) that deal heavy damage and inflict Vulnerability Up; stay clear of line telegraphs.',
          sources: [CW, AK, XIV],
          covers: 'claster-cannon',
        },
        {
          name: 'Plasma Shield (Directional Invincibility)',
          kind: 'add',
          effect:
            'Frontal barrier deployed during the second Phase 2 Limit Cut (~30% HP) carrying Directional Invincibility; players must attack from directly in front of Cruise Chaser to break it before Blassty Charge (failure leads to lethal follow-up).',
          sources: [CW, AK, FF],
          covers: 'plasma-shield',
          lethal: true,
        },
        {
          name: 'Blassty Charge',
          kind: 'cast',
          effect:
            '3.0s 50y × 10y line rush (6751) toward the main tank immediately after Plasma Shield breaks, dealing heavy tank-line damage and 15s Bleeding (lethal mainly to unmitigated non-tanks or on a failed shield); everyone except the main tank moves behind Cruise Chaser.',
          sources: [CW, AK, FF, XIV],
          covers: 'blassty-charge',
          lethal: true,
        },
        {
          name: 'Prey',
          kind: 'debuff',
          effect:
            'Marks a random party member (usually DPS) in Phase 2 with a red Prey marker and bombards them with three consecutive instant untelegraphed Super Hawk Blaster (6740) AoEs alongside Optical Sight; move away from teammates while healers shield and heal through all three hits.',
          sources: [CW, AK, FF],
          covers: 'prey',
        },
      ],
    },
  ],
};
