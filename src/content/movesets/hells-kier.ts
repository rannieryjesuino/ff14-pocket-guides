import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Hells%27_Kier';
const wtf = 'https://ffxiv.wtf/trials/hells-kier/';
const data = 'https://ffxivguide.akurosia.org/sb/hells-kier.html';

export const hellsKierMoveset: Moveset = {
  dutyId: 'hells-kier',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: "Console Games Wiki: Hells' Kier",
      url: wiki,
      supports:
        'Level 70 Normal trial (Patch 4.4) overview, Eternal Flame / tethered Scarlet Ladies, central plume safe spot, dance intermission pads and arrows, Phase 2 ring platform, Ruthless Refrain, Phantom Flurry, Well of Flame, floor runes sequence, Incandescent Interlude towers with simultaneous Rekindle spreads, and raidwides/tankbuster.',
      accessed: researchedOn,
    },
    {
      title: "FFXIV.wtf: Hells' Kier (Normal)",
      url: wtf,
      supports:
        'Independent Normal walkthrough corroborating Eternal Flame / Scarlet Ladies central kill, breaking central plume while keeping corpses clear of blasts, pad arrow facing, Ruthless Refrain knockback, Phantom Flurry follow-up, Well of Flame column, and Phoenix Says floor rune sequence.',
      accessed: researchedOn,
    },
    {
      title: "Akurosia: Hells' Kier (Normal duty record)",
      url: data,
      supports:
        'Normal duty action record confirming Fleeting Summer as the in-game cone name and listing Mesmerizing Melody and other action/status names.',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Desk research plus ValerIA independent documentary audit (no Normal footage, raw combat log, or in-game verification). Mesmerizing Melody (action record only without confirmed Normal walkthrough interpretation), opening player AoE timing distinct from Phase 2 Incandescent Interlude + Rekindle, Rout, and unconfirmed Normal debuff/add detonation details remain open gaps. No forced march or hard enrage is confirmed in Normal.',
  audit: {
    on: researchedOn,
    by: 'ValerIA',
    method: 'fresh-session',
    encounters: ['suzaku'],
    added: 1,
    notes:
      'Independent pre-card audit against Console Games Wiki, FFXIV.wtf, and Akurosia Normal duty data. Confirmed Eternal Flame / tethered Scarlet Ladies grouped centrally, breaking central plume while keeping corpses out of blasts, Fleeting Summer (resolving wiki Endless/Fleeting conflation), facing arrows in pads without unsupported buff increments/reset rules, Ruthless Refrain knockback without blanket immunity claims, Phantom Flurry repeated hits plus frontal follow-up without mandatory swap, Well of Flame wide column, Phoenix Says rune sequence without forced title aliases, and Incandescent Interlude towers with simultaneous Rekindle spreads. Removed Extreme-only forced march and unsupported buff-stack claims; added an explicit gap for unconfirmed opening player AoE timing and kept Mesmerizing Melody and uncorroborated data/status entries as gaps.',
  },
  encounters: [
    {
      encounterId: 'suzaku',
      entries: [
        // Phase 1
        {
          kind: 'cast',
          name: 'Screams of the Damned',
          effect: 'Unavoidable Phase 1 raidwide damage; mitigate and heal the party.',
          sources: [wiki, wtf],
          covers: 'screams-of-the-damned',
        },
        {
          kind: 'cast',
          name: 'Cremate',
          effect: 'Heavy single-target tankbuster on the main tank; mitigate and heal.',
          sources: [wiki, wtf],
          covers: 'cremate',
        },
        {
          kind: 'cast',
          name: 'Fleeting Summer',
          effect:
            'Wide conal AoE aimed toward a direction; step out of the cone. Normal action record uses Fleeting Summer (wiki conflates with Endless Summer).',
          sources: [wiki, data],
          covers: 'fleeting-summer',
        },
        {
          kind: 'cast',
          name: 'Eternal Flame',
          effect: 'Resurrects the four Scarlet Lady phoenix adds tethered to players.',
          sources: [wiki, wtf],
          covers: 'eternal-flame-adds',
        },
        {
          kind: 'add',
          name: 'Scarlet Lady',
          effect:
            'Four tethered phoenix adds; group and kill them centrally, then keep dead corpses outside outer plume blasts so they do not revive.',
          sources: [wiki, wtf],
          covers: 'eternal-flame-adds',
        },
        {
          kind: 'cast',
          name: 'Phoenix Down',
          effect:
            'Spawns plumes around the arena; break the central plume to create a safe spot and avoid letting plume blasts hit dead Scarlet Lady corpses.',
          sources: [wiki, wtf],
          covers: 'eternal-flame-adds',
        },
        {
          kind: 'add',
          name: 'Scarlet Plume / Scarlet Tail Feather',
          effect:
            'Central and outer plumes spawned during Phoenix Down; destroy the central plume to clear safety without using Extreme individual assignments.',
          sources: [wiki, wtf],
          covers: 'eternal-flame-adds',
        },
        {
          kind: 'cast',
          name: 'Wing and a Prayer',
          effect:
            'Exploding circular AoEs from surviving plumes; stand in the cleared central safe spot. Exposed Scarlet Lady corpses caught in blasts can revive.',
          sources: [wiki, wtf],
          covers: 'eternal-flame-adds',
        },
        {
          kind: 'cast',
          name: 'Rout',
          effect: 'Charge/line action listed across references; exact Normal timing and tell remain unconfirmed.',
          sources: [wiki, data],
        },
        {
          kind: 'cast',
          name: 'Opening player AoE (unconfirmed timing)',
          effect:
            'Distinguishes unconfirmed opening-phase player AoE timing from Phase 2 Incandescent Interlude + Rekindle; kept as a gap until verified in Normal.',
          sources: [wiki],
        },
        {
          kind: 'debuff',
          name: 'Burns',
          effect: 'DoT status referenced around tethered Scarlet Ladies; exact Normal trigger and severity remain unconfirmed.',
          sources: [wiki, data],
        },
        {
          kind: 'cast',
          name: 'Ashes to Ashes',
          effect: 'Add detonation cast if Scarlet Ladies survive; exact Normal timer and lethality remain unconfirmed.',
          sources: [wiki, data],
        },
        {
          kind: 'debuff',
          name: 'Suppuration',
          effect: 'Vulnerability/HP status referenced with Ashes to Ashes; exact Normal presence remains unconfirmed.',
          sources: [wiki, data],
        },

        // Intermission
        {
          kind: 'transition',
          name: 'Scarlet Melody (Dance intermission)',
          effect:
            'Suzaku becomes untargetable and pads with directional arrows appear as orbs travel inward; stand in pads and face each arrow as its orb arrives.',
          sources: [wiki, wtf],
          covers: 'scarlet-melody',
        },
        {
          kind: 'cast',
          name: 'Scarlet Fever',
          effect:
            'Transition raidwide concluding the intermission; missed orbs empower the hit. Avoid unsupported buff-increment or reset claims.',
          sources: [wiki, wtf],
          covers: 'scarlet-melody',
        },

        // Phase 2
        {
          kind: 'arena',
          name: 'Central pit & outer drop-off',
          effect:
            'Phase 2 ring platform has a lethal hole in the center and an open outer drop-off; stepping or being knocked into either kills the player.',
          sources: [wiki, wtf],
          lethal: true,
          covers: 'ruthless-refrain',
        },
        {
          kind: 'cast',
          name: 'Southron Star',
          effect: 'Unavoidable Phase 2 raidwide damage; mitigate and heal the party.',
          sources: [wiki, wtf],
          covers: 'southron-star',
        },
        {
          kind: 'cast',
          name: 'Ruthless Refrain',
          effect:
            'Confirmed Normal outward knockback; start near the inner ring without stepping into the hole so you do not get pushed off the outer edge (no blanket immunity claim).',
          sources: [wiki, wtf],
          lethal: true,
          covers: 'ruthless-refrain',
        },
        {
          kind: 'cast',
          name: 'Phantom Flurry',
          effect:
            'Repeated hits on the main tank followed by a frontal follow-up; tank faces Suzaku away while other players stay behind. No mandatory Extreme tank swap.',
          sources: [wiki, wtf],
          covers: 'phantom-flurry',
        },
        {
          kind: 'cast',
          name: 'Well of Flame',
          effect: 'Wide column AoE across the ring platform (not a spread or stack); sidestep out of the column.',
          sources: [wiki, wtf],
          covers: 'well-of-flame',
        },
        {
          kind: 'arena',
          name: 'Phoenix Says (floor runes sequence)',
          effect:
            'Colored floor runes light up in order and erupt in that same sequence; wait on a later tile and move into a just-cleared tile.',
          sources: [wiki, wtf],
          covers: 'phoenix-says',
        },
        {
          kind: 'cast',
          name: 'Incandescent Interlude',
          effect:
            'Meteor towers spawn around the ring requiring one player each while Rekindle spreads resolve at the same time.',
          sources: [wiki],
          covers: 'incandescent-interlude',
        },
        {
          kind: 'cast',
          name: 'Rekindle',
          effect:
            'Player spread circles occurring simultaneously with Incandescent Interlude towers in Phase 2 (Normal wiki); spread clear of allies and occupied towers.',
          sources: [wiki],
          covers: 'incandescent-interlude',
        },
        {
          kind: 'cast',
          name: 'Mesmerizing Melody',
          effect:
            'Inward draw-in listed in the Normal duty action record without confirmed Normal-walkthrough interpretation; kept as an unconfirmed gap.',
          sources: [data],
        },
        {
          kind: 'debuff',
          name: 'Vulnerability Up',
          effect: 'Damage-taken debuff listed in duty data; exact Normal triggers remain unconfirmed.',
          sources: [data],
        },
      ],
    },
  ],
};
