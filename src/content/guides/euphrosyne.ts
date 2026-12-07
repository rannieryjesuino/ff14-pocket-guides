import { polar } from '../../diagram/geometry';
import { FULL_PARTY, cluster, players, ring, staging, tankbuster } from '../../diagram/templates';
import type { ArenaDef, DiagramDef, Effect, Vec } from '../../diagram/types';
import { euphrosyneMoveset as inventory } from '../movesets/euphrosyne';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const ALLIANCE = 'One 8-player party of the 24-player alliance shown.';
const circle: ArenaDef = { shape: 'circle' };
const deadlyCircle: ArenaDef = { shape: 'circle', edge: 'deadly' };

const guide: Guide = {
  dutyId: inventory.dutyId,
  difficulty: 'normal',
  sources: inventory.sources,
  validation: {
    status: 'approved',
    reviewedBy: 'Ranniery',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: inventory.researchedOn,
    notes:
      'Partial Summary draft for the four main bosses of Euphrosyne (Normal), built from documentary sources after an independent pre-card inventory audit. Transit encounters (The Roots, Hanging Tributary), routine casts, and Detailed phase timelines remain uncovered. No in-game observation or fight footage verified.',
  },
  encounters: [
    {
      id: 'nophica',
      name: 'Nophica',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        "Read the arena biome before The Giving Land, align Floral Haze Forced March into the second safe zone, match your color circle to each Matron's Breath beacon, and step into cleared Sowing Circle lanes.",
      mechanics: [
        {
          id: 'the-giving-land',
          name: 'The Giving Land (Spring Flowers / Summer Shade)',
          tell: "Matron's Plenty shifts the arena to a pink flower field (out) or green forest (in) and spawns perimeter brambles; Season's Passing swaps the field between paired casts.",
          categories: ['arena', 'aoe', 'donut'],
          severity: 'high',
          summary: true,
          action:
            'Move out on pink flowers (Spring Flowers point-blank AoE) or stand under Nophica on green forest (Summer Shade donut), staying clear of the bramble edge.',
          consequence: 'Hits knock you up and inflict Vulnerability Up; touching the bramble edge deals heavy damage-over-time.',
          details: [
            'Both versions have a very brief telegraph, so pre-position from the arena biome.',
            "Paired casts shift the arena via Season's Passing between hits, flipping in and out.",
          ],
        },
        {
          id: 'floral-haze',
          name: 'Floral Haze (Forced March)',
          tell: 'Every player receives a directional Face debuff (forward, back, left, or right relative to character facing) before two The Giving Land casts.',
          categories: ['debuff', 'aoe', 'donut'],
          severity: 'high',
          summary: true,
          action:
            'Dodge the first Giving Land normally, then orient your character so Forced March walks you into safety for the second Giving Land without reaching the bramble edge.',
          consequence: 'Marching into the AoE knocks you up with Vulnerability Up; marching into edge brambles deals heavy DoT.',
          details: [
            'Repeat casts assign staggered debuff durations across players; watch your own timer rather than following nearby players.',
          ],
        },
        {
          id: 'matrons-breath',
          name: "Matron's Breath (Blue / Gold Beacons)",
          tell: 'A blue circle and a yellow circle appear on the floor with numbered blue and yellow beacons showing shrinking rings and dot counts.',
          categories: ['arena', 'debuff', 'aoe'],
          severity: 'high',
          summary: true,
          action:
            "Stand inside the circle matching each resolving beacon's color (Blooming Blue or Blooming Gold) and move between circles in dot order.",
          consequence: 'Holding the wrong color buff when a beacon resolves causes avoidable damage.',
          details: [
            'The first cast fires 3 beacons in alternating colors.',
            'Later casts fire 6 beacons with a randomized pattern for the second trio; read the dot counts.',
          ],
        },
        {
          id: 'sowing-circle',
          name: 'Sowing Circle',
          tell: 'Two sets of cascading circular AoEs begin radiating outward from the center.',
          categories: ['aoe'],
          severity: 'moderate',
          summary: true,
          action: 'Wait outside the first two explosions, then step into the cleared center area as the next wave travels outward.',
          consequence: 'Remaining in the outward wave deals avoidable damage.',
        },
        {
          id: 'heavens-earth',
          name: "Heavens' Earth",
          tell: 'Telegraphed AoE tankbusters mark all three alliance tanks.',
          categories: ['tankbuster', 'aoe'],
          severity: 'high',
          summary: true,
          action: 'Each alliance tank mitigates away from other tanks and the raid; non-tanks stay out of tank circles.',
          roles: {
            tank: 'Mitigate and separate from other alliance tanks and the party.',
            healer: 'Top off all three alliance tanks after impact.',
          },
        },
      ],
    },
    {
      id: 'the-roots',
      name: 'The Roots (Transit)',
      coverage: { summary: 'none', detailed: 'none' },
      overview:
        'Two-platform transit encounter (Gigantoad/Werewood pack, then three Euphrosynos Ktenos followed by Euphrosynos Behemoth). Transit cards are not yet authored; see the moveset inventory for documented casts.',
      mechanics: [],
    },
    {
      id: 'althyk-and-nymeia',
      name: 'Althyk & Nymeia',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        "Keep both bosses separated, avoid the open arena edge, and kill one before Arcane Triumph triggers Neikos. Watch Time and Tide for early Spinner's Wheel resolutions and 3-1-2 Hydrostasis knockbacks.",
      mechanics: [
        {
          id: 'twin-boss-and-enrage',
          name: 'Sibling Revelry, Arcane Triumph & Neikos',
          tell: 'Both bosses carry Arcane Triumph (~8 minutes), tether for Sibling Revelry if pulled too close, and fight on an open platform with a lethal drop-off.',
          categories: ['arena', 'debuff', 'enrage'],
          severity: 'lethal',
          summary: true,
          action:
            'Keep Althyk and Nymeia separated, stay off the open edge, and defeat at least one boss before Arcane Triumph expires to prevent the Neikos wipe.',
          consequence:
            'Arcane Triumph expiring casts Neikos and wipes the alliance; tethering buffs boss damage and defense; falling off kills instantly.',
          roles: {
            tank: 'Keep Althyk and Nymeia separated so Sibling Revelry does not trigger.',
            dps: 'Kill at least one boss before Arcane Triumph ends; large HP gaps trigger health equalization.',
          },
        },
        {
          id: 'spinners-wheel',
          name: "Spinner's Wheel & Time and Tide",
          tell: "Nymeia places an overhead card debuff on everyone (either the Attraction pair or the Fever pair per pull); Althyk's Time and Tide accelerates tethered timers after a 3-second countdown.",
          categories: ['debuff', 'gaze', 'tether'],
          severity: 'high',
          summary: true,
          action: 'Resolve your card as its timer expires—early when tethered by Time and Tide.',
          consequence:
            'Failing Attraction inflicts Seduced; moving/attacking during Pyretic deals heavy damage; standing still as Freezing Up expires inflicts Deep Freeze.',
          details: [
            'Arcane Attraction: look away from Nymeia. Attraction Reversed: face Nymeia.',
            'Arcane Fever (Pyretic): stop moving and attacking. Fever Reversed (Freezing Up): keep moving until expiration.',
            'Only one pair appears per pull; later uses mix normal and reversed debuffs across players.',
          ],
        },
        {
          id: 'mythril-greataxe',
          name: 'Mythril Greataxe',
          tell: 'Althyk turns toward a random player and telegraphs a wide frontal cone.',
          categories: ['cone'],
          severity: 'lethal',
          summary: true,
          action: "Move immediately out of Althyk's front cone.",
          consequence: 'Likely kills any player caught in the cone.',
        },
        {
          id: 'inexorable-pull',
          name: 'Axioma & Inexorable Pull',
          tell: 'Axioma deals raidwide damage and leaves persistent dark purple fissures; Althyk later casts Inexorable Pull.',
          categories: ['arena', 'raidwide', 'puddle'],
          severity: 'high',
          summary: true,
          action:
            'Stay out of dark purple fissures during normal mechanics (they apply Heavy and Magic Vulnerability Up), then step into a fissure to anchor yourself during Inexorable Pull.',
          consequence: 'Standing outside a fissure during Inexorable Pull damages and knocks you up.',
        },
        {
          id: 'hydrorythmos',
          name: 'Hydrorythmos',
          tell: "Nymeia telegraphs a center water line that cascades outward; in late repeats, Althyk tethers it with Time and Tide alongside Spinner's Wheel.",
          categories: ['line', 'knockback'],
          severity: 'high',
          summary: true,
          action:
            "Wait beside the center water line, then step into the cleared middle lane as outer waves cascade—prepare to resolve Spinner's Wheel immediately after in late repeats.",
          consequence: 'Hits knock you back (risking a fall off the edge) and inflict Sustained Damage.',
        },
        {
          id: 'hydrostasis',
          name: 'Hydrostasis',
          tell: 'Nymeia places three numbered water puddles (1–3 at N, SW, SE); on later casts, Time and Tide tethers puddle #3 so it resolves first (order 3 → 1 → 2).',
          categories: ['knockback', 'arena', 'tether'],
          severity: 'lethal',
          summary: true,
          action:
            "Stand beside each resolving puddle to aim your knockback toward the next puddle, or time Arm's Length / Surecast to negate two of the three knockbacks.",
          consequence: 'Unangled knockbacks push you off the open arena edge to instant death.',
          details: [
            'First cast resolves 1 → 2 → 3.',
            'When Althyk tethers puddle 3 with Time and Tide, puddle 3 resolves first, followed by 1, then 2.',
          ],
        },
      ],
    },
    {
      id: 'hanging-tributary',
      name: 'Hanging Tributary (Transit)',
      coverage: { summary: 'none', detailed: 'none' },
      overview:
        'Transit encounter against six Euphrosynos Dhruva and three Euphrosynos Colossi (interruptible Frozen Perimeter donut and Inner Bladestorm). Transit cards are not yet authored; see the moveset inventory for documented casts.',
      mechanics: [],
    },
    {
      id: 'halone',
      name: 'Halone',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        "Read Tetrapagos's four-hit order, soak one Doom Spear tower per alliance, stack Lochos and Thousandfold Thrust safe zones, step over Will of the Fury rings outward, and clear Glacial Spears before Fury's Frost hits 100.",
      mechanics: [
        {
          id: 'tetrapagos',
          name: 'Tetrapagos & Tetrapagos Thrust',
          tell: 'Halone telegraphs four sequential AoEs (point-blank, donut, left cleave, right cleave); after adds, Tetrapagos Thrust also shows Thousandfold Thrust rings during the telegraphs.',
          categories: ['aoe', 'donut', 'cleave'],
          severity: 'high',
          summary: true,
          action:
            'Stand safe from the first two telegraphs if possible, then cross to the opposite side/range after two hits; on Tetrapagos Thrust, immediately dodge the 180-degree cleave after hit 4.',
          consequence: 'Hits deal heavy damage across rapid consecutive resolutions.',
          details: ['All four AoEs execute quickly in the exact order telegraphed.'],
        },
        {
          id: 'doom-spear',
          name: 'Doom Spear',
          tell: 'Three stack towers appear across the arena.',
          categories: ['tower', 'stack'],
          severity: 'high',
          summary: true,
          action: 'Assign roughly one alliance to each tower and stay inside until Halone finishes leaping to all three.',
          consequence: 'Any unsoaked tower deals heavy raidwide damage to the entire alliance.',
        },
        {
          id: 'lochos-and-thrust',
          name: 'Thousandfold Thrust & Lochos',
          tell: "Converging red rings around Halone mark Thousandfold Thrust's 180-degree cleave; two perpendicular rows of spears with yellow tethers mark Lochos half-room lines.",
          categories: ['cleave', 'line'],
          severity: 'high',
          summary: true,
          action:
            'Move opposite the Thousandfold Thrust rings and into the single quadrant clear of both Lochos spear rows—after adds, combine both tells to stand in the one safe eighth.',
          consequence: 'Getting caught in multi-hit Thousandfold Thrust or overlapping Lochos lines deals heavy or fatal damage.',
        },
        {
          id: 'will-of-the-fury',
          name: 'Will of the Fury & Wrath of Halone',
          tell: 'A narrow donut ring starts at the arena edge and cascades inward while Wrath of Halone marks a proximity blast at center.',
          categories: ['donut', 'proximity'],
          severity: 'lethal',
          summary: true,
          action:
            'Move outward toward the edge to reduce Wrath of Halone damage, stepping outward over the inward-cascading donut ring as soon as it resolves.',
          consequence: 'Getting hit by Will of the Fury inflicts Deep Freeze and will likely kill you.',
        },
        {
          id: 'glacial-spears',
          name: "Glacial Spears & Fury's Frost",
          tell: "Halone leaves and spawns three outer Glacial Spears with octagonal safe zones plus a larger center spear while Fury's Frost fills.",
          categories: ['adds', 'arena', 'enrage', 'line'],
          severity: 'lethal',
          summary: true,
          action:
            "Enter one alliance octagon before ice barriers lock, destroy your outer spear while dodging Niphas point-blanks, Ice Dart spreads, and Cheimon's rotating center line, then finish the center spear before Fury's Frost reaches 100.",
          consequence: "Standing outside an octagon inflicts lethal Frostbite; Fury's Frost reaching 100 wipes the alliance.",
          roles: {
            dps: 'Burn your outer Glacial Spear to drop the barrier, then switch to the center spear.',
            healer: "Heal add-phase spreads and mitigate/heal Fury's Aegis multi-hit raidwide after adds die.",
          },
        },
        {
          id: 'chalaza',
          name: 'Chalaza (Ice Dart + Ice Rondel)',
          tell: 'Chalaza places Ice Dart spread markers on random players simultaneously with an Ice Rondel stack marker on one player.',
          categories: ['spread', 'stack'],
          severity: 'high',
          summary: true,
          action: 'Marked Ice Dart players spread apart away from the raid; unmarked players stack on the Ice Rondel target.',
          consequence: 'Bringing Ice Dart spreads into the stack overlaps heavy damage.',
        },
      ],
    },
    {
      id: 'menphina',
      name: 'Menphina (with Dalamud)',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        "Stay off the perimeter DoT ring, read waxing moons and Moonset leaps, burn all four Ceremonial Pillars before The Lover's Power fills, then combine Menphina's Midnight Frost / Winter Halo with Dalamud's Waxing Claw—including on Thin Ice.",
      mechanics: [
        {
          id: 'loves-light-and-full-bright',
          name: "Love's Light & Full Bright",
          tell: "Love's Light summons either one large moon outside the edge or four small moons on the floor (two half-waxed, two dark); Full Bright waxes them toward detonation.",
          categories: ['line', 'aoe'],
          severity: 'high',
          summary: true,
          action:
            "Dodge one large moon to its sides (First Blush center line); for four moons, start near a dark moon and cross into a cleared spot after the half-waxed pair explodes first (Lovers' Bridge).",
          consequence: 'Hits deal heavy avoidable damage; in phase 2, both patterns overlap with Midnight Frost or Playful Orbit cleaves.',
        },
        {
          id: 'moonset-and-winter-halo',
          name: 'Moonset & Winter Halo',
          tell: 'Three large circular AoEs appear as Menphina leaps to each in turn, followed immediately by Winter Halo centered on her final landing spot.',
          categories: ['aoe', 'donut'],
          severity: 'high',
          summary: true,
          action: "Dodge the three Moonset leaps while tracking the third circle, then step immediately inside Menphina's hitbox for the Winter Halo donut.",
          consequence: "Missing her third landing spot leaves you outside Winter Halo's safe center.",
        },
        {
          id: 'selenain-mysteria',
          name: "Selenain Mysteria & The Lover's Power",
          tell: "Menphina becomes untargetable and summons four Ceremonial Pillars plus four untargetable Ice Sprites while The Lover's Power gauge fills.",
          categories: ['adds', 'enrage', 'cone', 'spread'],
          severity: 'lethal',
          summary: true,
          action:
            'Destroy all four Ceremonial Pillars before the gauge reaches 100 while dodging Ice Sprite Ancient Blizzard cones and spreading Keen Moonbeam.',
          consequence: "The Lover's Power reaching 100 wipes the alliance; each killed pillar slows the gauge.",
          roles: {
            dps: 'Focus down all four Ceremonial Pillars promptly; each kill slows the gauge.',
            healer: 'Heal Keen Moonbeam spreads and top the alliance for Rise of the Twin Moons.',
          },
        },
        {
          id: 'midnight-frost-and-waxing-claw',
          name: 'Midnight Frost, Waxing Claw & Playful Orbit',
          tell: "Ice on Menphina's front or back half marks Midnight Frost; after mounting Dalamud, a glowing left or right claw marks Waxing Claw, and Playful Orbit dismounts Dalamud to an edge.",
          categories: ['cleave', 'arena'],
          severity: 'high',
          summary: true,
          action:
            "Stand on the non-icy half in phase 1; in phase 2, read both Menphina's icy half and Dalamud's glowing claw (mounted or from an edge) to stand in the single safe quadrant, clear of the perimeter DoT.",
          consequence: 'Overlapping half-room cleaves deal heavy damage; stepping into the outer ring deals heavy DoT.',
          details: [
            'During Playful Orbit, Menphina and Dalamud cleave simultaneously from separate positions.',
            "Later repeats follow Keen Moonbeam spreads or a large Love's Light First Blush line.",
          ],
        },
        {
          id: 'winter-solstice',
          name: 'Winter Solstice (Thin Ice + Winter Halo)',
          tell: 'Cratering Chill places two opposite proximity markers, then Winter Solstice freezes the floor with Thin Ice while Dalamud jumps via Playful Orbit and Menphina casts Winter Halo.',
          categories: ['debuff', 'donut', 'cleave'],
          severity: 'high',
          summary: true,
          action:
            "Dodge Cratering Chill away from both markers, then face the safe half inside Menphina's hitbox and tap forward to slide in on Thin Ice—avoiding Dalamud's Waxing Claw and the perimeter DoT.",
          consequence: 'Sliding outside Winter Halo or into Waxing Claw deals heavy damage; sliding into the outer ring inflicts heavy DoT.',
        },
        {
          id: 'lunar-kiss',
          name: 'Lunar Kiss',
          tell: 'Line tankbuster markers appear on all three alliance tanks.',
          categories: ['tankbuster', 'line'],
          severity: 'high',
          summary: true,
          action: 'Tanks mitigate and aim their lasers away from the raid and other tanks; non-tanks stay out of the lines.',
          roles: {
            tank: 'Mitigate and point your line away from other players and alliance tanks.',
            healer: 'Top off all three alliance tanks after impact.',
          },
        },
      ],
    },
  ],
};

