import type { Moveset } from '../moveset';

const CW = 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Burden_of_the_Father';
const AK = 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-burden-of-the-father.html';
const FF = 'https://ff14wiki.info/?%E6%A9%9F%E5%B7%A5%E5%9F%8E%E3%82%A2%E3%83%AC%E3%82%AD%E3%82%B5%E3%83%B3%E3%83%80%E3%83%BC%EF%BC%9A%E8%B5%B7%E5%8B%95%E7%B7%A8';
const G8 = 'https://game8.jp/ff14/308601';
const XIV_ACT =
  'https://v2.xivapi.com/api/sheet/Action?rows=3934,3936,3937,3938,3939,3943,3949,3950,3951,3960,4013,4919,4920,4921,4922,4923,5008,5047,5053,5054,5072,5096&fields=Name,Cast100ms,Range,EffectRange,XAxisModifier,CastType';
const XIV_STS =
  'https://v2.xivapi.com/api/sheet/Status?rows=39,443,706,707,708,932&fields=Name,Description,CanDispel,MaxStacks';
const researchedOn = '2026-12-03';

export const alexander4Moveset: Moveset = {
  dutyId: 'alexander-4',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'Console Games Wiki — Alexander - The Burden of the Father',
      url: CW,
      supports:
        'Normal-mode (iLvl 170, Patch 3.01) 3-phase flow (Leg #1, Leg #2, Manipulator body), Quarantine room & no-revive rule, Discoid orbs, Carnage laser interception, Jagd Dolls, Carnage Zero, and Judgment Nisi.',
      accessed: researchedOn,
    },
    {
      title: 'Akurōsia — Alexander - The Burden of the Father combat data',
      url: AK,
      supports:
        'Normal-mode boss/add roster (The Manipulator, Left/Right Foreleg & Hindleg metadata, Steam Bit, Steam Gasket, Jagd Doll, Panzer Doll), Normal action IDs (0xF5E–0xF78, 0x1337–0x133B, 0x1390, 0x13B7, 0x13BD–0x13BE, 0x13D0, 0x13E8, 0xFAD), and status IDs/durations.',
      accessed: researchedOn,
    },
    {
      title: 'FF14 Online Wiki JP — 機工城アレキサンダー：起動編 (4層)',
      url: FF,
      supports:
        'Normal-mode core HP transitions (~91% after Leg #1, ~81% after Leg #2), Perpetual Ray leg stun mitigation (blue to orange beam) and Phase 3 random-target beam, Phase 3 Discoid 4-hit tank burst, Quarantine 2nd-enmity OT + DPS pairing, and 5-Discoid Phase 3 time-out signal.',
      accessed: researchedOn,
    },
    {
      title: 'Game8 JP — 機工城アレキサンダー：起動編4 (A4 Normal)',
      url: G8,
      supports:
        'Normal-mode 3-phase flow (2 Forelegs across Phases 1–2, Manipulator core in Phase 3), Quarantine, Carnage, Jagd Dolls, Discoid, and Judgment Nisi.',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Action sheet (Gordias A4 Normal)',
      url: XIV_ACT,
      supports:
        'Exact English action spellings, cast times, ranges, effect radii, and cast types for Normal-mode IDs (distinguishing Normal 0xF60/0x1337–0x133B/0x13B7/0x13BD–0x13BE/0x13E8 from Savage IDs).',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Status sheet (Gordias A4 Normal)',
      url: XIV_STS,
      supports:
        'Exact English status spellings, stack caps, non-Esuna flags, and descriptions for Stun Resistance (0x27), Damage Up (0x1BB), Luminous Aetheroplasm (0x2C2), Decree Nisi A/B (0x2C3/0x2C4), and Quarantine (0x3A4).',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Cactbot has no Normal-mode a4n.ts/a4n.txt file (404; only Savage a4s.ts/a4s.txt exist), and Gamer Escape, Fandom, LateToThePartyFinder, and GameRevolution returned HTTP 403 Forbidden. Console Games Wiki, Akurōsia GitHub combat data, FF14 Online Wiki JP, Game8 JP (308601), and XIVAPI v2 corroborated all Normal-mode mechanics and confirmed Straf Doll (Kaltstrahl/Wirbelwind), Royal Pentacle / Steam Regulators, Steam Pump (black orb), Reprobation/Retribution, and 4 required leg phases are Savage-only.',
  audit: {
    on: '2026-12-03',
    by: 'antigravity/subagent (session c45cd76e-adb3-41b3-8b40-d5e3b4eb17c8)',
    method: 'subagent',
    encounters: ['manipulator'],
    added: 0,
    notes:
      'Verified against CGW, Akurosia, FF14 Online Wiki JP, Game8 JP (308601), Rezel, Ru-eka, and XIVAPI v2. Clarified only 2 Forelegs are destroyed in Normal (Hindlegs are Savage leg phases) and flagged Phase 3 Perpetual Ray escalating tank damage / Damage Up (0x1BB) trigger / exact Phase 3 hard-enrage cast as unconfirmed in Normal prose guides.',
  },
  encounters: [
    {
      encounterId: 'manipulator',
      entries: [
        {
          name: 'Quarantine room',
          kind: 'arena',
          effect:
            'Separate enclosed sub-arena reached via Emergency Quarantine (Quarantine status 0x3A4); players killed inside cannot be resurrected by party members outside.',
          sources: [CW, AK, FF, G8, XIV_STS],
          covers: 'emergency-quarantine',
          lethal: true,
        },
        {
          name: 'Manipulator legs (Left Foreleg & Right Foreleg)',
          kind: 'add',
          effect:
            'Targetable mechanical forelegs protecting The Manipulator in Phases 1–2; only the two forelegs (Left Foreleg and Right Foreleg) are destroyed in Normal (Left Hindleg/Right Hindleg appear in Normal BNpc metadata only; 4 killable legs is Savage). Focus one foreleg at a time because the surviving leg heals to full when one breaks, and legs hold Stun Resistance (0x27) except when venting steam.',
          sources: [CW, AK, FF, G8, XIV_STS],
          covers: 'manipulator-legs',
        },
        {
          name: 'Phase transitions (Leg #1 -> ~91% -> Leg #2 -> ~81% -> Core)',
          kind: 'transition',
          effect:
            'Breaking Foreleg #1 makes The Manipulator briefly targetable (burn to ~91% HP) before Mortal Revolution transitions to Foreleg #2; breaking Foreleg #2 opens another brief core burn (~81% HP) before a second Mortal Revolution begins Phase 3 permanently on the main body.',
          sources: [CW, FF, G8],
          covers: 'manipulator-legs',
        },
        {
          name: 'Mortal Revolution',
          kind: 'cast',
          effect:
            '6.0s cast (0x13E8 / 0xFAD, 50y AoE) executed at the end of each leg burn window, dealing heavy unavoidable raidwide damage and resetting leg phases.',
          sources: [CW, AK, XIV_ACT],
          covers: 'mortal-revolution',
        },
        {
          name: 'Hydrothermal Missile',
          kind: 'cast',
          effect:
            'Instant untelegraphed 3y splash AoE (0xF60, 100y range) throughout the encounter; keep players spread away from the main tank and targeted allies.',
          sources: [CW, AK, XIV_ACT],
          covers: 'hydrothermal-missile',
        },
        {
          name: 'Discoid',
          kind: 'cast',
          effect:
            '3.0s cast (0xF61) placing a blue overhead marker on a player and spawning homing Steam Gasket orbs from the arena edge; in Phase 3, FF14 Online Wiki JP also attributes a four-hit burst on the main tank to Discoid as orbs spawn (CW conflates Phase 3 Discoid with Seed of the Sky).',
          sources: [CW, AK, FF, G8, XIV_ACT],
          covers: 'discoid',
        },
        {
          name: 'Steam Gasket (Explosion)',
          kind: 'add',
          effect:
            'Yellow/orange orbs spawned by Discoid that slowly home toward the marked player and trigger Explosion (0x133A, 4y AoE) on contact; tanks and spare teammates intercept orbs separately to split the damage.',
          sources: [CW, AK, FF, XIV_ACT],
          covers: 'discoid',
        },
        {
          name: 'Perpetual Ray',
          kind: 'cast',
          effect:
            'Instant 100y multi-hit magic attack (0x1337/0x1338 on legs, 0x13B7 in Phase 3); during leg phases, stunning the leg that vents steam and drops Stun Resistance weakens the beam (blue to orange) and cuts damage. FF14 Online Wiki JP lists Phase 3 Perpetual Ray on 1 random player (escalating tank damage on Perpetual Ray is unconfirmed; the Phase 3 4-hit tank burst is attributed to Discoid).',
          sources: [CW, AK, FF, XIV_ACT, XIV_STS],
          covers: 'perpetual-ray',
        },
        {
          name: 'Emergency Quarantine',
          kind: 'cast',
          effect:
            '4.0s cast (0xF62) in Phases 1–2 pulling the off-tank (2nd enmity) and 1 random DPS through a pipe into the Quarantine room (0x3A4) until the Panzer Doll inside is defeated.',
          sources: [CW, AK, FF, G8, XIV_ACT, XIV_STS],
          covers: 'emergency-quarantine',
        },
        {
          name: 'Panzer Doll (Panzerfaust)',
          kind: 'add',
          effect:
            'Mechanical add inside the Quarantine room using melee Attack (0x1390) and Panzerfaust (0x133B, 50y); the two quarantined players must kill it quickly to return to the main arena.',
          sources: [CW, AK, FF, XIV_ACT],
          covers: 'emergency-quarantine',
        },
        {
          name: 'Carnage',
          kind: 'cast',
          effect:
            '5.0s cast (0xF63) summoning 3 untargetable Steam Bit adds that tether orange lines to 1 player; teammates intercept at least 2 lines and both target and interceptors hold still until the lasers fire.',
          sources: [CW, AK, FF, G8, XIV_ACT],
          covers: 'carnage',
        },
        {
          name: 'Steam Bit (Laser Absorption, Aetherochemical Laser & Laser Diffusion)',
          kind: 'add',
          effect:
            'Three untargetable drones summoned by Carnage that execute Laser Absorption (0xF6F) and fire Aetherochemical Laser (0xF67) plus 4y splash Laser Diffusion (0x1339) onto the final line recipients.',
          sources: [CW, AK, XIV_ACT],
          covers: 'carnage',
        },
        {
          name: 'Jagd Doll (Forward Cannon, Exhaust & Reducible Complexity)',
          kind: 'add',
          effect:
            'Three priority adds spawning around Phase 2 edges (10, 2, and 6 o’clock) using Forward Cannon (0xF78), Exhaust (0xF6D, 8y AoE), and Reducible Complexity (0xF6E, 50y AoE); assign separate players so no one holds two dolls and burn them down quickly.',
          sources: [CW, AK, FF, G8, XIV_ACT],
          covers: 'jagd-doll',
          lethal: true,
        },
        {
          name: 'Luminous Aetheroplasm',
          kind: 'debuff',
          effect:
            'Un-Esunable stacking debuff (0x2C2, max 4 stacks) applied by Jagd Doll Exhaust; reaching 4 stacks detonates for an instant-death explosion.',
          sources: [CW, AK, FF, XIV_STS],
          covers: 'jagd-doll',
          lethal: true,
        },
        {
          name: 'Seed of the Sky',
          kind: 'cast',
          effect:
            '3.0s cast (0x13D0) dropping 5y circular ground AoEs under 4 random players (frequently two back-to-back sets of 4 in Phase 3, mislabeled under Discoid on CW); step out of the circles.',
          sources: [CW, AK, XIV_ACT],
          covers: 'seed-of-the-sky',
        },
        {
          name: 'Carnage Zero',
          kind: 'cast',
          effect:
            '3.0s Phase 3 cast (0xF5E) firing heavy splash AoEs onto random players; spread apart across the arena to avoid overlapping damage.',
          sources: [CW, AK, XIV_ACT],
          covers: 'carnage-zero',
        },
        {
          name: 'Judgment Nisi (Decree Nisi A & Decree Nisi B)',
          kind: 'debuff',
          effect:
            'Phase 3 cast (Judgment Nisi 0x13BD/0x13BE, 3.0s/3.5s) placing 5-stack un-Esunable Decree Nisi A (0x2C3) and Decree Nisi B (0x2C4, 30s) on both healers; ticks down with heavy DoT, spreads on contact, and instantly kills anyone carrying both colors (healers stay separated until expiry; no Royal Pentacle / Steam Regulators in Normal).',
          sources: [CW, AK, FF, G8, XIV_ACT, XIV_STS],
          covers: 'judgment-nisi',
          lethal: true,
        },
        {
          name: 'Damage Up (Manipulator self-buff)',
          kind: 'debuff',
          effect:
            'Stacking Damage Up (0x1BB, up to 16 stacks) logged on The Manipulator in Normal combat data (exact trigger unconfirmed in Normal prose guides).',
          sources: [AK, XIV_STS],
          covers: 'phase-3-enrage',
        },
        {
          name: 'Phase 3 ramping damage & 5-Discoid enrage signal',
          kind: 'enrage',
          effect:
            'Phase 3 damage escalates the longer the fight lasts (exact hard-enrage cast unconfirmed in Normal prose guides, unlike Savage’s 13:10 Mortal Revolution); reaching 5 Discoid cycles in Phase 3 signals the time-out enrage threshold.',
          sources: [CW, FF],
          covers: 'phase-3-enrage',
          lethal: true,
        },
      ],
    },
  ],
};
