import type { Moveset } from '../moveset';

const researchedOn = '2026-12-07';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/The_Ageless_Necropolis';
const wtf = 'https://ffxiv.wtf/trials/the-ageless-necropolis/';
const icy = 'https://www.icy-veins.com/ffxiv/the-ageless-necropolis-trial-guide';
const official = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/8fc44efcf27/';

export const theAgelessNecropolisMoveset: Moveset = {
  dutyId: 'the-ageless-necropolis',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'FFXIV Online Wiki — The Ageless Necropolis',
      url: wiki,
      accessed: researchedOn,
      supports:
        'Patch 7.3 Normal trial metadata, Duty Support rules (Willful / Will to Live, fall-off reset), Phase 1, Adds Phase / solo abyss intermission, Phase 2 mechanics, status effects, and Duty Support dialogue cues.',
    },
    {
      title: 'FFXIV.wtf — The Ageless Necropolis',
      url: wtf,
      accessed: researchedOn,
      supports:
        'Normal encounter summary and positioning notes; contains substantial discrepancies with the Normal wiki that appear to mix in Extreme mechanics.',
    },
    {
      title: 'Square Enix Lodestone — The Ageless Necropolis',
      url: official,
      accessed: researchedOn,
      supports:
        'Official Normal duty name, boss name (Necron), level (100), avg. item level (725), party size (1-8, 2T/2H/4D), 60m time limit, Echo/Phoenix Down/Unrestricted rules, and duty description.',
    },
    { title: 'Icy Veins — The Ageless Necropolis Trial Guide', url: icy, accessed: researchedOn, supports: 'Independent Normal phase tables, adds and solo intermission, standard tankbuster, ring rotation and portaling recommendations.' },
  ],
  audit: {
    on: researchedOn, by: 'Astri independent source audit', method: 'fresh-session', encounters: ['necron'], added: 1,
    notes: 'Added Seasons of Blight and clarified cyclic, not reversed, symbol order. Corroborated solo Doom, sequential four-player portal soaks and main-tank bait against Icy Veins Normal; excluded Extreme-like claims in FFXIV.wtf.',
  },
  sourceGap:
    'Written Normal walkthroughs and Lodestone metadata only; no raw game log, footage, or live verification. FFXIV.wtf descriptions conflicting with both Normal references were not used for solutions (including the 6–2 light/dark split, alternate reaping attacks, and Grand Cross towers). Exact timings, threshold, standard-party edge lethality, Azure Aether rotations/speeds, width and the late loop remain unverified. The wipe action name at 100 on Rising Fear of Death and a separate late hard enrage are unverified.',
  encounters: [
    {
      encounterId: 'necron',
      entries: [
        // Arena & duty-wide effects
        {
          kind: 'arena',
          name: 'Open arena edge',
          effect:
            'Falling off the platform edge resets the battle in Duty Support even if Willful stacks remain (ffxiv.wtf instead states falling off applies Vulnerability Up; standard 8-player fall-off lethality needs log/footage confirmation).',
          sources: [wiki, wtf],
          lethal: true,
        },
        {
          kind: 'debuff',
          name: 'Vulnerability Up',
          effect:
            'Being hit by avoidable AoEs inflicts a 1-minute stacking Vulnerability Up debuff; avoid telegraphs and mitigate while stacks persist.',
          sources: [wiki, wtf],
        },
        {
          kind: 'debuff',
          name: 'Willful / Will to Live (Duty Support)',
          effect:
            'Duty Support only: players start with two stacks of Willful; fatal damage consumes a stack to trigger Will to Live (temporary immobilization and damage protection), though falling off still resets the battle.',
          sources: [wiki],
          omit: 'Duty Support NPC-party safety buff only; does not apply in standard 8-player Duty Finder parties (falling off still resets Duty Support).',
        },

        // Phase 1
        {
          kind: 'cast',
          name: 'Fear of Death',
          effect:
            'Party-wide magical raidwide that spawns eight purple circle puddles marking untargetable Icy Hands spawn locations; avoid standing in the purple circles when adds appear and dodge their Choking Grasp line AoEs.',
          sources: [wiki, wtf],
        },
        {
          kind: 'add',
          name: 'Icy Hands (untargetable)',
          effect:
            'Eight untargetable hand adds spawn in purple circles from Fear of Death and fire Choking Grasp in random directions (wiki; ffxiv.wtf describes baited lines); five more spawn inside Memento Mori facing west or east to fire late-telegraphed lines.',
          sources: [wiki, wtf],
        },
        {
          kind: 'cast',
          name: 'Choking Grasp',
          effect:
            'Telegraphed line AoE fired by Icy Hands adds during Fear of Death (random directions per wiki; baited away per ffxiv.wtf) and by paired targetable Icy Hands in the Adds Phase; step out of the line telegraphs.',
          sources: [wiki, wtf],
        },
        {
          kind: 'cast',
          name: 'Cold Grip',
          effect:
            'Telegraphed line AoEs hit the outer edges of the arena, leaving the middle third safe, while one of Necron\'s sides glows as the tell for Existential Dread; stand center first, then move toward the non-glowing side. (ffxiv.wtf describes glowing purple arena sides instead.)',
          sources: [wiki, wtf],
        },
        {
          kind: 'cast',
          name: 'Existential Dread',
          effect:
            'Follow-up late-telegraphed line AoE after Cold Grip hitting either the left or right two-thirds of the arena matching the glowing side of Necron; dodge into the safe outer third on the opposite side.',
          sources: [wiki],
        },
        {
          kind: 'cast',
          name: 'Memento Mori',
          effect:
            'Telegraphed line AoE down the middle of the arena leaving a persistent center hazard that inflicts Bleeding; five Icy Hands spawn inside the zone facing west or east and fire late-telegraphed line AoEs in their facing direction before the zone clears. Also precedes Aetherblight later in Phase 1 and Phase 2.',
          sources: [wiki],
        },
        {
          kind: 'debuff',
          name: 'Bleeding',
          effect:
            'Damage-over-time debuff inflicted by standing in the persistent center danger zone left by Memento Mori; stay out of the middle lane until the hazard vanishes.',
          sources: [wiki],
        },
        {
          kind: 'cast',
          name: 'Blue Shockwave',
          effect:
            '90-degree telegraphed magical cleaving tankbuster originating from the center of Necron; the targeted tank aims the cone away from the party while others stay clear. (ffxiv.wtf mentions plural tanks in corners; single- vs dual-tank targeting is unverified.)',
          sources: [wiki, icy],
        },
        {
          kind: 'cast',
          name: 'Soul Reaping',
          effect:
            'Necron displays either a donut or a filled circle telegraph on its ring and stores it with a blue diamond marker ("Necron draws in aether...") to release later via Aetherblight; the second Phase 1 cast is followed by Memento Mori before release.',
          sources: [wiki],
        },
        {
          kind: 'cast',
          name: 'Aetherblight',
          effect:
            'Releases the attack stored by Soul Reaping: a stored donut leaves inside Necron\'s hitbox safe, while a stored circle leaves outside the hitbox safe.',
          sources: [wiki],
        },
        {
          kind: 'cast',
          name: 'Grand Cross',
          effect:
            'Party-wide magical raidwide that compresses the arena into a much smaller circle, spawns rotating Azure Aether orbs outside, and places small ground circle telegraphs before orbs stop at cardinals for a plus-shaped proximity AoE.',
          sources: [wiki],
          covers: 'grand-cross',
        },
        {
          kind: 'add',
          name: 'Azure Aether',
          effect:
            'Four untargetable orbs rotating outside the compressed Grand Cross arena in opposite pairs at different speeds; each fires repeated delayed rotating line AoEs (telegraph fills from the middle with a countdown timer), then stops at cardinals for a plus-shaped proximity AoE (move to any intercardinal).',
          sources: [wiki],
          covers: 'grand-cross',
        },
        {
          kind: 'arena',
          name: 'Grand Cross ground circles',
          effect:
            'Multiple small unnamed circle AoE telegraphs appearing on the compressed floor alongside the rotating Azure Aether line AoEs.',
          sources: [wiki],
          omit: 'Obvious unnamed ground circle telegraphs dodged within the Grand Cross movement; no separate cast or hidden tell.',
        },
        {
          kind: 'cast',
          name: 'Neutron Ring',
          effect:
            'Party-wide magical raidwide following Grand Cross that restores the arena to its full size.',
          sources: [wiki],
          covers: 'grand-cross',
        },

        // Adds Phase & Solo Abyss Intermission
        {
          kind: 'transition',
          name: 'Adds Phase (Rising Fear of Death)',
          effect:
            'Necron becomes untargetable while a Rising Fear of Death duty gauge appears and increments alongside pairs of targetable Icy Hands; defeat all adds before the gauge reaches 100.',
          sources: [wiki],
          covers: 'adds-phase',
        },
        {
          kind: 'add',
          name: 'Icy Hands (targetable adds)',
          effect:
            'Multiple targetable Icy Hands appearing in pairs during the Adds Phase; they cast telegraphed Choking Grasp line AoEs and must all be defeated before the Rising Fear of Death gauge hits 100.',
          sources: [wiki],
          covers: 'adds-phase',
        },
        {
          kind: 'enrage',
          name: 'Rising Fear of Death (100 gauge wipe)',
          effect:
            'If the Rising Fear of Death duty gauge reaches 100 before all targetable Icy Hands are defeated, Necron\'s next attack wipes the party.',
          sources: [wiki],
          lethal: true,
          covers: 'adds-phase',
        },
        {
          kind: 'cast',
          name: 'Darkness of Eternity',
          effect:
            'Necron briefly becomes targetable and deals party-wide magical damage before becoming untargetable again and transporting each player individually into the solo abyss intermission.',
          sources: [wiki, icy],
          covers: 'darkness-of-eternity',
        },
        {
          kind: 'transition',
          name: 'Solo abyss intermission',
          effect:
            'After Darkness of Eternity (and individually if hit by Invitation in Phase 2), players are pulled into a separate dark arena ("The endless darkness engulfs you...") with 40s Doom, must defeat three solo Icy Hand adds, and take the teleport circle up three platforms to escape.',
          sources: [wiki],
          covers: 'darkness-of-eternity',
        },
        {
          kind: 'add',
          name: 'Icy Hand (solo abyss)',
          effect:
            'Three solo-instance Icy Hand adds each trapped player must defeat individually in the abyss to spawn the escape teleport circle.',
          sources: [wiki],
          covers: 'darkness-of-eternity',
        },
        {
          kind: 'debuff',
          name: 'Doom',
          effect:
            '40-second Doom inflicted upon entering the solo abyss; removed only when the player defeats the three solo Icy Hand adds and traverses the three escape platforms back to the main arena before expiry.',
          sources: [wiki, icy],
          lethal: true,
          covers: 'darkness-of-eternity',
        },
        {
          kind: 'arena',
          name: 'Abyss escape teleport circles',
          effect:
            'Teleport circle spawning in the solo abyss once the three Icy Hand adds are defeated; use it to move up three additional platforms back to the main arena and clear Doom.',
          sources: [wiki, icy],
          covers: 'darkness-of-eternity',
        },

        // Phase 2
        {
          kind: 'cast',
          name: 'Specter of Death',
          effect:
            'Necron tethers two edge locations (one east and one west) to indicate the spawn positions of two large Looming Specters.',
          sources: [wiki],
          covers: 'specter-of-death',
        },
        {
          kind: 'add',
          name: 'Looming Specters',
          effect:
            'Two large untargetable hand adds spawned east and west by Specter of Death; each fires Invitation across a horizontal lane.',
          sources: [wiki],
          covers: 'specter-of-death',
        },
        {
          kind: 'cast',
          name: 'Invitation',
          effect:
            'Late-telegraphed horizontal line AoEs fired by the east and west Looming Specters, leaving one horizontal third of the arena safe; anyone hit is dragged into the abyss to repeat the solo Icy Hand and Doom escape sequence.',
          sources: [wiki],
          covers: 'specter-of-death',
        },
        {
          kind: 'cast',
          name: 'Relentless Reaping',
          effect:
            'Necron displays four sequential ring AoE telegraphs (circle > donut > circle > donut, or donut > circle > donut > circle), storing each in a 1-to-4 diamond symbol arranged clockwise starting with 1 at the south.',
          sources: [wiki],
          covers: 'relentless-reaping',
        },
        {
          kind: 'cast',
          name: 'Crop Rotation',
          effect:
            'Necron rotates its ring to a new orientation and sets the southern symbol as the first stored AoE; the remaining symbols resolve in clockwise cyclic order, wrapping from 4 to 1, never reversing the labels. With alternating in/out, an even starting label switches the first safe side from the initial preview.',
          sources: [wiki, icy],
          covers: 'relentless-reaping',
        },
        {
          kind: 'cast',
          name: 'Seasons of Blight',
          effect: 'Resolves the four stored point-blank or donut AoEs in the order set by the current ring rotation. Alternate in and out starting with the safe position for the new southern diamond symbol.',
          sources: [wiki, icy],
          covers: 'relentless-reaping',
        },
        {
          kind: 'cast',
          name: 'Mass Macabre',
          effect:
            'Spawns four 4-person summoning circle towers; each must be soaked by four players at once to disarm it, or an untargetable add spawns and explodes for party-wide damage (Spreading Fear).',
          sources: [wiki],
          covers: 'mass-macabre',
        },
        {
          kind: 'arena',
          name: 'Mass Macabre summoning circles',
          effect:
            'Four 4-player soak towers spawned by Mass Macabre; unsoaked towers summon an untargetable add that triggers Spreading Fear (exact staggered timing for 8 players to soak four 4-person towers is unverified).',
          sources: [wiki, icy],
          covers: 'mass-macabre',
        },
        {
          kind: 'cast',
          name: 'Spreading Fear',
          effect:
            'Party-wide explosion triggered by an untargetable add summoned from any Mass Macabre summoning circle not soaked by four players in time.',
          sources: [wiki],
          covers: 'mass-macabre',
        },
        {
          kind: 'transition',
          name: 'Late Phase 2 combo and loop',
          effect:
            'Later in Phase 2, Necron stores an attack with Soul Reaping, executes Memento Mori, Specter of Death, and Blue Shockwave in rapid sequence, then releases the stored Aetherblight; Phase 2 mechanics repeat until defeat.',
          sources: [wiki],
        },
      ],
    },
  ],
};