const swSpots: Vec[] = [[0, -32], [-36, 8], [-10, 12], [12, 10], [-18, 22], [0, 24], [18, 22], [26, 2]];
const fissures: Vec[] = [[-20, -14], [20, -14], [-18, 18], [18, 18]];
const hydroWait = wholeParty([[-26, -18], [-26, -6], [-26, 6], [-26, 18], [26, -18], [26, -6], [26, 6], [26, 18]]);
const hydroMid = wholeParty([[-4, -22], [4, -22], [-4, -8], [4, -8], [-4, 8], [4, 8], [-4, 22], [4, 22]]);

const visuals: Record<string, DiagramDef> = {
  // ── Nophica ──
  'nophica/the-giving-land': trialSequence({
    arena: deadlyCircle,
    captions: [
      "Matron's Plenty: pink = out, green = in; avoid edge",
      'Spring Flowers (pink): move out, clear of edge',
      'Summer Shade (green): step inside donut under boss',
    ],
    frames: [staging(FULL_PARTY), wholeParty(ring(8, 33, 10)), wholeParty(ring(8, 10, 10))],
    effects: [
      { kind: 'circle', at: 'boss', r: 22, resolve: 1, steps: [0, 1] },
      { kind: 'donut', at: 'boss', inner: 16, outer: 48, resolve: 2, steps: [1, 2] },
    ],
    keyStep: 1,
    alt: 'Matron\'s Plenty shifts the arena to pink flowers (Spring Flowers point-blank AoE; move out) or green forest (Summer Shade donut; stand under Nophica), with brambles around the rim.',
    note: `${ALLIANCE} Shows a pink-to-green biome swap; AoE radii are schematic.`,
  }),
  'nophica/floral-haze': trialSequence({
    arena: deadlyCircle,
    captions: [
      'Floral Haze: read Face direction; dodge hit 1 normally',
      'Orient character so Forced March walks you inside',
      'Forced March carries you safely into Summer Shade',
    ],
    frames: [wholeParty(ring(8, 32, 0)), wholeParty(ring(8, 32, 0)), wholeParty(ring(8, 10, 0))],
    effects: [
      { kind: 'circle', at: 'boss', r: 20, resolve: 1, steps: [0, 1] },
      { kind: 'donut', at: 'boss', inner: 18, outer: 48, resolve: 2, steps: [1, 2] },
      ...['t1', 'h1', 'd1', 'd2'].map((on): Effect => ({ kind: 'marker', marker: 'target', on, steps: [0, 1] })),
      ...ring(8, 32, 0).map((p, i): Effect => ({ kind: 'arrow', from: p, to: ring(8, 14, 0)[i]!, steps: [1, 2] })),
    ],
    keyStep: 2,
    alt: 'Floral Haze inflicts Face debuffs before two The Giving Land casts. Dodge the first hit normally, then aim your Forced March so it carries you into the second safe zone without hitting edge brambles.',
    note: `${ALLIANCE} Illustrates marching into green Summer Shade; actual march direction and biome order vary.`,
  }),
  'nophica/matrons-breath': trialSequence({
    arena: circle,
    entities: [boss([0, -34], 180), add('b1', '1 Blue', [-20, -22], [0, 1]), add('b2', '2 Gold', [20, -22], [0, 2])],
    captions: [
      "Matron's Breath: read beacon dot order (Blue, Gold)",
      'Beacon 1 (Blue): stand in blue circle for Blooming Blue',
      'Beacon 2 (Gold): move to yellow circle for Blooming Gold',
    ],
    frames: [staging(FULL_PARTY), wholeParty(cluster(8, [-20, 8], 5.5)), wholeParty(cluster(8, [20, 8], 5.5))],
    effects: [
      { kind: 'puddle', at: [-20, 8], r: 13, tone: 'ice', steps: [0, 2] },
      { kind: 'puddle', at: [20, 8], r: 13, tone: 'warn', steps: [0, 2] },
      { kind: 'circle', at: 'b1', r: 7, tone: 'ice', resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [-20, 8], r: 13, tone: 'safe', steps: [1, 1] },
      { kind: 'circle', at: 'b2', r: 7, tone: 'warn', resolve: 2, steps: [1, 2] },
      { kind: 'circle', at: [20, 8], r: 13, tone: 'safe', steps: [2, 2] },
      { kind: 'arrow', from: [-8, 8], to: [8, 8], steps: [2, 2] },
    ],
    keyStep: 1,
    alt: "Matron's Breath spawns a blue circle, a yellow circle, and numbered beacons. Stand in the matching color circle as each beacon resolves in dot order.",
    note: `${ALLIANCE} Two-beacon example shown; actual casts resolve 3 alternating or 6 beacons.`,
  }),
  'nophica/sowing-circle': trialSequence({
    arena: deadlyCircle,
    captions: [
      'Sowing Circle: center explosions telegraph first',
      'Wait outside until the first blasts clear',
      'Step into the cleared inner area as outer wave hits',
    ],
    frames: [wholeParty(ring(8, 33, 0)), wholeParty(ring(8, 33, 0)), wholeParty(ring(8, 11, 0))],
    effects: [
      { kind: 'circle', at: [0, 0], r: 18, resolve: 1, steps: [0, 1] },
      { kind: 'donut', at: [0, 0], inner: 19, outer: 45, resolve: 2, steps: [1, 2] },
      ...ring(8, 30, 0).map((p, i): Effect => ({ kind: 'arrow', from: p, to: ring(8, 15, 0)[i]!, steps: [2, 2] })),
    ],
    keyStep: 2,
    alt: 'Sowing Circle sends two sets of cascading exaflare explosions from the center. Wait outside the first explosions, then step into the cleared center area.',
    note: `${ALLIANCE} Schematic cascading wave progression; move into cleared zones.`,
  }),
  'nophica/heavens-earth': tankbuster({
    arena: circle,
    caption: "Heavens' Earth: AoE buster on all 3 alliance tanks",
    alt: "Each alliance tank receives an AoE tankbuster. Tanks mitigate away from other tanks and the party; non-tanks stay clear.",
    note: `${ALLIANCE} All three alliance tanks are targeted simultaneously.`,
  }),

  // ── Althyk & Nymeia ──
  'althyk-and-nymeia/twin-boss-and-enrage': trialSequence({
    arena: deadlyCircle,
    entities: [
      { kind: 'boss', id: 'althyk', pos: [[-10, -4], [-24, -4]], facing: 270 },
      { kind: 'boss', id: 'nymeia', pos: [[10, -4], [24, -4]], facing: 90 },
    ],
    captions: [
      'Bosses too close: tether grants Sibling Revelry',
      'Separate bosses; kill one before Arcane Triumph ends',
    ],
    frames: [
      wholeParty([[-22, -14], [22, -14], [-10, 18], [10, 18], [-20, 24], [-6, 28], [6, 28], [20, 24]]),
      wholeParty([[-34, -4], [34, -4], [-10, 18], [10, 18], [-20, 24], [-6, 28], [6, 28], [20, 24]]),
    ],
    effects: [
      { kind: 'tether', from: 'althyk', to: 'nymeia', tone: 'danger', steps: [0, 0] },
      { kind: 'arrow', from: [-12, -4], to: [-22, -4], steps: [1, 1] },
      { kind: 'arrow', from: [12, -4], to: [22, -4], steps: [1, 1] },
    ],
    keyStep: 1,
    alt: 'Keep Althyk and Nymeia separated so they do not tether for Sibling Revelry, stay off the open arena edge, and kill one boss before Arcane Triumph triggers Neikos.',
    note: `${ALLIANCE} Open edge is lethal; Arcane Triumph expiration wipes the alliance with Neikos.`,
  }),
  'althyk-and-nymeia/spinners-wheel': trialSequence({
    arena: deadlyCircle,
    entities: [
      { kind: 'boss', id: 'nymeia', pos: [0, -18], facing: 180 },
      { kind: 'boss', id: 'althyk', pos: [-26, 8], facing: 90 },
    ],
    captions: [
      "Spinner's Wheel card; Time and Tide speeds timer",
      'Resolve early on countdown: face away/toward or stop/move',
    ],
    frames: [wholeParty(swSpots), wholeParty(swSpots)],
    effects: [
      { kind: 'marker', marker: 'gaze', on: 'nymeia', resolve: 1, steps: [0, 1] },
      { kind: 'tether', from: 'althyk', to: 'h1', tone: 'warn', steps: [0, 1] },
      { kind: 'tether', from: 'althyk', to: 'd2', tone: 'warn', steps: [0, 1] },
      ...swSpots.slice(2).map((p): Effect => ({ kind: 'arrow', from: p, to: [p[0], p[1] + 9], steps: [1, 1] })),
    ],
    keyStep: 1,
    alt: "Spinner's Wheel assigns either gaze debuffs (face away/toward Nymeia) or Pyretic/Freezing Up debuffs (stop/keep moving). Althyk's Time and Tide accelerates expiration after a 3-second countdown.",
    note: `${ALLIANCE} Gaze example shown; pulls using Fever require stopping (Pyretic) or keeping moving (Freezing Up).`,
  }),
  'althyk-and-nymeia/mythril-greataxe': trialSequence({
    arena: deadlyCircle,
    entities: [boss([0, 0], 0)],
    captions: [
      'Mythril Greataxe: Althyk turns to a random player',
      'Everyone moves out of the lethal frontal cone',
    ],
    frames: [
      staging(FULL_PARTY),
      wholeParty(Array.from({ length: 8 }, (_, i) => polar(110 + i * 20, i % 2 ? 26 : 19))),
    ],
    effects: [{ kind: 'cone', at: 'boss', dir: 0, angle: 90, r: 46, resolve: 1, steps: [0, 1] }],
    keyStep: 1,
    alt: 'Althyk turns toward a random player and casts Mythril Greataxe, a lethal frontal cone. Move out of the front immediately.',
    note: `${ALLIANCE} Cone angle and targeting are schematic; Mythril Greataxe aims at a random player.`,
  }),
  'althyk-and-nymeia/inexorable-pull': trialSequence({
    arena: deadlyCircle,
    captions: [
      'Axioma spawns purple fissures: stay off them normally',
      'Inexorable Pull: step into a purple fissure to anchor',
    ],
    frames: [
      wholeParty([[-6, -28], [6, -28], [-34, 2], [34, 2], [-5, 14], [5, 14], [-6, 30], [6, 30]]),
      wholeParty([[-23, -14], [-17, -14], [17, -14], [23, -14], [-21, 18], [-15, 18], [15, 18], [21, 18]]),
    ],
    effects: [
      ...fissures.map((at): Effect => ({ kind: 'puddle', at, r: 9, tone: 'poison', steps: [0, 1] })),
      ...fissures.map((at): Effect => ({ kind: 'circle', at, r: 9, tone: 'safe', steps: [1, 1] })),
      { kind: 'raidwide', tone: 'warn', resolve: 1, steps: [0, 1] },
    ],
    keyStep: 1,
    alt: 'Axioma creates persistent dark purple fissures that inflict Heavy and Magic Vulnerability Up. Avoid them normally, but stand inside one during Inexorable Pull to avoid being knocked up.',
    note: `${ALLIANCE} Purple fissure shapes and positions are schematic.`,
  }),
  'althyk-and-nymeia/hydrorythmos': trialSequence({
    arena: deadlyCircle,
    captions: [
      'Hydrorythmos: wait outside the center water line',
      'Center resolves; outward waves telegraph on sides',
      'Step into the cleared middle lane as outer waves hit',
    ],
    frames: [hydroWait, hydroWait, hydroMid],
    effects: [
      { kind: 'line', from: [0, -50], dir: 180, width: 16, length: 100, tone: 'ice', resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [-24, -50], dir: 180, width: 28, length: 100, tone: 'ice', resolve: 2, steps: [1, 2] },
      { kind: 'line', from: [24, -50], dir: 180, width: 28, length: 100, tone: 'ice', resolve: 2, steps: [1, 2] },
    ],
    keyStep: 2,
    alt: 'Hydrorythmos hits a center water line that cascades outward. Wait beside the center line, then move into the cleared middle lane as the outward waves resolve.',
    note: `${ALLIANCE} Line widths and wave count are schematic; later accelerated by Time and Tide.`,
  }),
  'althyk-and-nymeia/hydrostasis': trialSequence({
    arena: deadlyCircle,
    entities: [boss([0, -40], 180), add('p1', '1', [0, -22]), add('p2', '2', [-22, 18]), add('p3', '3', [22, 18])],
    captions: [
      'Hydrostasis: 3 numbered puddles (N, SW, SE)',
      'Puddle 1 pushes toward 2; align knockback toward 3',
      'Puddle 2 pushes toward 3; angle final push across center',
    ],
    frames: [
      wholeParty(cluster(8, [-5, -11], 4)),
      wholeParty(cluster(8, [-11, 18], 4)),
      wholeParty(cluster(8, [13, 12], 4)),
    ],
    effects: [
      { kind: 'knockback', at: 'p1', r: 7, tone: 'ice', resolve: 1, steps: [0, 1] },
      { kind: 'arrow', from: [-5, -11], to: [-17, 10], steps: [0, 1] },
      { kind: 'knockback', at: 'p2', r: 7, tone: 'ice', resolve: 2, steps: [1, 2] },
      { kind: 'arrow', from: [-10, 18], to: [12, 18], steps: [1, 2] },
      { kind: 'knockback', at: 'p3', r: 7, tone: 'ice', steps: [2, 2] },
      { kind: 'arrow', from: [12, 11], to: [-4, -4], steps: [2, 2] },
    ],
    keyStep: 1,
    alt: "Hydrostasis drops three sequential knockback orbs on numbered puddles. Aim each knockback toward the next puddle—or negate two with Arm's Length or Surecast. Time and Tide reorders hits to 3, 1, 2.",
    note: `${ALLIANCE} Standard 1-2-3 order shown; Time and Tide tethers puddle 3 to reorder hits 3-1-2.`,
  }),

  // ── Halone ──
  'halone/tetrapagos': trialSequence({
    arena: circle,
    captions: [
      'Tetrapagos: read 4-hit order (example: out+left, in+right)',
      'Hits 1–2 resolve: stand right and outside center',
      'Hits 3–4 resolve: flip left and inside donut',
    ],
    frames: [
      staging(FULL_PARTY),
      wholeParty(Array.from({ length: 8 }, (_, i) => polar(40 + i * 14, i % 2 ? 33 : 27))),
      wholeParty(Array.from({ length: 8 }, (_, i) => polar(220 + i * 14, i % 2 ? 12.5 : 9.5))),
    ],
    effects: [
      { kind: 'circle', at: 'boss', r: 18, resolve: 1, steps: [0, 1] },
      { kind: 'half', at: [0, 0], dir: 270, resolve: 1, steps: [0, 1] },
      { kind: 'donut', at: 'boss', inner: 18, outer: 50, resolve: 2, steps: [1, 2] },
      { kind: 'half', at: [0, 0], dir: 90, resolve: 2, steps: [1, 2] },
    ],
    keyStep: 1,
    alt: 'Tetrapagos telegraphs four sequential AoEs (point-blank, donut, left cleave, right cleave) and resolves them rapidly in order. Stand safe for the first two, then cross to the opposite side/range.',
    note: `${ALLIANCE} Example 4-hit order shown; actual order varies, and Tetrapagos Thrust appends Thousandfold Thrust.`,
  }),
  'halone/doom-spear': trialSequence({
    arena: circle,
    captions: [
      'Doom Spear: 3 stack towers appear across the arena',
      'Each alliance stacks inside one tower for split leaps',
    ],
    frames: [staging(FULL_PARTY), wholeParty(cluster(8, [0, -24], 5.5))],
    effects: [
      { kind: 'tower', at: [0, -24], r: 10, tone: 'warn', resolve: 1, steps: [0, 1] },
      { kind: 'tower', at: [-24, 18], r: 10, tone: 'warn', resolve: 1, steps: [0, 1] },
      { kind: 'tower', at: [24, 18], r: 10, tone: 'warn', resolve: 1, steps: [0, 1] },
      { kind: 'marker', marker: 'stack', on: 'd1', r: 8, resolve: 1, steps: [0, 1] },
    ],
    keyStep: 1,
    alt: 'Doom Spear spawns three stack towers. Roughly one alliance stacks inside each tower to split Halone\'s three leaps.',
    note: `${ALLIANCE} Each alliance covers one of the three towers; tower positions are schematic.`,
  }),
  'halone/lochos-and-thrust': trialSequence({
    arena: circle,
    entities: [boss([0, 0], 135), add('spW', 'Spears', [-42, 0]), add('spS', 'Spears', [0, 42])],
    captions: [
      'Lochos spear rows + Thrust rings mark 7/8 of arena',
      'Stand in the single safe eighth clear of all 3 halves',
    ],
    frames: [
      staging(FULL_PARTY),
      wholeParty([
        polar(10, 22), polar(22, 20), polar(32, 22), polar(12, 30),
        polar(22, 29), polar(32, 30), polar(16, 37), polar(28, 37),
      ]),
    ],
    effects: [
      { kind: 'half', at: [0, 0], dir: 180, resolve: 1, steps: [0, 1] },
      { kind: 'half', at: [0, 0], dir: 270, resolve: 1, steps: [0, 1] },
      { kind: 'half', at: [0, 0], dir: 135, tone: 'fire', resolve: 1, steps: [0, 1] },
    ],
    keyStep: 1,
    alt: 'Two rows of tethered Lochos spears strike half-room lines leaving one quadrant safe, while Thousandfold Thrust cleaves 180 degrees. Combined later, only one eighth of the arena is safe.',
    note: `${ALLIANCE} Shows post-add combined overlap; earlier casts resolve Thousandfold Thrust and Lochos separately.`,
  }),
  'halone/will-of-the-fury': trialSequence({
    arena: circle,
    captions: [
      'Will of the Fury starts at edge; Wrath marks center',
      'Outer ring hits; prepare to step outward over it',
      'Wait at outer edge as inner ring and Wrath resolve',
    ],
    frames: [wholeParty(ring(8, 24, 0)), wholeParty(ring(8, 24, 0)), wholeParty(ring(8, 41, 0))],
    effects: [
      { kind: 'donut', at: [0, 0], inner: 34, outer: 48, tone: 'ice', resolve: 1, steps: [0, 1] },
      { kind: 'donut', at: [0, 0], inner: 20, outer: 33, tone: 'ice', resolve: 2, steps: [1, 2] },
      { kind: 'circle', at: [0, 0], r: 24, tone: 'danger', resolve: 2, steps: [0, 2] },
      ...ring(8, 26, 0).map((p, i): Effect => ({ kind: 'arrow', from: p, to: ring(8, 38, 0)[i]!, steps: [2, 2] })),
    ],
    keyStep: 2,
    alt: 'Will of the Fury cascades narrow donut rings inward from the edge while Wrath of Halone blasts from center. Step outward over the ring as it clears to reach the outer edge.',
    note: `${ALLIANCE} Cascading ring count and radii are schematic.`,
  }),
  'halone/glacial-spears': trialSequence({
    arena: circle,
    entities: [
      add('center', 'Center', [0, 0]),
      add('s1', 'Spear A', [0, -28]),
      add('s2', 'Spear B', [-26, 20]),
      add('s3', 'Spear C', [26, 20]),
    ],
    captions: [
      'Enter one spear octagon before ice barriers seal',
      'Dodge Niphas and rotating Cheimon inside octagon',
    ],
    frames: [
      staging(FULL_PARTY),
      wholeParty([[7, -34], [12, -32], [7, -28], [13, -27], [7, -23], [12, -22], [10, -30], [10, -25]]),
    ],
    effects: [
      { kind: 'circle', at: 's1', r: 14, tone: 'safe', steps: [0, 1] },
      { kind: 'circle', at: 's2', r: 14, tone: 'safe', steps: [0, 1] },
      { kind: 'circle', at: 's3', r: 14, tone: 'safe', steps: [0, 1] },
      { kind: 'circle', at: 's1', r: 5, tone: 'danger', resolve: 1, steps: [0, 1] },
      { kind: 'line', from: 'center', dir: 330, width: 10, length: 50, tone: 'ice', resolve: 1, steps: [0, 1] },
    ],
    keyStep: 1,
    alt: "Each alliance enters one Glacial Spear octagon before ice walls seal and inflict Frostbite outside. Dodge Niphas point-blanks, Ice Dart spreads, and the center spear's rotating Cheimon line, then defeat all spears before Fury's Frost reaches 100.",
    note: `${ALLIANCE} Each alliance takes one outer octagon, then kills the center spear before Fury's Frost hits 100.`,
  }),
  'halone/chalaza': trialSequence({
    arena: circle,
    captions: [
      'Chalaza: Ice Dart spreads + Ice Rondel stack appear',
      'Marked spreads fan out; unmarked stack on H1',
    ],
    frames: [
      staging(FULL_PARTY),
      wholeParty([[-4, 22], [4, 22], [0, 22], [0, 16], [-32, -16], [32, -16], [0, -34], [0, 28]]),
    ],
    effects: [
      { kind: 'marker', marker: 'spread', on: 'd1', r: 8, resolve: 1, steps: [0, 1] },
      { kind: 'marker', marker: 'spread', on: 'd2', r: 8, resolve: 1, steps: [0, 1] },
      { kind: 'marker', marker: 'spread', on: 'd3', r: 8, resolve: 1, steps: [0, 1] },
      { kind: 'marker', marker: 'stack', on: 'h1', r: 8, resolve: 1, steps: [0, 1] },
    ],
    keyStep: 1,
    alt: 'Chalaza marks random players with Ice Dart spread circles and one player with an Ice Rondel stack marker. Spread targets stay clear while everyone else stacks.',
    note: `${ALLIANCE} Spread target count is illustrative.`,
  }),

  // ── Menphina ──
  'menphina/loves-light-and-full-bright': trialSequence({
    arena: deadlyCircle,
    entities: [
      boss([0, 0], 0),
      add('m1', 'Half', [-20, -20], [0, 1]),
      add('m2', 'Half', [20, 20], [0, 1]),
      add('m3', 'Dark', [20, -20], [0, 2]),
      add('m4', 'Dark', [-20, 20], [0, 2]),
    ],
    captions: [
      "Love's Light (4 moons): start near a dark moon",
      'Half-waxed moons explode first; prepare to cross',
      'Step into cleared spots as dark moons explode',
    ],
    frames: [
      staging(FULL_PARTY),
      wholeParty([[20, -24], [26, -24], [20, -18], [26, -18], [-26, 18], [-20, 18], [-26, 24], [-20, 24]]),
      wholeParty([[-26, -24], [-20, -24], [-26, -18], [-20, -18], [20, 18], [26, 18], [20, 24], [26, 24]]),
    ],
    effects: [
      { kind: 'circle', at: 'm1', r: 21, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: 'm2', r: 21, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: 'm3', r: 21, resolve: 2, steps: [1, 2] },
      { kind: 'circle', at: 'm4', r: 21, resolve: 2, steps: [1, 2] },
    ],
    keyStep: 2,
    alt: "When Love's Light spawns four small moons, start near a dark moon so the half-waxed pair explodes first, then move into a cleared spot. When one large moon spawns outside, dodge First Blush to its sides.",
    note: `${ALLIANCE} Four-moon Lovers' Bridge shown; for one large edge moon, dodge First Blush to its sides.`,
  }),
  'menphina/moonset-and-winter-halo': trialSequence({
    arena: deadlyCircle,
    entities: [boss([[-22, -14], [0, 18], [0, 18]], [135, 0, 0])],
    captions: [
      'Moonset: dodge leaps 1–2 and track circle 3 south',
      'Leap 3 hits south; Winter Halo telegraphs on boss',
      'Move inside Menphina for Winter Halo donut',
    ],
    frames: [
      wholeParty(cluster(8, [0, -24], 5)),
      wholeParty(cluster(8, [0, -24], 5)),
      wholeParty(cluster(8, [0, 18], 5.5)),
    ],
    effects: [
      { kind: 'circle', at: [-22, -14], r: 14, resolve: 0, steps: [0, 0] },
      { kind: 'circle', at: [0, 18], r: 16, resolve: 1, steps: [0, 1] },
      { kind: 'donut', at: [0, 18], inner: 15, outer: 75, tone: 'ice', resolve: 2, steps: [1, 2] },
      { kind: 'arrow', from: [0, -16], to: [0, 10], steps: [2, 2] },
    ],
    keyStep: 2,
    alt: 'Moonset telegraphs three large circular leaps; track Menphina to her final circle, then step inside her hitbox for the Winter Halo donut.',
    note: `${ALLIANCE} Jump positions and radii are schematic.`,
  }),
  'menphina/selenain-mysteria': trialSequence({
    arena: deadlyCircle,
    entities: [
      add('p1', 'Pillar', [-20, -20]),
      add('p2', 'Pillar', [20, -20]),
      add('p3', 'Pillar', [-20, 20]),
      add('p4', 'Pillar', [20, 20]),
      add('sp1', 'Sprite', [0, -34]),
      add('sp2', 'Sprite', [0, 34]),
    ],
    captions: [
      'Selenain Mysteria: 4 Pillars + Ice Sprite cones',
      'Burn Pillars off the cone paths before gauge hits 100',
    ],
    frames: [
      staging(FULL_PARTY),
      wholeParty([[-26, -16], [-14, -16], [14, -16], [26, -16], [-26, 16], [-14, 16], [14, 16], [26, 16]]),
    ],
    effects: [
      { kind: 'cone', at: 'sp1', dir: 180, angle: 35, r: 40, tone: 'ice', resolve: 1, steps: [0, 1] },
      { kind: 'cone', at: 'sp2', dir: 0, angle: 35, r: 40, tone: 'ice', resolve: 1, steps: [0, 1] },
    ],
    keyStep: 1,
    alt: "During Selenain Mysteria, destroy all four Ceremonial Pillars before The Lover's Power reaches 100 while dodging Ice Sprite Ancient Blizzard cones and spreading Keen Moonbeam.",
    note: `${ALLIANCE} Four Pillars and representative Ice Sprite cones shown; kill all Pillars before gauge hits 100.`,
  }),
  'menphina/midnight-frost-and-waxing-claw': trialSequence({
    arena: deadlyCircle,
    entities: [boss([0, 0], 0), add('dalamud', 'Dalamud', [0, 7])],
    captions: [
      'Midnight Frost (front ice) + Waxing Claw (right claw)',
      'Move into the single safe quadrant (back-left), off edge',
    ],
    frames: [staging(FULL_PARTY), wholeParty(cluster(8, [-20, 20], 6.5))],
    effects: [
      { kind: 'half', at: [0, 0], dir: 0, tone: 'ice', resolve: 1, steps: [0, 1] },
      { kind: 'half', at: [0, 0], dir: 90, tone: 'danger', resolve: 1, steps: [0, 1] },
    ],
    keyStep: 1,
    alt: "Midnight Frost cleaves Menphina's icy front or back half while Dalamud's Waxing Claw cleaves left or right, leaving one safe quadrant—clear of the perimeter DoT.",
    note: `${ALLIANCE} Mounted quarter-safe example shown; during Playful Orbit, Dalamud cleaves from an arena edge.`,
  }),
  'menphina/winter-solstice': trialSequence({
    arena: deadlyCircle,
    entities: [boss([0, 0], 0), add('dalamud', 'Dalamud', [[0, 7], [28, -24], [28, -24]])],
    captions: [
      'Cratering Chill: dodge opposite proximity impacts',
      'Winter Solstice (Thin Ice): aim slide into safe donut half',
      'Slide inside Winter Halo clear of Dalamud claw cleave',
    ],
    frames: [
      wholeParty(cluster(8, [20, -20], 5.5)),
      wholeParty(cluster(8, [20, -20], 5.5)),
      wholeParty([[-10, -6], [-5, -8], [-11, 0], [-6, -2], [-11, 6], [-6, 4], [-8, 10], [-4, 8]]),
    ],
    effects: [
      { kind: 'circle', at: [-30, -20], r: 22, tone: 'danger', resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [30, 20], r: 22, tone: 'danger', resolve: 1, steps: [0, 1] },
      { kind: 'donut', at: [0, 0], inner: 16, outer: 50, tone: 'ice', resolve: 2, steps: [1, 2] },
      { kind: 'half', at: [0, 0], dir: 90, tone: 'danger', resolve: 2, steps: [1, 2] },
      { kind: 'arrow', from: [14, -14], to: [-6, 0], steps: [1, 2] },
    ],
    keyStep: 2,
    alt: "Dodge Cratering Chill's two opposite proximity impacts, then use Winter Solstice's Thin Ice to slide inside Menphina's Winter Halo donut on the half clear of Dalamud's Waxing Claw.",
    note: `${ALLIANCE} Proximity spots, slide path, and Dalamud jump edge are schematic.`,
  }),
  'menphina/lunar-kiss': {
    arena: deadlyCircle,
    steps: [{ caption: 'Lunar Kiss: tank aims line laser away from party' }],
    entities: [
      boss([0, 0], 0),
      ...players(FULL_PARTY, {
        t1: [0, -20],
        t2: [20, -10],
        h1: [-18, 16],
        h2: [18, 16],
        d1: [-10, 24],
        d2: [0, 26],
        d3: [10, 24],
        d4: [-22, 4],
      }),
    ],
    effects: [
      { kind: 'line', from: 'boss', dir: 0, width: 10, length: 48, resolve: 0 },
      { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 0 },
    ],
    alt: 'Lunar Kiss fires telegraphed line tankbusters at all three alliance tanks. Each tank mitigates and points the laser away from the party while non-tanks stay clear.',
    note: `${ALLIANCE} All three alliance tanks receive line lasers simultaneously.`,
  },
};

export const euphrosyne = withVisuals(guide, visuals);
