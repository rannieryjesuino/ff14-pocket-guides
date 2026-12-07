import type { Moveset, MovesetEntry, MovesetKind } from '../moveset';

const CW = 'https://ffxiv.consolegameswiki.com/wiki/Thaleia';
const CT = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/06-ew/alliance/thaleia.txt';
const CG = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/06-ew/alliance/thaleia.ts';
const LOD = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/d4b9d40f28b/';

const researchedOn = '2026-12-06';

function entry(
  name: string,
  kind: MovesetKind,
  effect: string,
  sources: string[],
  options?: Pick<MovesetEntry, 'covers' | 'omit' | 'lethal'>,
): MovesetEntry {
  return { name, kind, effect, sources, ...options };
}

export const thaleiaMoveset: Moveset = {
  dutyId: 'thaleia',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'FFXIV Online Community Wiki — Thaleia',
      url: CW,
      supports: 'Encounter walkthroughs, arena hazards, visual tells, debuffs, Easter egg counterattack, and transit trash enemy summaries (revision 1526502).',
      accessed: researchedOn,
    },
    {
      title: 'Cactbot — Thaleia raidboss timeline',
      url: CT,
      supports: 'Boss/add action names, ability IDs, cast sequences, phase transitions, and loop structures (timeline offsets not treated as exact timings).',
      accessed: researchedOn,
    },
    {
      title: 'Cactbot — Thaleia raidboss triggers',
      url: CG,
      supports: 'Cast/headmarker IDs, directional safe-spot logic, and multilingual action-name cross-checks.',
      accessed: researchedOn,
    },
    {
      title: 'Square Enix Eorzea Database — Thaleia',
      url: LOD,
      supports: 'Official duty metadata (Level 90, avg. item level 625, 24-player alliance, 120m time limit, and the four main bosses: Thaliak, Llymlaen, Oschon, Eulogia).',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    '1) Documentary research only (Community Wiki, Cactbot timeline/triggers, and Eorzea Database metadata); no in-game observation, video review, or independent combat-log capture beyond Cactbot annotations. ' +
    '2) Ordinary transit trash excluded from boss encounters (documented only on Community Wiki; absent from Cactbot and Lodestone boss tables): The Way of the Wise (Serpent of Thaleia x6 using Water III circle AoE; Triton of Thaleia x2 using interruptible frontal cone Pelagic Cleaver; Water Sprite x3 and Divine Sprite x4 using Flood circle AoE and on-death raidwide Burst), The Omphalos (Angelos x1 using interruptible Skylight Cross and Ring of Skylight; Angelos Mikros x8 using Skylight circle AoE), and Stairway to the Seventh (Angelos x3 with overlapping interruptible Skylight Cross and Ring of Skylight). ' +
    '3) Hard-enrage timers are not documented for any boss; Community Wiki notes generally that avoidable AoEs inflict Vulnerability Up or Sustained Damage without mapping each individual cast. ' +
    '4) Thaliak: Community Wiki describes Rheognosis Petrine hazards as two charging water spheres inflicting Stunned, whereas Cactbot triggers call them rolling stones and label 88C8 Crash as knockback-failure damage; Water Resistance Down (Hydroptosis), Inscribed (Hieroglyphika), and exact 4x4/triangle safe-spot map effects remain uncorroborated across both sources. ' +
    "5) Llymlaen: Navigator's Dagger emote counterattack (/blowkiss, /hug, /dote), Surging Wave Stunned status, and the damaging outer water wall appear only on Community Wiki; Cactbot notes unknown sync 882B (possible 8CCF alternate) and an unexplained shorter Godsbane self-cast 8824. " +
    '6) Oschon: Community Wiki says Oschon jumps to the arrow destination before Trek Shot, whereas Cactbot trigger 898E states the boss does not move (variants 898D/898F vs. 898E/8C44 are not distinguished in prose); Phase 1 perimeter hazard, Phase 2 fall-off edge, Arrow Trail column count, and the Lofty Peaks HP threshold lack two-host confirmation. ' +
    "7) Eulogia: Three-tank auto-attacks (89FE/89FF), Once Burned (8CFE/8D00/8D02), Everfire (8CFF/8D01/8D03), Fist of Wrath/Fist of Judgment (8A45/8A46), and ignored helper syncs (Eulogia's Avatar 8A1D–8A21, pre-Form 8A09/8CE2) are logged only in Cactbot; Inscribed, Blooming Blue/Blooming Gold, fall-off death, and The Whorl instant-kill perimeter appear only on Community Wiki; post-Eudaimon Eorzea randomized block order and conditional Destructive Bolt placements are noted by Cactbot as approximate.",
  audit: {
    on: researchedOn,
    by: "Astri — independent Normal source cross-check",
    method: "fresh-session",
    encounters: ['thaliak', 'llymlaen', 'oschon', 'eulogia'],
    added: 0,
    notes: "Independently compared all encounter inventories to the Normal walkthrough, duty listing and Cactbot timelines/triggers. Checked Tetraktys and falling triangle walls, safe-tile rotation before Inscribed, distinct Navigator's Trident and unblockable Surging Wave tunnel knockbacks, later To the Last, Oschon transformation and movement-relative Eulogia pick/resolve order. Avoid extrapolating older raid attacks into final Eulogia variants.",
  },
  encounters: [
    {
      encounterId: 'thaliak',
      entries: [
        entry('4x4 square arena with deadly edge', 'arena', 'Starts as a 4x4 square grid whose open perimeter drops players to their death if knocked off.', [CW], { covers: 'rheognosis', lethal: true }),
        entry('Katarraktes', 'cast', 'Unavoidable alliance-wide damage (88D1/88DA) that inflicts Bleeding.', [CW, CT, CG]),
        entry('Bleeding', 'debuff', 'Damage-over-time status inflicted on the alliance by Katarraktes; heal through.', [CW, CT, CG]),
        entry('Rheognosis', 'cast', 'Summons an untargetable clone on the east or west side above the water (88C4) that delivers a briefly telegraphed knockback (88C7); stand near the clone wall or use knockback immunity to avoid falling off.', [CW, CT, CG], { covers: 'rheognosis', lethal: true }),
        entry('Thaliak clone', 'add', 'Untargetable clone repositioned to the east or west edge (88C6) to execute the Rheognosis and Rheognosis Petrine knockbacks.', [CW, CT], { covers: 'rheognosis' }),
        entry('Thlipsis', 'cast', 'Stack marker on a random player (88D8/88D9); gather to share damage.', [CW, CT, CG]),
        entry('Left Bank', 'cast', '180-degree left-side half-room cleave (88D2 standalone; 8C2C paired with Hieroglyphika) with a brief ground telegraph and glowing orb tell; move to the boss right.', [CW, CT, CG], { covers: 'left-right-bank' }),
        entry('Right Bank', 'cast', '180-degree right-side half-room cleave (88D3 standalone; 8C2D paired with Hieroglyphika) with a brief ground telegraph and glowing orb tell; move to the boss left.', [CW, CT, CG], { covers: 'left-right-bank' }),
        entry('Hydroptosis', 'cast', 'Spread markers on random players (88D4/88D5); separate so circles do not overlap.', [CW, CT, CG], { covers: 'hydroptosis' }),
        entry('Water Resistance Down', 'debuff', 'Applied by Hydroptosis, making overlapping spread hits lethal.', [CW], { covers: 'hydroptosis', lethal: true }),
        entry('Rhyton', 'cast', 'Line AoE tankbusters (88D6/88D7, headmarker 01D7) targeting all three alliance tanks (or top enmity targets); tanks aim away and non-tanks stay clear.', [CW, CT, CG], { covers: 'rhyton' }),
        entry('Tetraktys (triangle arena transition)', 'transition', 'Transforms the arena into a triangle divided into 9 smaller triangular panels surrounded by a dangerous AoE (88C9); repeats faster in the loop.', [CW, CT], { covers: 'tetraktys-and-kosmos' }),
        entry('Tetraktys (expanding triangles)', 'cast', 'Expanding panel AoEs across the triangular arena: three small blue triangles covering one panel each (88CA), followed by three large green triangles covering four panels each (88CB).', [CW, CT], { covers: 'tetraktys-and-kosmos' }),
        entry('Tetraktuos Kosmos', 'cast', 'Summons a triangular tower on a panel (standing in the initial triangle deals 88CE damage) whose walls collapse outward as briefly telegraphed line AoEs (88CC/88CD); repeats immediately with two simultaneous towers.', [CW, CT], { covers: 'tetraktys-and-kosmos' }),
        entry('Rheognosis Petrine', 'cast', 'Summons the east/west knockback clone (88C5/88C7) while two hazard rows sweep across the arena, which can stun on contact; position for a safe knockback clear of both rows. Combat data labels 88C8 Crash as knockback-failure damage, not necessarily the stun source.', [CW, CT, CG], { covers: 'rheognosis', lethal: true }),
        entry('Stunned (Rheognosis Petrine)', 'debuff', 'Inflicted on players hit by the charging rows during Rheognosis Petrine.', [CW], { covers: 'rheognosis' }),
        entry('Hieroglyphika', 'cast', 'Covers all but two tiles of the 4x4 grid with green telegraphs (88CF) and shows a 90-degree clockwise or counterclockwise rotation indicator; stand on a post-rotation safe tile before AoEs resolve (88D0). Second and looped casts pair with Left Bank (8C2C) or Right Bank (8C2D).', [CW, CT, CG], { covers: 'hieroglyphika' }),
        entry('Inscribed', 'debuff', 'Inflicted on all players during Hieroglyphika, locking movement after expiration until the rotated tile AoEs resolve.', [CW], { covers: 'hieroglyphika' }),
        entry('Thaliak phase loop', 'transition', 'Loops from Tetraktys (faster) through Tetraktuos Kosmos, Rhyton, Rheognosis Petrine, Thlipsis, Hieroglyphika with Left/Right Bank, Hydroptosis, and Katarraktes until defeated.', [CW, CT]),
      ],
    },
    {
      encounterId: 'llymlaen',
      entries: [
        entry('Damaging water perimeter', 'arena', 'A wall of damaging water surrounds the main arena.', [CW], { covers: 'navigators-trident' }),
        entry('Extended passageway and Frothing Sea', 'arena', "Navigator's Trident opens a long passageway used by Surging Wave; Frothing Sea (880A) closes in from the back of the corridor and kills anyone caught inside.", [CW, CT], { covers: 'surging-wave', lethal: true }),
        entry('Tempest', 'cast', 'Unavoidable alliance-wide damage (880B).', [CW, CT, CG]),
        entry('Seafoam Spiral', 'cast', 'Telegraphed donut AoE (880D); move under Llymlaen.', [CW, CT, CG], { covers: 'seafoam-and-wind-rose' }),
        entry('Wind Rose', 'cast', 'Point-blank circle AoE with a brief ground telegraph (880C); move out. Later overlaps with Serpents\' Tide lines.', [CW, CT, CG], { covers: 'seafoam-and-wind-rose' }),
        entry("Navigator's Trident and Dire Straits", 'cast', 'Telegraphs a left-then-right or right-then-left 180-degree cleave sequence (880E/8CCB; previews 8CCD/8CCE) and executes both Dire Straits cleaves (880F left, 8810 right).', [CW, CT, CG], { covers: 'navigators-trident' }),
        entry("Navigator's Trident (line knockback)", 'cast', 'Llymlaen repositions to the edge (8CCF) and fires a telegraphed lethal red line AoE down the middle (8CD0/8811) with knockbacks to both sides (preventable with knockback immunity) that reveals the long passageway; overlaps with Serpents\' Tide in the loop.', [CW, CT, CG], { covers: 'navigators-trident', lethal: true }),
        entry('Surging Wave and Shockwave', 'cast', 'Spawns a lethal purple knockback circle (8812/8813) and triggers an unpreventable long-distance Shockwave knockback (8814); stand in the narrow green indicator to be knocked down the passageway.', [CW, CT, CG], { covers: 'surging-wave', lethal: true }),
        entry('Stunned (Surging Wave)', 'debuff', 'Briefly stuns the party after the Surging Wave knockback before players sprint back out of the passageway.', [CW], { covers: 'surging-wave' }),
        entry('Sea-foam and Sphere Shatter', 'add', 'Water spheres obstructing the passageway during the first Surging Wave run-back; contact triggers Sphere Shatter (882D).', [CW, CT], { covers: 'surging-wave' }),
        entry('To the Last', 'cast', 'Replaces Sea-foam during the looped Surging Wave run-back with three sequential left/right half-room cleaves (8815–8818) while players run back to the main arena.', [CW, CT], { covers: 'surging-wave' }),
        entry('Left Strait', 'cast', 'Un-telegraphed 180-degree left-side half-room cleave (8851); move to Llymlaen\'s right. Later combines with Serpents\' Tide.', [CW, CT, CG], { covers: 'left-right-strait' }),
        entry('Right Strait', 'cast', 'Un-telegraphed 180-degree right-side half-room cleave (8852); move to Llymlaen\'s left. Later combines with Serpents\' Tide.', [CW, CT, CG], { covers: 'left-right-strait' }),
        entry('Deep Dive', 'cast', 'Stack marker on a random player (8819); gather to share damage.', [CW, CT, CG], { covers: 'godsbane-and-triple-stack' }),
        entry('Torrential Tridents and Landing', 'cast', 'Sequentially drops six Tridents (881A) dealing light raidwide Landing hits (881B), then detonating in large point-blank Landing AoEs (881C) in drop order; start at the sixth trident and move into the first explosion.', [CW, CT, CG], { covers: 'torrential-tridents' }),
        entry('Trident', 'add', 'Six untargetable trident objects summoned by Torrential Tridents that explode in sequential spawn order.', [CW, CT, CG], { covers: 'torrential-tridents' }),
        entry('Stormy Seas (Stormwhorl and Stormwinds)', 'cast', 'Following Torrential Tridents and later in the loop, Stormy Seas (881D) places three waves of baited circle AoEs (881E Stormwhorl) while marking players with spread telegraphs (881F Stormwinds).', [CW, CT, CG], { covers: 'torrential-tridents' }),
        entry('Denizens of the Deep', 'transition', 'Summons untargetable sea-serpent adds Perykos and Thalaos (8820) to assist with combined mechanics for the rest of the fight.', [CW, CT], { covers: 'serpents-tide' }),
        entry('Perykos and Thalaos', 'add', 'Two untargetable sea serpents summoned by Denizens of the Deep that execute Serpents\' Tide lines, assist Godsbane (8822/8823), and deliver Hard Water hits (8835/8836).', [CW, CT], { covers: 'serpents-tide' }),
        entry("Serpents' Tide", 'cast', 'Vertical (8826/8828) and horizontal (8827/8829) wide line AoEs by Perykos and Thalaos covering thirds of the arena, telegraphed by white splashing water at the edge; pairs with Wind Rose, Left/Right Strait, Maelstrom, and looped Navigator\'s Trident.', [CW, CT, CG], { covers: 'serpents-tide' }),
        entry('Maelstrom', 'cast', 'Baited ground circle AoEs (882A) overlapping perpendicular Serpents\' Tide line AoEs.', [CW, CT], { covers: 'serpents-tide' }),
        entry('Godsbane', 'cast', 'Alliance-wide damage cast by Llymlaen, Perykos, and Thalaos (8821–8824/8C6C) that inflicts Dropsy.', [CW, CT, CG], { covers: 'godsbane-and-triple-stack' }),
        entry('Dropsy', 'debuff', 'Damage-over-time status inflicted on the alliance by Godsbane; heal through.', [CW, CT, CG], { covers: 'godsbane-and-triple-stack' }),
        entry('Hard Water and Deep Dive (triple stack)', 'cast', 'Post-Denizens of the Deep upgrade where Perykos (8835 Hard Water), Thalaos (8836 Hard Water), and Llymlaen (8834 Deep Dive) hit a stack-marked player three times in succession.', [CW, CT, CG], { covers: 'godsbane-and-triple-stack' }),
        entry("Navigator's Dagger", 'cast', 'Easter-egg counterattack later in the fight: using /blowkiss, /hug, or /dote on Llymlaen while she is not casting prompts her to face the player and deal massive damage with a strong knockback.', [CW]),
        entry('Llymlaen phase loop', 'transition', 'Post-Godsbane loop repeating Navigator\'s Trident with Serpents\' Tide, Seafoam Spiral/Wind Rose, Surging Wave with To the Last, Left/Right Strait, Hard Water/Deep Dive triple stack, Torrential Tridents with Stormy Seas, Serpents\' Tide with Maelstrom, Godsbane, Stormy Seas, Left/Right Strait, and Tempest.', [CW, CT]),
      ],
    },
    {
      encounterId: 'oschon',
      entries: [
        entry('Phase 1 perimeter AoE', 'arena', 'The Phase 1 arena is bordered by a dangerous perimeter AoE.', [CW], { covers: 'climbing-shot' }),
        entry('Phase 2 open arena edge', 'arena', 'After Lofty Peaks relocates the fight, players can fall off the Phase 2 platform edge to their death.', [CW], { covers: 'lofty-peaks-and-piton-pull', lethal: true }),
        entry('Sudden Downpour', 'cast', 'Unavoidable alliance-wide damage in Phase 1 (8999/8CBA) and Phase 2 (899A/8CBB), occurring in back-to-back pairs later in each phase loop.', [CW, CT, CG]),
        entry('Trek Shot', 'cast', 'Phase 1 wide frontal cone AoE with an arrow telegraph (898D/898F and 898E/8C44); dodge to the side of the arrow telegraph.', [CW, CT, CG], { covers: 'trek-shot-and-reproduce' }),
        entry("Reproduce and Oschon's Avatar", 'add', "Summons one (and after Soaring Minuet, two) untargetable Oschon's Avatar clones (8989) to execute Swinging Draw.", [CW, CT, CG], { covers: 'trek-shot-and-reproduce' }),
        entry('Swinging Draw', 'cast', "Wide frontal cone AoE fired by Oschon's Avatar along an arrow telegraph (898A/898B -> 898C); move to the arrow side for one clone or the safe corner between both arrows for two clones.", [CW, CT, CG], { covers: 'trek-shot-and-reproduce' }),
        entry('Flinted Foehn', 'cast', 'Six-hit stack AoE (headmarker 013C) in Phase 1 (89A3/89A5) and Phase 2 (89A4/89A6); stay stacked and heal through all six hits.', [CW, CT, CG], { covers: 'the-arrow-and-foehn' }),
        entry('Soaring Minuet', 'cast', 'Phase 1 270-degree frontal cleave with only a brief AoE indicator (8D0E/8994); move behind Oschon.', [CW, CT, CG], { covers: 'soaring-minuet' }),
        entry('The Arrow', 'cast', 'Telegraphed AoE tankbusters on all three alliance tanks in Phase 1 (899B/899D, headmarker 0158) and with much larger radii in Phase 2 (899C/899E, headmarker 01F4).', [CW, CT, CG], { covers: 'the-arrow-and-foehn' }),
        entry('Downhill', 'cast', 'Telegraphed circle AoE puddles: orange puddles paired with Climbing Shot in Phase 1 (899F/89A1), three waves of baited puddles during Arrow Trail (8C45), and large red edge puddles paired with Wandering Volley in Phase 2 (89A0/89A2).', [CW, CT], { covers: 'climbing-shot' }),
        entry('Climbing Shot', 'cast', 'Phase 1 knockback from center (8990–8993) paired with Downhill puddles and followed by Soaring Minuet; knock back to a safe corner or use knockback immunity.', [CW, CT, CG], { covers: 'climbing-shot' }),
        entry('Oschon Phase 1 loop', 'transition', 'Loops Phase 1 mechanics (two-clone Reproduce, Sudden Downpour, Downhill with Climbing Shot, Soaring Minuet, Flinted Foehn, Trek Shot, double Sudden Downpour) until Phase 2 triggers.', [CT]),
        entry('Lofty Peaks (Phase 2 transition)', 'transition', 'Oschon turns untargetable (89A7), deals Moving Mountains (8CE3 x3) and Peak Peril (8CE4) while flinging the alliance to a new arena, restores full HP, transforms into a giant form, and hits with Shockwave (89A8) raidwide damage.', [CW, CT, CG], { covers: 'lofty-peaks-and-piton-pull' }),
        entry('Piton Pull', 'cast', 'Phase 2 hooks placed on two opposite quadrants telegraph massive circles with a brief indicator (89A9 leaves NE/SW safe; 89AA leaves NW/SE safe; damage 89AB); move to a hookless corner.', [CW, CT, CG], { covers: 'lofty-peaks-and-piton-pull' }),
        entry('Altitude', 'cast', 'Several green circle AoE telegraphs briefly flash and vanish (89AF/89B0) before resolving (89B1); memorize and stand in a safe gap.', [CW, CT, CG], { covers: 'altitude-and-arrow-trail' }),
        entry('Wandering Shot and Great Whirlwind', 'cast', 'Two green arrow telegraphs converge on a blue orb in the north (8CF6) or south (8CF7), triggering Great Whirlwind (89AE), a massive circle AoE that knocks hit players upward; move to the opposite side away from the orb.', [CW, CT, CG], { covers: 'wandering-shot-and-volley' }),
        entry('Arrow Trail', 'cast', 'Arrows sweep down columns marked by red preview areas (89B2/89B3 -> 89B4) alongside three waves of baited Downhill puddles (8C45); step into safe lanes as arrows pass.', [CW, CT], { covers: 'altitude-and-arrow-trail' }),
        entry('Wandering Volley', 'cast', 'Horizontal knockback from center (89AC north orb / south safe; 89AD south orb / north safe) paired with Downhill edge puddles (89A2) and Great Whirlwind (89AE); angle knockback into the safe gap away from the orb and arena drop-off, or use knockback immunity.', [CW, CT, CG], { covers: 'wandering-shot-and-volley', lethal: true }),
        entry('Oschon Phase 2 loop', 'transition', 'Loops Phase 2 mechanics (Arrow Trail with Downhill, Piton Pull, Downhill with Wandering Volley and Great Whirlwind, Piton Pull, Flinted Foehn, The Arrow, Altitude, double Sudden Downpour) until defeated.', [CT]),
      ],
    },
    {
      encounterId: 'eulogia',
      entries: [
        entry('Open arena edge', 'arena', 'Players can fall off the edge of the arena to their death.', [CW], { covers: 'the-whorl-and-loves-light', lethal: true }),
        entry('The Whorl lethal perimeter AoE', 'arena', 'During The Whorl phase, an AoE around the arena edge instantly kills anyone who touches it.', [CW], { covers: 'the-whorl-and-loves-light', lethal: true }),
        entry('Three-tank auto-attacks', 'arena', 'Auto-attacks (89FE/89FF) strike all three alliance tanks holding enmity simultaneously.', [CT]),
        entry('Dawn of Time', 'cast', 'Unavoidable alliance-wide opening damage (8A03).', [CW, CT, CG]),
        entry('First Form, Second Form, and Third Form', 'cast', 'Chains three blue movement/facing arrows paired with orange arm telegraphs for right cleave (8A0A/8A0B/8A0C -> dodge left), left cleave (8A0D/8A0E/8A0F -> dodge right), or, from the second set onward, rotating back hands for a donut AoE (8A10/8A11/8A12 -> dodge inside hitbox).', [CW, CT, CG], { covers: 'quintessence' }),
        entry('Quintessence', 'cast', 'Eulogia dashes to each chained Form arrow endpoint in sequence (8A16–8A1C, 8CE5–8CEA), executing each stored left cleave, right cleave, or donut AoE relative to her new facing.', [CW, CT, CG], { covers: 'quintessence' }),
        entry('Sunbeam', 'cast', 'Telegraphed AoE tankbusters (8A00/8A01, headmarker 0158) targeting all three alliance tanks; separate from allies.', [CW, CT, CG]),
        entry('The Whorl', 'transition', 'Heavy alliance-wide raidwide damage (8A2F) that transitions the arena (adding the instant-kill perimeter) into the Twelve-homage mechanic sequence.', [CW, CT, CG], { covers: 'the-whorl-and-loves-light' }),
        entry("Love's Light, Full Bright, and First Blush", 'cast', "Menphina homage: Love's Light (8A30) summons four staggered moons along the edge and Full Bright (8A31) waxes them so each full moon fires a wide First Blush line AoE through center (8A33–8A36); rotate starting from the brightest moon.", [CW, CT, CG], { covers: 'the-whorl-and-loves-light' }),
        entry('Solar Fans, Radiant Rhythm, Radiant Flight, and Radiant Finish', 'cast', 'Azeyma homage: Solar Fans (8A3B/8A3C) sends two fans to opposite walls with trailing lines; they step 90 degrees four times (8A3D Radiant Rhythm / 8A3F Radiant Flight) leaving edge arcs, then Radiant Finish (8A40) explodes both in massive Radiant Flourish circles (8A41); move to the safe cardinals without fans.', [CW, CT], { covers: 'solar-fans' }),
        entry("Warden's Flame", 'add', 'Two untargetable rotating fan adds summoned by Solar Fans that trace edge arcs and detonate with Radiant Flourish.', [CW, CT], { covers: 'solar-fans' }),
        entry('Hydrostasis', 'cast', 'Nymeia homage: summons three numbered water puddles (1–3) (8A37) that each unleash a knockback (8A38/8A39/8A3A) toward the lethal perimeter.', [CW, CT, CG], { covers: 'hydrostasis-and-time-and-tide', lethal: true }),
        entry('Time and Tide', 'cast', 'Althyk homage: tethers Hydrostasis puddle #3 (8A32) so puddles resolve in order 3 -> 1 -> 2; aim knockbacks toward the next puddle or time knockback immunity to negate two hits.', [CW, CT, CG], { covers: 'hydrostasis-and-time-and-tide' }),
        entry('Destructive Bolt', 'cast', 'Stack marker on a random player (8CEC/8CFD); gather to share damage.', [CW, CT, CG]),
        entry('Hieroglyphika', 'cast', 'Thaliak homage: 4x4 grid of green tile telegraphs with two empty tiles (8A43) and a 90-degree rotation tell; stand on a post-rotation safe tile before Inscribed locks movement and AoEs resolve (8A44), while positioning for Hand of the Destroyer.', [CW, CT, CG], { covers: 'hieroglyphika-and-hand' }),
        entry('Inscribed', 'debuff', 'Applied to all players during Hieroglyphika, preventing movement after expiration until the rotated tiles resolve.', [CW], { covers: 'hieroglyphika-and-hand' }),
        entry('Hand of the Destroyer', 'cast', 'Rhalgr homage: overlaps Hieroglyphika; colored portals split the arena and Eulogia punches either the red (8A47/8A49) or blue (8A48/8A4A) portal for a massive half-room cleave and knockback shortly after Hieroglyphika; move to the opposite colored half.', [CW, CT, CG], { covers: 'hieroglyphika-and-hand' }),
        entry('Fist of Wrath and Fist of Judgment', 'add', 'Untargetable red (Fist of Wrath, 8A45) and blue (Fist of Judgment, 8A46) portal/fist entities associated with Hand of the Destroyer.', [CW, CT], { covers: 'hieroglyphika-and-hand' }),
        entry("Matron's Breath (Blueblossoms and Giltblossoms)", 'cast', "Nophica homage: Matron's Breath (8A4B) spawns one blue and one yellow floor circle plus four numbered shrinking beacons; stand in the circle matching each Blueblossoms (8A4C) or Giltblossoms (8A4D) beacon as it resolves.", [CW, CT], { covers: 'matrons-breath' }),
        entry('Blooming Blue and Blooming Gold', 'debuff', "Statuses granted by standing in the blue or yellow Matron's Breath circles to match the incoming beacon color.", [CW], { covers: 'matrons-breath' }),
        entry('Torrential Tridents (Landing and Lightning Bolt)', 'cast', 'Llymlaen homage: Torrential Tridents (8A4E) drops six Tridents in a circle (8A4F Landing light raidwides) that then explode as large point-blank Lightning Bolt AoEs (8A50) in drop order; start at the sixth trident and move into the first explosion.', [CW, CT, CG], { covers: 'torrential-tridents' }),
        entry('Trident', 'add', 'Six untargetable trident objects summoned by Torrential Tridents that detonate sequentially with Lightning Bolt.', [CW, CT, CG], { covers: 'torrential-tridents' }),
        entry("Byregot's Strike", 'cast', 'Byregot homage: knockback circle near center whose blue interior deals lethal damage (8A52/8A53), combined with four thin conal lightning AoEs (8A54) translated onto the knockback center; avoid the blue center and angle knockback between lightning cones.', [CW, CT, CG], { covers: 'byregots-strike-and-thrust', lethal: true }),
        entry('Thousandfold Thrust', 'cast', 'Halone homage: red targeting circles converge to one side (headmarkers 0182–0185), telegraphing a 180-degree multi-hit cleave (8A57–8A5A); move to the opposite side.', [CW, CT, CG], { covers: 'byregots-strike-and-thrust' }),
        entry('As Above, So Below (Once Burned and Everfire)', 'cast', "Nald'thal homage: raidwide damage shifting the sky/ewers to orange (8A5B) or blue (8A5C) and spawning alternating orange (Once Burned, 8CFE/8D00/8D02) and blue (Everfire, 8CFF/8D01/8D03) traveling AoEs; only the color matching the ewers/sky resolves when Climbing Shot finishes.", [CW, CT, CG], { covers: 'as-above-so-below' }),
        entry('Climbing Shot', 'cast', 'Oschon homage: knockback from center (8D0A/8D0B, 8A65–8A68) during As Above, So Below; use knockback immunity or aim into the fake/safe color telegraphs.', [CW, CT, CG], { covers: 'as-above-so-below' }),
        entry('Soaring Minuet', 'cast', 'Oschon homage: 270-degree frontal cleave with a brief AoE indicator (8A69) immediately after Climbing Shot; move behind Eulogia.', [CW, CT, CG], { covers: 'as-above-so-below' }),
        entry('Eudaimon Eorzea', 'cast', "Lengthy ultimate sequence (8A2C) dealing 12 successive light raidwide hits (The Builder's Art 8A22, The Destroyer's Might 8A23, The Warden's Radiance 8A24, The Traders' Equity 8A25, The Matron's Plenty 8A26, The Keeper's Gravity 8A27, The Fury's Ambition 8A28, The Lover's Devotion 8A29, The Scholar's Wisdom 8A2A, The Spinner's Cunning 8A2B, The Navigator's Command 8A2D, The Wanderer's Whimsy 8A2E) plus a final raidwide hit (8CFB); mitigate and heal through.", [CW, CT, CG], { covers: 'eudaimon-eorzea' }),
        entry('Eulogia phase loop', 'transition', 'Returns to the original arena after Eudaimon Eorzea (Quintessence, Sunbeam, The Whorl) and then executes the Twelve-homage blocks in randomized/variable order with periodic Destructive Bolt stacks before cycling back to Quintessence.', [CW, CT]),
      ],
    },
  ],
};
