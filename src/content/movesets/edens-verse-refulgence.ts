import type { Moveset } from '../moveset';

const researchedOn = '2026-12-06';
const jpGuide = 'https://ff14a.net/raids-edens-verse-4';
const cactbotTxt =
  'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/05-shb/raid/e8n.txt';
const cactbotTs =
  'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/05-shb/raid/e8n.ts';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Verse:_Refulgence';

export const edensVerseRefulgenceMoveset: Moveset = {
  dutyId: 'edens-verse-refulgence',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: "FF14 攻略:ark Normal guide", url: jpGuide, supports: "Independent Normal tactic corroboration, mechanic geometry, cast sequences and visual cues.", accessed: researchedOn },
    {
      title: "cactbot — Eden's Verse: Refulgence timeline (e8n.txt)",
      url: cactbotTxt,
      supports:
        'Normal encounter action names and relative order across Shiva phases, Mirror, Mirror, the Shattered World Mothercrystal intermission, Light Rampant, Twin Stillness/Silence, and the Gaia finale; timeline offsets are not treated as verified timings.',
      accessed: researchedOn,
    },
    {
      title: "cactbot — Eden's Verse: Refulgence triggers (e8n.ts)",
      url: cactbotTs,
      supports:
        'Normal trigger responses for Redress forms, Shining Armor gaze, Axe/Scythe Kick, Frost Armor/Thin Ice, Biting/Driving Frost, Double Slap, Absolute Zero, Diamond Frost/Frigid Eruption, Heavenly Strike knockback, Mirror, Mirror reflections, intermission add casts, Holy orbs, Light Rampant towers/cones, and Twin Stillness/Silence.',
      accessed: researchedOn,
    },
    {
      title: "Console Games Wiki — Eden's Verse: Refulgence",
      url: wiki,
      supports:
        'Independent Normal encounter tactics covering ice arena falloff, Redress Light and Frost forms, Diamond Frost, Mirror, Mirror (two frost vs. four holy mirrors), Shattered World Mothercrystal add phase and stop gauge, Holy near/far orb read, Light Rampant 4x1/2x2/1x4 Bright Hunger towers with Path of Light cones, Twin Stillness/Silence, and the HP-triggered Gaia / Spell-in-Waiting finale before Endless Ice Age.',
      accessed: researchedOn,
    },
  ],
  sourceGap: "No synced current-patch playback or direct combat log checked. Exact Ice/Light damage and positional measurements, some intermission add subtype order and exact late-loop triggers remain unverified. Cactbot names and relative mechanics are not exact timings; no Savage chains or Icelit Dragonsong are inferred.",
  audit: { on: researchedOn, by: 'Astri', method: 'fresh-session', encounters: ['shiva'], added: 6, notes: "Checked exact Normal gaze/internal move priorities and named late dance directions against triggers; verified repeated crystal raidwide, split platform add family and finale rather than Savage towers or chains." },
  encounters: [
    {
      encounterId: 'shiva',
      entries: [
        { kind: "transition", name: "Reflected Kick/Frost", effect: "After the original cast, mirror echoes occur; for confirmed Normal reflected frost and kicks use the matching safe zone and read whether two or four mirrors spawned.", sources: [cactbotTxt, cactbotTs, jpGuide, wiki], covers: 'mirror-mirror' },
        { kind: "add", name: "Water Aether", effect: "Additional Normal add named in the firsthand Japanese guide; prevent it reaching the Mothercrystal with the other advancing elemental adds.", sources: [cactbotTxt, cactbotTs, jpGuide, wiki], covers: 'shattered-world-intermission' },
        { kind: "cast", name: "Embittered Dance", effect: "Late holy-form two-hit kick pattern (Normal 4DE5): move in for the first hit, then out for the second.", sources: [cactbotTxt, cactbotTs, jpGuide, wiki], covers: 'spiteful-embittered-dance' },
        { kind: "cast", name: "Spiteful Dance", effect: "Late holy-form two-hit kick pattern (Normal 4DE4): move out for the first hit, then in for the second.", sources: [cactbotTxt, cactbotTs, jpGuide, wiki], covers: 'spiteful-embittered-dance' },
        { kind: "cast", name: "Frigid Stone", effect: "Personal spread AoEs during Diamond Frost; separate in safe central spaces.", sources: [cactbotTxt, cactbotTs, jpGuide, wiki], covers: 'diamond-frost' },
        { kind: "cast", name: "Frigid Water", effect: "Proximity marker: move to a safe outer gap away from other players.", sources: [cactbotTxt, cactbotTs, jpGuide, wiki], covers: 'diamond-frost' },
        // ── Arena hazards & encounter objects ──
        {
          kind: 'arena',
          name: 'Ice arena edge falloff',
          effect:
            'Open-perimeter ice arena with no protective wall; stepping, sliding on Thin Ice, or being knocked off the outer edge causes instant death.',
          sources: [wiki],
          lethal: true,
          covers: 'heavenly-strike',
        },
        {
          kind: 'arena',
          name: 'Frost and Holy mirrors (Mirror, Mirror)',
          effect:
            'Untargetable perimeter mirrors summoned by Mirror, Mirror — either two frost mirrors or four holy mirrors — that telegraph and fire delayed reflected frost cleaves or light kicks across the platform.',
          sources: [wiki, cactbotTxt, cactbotTs],
          covers: 'mirror-mirror',
        },
        {
          kind: 'arena',
          name: 'Shattered World stop gauge',
          effect:
            'Encounter gauge active during the Shattered World Mothercrystal intermission; allowing adds to persist or reach the Mothercrystal fills the gauge and causes a lethal Skyfall wipe (exact fill rates unverified).',
          sources: [wiki],
          lethal: true,
          covers: 'shattered-world-intermission',
        },
        {
          kind: 'arena',
          name: 'Holy light orbs',
          effect:
            'Floating light orbs summoned around the arena before Holy; players read whether orbs appear near the center or farther out to stand in the safe area before detonation (exact Normal orb count and spacing unverified).',
          sources: [wiki, cactbotTs],
          covers: 'holy',
        },
        {
          kind: 'arena',
          name: 'Bright Hunger soak towers',
          effect:
            'Sequential soak towers spawned during Light Rampant in Normal in waves of 4x1-player, 2x2-player, and 1x4-player towers; each tower must be soaked by the required number of players while avoiding Path of Light cones.',
          sources: [wiki, cactbotTxt, cactbotTs],
          lethal: true,
          covers: 'light-rampant-towers',
        },

        // ── Core Phase 1 & recurring Shiva casts ──
        {
          kind: 'cast',
          name: 'Absolute Zero',
          effect:
            'Unavoidable raidwide ice damage hitting the entire party; mitigate and heal through.',
          sources: [cactbotTxt, cactbotTs, wiki],
          covers: 'absolute-zero',
        },
        {
          kind: 'cast',
          name: 'Double Slap',
          effect:
            'Heavy tankbuster targeting the main tank; mitigate with defensive cooldowns and heal the tank (whether Normal inflicts a swap debuff is unverified).',
          sources: [cactbotTxt, cactbotTs, wiki],
          covers: 'double-slap',
        },
        {
          kind: 'cast',
          name: 'Redress',
          effect:
            'Stance-change cast in which Shiva shifts between Light form (Shining Armor and Axe/Scythe Kick) and Frost form (Frost Armor / Thin Ice and Biting/Driving Frost).',
          sources: [cactbotTxt, cactbotTs, wiki],
          covers: 'redress-light-frost',
        },
        {
          kind: 'cast',
          name: 'Shining Armor',
          effect:
            'Light-form gaze attack from Shiva; turn away from the boss before the cast finishes to avoid the gaze penalty.',
          sources: [cactbotTxt, cactbotTs, wiki],
          covers: 'redress-light-frost',
        },
        {
          kind: 'cast',
          name: 'Axe Kick',
          effect:
            'Light-form large point-blank circular AoE centered on Shiva; move out away from Shiva.',
          sources: [cactbotTxt, cactbotTs, wiki],
          covers: 'axe-scythe-kick',
        },
        {
          kind: 'cast',
          name: 'Scythe Kick',
          effect:
            'Light-form donut AoE covering the outer arena around Shiva; move in beneath Shiva to stay safe.',
          sources: [cactbotTxt, cactbotTs, wiki],
          covers: 'axe-scythe-kick',
        },
        {
          kind: 'cast',
          name: 'Frost Armor',
          effect:
            'Frost-form cast that coats the floor in ice and inflicts Thin Ice, causing players to slide straight when moving; line up slides carefully to avoid cleaves and the arena edge.',
          sources: [cactbotTxt, cactbotTs, wiki],
          covers: 'redress-light-frost',
        },
        {
          kind: 'cast',
          name: 'Biting Frost',
          effect:
            'Frost-form wide frontal cleave sweeping the front side of Shiva; move behind Shiva to stay safe.',
          sources: [cactbotTxt, cactbotTs, wiki],
          covers: 'biting-driving-frost',
        },
        {
          kind: 'cast',
          name: 'Driving Frost',
          effect:
            'Frost-form wide rear cleave sweeping the back side of Shiva; move in front of Shiva to stay safe.',
          sources: [cactbotTxt, cactbotTs, wiki],
          covers: 'biting-driving-frost',
        },
        {
          kind: 'cast',
          name: 'Diamond Frost',
          effect:
            'Multi-part ice sequence combining player spreads and proximity damage with Icicle Impact floor AoEs and targeted chasing Frigid Eruption AoEs; separate for spreads, respect proximity falloff, and dodge the overlapping ice AoEs.',
          sources: [cactbotTxt, cactbotTs, wiki],
          covers: 'diamond-frost',
        },
        {
          kind: 'cast',
          name: 'Icicle Impact',
          effect:
            'Circular ice AoEs landing on the arena during Diamond Frost; move into safe gaps away from the telegraphed icicles (exact Normal landing pattern unverified).',
          sources: [cactbotTxt, wiki],
          covers: 'diamond-frost',
        },
        {
          kind: 'cast',
          name: 'Frigid Eruption',
          effect:
            'Targeted chasing circular AoEs that pursue marked players during Diamond Frost; keep moving away from teammates to dodge successive hits (exact hit count unverified).',
          sources: [cactbotTxt, cactbotTs, wiki],
          covers: 'diamond-frost',
        },
        {
          kind: 'cast',
          name: 'Heavenly Strike',
          effect:
            'Arena-wide knockback pushing the party outward toward the open ice edge; stand close to the origin or use knockback immunity (Arm\'s Length / Surecast) to avoid falling off.',
          sources: [cactbotTxt, cactbotTs, wiki],
          lethal: true,
          covers: 'heavenly-strike',
        },
        {
          kind: 'cast',
          name: 'Mirror, Mirror',
          effect:
            'Activates either two frost mirrors or four holy mirrors around the perimeter to repeat Shiva\'s upcoming Frost cleave or Light kick after a delay; dodge Shiva first, then reposition for the delayed reflections (exact mirror ordering unverified).',
          sources: [cactbotTxt, cactbotTs, wiki],
          covers: 'mirror-mirror',
        },
        {
          kind: 'cast',
          name: 'Reflected Frost (Reflected Biting Frost / Reflected Driving Frost)',
          effect:
            'Delayed frontal or rear cleaves emitted from the two frost mirrors copying Shiva\'s Biting Frost or Driving Frost during Mirror, Mirror; watch mirror facing and step out of the reflected cleave zones.',
          sources: [cactbotTxt, cactbotTs, wiki],
          covers: 'mirror-mirror',
        },
        {
          kind: 'cast',
          name: 'Reflected Kick (Reflected Axe Kick / Reflected Scythe Kick)',
          effect:
            'Delayed point-blank or donut AoEs emitted from the four holy mirrors copying Shiva\'s Axe Kick or Scythe Kick during Mirror, Mirror; dodge Shiva\'s cast, then move to the safe areas relative to the mirrors.',
          sources: [cactbotTxt, cactbotTs, wiki],
          covers: 'mirror-mirror',
        },

        // ── Shattered World Mothercrystal intermission casts & adds ──
        {
          kind: 'cast',
          name: 'Shattered World',
          effect:
            'Phase-transition attack opening the Mothercrystal intermission add phase.',
          sources: [cactbotTxt, wiki],
          covers: 'shattered-world-intermission',
        },
        {
          kind: 'add',
          name: 'Mothercrystal',
          effect:
            'Friendly central crystal present during the Shattered World intermission that the party must protect from enemy aether adds so the stop gauge does not fill and trigger a Skyfall wipe.',
          sources: [wiki, cactbotTxt],
          lethal: true,
          covers: 'shattered-world-intermission',
        },
        {
          kind: 'add',
          name: 'Electric Aether',
          effect:
            'Enemy add in the Shattered World intermission that casts Shock Spikes; handle its cast and defeat it before the stop gauge fills.',
          sources: [wiki, cactbotTxt, cactbotTs],
          covers: 'shattered-world-intermission',
        },
        {
          kind: 'cast',
          name: 'Shock Spikes',
          effect:
            'Cast used by Electric Aether adds during the Shattered World intermission; interrupt, stun, or play around the retaliation buff while burning the add (exact Normal interrupt/stun/dispel rules unverified).',
          sources: [cactbotTxt, cactbotTs, wiki],
          covers: 'shattered-world-intermission',
        },
        {
          kind: 'add',
          name: 'Earthen Aether',
          effect:
            'Enemy add in the Shattered World intermission that casts Stoneskin; stop or burn through its shield and defeat it quickly.',
          sources: [wiki, cactbotTxt, cactbotTs],
          covers: 'shattered-world-intermission',
        },
        {
          kind: 'cast',
          name: 'Stoneskin',
          effect:
            'Defensive shield cast by Earthen Aether adds during the Shattered World intermission; interrupt if applicable or burn through it quickly (exact Normal interruptibility unverified).',
          sources: [cactbotTxt, cactbotTs, wiki],
          covers: 'shattered-world-intermission',
        },
        {
          kind: 'add',
          name: 'Luminous Aether',
          effect:
            'Enemy add in the Shattered World intermission that uses Rush toward the Mothercrystal; focus and defeat it before it reaches the crystal.',
          sources: [wiki, cactbotTxt],
          covers: 'shattered-world-intermission',
        },
        {
          kind: 'cast',
          name: 'Rush',
          effect:
            'Advance/charge action used by Luminous Aether adds toward the Mothercrystal during the Shattered World intermission; defeat the add before it completes Rush and fills the stop gauge.',
          sources: [cactbotTxt, wiki],
          covers: 'shattered-world-intermission',
        },
        {
          kind: 'cast',
          name: 'Heart Asunder',
          effect:
            "Repeat raidwide damage from the Mothercrystal during the split-platform defense; heal through each hit while handling adds.",
          sources: [cactbotTxt, jpGuide, wiki],
          covers: 'shattered-world-intermission',
        },
        {
          kind: 'cast',
          name: 'Skyfall',
          effect:
            "Ends the Mothercrystal intermission and restores the main platform if the duty gauge has not failed.",
          sources: [cactbotTxt, jpGuide, wiki],
          lethal: true,
          covers: 'shattered-world-intermission',
        },

        // ── Post-intermission casts & finale ──
        {
          kind: 'cast',
          name: 'Holy',
          effect:
            'Detonates the summoned Holy light orbs; read whether orbs are near or far and stand in the opposite safe area before resolution (exact Normal safe-zone geometry unverified).',
          sources: [cactbotTxt, cactbotTs, wiki],
          covers: 'holy',
        },
        {
          kind: 'cast',
          name: 'Light Rampant',
          effect:
            'Heavy unavoidable raidwide opening the Normal tower-and-cone phase (no Savage chains or Ilya setup), immediately followed by Bright Hunger tower waves and Path of Light cones.',
          sources: [cactbotTxt, cactbotTs, wiki],
          covers: 'light-rampant-towers',
        },
        {
          kind: 'cast',
          name: 'Bright Hunger',
          effect:
            'Tower-soak resolution during Light Rampant across 4x1-player, 2x2-player, and 1x4-player waves; ensure every tower has its required player count when it resolves.',
          sources: [cactbotTxt, cactbotTs, wiki],
          lethal: true,
          covers: 'light-rampant-towers',
        },
        {
          kind: 'cast',
          name: 'Path of Light',
          effect:
            'Marked cone AoEs targeting players during the Light Rampant tower waves; aim and evade the cones so they do not cleave teammates soaking Bright Hunger towers (exact Normal target count unverified).',
          sources: [cactbotTxt, cactbotTs, wiki],
          covers: 'light-rampant-towers',
        },
        {
          kind: 'cast',
          name: 'Twin Stillness',
          effect:
            'Consecutive two-hit frost cleave executing Biting Frost (front) immediately followed by Driving Frost (back); start behind Shiva, then cross in front immediately after the first hit.',
          sources: [cactbotTxt, cactbotTs, wiki],
          covers: 'twin-stillness-silence',
        },
        {
          kind: 'cast',
          name: 'Twin Silence',
          effect:
            'Consecutive two-hit frost cleave reversing Twin Stillness: executes Driving Frost (back) immediately followed by Biting Frost (front); start in front of Shiva, then cross behind immediately after the first hit.',
          sources: [cactbotTxt, cactbotTs, wiki],
          covers: 'twin-stillness-silence',
        },
        {
          kind: 'cast',
          name: 'Spell-in-Waiting (Gaia finale)',
          effect:
            'Scripted intervention by Gaia during the HP-triggered closing sequence that sets up the final ice-break DPS check before Endless Ice Age resolves.',
          sources: [cactbotTxt, wiki],
          covers: 'gaia-finale',
        },
        {
          kind: 'add',
          name: 'Breakable ice encasement (Gaia finale — exact target name unverified)',
          effect:
            'Targetable ice restraint formed during the HP-triggered Gaia / Spell-in-Waiting finale; all players must destroy it before Endless Ice Age finishes to prevent a raid wipe.',
          sources: [wiki, cactbotTxt],
          lethal: true,
          covers: 'gaia-finale',
        },

        // ── Debuffs & markers ──
        {
          kind: 'debuff',
          name: 'Thin Ice',
          effect:
            'Sliding floor status applied by Frost Armor; moving propels the player in a straight slide, risking sliding into cleaves or off the open arena edge.',
          sources: [wiki, cactbotTs],
          lethal: true,
          covers: 'redress-light-frost',
        },
        {
          kind: 'debuff',
          name: 'Diamond Frost spread and chasing markers (unnamed)',
          effect:
            'Player-targeted spread, proximity, and chasing Frigid Eruption markers during Diamond Frost; spread cleanly, step away from proximity origins, and kite chasing hits away from the party.',
          sources: [wiki, cactbotTs],
          covers: 'diamond-frost',
        },
        {
          kind: 'debuff',
          name: 'Path of Light cone markers (unnamed)',
          effect:
            'Target markers designating players targeted by Path of Light cones during the Light Rampant Bright Hunger tower waves; bait or evade cones clear of tower soakers.',
          sources: [wiki, cactbotTs],
          covers: 'light-rampant-towers',
        },
        {
          kind: 'debuff',
          name: 'Shining Armor gaze penalty (unnamed — exact Normal debuff name unverified)',
          effect:
            'Status penalty inflicted on players facing Shiva when Shining Armor finishes; look away before cast completion (exact Normal status name/duration unverified).',
          sources: [wiki, cactbotTs],
          covers: 'redress-light-frost',
        },
        {
          kind: 'debuff',
          name: 'Vulnerability Up (exact Normal inflicting action list unverified)',
          effect:
            'Stacking damage-taken increase from avoidable Normal mechanics; complete list of inflicting actions in Normal is unverified from raw combat logs.',
          sources: [wiki],
        },

        // ── Transitions ──
        {
          kind: 'transition',
          name: 'Redress form transitions (Light and Frost)',
          effect:
            'Recurring mid-fight form shifts between Light form (Shining Armor, Axe/Scythe Kick) and Frost form (Frost Armor / Thin Ice, Biting/Driving Frost).',
          sources: [cactbotTxt, cactbotTs, wiki],
          covers: 'redress-light-frost',
        },
        {
          kind: 'transition',
          name: 'Shattered World Mothercrystal intermission',
          effect:
            'Mid-fight transition initiated by Shattered World where Shiva leaves and the party defends the Mothercrystal against Electric, Earthen, and Luminous Aether adds under Heart Asunder pulses until Skyfall.',
          sources: [cactbotTxt, wiki],
          covers: 'shattered-world-intermission',
        },
        {
          kind: 'transition',
          name: 'Post-Skyfall phase resumption',
          effect:
            'After surviving Skyfall, Shiva returns for the second half of the Normal fight introducing Holy, Light Rampant with Bright Hunger towers and Path of Light cones, Mirror, Mirror, and Twin Stillness / Twin Silence (exact late-repeat order unverified).',
          sources: [cactbotTxt, wiki],
        },
        {
          kind: 'transition',
          name: 'HP-triggered Gaia / Spell-in-Waiting finale',
          effect:
            'Low-HP closing transition where Gaia intervenes with Spell-in-Waiting and the party must break the ice before Endless Ice Age wipes the raid (exact HP trigger threshold unverified).',
          sources: [cactbotTxt, wiki],
          covers: 'gaia-finale',
        },

        // ── Enrage & wipe conditions ──
        {
          kind: 'enrage',
          name: 'Endless Ice Age',
          effect:
            'Wipe cast during the HP-triggered Gaia / Spell-in-Waiting finale; the party must break the ice in time to prevent Endless Ice Age from wiping the raid.',
          sources: [cactbotTxt, wiki],
          lethal: true,
          covers: 'gaia-finale',
        },
        {
          kind: 'enrage',
          name: 'Skyfall (stop gauge full wipe)',
          effect:
            'Intermission wipe condition if the Shattered World stop gauge reaches full before the aether adds are cleared. Whether a separate timed hard enrage exists outside Endless Ice Age and intermission failure is unverified.',
          sources: [wiki, cactbotTxt],
          lethal: true,
          covers: 'shattered-world-intermission',
        },
      ],
    },
  ],
};
