import { FULL_PARTY, players } from '../../diagram/templates';
import type { ArenaDef, BossEntity, DiagramDef, Effect, Entity, Vec } from '../../diagram/types';
import { sanDoriaTheSecondWalkMoveset as inventory } from '../movesets/san-doria-the-second-walk';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const ALLIANCE_NOTE = 'One 8-player party of the 24-player alliance shown';

const circle: ArenaDef = { shape: 'circle' };
const deadlyCircle: ArenaDef = { shape: 'circle', edge: 'deadly' };
const airshipDeck: ArenaDef = { shape: 'square', hazardSides: ['e', 'w'], wallSides: ['n', 's'] };
const deadlySquare: ArenaDef = { shape: 'square', edge: 'deadly' };
const deadlyGrid: ArenaDef = { shape: 'square', edge: 'deadly', grid: true };

// Spacious 8-player staging coordinates around the boss (min spacing >= 12 units)
const STAGING: Vec[] = [
  [0, -14],    // T1 (north)
  [14, -8],    // T2 (NE)
  [-24, 14],   // H1 (SW)
  [24, 14],    // H2 (SE)
  [-14, 24],   // D1
  [14, 24],    // D2
  [-28, -2],   // D3
  [0, 30],     // D4
];

const boss = (pos: Vec | Vec[] = [0, 0], facing?: number | number[], size?: number): BossEntity => ({
  kind: 'boss',
  id: 'boss',
  pos,
  facing,
  ...(size ? { size } : {}),
});

const add = (id: string, pos: Vec | Vec[], label: string, steps?: [number, number], size = 3.4): Entity => ({
  kind: 'add',
  id,
  pos,
  label,
  steps,
  size,
});

function partyFrames(frames: Vec[][]): Entity[] {
  return players(
    FULL_PARTY,
    Object.fromEntries(FULL_PARTY.map(({ id }, i) => [id, frames.map((f) => f[i]!)])),
  );
}

function scene(opts: {
  arena?: ArenaDef;
  captions: string[];
  alt: string;
  frames: Vec[][];
  effects: Effect[];
  entities?: Entity[];
  keyStep?: number;
}): DiagramDef {
  return {
    arena: opts.arena ?? circle,
    steps: opts.captions.map((caption, i) => ({
      caption,
      duration: i === 0 ? 1900 : 2300,
    })),
    entities: [...(opts.entities ?? [boss()]), ...partyFrames(opts.frames)],
    effects: opts.effects,
    alt: opts.alt,
    keyStep: opts.keyStep ?? opts.captions.length - 1,
    note: ALLIANCE_NOTE,
  };
}

const baseGuide: Guide = {
  dutyId: inventory.dutyId,
  difficulty: 'normal',
  sources: inventory.sources,
  validation: {
    status: 'approved', reviewedBy: 'Ranniery',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: inventory.researchedOn,
    notes:
      'Partial Summary draft covering all four main bosses of San d\'Oria: The Second Walk (Normal) with four transit sections scoped honestly as uncovered. Built from the independently audited moveset inventory (Console Games Wiki, Icy Veins, FFXIV Pocket Guide Action Database, and Lodestone). No Detailed timelines, in-game verification, or video inspection performed.',
  },
  encounters: [
    {
      id: 'san-doria',
      name: "San d'Oria (Transit)",
      coverage: { summary: 'none', detailed: 'none' },
      overview:
        "Opening transit fight against Poisonhand Gnadgad and Orcish Grapplers. Only Battle Dance (AA1B) is named in action data without verified geometry or timing; no mechanic cards are authored yet.",
      mechanics: [],
    },
    {
      id: 'ronfaure',
      name: 'Ronfaure (Transit)',
      coverage: { summary: 'none', detailed: 'none' },
      overview:
        'Forest transit packs featuring Jaggedy-eared Jack alongside Forest Funguar, Goblin Fisher, Scarab Beetle, Goblin Thug, Orcish Grappler, and Forest Hare. Only Dust Cloud (AA22) is named in action data without verified geometry or targeting; no mechanic cards are authored yet.',
      mechanics: [],
    },
    {
      id: 'faithbound-kirin',
      name: 'Faithbound Kirin',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Read Sculpted Arm tethers to step from boss lines into the middle before arm follow-ups fire, watch Kirin’s mouth or tail for Crimson Riddle cleaves, adapt to whichever two of the four Shijin appear, and burn both Chiseled Arms while all three alliance tanks and Alxaal soak Deadly Hold towers.',
      mechanics: [
        {
          id: 'wrought-arms-and-sequences',
          name: 'Wrought Arms: Synchronized Strike, Wringer & Sequences',
          tell: 'Kirin summons untargetable Sculpted Arms west and east and tethers one or both while telegraphing lines, point-blank circles, or offset circles.',
          categories: ['line', 'aoe', 'donut', 'adds'],
          severity: 'high',
          summary: true,
          action:
            'Dodge Kirin’s initial telegraphs first, then immediately avoid the delayed AoEs mirrored or echoed by the tethered Sculpted Arms.',
          consequence: 'Getting caught in boss or wide arm AoEs deals heavy avoidable damage.',
          details: [
            'Synchronized Strike: initial north-south lines hit first, then both arms fire wider north-south lines along the sides; Kirin repeats facing east (east-west initial lines, but arm follow-ups remain north-south).',
            'Wringer: dodge out of Kirin’s point-blank circle, then move back inside the center circle as both arms fire a donut.',
            'Striking Left/Right: dodge the side circle telegraph, then move far away from that tethered arm’s massive point-blank blast.',
            'Sequences (Synchronized Sequence, Double Wringer, Smiting Left/Right Sequence): two boss AoEs resolve in order (Boss 1 -> Boss 2 + Arm 1 -> Arm 2).',
          ],
          uncertain: 'Exact safe lane widths and hitbox radius of Wringer and Striking Left/Right are illustrative.',
        },
        {
          id: 'crimson-riddle',
          name: 'Crimson Riddle',
          tell: 'No ground telegraph: Kirin’s tail glows red for a 180-degree rear cleave, or flames gather in its mouth for a 180-degree frontal cleave.',
          categories: ['cleave'],
          severity: 'high',
          summary: true,
          action:
            'Move in front of Kirin when its tail glows red, and get behind Kirin when flames gather in its mouth.',
          consequence: 'Heavy cleave damage across the entire front or rear half.',
          roles: {
            tank: 'Hold Kirin steady and step through the hitbox for the mouth-flame frontal cleave, returning afterward.',
          },
        },
        {
          id: 'summon-shijin',
          name: 'Summon Shijin (Genbu, Byakko, Suzaku, Seiryu)',
          tell: 'Kirin jumps north and summons one of four Shijin guardians; two different Shijin normally appear per fight (a third if alliance DPS is low).',
          categories: ['adds', 'arena', 'aoe', 'line', 'donut', 'spread'],
          severity: 'high',
          summary: true,
          action:
            'Resolve the summoned Shijin’s arena pattern while dodging any overlapping Quake, Stonega III, or Double Cast AoEs from Kirin.',
          consequence: 'Overlapping Shijin blasts and Kirin AoEs can quickly kill players.',
          details: [
            'Moonbound Genbu: avoid blue bent-line cracks as geysers erupt in order (Shattering Stomp), then stand inside Midwinter March after it resolves to avoid the Northern Current donut.',
            'Duskbound Byakko (shown): avoid the outer hazard, dodge four Gloaming Gleam panel charges and large endpoint circles while stepping out of Kirin’s Quake circles.',
            'Sunbound Suzaku: arena shrinks to a square; dodge expanding fireballs and Vermilion Flight divebombs into the single empty area, then spread Stonega III markers.',
            'Dawnbound Seiryu: move opposite Eastwind Wheel’s corner rotation indicator twice while dodging Double Cast baited circles and spreads.',
          ],
          uncertain: 'Second written guide details only Duskbound Byakko; exact safe-zone counts for Suzaku and targeting counts for Stonega III/Quake/Double Cast come from a single source.',
        },
        {
          id: 'mighty-grip-and-deadly-hold',
          name: 'Mighty Grip, Deadly Hold & Chiseled Arms',
          tell: 'Mighty Grip shrinks the floor with persistent edge fire, spawns two targetable Chiseled Arms, and drops four tankbuster towers while Kirin Captivator casts.',
          categories: ['tower', 'adds', 'enrage', 'arena'],
          severity: 'lethal',
          summary: true,
          action:
            'One tank from each alliance (plus Alxaal) soaks a Deadly Hold tower while everyone else burns both Chiseled Arms before Kirin Captivator finishes.',
          consequence: 'Failing to destroy both Chiseled Arms before Kirin Captivator completes wipes the alliance; unsoaked Deadly Hold towers risk lethal cinematic damage.',
          roles: {
            tank: 'Each party’s main tank claims one of the three remaining Deadly Hold towers (Alxaal takes one) to gain Standing Firm and mitigate the hit.',
            healer: 'Heal periodic Shockwave raidwides and recover your tower-soaking tank.',
            dps: 'Focus down both Chiseled Arms inside the shrunken rectangle before Kirin Captivator finishes.',
          },
          uncertain: 'Console Games Wiki states Standing Firm blocks a strong cinematic attack; unsoaked tower wipe behavior is unverified across both primary sources.',
        },
      ],
    },
    {
      id: 'armada-airship-j-ii',
      name: 'Armada Airship J-II (Transit)',
      coverage: { summary: 'none', detailed: 'none' },
      overview:
        'Airship transit clearing Detectors before wind currents carry the alliance to Armada Airship J-III. Action data names Electray (AA38) and Electroswipe (AA27) without verified geometry or interruptibility; no mechanic cards are authored yet.',
      mechanics: [],
    },
    {
      id: 'ultima-and-omega',
      name: 'Ultima, the Feared & Omega, the One',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Dual-boss fight on an airship deck with lethal east and west drop-offs (north/south walls). Keep boss HP balanced, respect Tractor Beam draw-ins and Mana Screen mirror bounces, sprint west to the green exit line during Tractor Field, and rotate with Chemical Bomb.',
      mechanics: [
        {
          id: 'tractor-beam-and-edges',
          name: 'Airship Deck, Tractor Beam & Anti-personnel Missile',
          tell: 'Ultima telegraphs a draw-in toward the eastern side as an airship appears on the arrow-origin side, followed immediately by spread markers.',
          categories: ['knockback', 'cleave', 'spread', 'arena'],
          severity: 'lethal',
          summary: true,
          action:
            'Move to the side opposite the airship and draw-in arrows (or use knockback immunity) to stay out of the half-room cleave and off the east/west drop-offs, then spread for Anti-personnel Missiles.',
          consequence: 'Falling off the east or west airship edges kills instantly; getting hit by the half-room cleave or overlapping spreads deals heavy damage.',
          details: [
            'The airship deck has solid north/south walls and lethal east/west drop-offs; Ultima stays off-arena to the east.',
            'Anti-personnel Missile spreads also follow Surface Missile + Energy Orb and the three-mirror Mana Screen sequence.',
          ],
        },
        {
          id: 'mana-screen-and-energy-orb',
          name: 'Mana Screen, Energy Orb & Fore/Aft Fire',
          tell: 'Ultima places 45-degree mirror panels in front of Energy Orb portals, while Omega flashes Aft-to-fore / Fore-to-aft 180-degree cleaves or Surface Missile rectangles.',
          categories: ['line', 'cleave', 'aoe'],
          severity: 'high',
          summary: true,
          action:
            'Trace each Energy Orb beam 90 degrees off every Mana Screen mirror it strikes and stay out of Omega’s front/rear double cleaves and Surface Missile sets.',
          consequence: 'High avoidable damage from deflected beams, back-to-back Omega cleaves, or missile lanes.',
          details: [
            'Single-mirror Mana Screen deflects one beam 90 degrees; later three-mirror Mana Screen deflects twice (one mirror stays untouched) before Anti-personnel Missile spreads.',
            'When Energy Orb portals line the sides alongside Omega facing north for Aft-to-fore / Fore-to-aft Fire, dodge near the midline.',
          ],
        },
        {
          id: 'tractor-field',
          name: 'Tractor Field (Airship Escape) & Citadel Buster',
          tell: '"Jump from the airship before it’s reduced to ash!" Ultima forcibly pulls and briefly stuns everyone east as creeping fire lines and Multi-missiles begin.',
          categories: ['arena', 'aoe', 'raidwide'],
          severity: 'lethal',
          summary: true,
          action:
            'Once the stun fades, run west across the deck dodging Multi-missile circles and leap off the green jump line before creeping fire engulfs the ship; mitigate Citadel Buster after landing.',
          consequence: 'Lingering on the upper airship when creeping fire arrives kills you instantly; unmitigated Citadel Buster deals heavy raidwide damage.',
          roles: {
            healer: 'Mitigate and heal Citadel Buster after the alliance lands on the lower airship.',
          },
        },
        {
          id: 'antimatter-and-chemical-bomb',
          name: 'Dual-Boss Balance, Antimatter & Chemical Bomb',
          tell: 'Ultima marks all three alliance tanks with Antimatter busters and later spawns four corner proximity bombs in clockwise or counterclockwise order.',
          categories: ['tankbuster', 'proximity', 'debuff', 'aoe'],
          severity: 'high',
          summary: true,
          action:
            'Tanks keep Ultima and Omega’s HP close and separate Antimatter; on Chemical Bomb, wait opposite the first corner and rotate behind the explosions.',
          consequence: 'Large HP gaps trigger dual-boss HP equalization; close proximity hits or overlapping Antimatter / Trajectory Projection AoEs deal heavy damage.',
          roles: {
            tank: 'Each party’s main tank mitigates Antimatter away from the raid and coordinates damage/positioning so boss HP stays balanced.',
            dps: 'Keep damage relatively even between Ultima and Omega (other parties cover the second boss when split) to avoid repeated HP equalization.',
          },
          details: [
            'Omega casts Ion Efflux (raidwide) and Trajectory Projection (9s Projection Locus debuff: dodge opposite your offset circle telegraph before it drops).',
          ],
        },
      ],
    },
    {
      id: 'qufim',
      name: 'Qufim (Transit)',
      coverage: { summary: 'none', detailed: 'none' },
      overview:
        'Transit zone with Light Elemental, Clipper, Kraken, Greater Pugil, Acrophies, Banshee, Giant Ranger, Giant Ascetic, and Alkyoneus. Action data names Kraken’s Flood (AB10) and Sucker (AB0F) plus Alkyoneus’s Impact Roar (AA2E), Catapult (AA2F), and Mighty Strikes (AA37) without verified geometry or interruptibility; no mechanic cards are authored yet.',
      mechanics: [],
    },
    {
      id: 'kamlanaut',
      name: "Kam'lanaut",
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Read Elemental Blade imbuements to avoid enlarged Sublime Elements zones, stand behind Sublime Estoc swords, and after Esoteric Scrivening shrinks the arena to a three-pronged platform (falling off kills), aim Princely Blow and Shield Bash onto safe prongs.',
      mechanics: [
        {
          id: 'sublime-elements',
          name: 'Elemental Blade, Sublime Elements & Proving Ground',
          tell: 'Kam’lanaut imbues two elements in Phase 1 (three in Phase 2) before spawning 6 elemental cones or 6 intersecting perpendicular lines.',
          categories: ['cone', 'line', 'aoe', 'puddle'],
          severity: 'high',
          summary: true,
          action:
            'Remember the imbued elements and stand in non-imbued wedges or corners when matching Sublime Elements telegraphs enlarge, staying out of the center Proving Ground bleed puddle.',
          consequence: 'Enlarged elemental blasts deal heavy damage; standing in Proving Ground inflicts Bleeding.',
          details: [
            'Phase 1 imbues 2 elements as a tutorial across both the 6-cone and 6-line patterns.',
            'Phase 2 combines Proving Ground with 3 imbued elements, leaving only 1 safe cone slice or 2 small line corners.',
          ],
          uncertain: 'Exact safe-corner dimensions for the 6-line pattern and Bleeding tick severity are unverified.',
        },
        {
          id: 'light-blade-and-great-wheel',
          name: 'Light Blade (Sublime Estoc) & Great Wheel',
          tell: 'Light Blade carves a center line full of pointed Sublime Estoc swords; Great Wheel circles Kam’lanaut before he turns for an immediate frontal cleave.',
          categories: ['line', 'adds', 'cleave', 'aoe', 'spread', 'stack'],
          severity: 'high',
          summary: true,
          action:
            'After Light Blade resolves, stand behind any Sublime Estoc sword; for Great Wheel, step out of the center circle and immediately move behind Kam’lanaut’s new facing.',
          consequence: 'Sword beams and Great Wheel’s late-telegraphed 180-degree cleave deal heavy damage.',
          details: [
            'In Phase 2, Light Blade overlaps with Empyreal Banish III spread markers, and Great Wheel overlaps with an Empyreal Banish IV stack.',
          ],
        },
        {
          id: 'princely-blow',
          name: 'Princely Blow, Esoteric Scrivening & Transcendent Union',
          tell: 'Princely Blow targets all three alliance tanks with knockback line busters; Esoteric Scrivening stuns the raid and opens Phase 2 with Shockwave into 6-hit Transcendent Union.',
          categories: ['tankbuster', 'knockback', 'raidwide', 'arena'],
          severity: 'lethal',
          summary: true,
          action:
            'In Phase 2’s three-pronged arena, each alliance tank takes a separate prong (or uses knockback immunity) for Princely Blow; healers mitigate and heal through Transcendent Union.',
          consequence: 'Unchecked knockbacks on Phase 2 throw tanks off the deadly edge; overlapping line cleaves hit allies.',
          roles: {
            tank: 'Use knockback immunity or aim your Princely Blow line down a dedicated prong separate from the other two alliance tanks.',
            healer: 'Mitigate and heal through Shockwave and all six hits of Transcendent Union (the 6th hit is heaviest).',
          },
          uncertain: 'Whether Princely Blow hits three distinct targets if fewer than three tanks are alive is unverified.',
        },
        {
          id: 'illumed-facet-and-shield-bash',
          name: 'Illumed Facet & Shield Bash (Three-Pronged Arena)',
          tell: 'Untargetable clones face across the arena to telegraph Illumed Estoc lines; Shield Bash telegraphs a center radial knockback onto the prongs.',
          categories: ['arena', 'line', 'knockback', 'adds'],
          severity: 'lethal',
          summary: true,
          action:
            'Stand clear of clone facings (six edge triangles are safe for three clones); when two clones combine with Shield Bash, position to be knocked onto the single uncovered prong or use knockback immunity.',
          consequence: 'Falling off the Phase 2 arena edge kills instantly; clone lines deal heavy damage.',
          details: [
            'Standalone Illumed Facet spawns 3 clones leaving 6 edge triangles safe.',
            'Combined Illumed Facet + Shield Bash spawns 2 clones covering two prongs, leaving one safe prong for the knockback.',
          ],
          uncertain: 'Exact clone coordinates for the 3-clone variant are not specified; the combined 2-clone + Shield Bash layout is shown.',
        },
      ],
    },
    {
      id: 'ealdnarche',
      name: "Legacy of the Zilart: Eald'narche",
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Deadly drop-off edges in both phases. Read exoplates for Cronos Sling, dodge behind Warp + Sleepga, track which plus tile swaps with the north hole during Visions of Paradise, stack inside Stellar Burst’s crystal, and navigate Ancient Triad floor hazards and orbs.',
      mechanics: [
        {
          id: 'cronos-sling-and-warp',
          name: 'Cronos Sling, Warp (Sleepga) & Gaea Stream',
          tell: 'Exoplates swirl in an oblong blob (out) or tidy cylinder (in) before gathering to one side; Warp circles mark where Eald’narche teleports for Sleepga.',
          categories: ['aoe', 'donut', 'cleave', 'debuff', 'cleanse', 'line', 'spread'],
          severity: 'high',
          summary: true,
          action:
            'Move to max melee for oblong Cronos Sling or inside the hitbox for cylindrical exoplates, then cross opposite the gathered exoplates; after Warp, move behind Eald’narche to avoid Sleepga.',
          consequence: 'Sleepga inflicts a 15-second cleansable Sleep; Cronos Sling cleaves and Gaea Stream / Omega Javelin puddles deal heavy damage.',
          roles: {
            healer: 'Esuna any player hit by Sleepga’s 15-second Sleep.',
          },
          details: [
            'Gaea Stream: dodge into the first windmill line AoE as soon as it resolves (Phase 2 spawns a second cascading set right after the first begins moving).',
            'Omega Javelin: spread markers leave crystal puddles that explode at the same size shortly after.',
          ],
        },
        {
          id: 'duplicate-and-visions',
          name: 'Duplicate & Visions of Paradise (3×3 Tile Grid)',
          tell: 'Excelsior shifts the fight to a 3×3 grid with an empty north hole; Visions of Paradise tethers one of two plus-shaped Duplicate tiles to that hole.',
          categories: ['arena', 'aoe'],
          severity: 'lethal',
          summary: true,
          action:
            'Trace the linked plus tile swapping with the empty hole before resolving, then stand on a tile clear of both the moved hole and both plus-shaped AoEs.',
          consequence: 'Stepping into the swapped hole or off the arena edge is instant death; plus AoEs deal heavy damage.',
          details: [
            'In Phase 1, Duplicate spawns 1 then 2 stationary plus-shaped glowing tiles.',
            'In Phase 2, one of two plus tiles swaps positions with the empty hole tile before both plus AoEs detonate.',
          ],
        },
        {
          id: 'stellar-burst',
          name: 'Stellar Burst',
          tell: 'Eald’narche pulls one random player inward, encases them in a crystal, and places a stack marker on them.',
          categories: ['stack', 'knockback'],
          severity: 'high',
          summary: true,
          action:
            'Gather on the crystal-imprisoned player to share the stack damage while staying clear of the north grid hole and outer drop-off.',
          consequence: 'Unshared Stellar Burst deals lethal or severe damage to the trapped player.',
          roles: {
            healer: 'Heal the trapped player and stack group on impact.',
          },
        },
        {
          id: 'ancient-triad',
          name: 'Ancient Triad (Floor Hazards, Orbs & Water/Tornadoes)',
          tell: 'Ancient Triad marks a 3-tile line (quicksand or ice), multiple circles (fire or thunder orbs), and a center proximity or draw-in AoE.',
          categories: ['arena', 'debuff', 'adds', 'line', 'donut', 'aoe'],
          severity: 'lethal',
          summary: true,
          action:
            'Never enter quicksand tiles (lethal Six Fulms Under), read fire orb flames or kite tethered thunder orbs, and move in for the center water donut or dodge roaming tornadoes.',
          consequence: 'Six Fulms Under kills if its short timer expires; ice slides risk falling into the north hole or off the edge.',
          details: [
            '3-tile line: Quicksand applies short lethal Six Fulms Under; Ice slides you forward when moving.',
            'Orbs: Fire orbs have two vertically rotating flames showing their line-AoE facing; Thunder orbs tether random players and must be kited.',
            'Center pattern: Proximity becomes a water point-blank followed by concentric donuts (step in after center blows); Draw-in spawns roaming tornadoes.',
          ],
          uncertain: 'Exact orb and tornado counts vary and are shown schematically in the representative Water + Fire Orb + Quicksand example.',
        },
      ],
    },
  ],
};

// ── Diagrams ──

const kirinArms: DiagramDef = scene({
  arena: circle,
  captions: [
    'Synchronized Strike: boss tethers arms & marks N–S lines',
    'Dodge outside initial lines; arms ready wide side lines',
    'Move into center lane as Sculpted Arms hit both sides',
  ],
  alt: 'Faithbound Kirin tethers two Sculpted Arms west and east and telegraphs two north-south lines. Players dodge to the sides while the boss lines resolve, then step into the middle lane as the arms fire wide north-south lines along the arena sides.',
  entities: [
    boss([0, 0], 0),
    add('arm-w', [-44, 0], 'Arm W'),
    add('arm-e', [44, 0], 'Arm E'),
  ],
  frames: [
    STAGING,
    [[-34, -22], [34, -22], [-34, 6], [34, 6], [-34, 22], [34, 22], [-34, -8], [34, -8]],
    [[-9, -24], [9, -24], [-9, 10], [9, 10], [-9, 26], [9, 26], [-9, -10], [9, -10]],
  ],
  effects: [
    { kind: 'tether', from: 'boss', to: 'arm-w', tone: 'danger', steps: [0, 2] },
    { kind: 'tether', from: 'boss', to: 'arm-e', tone: 'danger', steps: [0, 2] },
    { kind: 'line', from: [-18, -50], dir: 180, width: 14, length: 100, resolve: 1, steps: [0, 1] },
    { kind: 'line', from: [18, -50], dir: 180, width: 14, length: 100, resolve: 1, steps: [0, 1] },
    { kind: 'line', from: [-36, -50], dir: 180, width: 28, length: 100, resolve: 2, steps: [1, 2] },
    { kind: 'line', from: [36, -50], dir: 180, width: 28, length: 100, resolve: 2, steps: [1, 2] },
    { kind: 'arrow', from: [-32, -14], to: [-14, -14], steps: [1, 2] },
    { kind: 'arrow', from: [32, 14], to: [14, 14], steps: [1, 2] },
  ],
  keyStep: 2,
});

const crimsonRiddle: DiagramDef = scene({
  arena: circle,
  captions: [
    'Crimson Riddle: glowing tail warns of rear 180° cleave',
    'Tail cleave hits south; flames gather in mouth next',
    'Mouth cleave hits north; move behind Kirin',
  ],
  alt: 'Crimson Riddle uses untelegraphed 180-degree cleaves. When Kirin’s tail glows red, move in front; when flames gather in its mouth, move behind.',
  entities: [boss([0, 0], 0)],
  frames: [
    [[0, -14], [14, -8], [-24, 14], [24, 14], [-14, 24], [14, 24], [-28, -2], [0, 30]],
    [[0, -14], [14, -14], [-24, -14], [14, -28], [-14, -28], [0, -32], [-32, -26], [26, -14]],
    [[0, 14], [14, 14], [-24, 14], [26, 14], [-14, 28], [14, 28], [-32, 26], [0, 32]],
  ],
  effects: [
    { kind: 'circle', at: [0, 10], r: 3.5, tone: 'fire', resolve: 1, steps: [0, 1] },
    { kind: 'half', at: 'boss', dir: 180, resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: [0, -10], r: 3.5, tone: 'fire', resolve: 2, steps: [1, 2] },
    { kind: 'half', at: 'boss', dir: 0, resolve: 2, steps: [1, 2] },
    { kind: 'arrow', from: [-18, 12], to: [-18, -12], steps: [0, 1] },
    { kind: 'arrow', from: [18, -12], to: [18, 12], steps: [1, 2] },
  ],
  keyStep: 1,
});

const summonShijin: DiagramDef = scene({
  arena: circle,
  captions: [
    'Byakko (1 of 4 Shijin): outer hazard + NW Gloaming Gleam',
    'Clear NW–SE line & SE blast; Kirin drops Quake circles',
    'Step out of Quake circles inside the safe inner ring',
  ],
  alt: 'Representative Shijin example showing Duskbound Byakko: avoid the outer persistent hazard, dodge Byakko’s Gloaming Gleam line charges and endpoint point-blank blasts across the 8 panels, then step out of Kirin’s Quake circles.',
  entities: [
    boss([0, -24], 180),
    add('byakko', [[-26, -24], [22, 22], [22, 22]], 'Byakko'),
  ],
  frames: [
    [[0, -10], [16, -20], [-20, 10], [22, -6], [-8, 22], [6, 30], [-26, -4], [28, 6]],
    [[8, -18], [20, -24], [-24, 4], [24, -8], [-22, 20], [-10, 22], [-28, -8], [14, 0]],
    [[8, -18], [20, -24], [-24, 4], [10, -8], [-16, 28], [4, 24], [-28, -8], [-6, 6]],
  ],
  effects: [
    { kind: 'donut', at: [0, 0], inner: 38, outer: 52, tone: 'fire' },
    { kind: 'line', from: [-26, -24], dir: 135, width: 12, length: 68, resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: [22, 22], r: 16, resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: [24, -8], r: 8, resolve: 2, steps: [1, 2] },
    { kind: 'circle', at: [-10, 22], r: 8, resolve: 2, steps: [1, 2] },
    { kind: 'circle', at: [4, -2], r: 8, resolve: 2, steps: [1, 2] },
  ],
  keyStep: 2,
});

const deadlyHold: DiagramDef = scene({
  arena: { shape: 'square' },
  captions: [
    'Mighty Grip: floor shrinks; 4 Deadly Hold towers & 2 arms',
    'T1, Tank B, Tank C & Alxaal soak towers; party hits arms',
    'Finish both Chiseled Arms before Kirin Captivator',
  ],
  alt: 'Mighty Grip shrinks the arena to a smaller rectangle with two Chiseled Arm adds and four Deadly Hold tankbuster towers. Alxaal takes one tower and one tank from each alliance takes the other three while everyone else destroys both Chiseled Arms before Kirin Captivator wipes the raid.',
  entities: [
    boss([0, -34], 180),
    add('arm-w', [-28, 0], 'Chiseled W'),
    add('arm-e', [28, 0], 'Chiseled E'),
    add('tank-b', [[24, -20], [14, -14], [14, -14]], 'Tank B'),
    add('tank-c', [[-24, 20], [-14, 14], [-14, 14]], 'Tank C'),
    add('alxaal', [[24, 20], [14, 14], [14, 14]], 'Alxaal'),
  ],
  frames: [
    [[-10, -16], [4, -16], [-6, 16], [8, 16], [-18, 4], [-14, -6], [16, -6], [18, 6]],
    [[-14, -14], [-18, 2], [-2, 12], [12, 0], [-28, 12], [-28, -12], [28, -12], [28, 12]],
    [[-14, -14], [-18, 2], [-2, 12], [12, 0], [-28, 12], [-28, -12], [28, -12], [28, 12]],
  ],
  effects: [
    // Persistent Mighty Grip fire framing the smaller central rectangle
    { kind: 'line', from: [0, -50], dir: 180, width: 100, length: 24, tone: 'fire' },
    { kind: 'line', from: [0, 50], dir: 0, width: 100, length: 24, tone: 'fire' },
    { kind: 'line', from: [-50, 0], dir: 90, width: 100, length: 14, tone: 'fire' },
    { kind: 'line', from: [50, 0], dir: 270, width: 100, length: 14, tone: 'fire' },
    { kind: 'tower', at: [-14, -14], r: 5.5, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'tower', at: [14, -14], r: 5.5, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'tower', at: [-14, 14], r: 5.5, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'tower', at: [14, 14], r: 5.5, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 1, steps: [0, 1] },
    { kind: 'raidwide', tone: 'danger', resolve: 2, steps: [2, 2] },
  ],
  keyStep: 1,
});

const tractorBeam: DiagramDef = scene({
  arena: airshipDeck,
  captions: [
    'Tractor Beam: east airship + draw-in; move west first',
    'East half-room cleave hits; Anti-personnel spreads appear',
    'Spread apart on the deck clear of E/W drop-offs',
  ],
  alt: 'Ultima casts Tractor Beam from the east with an airship telegraphing a half-room cleave on the eastern half of the airship deck. Move to the west side (clear of the deadly east and west edges) or use knockback immunity, then spread for Anti-personnel Missile.',
  entities: [
    boss([-6, 0], 90),
    add('ultima', [45, 0], 'Ultima'),
    add('ship', [40, -28], 'Airship', [0, 1]),
  ],
  frames: [
    [[0, -14], [14, -8], [-24, 14], [24, 14], [-14, 24], [14, 24], [-28, -2], [0, 30]],
    [[-34, -22], [-20, -22], [-34, -6], [-20, -6], [-34, 26], [-34, 10], [-20, 10], [-20, 26]],
    [[-30, -34], [28, -34], [-30, 0], [28, 0], [-28, 34], [28, 34], [0, -22], [0, 22]],
  ],
  effects: [
    { kind: 'half', at: [0, 0], dir: 90, resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [0, 0], to: [24, 0], steps: [0, 0] },
    ...FULL_PARTY.map((m): Effect => ({ kind: 'marker', marker: 'spread', on: m.id, r: 8, resolve: 2, steps: [1, 2] })),
  ],
  keyStep: 1,
});

const manaScreen: DiagramDef = scene({
  arena: airshipDeck,
  captions: [
    'Mana Screen: mirror bends Energy Orb beam 90° south',
    'Step east out of the deflected Energy Ray lane',
  ],
  alt: 'Ultima places a 45-degree Mana Screen mirror in front of an Energy Orb portal, deflecting the Energy Ray line AoE 90 degrees across the deck. Read the reflection path and move to the safe side.',
  entities: [
    boss([-2, 10], 90),
    add('ultima', [45, 0], 'Ultima'),
    add('orb', [40, -26], 'Orb'),
    add('mirror', [-16, -26], 'Mirror'),
  ],
  frames: [
    [[0, -14], [14, -8], [-24, 14], [24, 14], [-14, 24], [14, 24], [-28, -2], [0, 30]],
    [[0, -12], [28, -10], [12, -10], [28, 10], [12, 10], [28, 26], [0, 18], [12, 26]],
  ],
  effects: [
    { kind: 'line', from: [40, -26], dir: 270, width: 12, length: 56, resolve: 1, steps: [0, 1] },
    { kind: 'line', from: [-16, -26], dir: 180, width: 16, length: 76, resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [-16, -6], to: [10, -6], steps: [0, 1] },
  ],
  keyStep: 1,
});

const tractorField: DiagramDef = scene({
  arena: airshipDeck,
  captions: [
    'Tractor Field: Ultima pulls east; fire creeps from back',
    'Run west dodging Multi-missiles toward the green exit',
    'Jump off the west green line before fire covers deck',
  ],
  alt: 'Tractor Field pulls the alliance east toward Ultima and briefly stuns everyone. Run west across the deck while dodging Multi-missile circles and creeping fire line AoEs, then jump off the green exit line on the west side.',
  entities: [
    boss([12, -24], 90, 5.5),
    add('ultima', [45, 0], 'Ultima'),
    add('exit', [-44, 0], 'Green Exit'),
  ],
  frames: [
    [[20, -14], [32, -14], [20, 0], [32, 0], [20, 14], [32, 14], [14, 28], [32, 28]],
    [[-10, -28], [6, -28], [-12, -12], [6, -12], [-10, 6], [6, 6], [-12, 26], [6, 26]],
    [[-38, -32], [-24, -32], [-38, -10], [-24, -10], [-38, 12], [-24, 12], [-38, 34], [-24, 34]],
  ],
  effects: [
    // Green jump line on west edge
    { kind: 'line', from: [-44, -48], dir: 180, width: 7, length: 96, tone: 'safe' },
    // Creeping fire from east
    { kind: 'line', from: [36, -50], dir: 180, width: 28, length: 100, tone: 'fire', resolve: 1, steps: [0, 1] },
    { kind: 'line', from: [16, -50], dir: 180, width: 68, length: 100, tone: 'fire', resolve: 2, steps: [1, 2] },
    // Multi-missile circles on run-back
    { kind: 'circle', at: [-26, -24], r: 8, resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: [-22, 16], r: 8, resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: [-4, 20], r: 8, resolve: 2, steps: [1, 2] },
    { kind: 'arrow', from: [10, -12], to: [-36, -12], steps: [0, 2] },
    { kind: 'arrow', from: [10, 12], to: [-36, 12], steps: [0, 2] },
  ],
  keyStep: 2,
});

const bombSpots: Vec[] = [[32,-32],[32,32],[-32,32],[-32,-32]];
const bombSafe: Vec[] = [[-24,24],[-24,-24],[24,-24],[24,24]];

const chemicalBomb: DiagramDef = scene({
  arena: airshipDeck,
  captions: [
    'Chemical Bomb: read the order of the four corner proximity markers',
    '1 detonates NE: start far away in SW',
    '2 detonates SE: rotate to the cleared NW route',
    '3 detonates SW: rotate into the cleared NE',
    '4 detonates NW: finish clear on the SE side',
  ],
  alt: 'Ultima previews four Chemical Bomb proximity hits, clockwise in this example. Start opposite the first bomb and rotate around the deck in the previewed order, away from each impending blast.',
  entities: [
    boss([0, 0], 90),
    add('ultima', [45, 0], 'Ultima'),
    ...bombSpots.map((at,i) => add('b'+(i+1),at,String(i+1),[0,i+1])),
  ],
  frames: [bombSafe[0]!, ...bombSafe].map((at) => [
    [-14,-6],[-5,-6],[5,-6],[14,-6],[-14,6],[-5,6],[5,6],[14,6],
  ].map(([x,y]) => [at[0]+x!,at[1]+y!])),
  effects: bombSpots.map((at,i): Effect => ({
    kind: 'marker', marker: 'proximity', on: 'b'+(i+1), r: Math.hypot(at[0],at[1])*0.36,
    resolve: i+1, steps:[0,i+1],
  })),
  keyStep: 3,
});

const sublimeElements: DiagramDef = scene({
  arena: circle,
  captions: [
    'Elemental Blade: note 2 imbued elements (W & SW shown)',
    'Imbued cones enlarge; stand inside non-imbued safe gaps',
  ],
  alt: 'Kam’lanaut imbues two elements (three in Phase 2) and spawns six elemental cones or six intersecting lines. Telegraphs matching the imbued elements enlarge; move into the non-imbued safe sectors and avoid the center Proving Ground puddle.',
  entities: [boss([0, 0], 0)],
  frames: [
    [[0, -14], [14, -8], [-24, 14], [24, 14], [-14, 24], [14, 24], [-28, -2], [0, 30]],
    [[8.499999999999998, -14.722431864335459], [34, -2.0818995585505003e-15], [17, -1.0409497792752501e-15], [44, -2.6942229581241772e-15], [8.499999999999998, 14.722431864335459], [16.999999999999996, 29.444863728670917], [16.999999999999996, -29.444863728670917], [21.999999999999996, 38.105117766515306]],
  ],
  effects: [
    { kind: 'puddle', at: [0, 0], r: 9, tone: 'poison' },
    // 2 enlarged cones (240° and 300°) + 4 small non-imbued cones (0°, 60°, 120°, 180°)
    { kind: 'cone', at: [0, 0], dir: 240, angle: 92, r: 50, tone: 'ice', resolve: 1, steps: [0, 1] },
    { kind: 'cone', at: [0, 0], dir: 300, angle: 92, r: 50, tone: 'fire', resolve: 1, steps: [0, 1] },
    { kind: 'cone', at: [0, 0], dir: 0, angle: 22, r: 46, tone: 'warn', resolve: 1, steps: [0, 1] },
    { kind: 'cone', at: [0, 0], dir: 60, angle: 22, r: 46, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'cone', at: [0, 0], dir: 120, angle: 22, r: 46, tone: 'ice', resolve: 1, steps: [0, 1] },
    { kind: 'cone', at: [0, 0], dir: 180, angle: 22, r: 46, tone: 'danger', resolve: 1, steps: [0, 1] },
  ],
  keyStep: 1,
});

const lightBlade: DiagramDef = scene({
  arena: circle,
  captions: [
    'Light Blade: N–S line spawns pointed Sublime Estoc swords',
    'Swords telegraph east; get behind any sword on west',
    'Sublime Estoc lines fire east; west side is safe',
  ],
  alt: 'Light Blade cuts a line through Kam’lanaut and spawns Sublime Estoc swords pointing in one direction. Stand behind any sword to dodge their late-telegraphed line AoEs.',
  entities: [
    boss([0, 0], 180),
    add('s1', [0, -30], 'Estoc', [1, 2]),
    add('s2', [0, -10], 'Estoc', [1, 2]),
    add('s3', [0, 10], 'Estoc', [1, 2]),
    add('s4', [0, 30], 'Estoc', [1, 2]),
  ],
  frames: [
    [[0, -14], [14, -8], [-24, 14], [24, 14], [-14, 24], [14, 24], [-28, -2], [0, 30]],
    [[-22, -26], [-36, -20], [-36, 12], [-22, -12], [-22, 20], [-22, 4], [-36, -4], [-36, 28]],
    [[-22, -26], [-22, -12], [-36, 12], [-36, -4], [-22, 20], [-22, 4], [-36, -20], [-36, 28]],
  ],
  effects: [
    { kind: 'line', from: [0, -50], dir: 180, width: 16, length: 100, resolve: 1, steps: [0, 1] },
    { kind: 'line', from: [0, -30], dir: 90, width: 12, length: 50, resolve: 2, steps: [1, 2] },
    { kind: 'line', from: [0, -10], dir: 90, width: 12, length: 50, resolve: 2, steps: [1, 2] },
    { kind: 'line', from: [0, 10], dir: 90, width: 12, length: 50, resolve: 2, steps: [1, 2] },
    { kind: 'line', from: [0, 30], dir: 90, width: 12, length: 50, resolve: 2, steps: [1, 2] },
  ],
  keyStep: 2,
});

const princelyBlow: DiagramDef = scene({
  arena: deadlyCircle,
  captions: [
    'Princely Blow: 3 tankbusters with knockback on P2 prongs',
    'Each tank aims a separate prong; non-tanks stay clear',
  ],
  alt: 'Princely Blow fires line AoE tankbusters with knockback at all three alliance tanks. In Phase 2’s three-pronged arena, each tank takes a separate prong (or uses knockback immunity) while non-tanks stay clear of all three lines.',
  entities: [
    boss([0, 0], 0),
    add('p-n', [0, -40], 'Prong N'),
    add('p-se', [35, 20], 'Prong SE'),
    add('p-sw', [-35, 20], 'Prong SW'),
    add('tank-b', [[18, 10], [32, 18]], 'Tank B'),
    add('tank-c', [[-18, 10], [-32, 18]], 'Tank C'),
  ],
  frames: [
    [
      [0, -20], [14, -14], [-18, -10], [18, -4],
      [-12, 24], [12, 24], [-28, -22], [0, 30],
    ],
    [
      [0, -36], [16, -16], [-18, -10], [18, -2],
      [-12, 24], [12, 24], [-18, -24], [0, 32],
    ],
  ],
  effects: [
    { kind: 'line', from: [0, 0], dir: 0, width: 12, length: 50, resolve: 1, steps: [0, 1] },
    { kind: 'line', from: [0, 0], dir: 120, width: 12, length: 50, resolve: 1, steps: [0, 1] },
    { kind: 'line', from: [0, 0], dir: 240, width: 12, length: 50, resolve: 1, steps: [0, 1] },
    { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [0, -20], to: [0, -33], steps: [0, 1] },
  ],
  keyStep: 1,
});

const illumedFacet: DiagramDef = scene({
  arena: deadlyCircle,
  captions: [
    'Illumed Facet + Shield Bash: 2 clones cover SE & SW prongs',
    'Stage just north of center clear of both clone lanes',
    'Knockback lands safely on N prong as clone lines fire',
  ],
  alt: 'Two Illumed Facet clones fire Illumed Estoc lines across Kam’lanaut’s hitbox covering two of the three Phase 2 prongs, paired with a center Shield Bash knockback. Stand north of center clear of the clone lines to be knocked onto the single safe prong, or use knockback immunity.',
  entities: [
    boss([0, 0], 0),
    add('p-n', [0, -40], 'Safe Prong N'),
    add('p-se', [35, 20], 'Prong SE'),
    add('p-sw', [-35, 20], 'Prong SW'),
    add('c1', [-34, -20], 'Clone 1'),
    add('c2', [34, -20], 'Clone 2'),
  ],
  frames: [
    [[0, -14], [14, -8], [-24, 14], [24, 14], [-14, 24], [14, 24], [-28, -2], [0, 30]],
    [[-8, -12], [8, -12], [-18, -24], [18, -24], [-4, -24], [10, -36], [-10, -36], [0, -44]],
    [[0, -14], [0, -34], [6, -44], [-12, -36], [10, -24], [12, -36], [-6, -44], [-10, -24]],
  ],
  effects: [
    { kind: 'line', from: 'c1', dir: 120, width: 16, length: 92, resolve: 2, steps: [0, 2] },
    { kind: 'line', from: 'c2', dir: 240, width: 16, length: 92, resolve: 2, steps: [0, 2] },
    { kind: 'knockback', at: [0, 0], r: 20, tone: 'warn', resolve: 2, steps: [1, 2] },
    { kind: 'arrow', from: [0, -10], to: [0, -30], steps: [1, 2] },
  ],
  keyStep: 2,
});

const cronosSling: DiagramDef = scene({
  arena: deadlySquare,
  captions: [
    'Cronos Sling: cylindrical exoplates telegraph donut AoE',
    'Stand inside hitbox; exoplates gather east next',
    'Half-room cleave hits east; cross to west half',
  ],
  alt: 'Eald’narche’s exoplates swirl in an orderly cylinder for a donut AoE (move inside the hitbox) or an oblong blob for a point-blank AoE (move to max melee), then gather to one side to telegraph a half-room cleave.',
  entities: [boss([0, 0], 0)],
  frames: [
    [[0, -14], [14, -8], [-24, 14], [24, 14], [-14, 24], [14, 24], [-28, -2], [0, 30]],
    [[12.053390109368237, 4.869885714406857], [11.966563094881723, -5.079504670360561], [-12.053390109368237, -4.8698857144068555], [5.079504670360564, 11.966563094881723], [-11.966563094881723, 5.07950467036056], [-4.869885714406856, 12.053390109368237], [-5.0795046703605715, -11.96656309488172], [4.869885714406856, -12.053390109368237]],
    [[-12, 24], [-22, -10], [-36, 0], [-22, 32], [-22, 12], [-36, 22], [-36, -20], [-22, -30]],
  ],
  effects: [
    { kind: 'donut', at: 'boss', inner: 18, outer: 60, resolve: 1, steps: [0, 1] },
    { kind: 'half', at: 'boss', dir: 90, resolve: 2, steps: [1, 2] },
    { kind: 'arrow', from: [8, 0], to: [-20, 0], steps: [1, 2] },
  ],
  keyStep: 2,
});

const visionsOfParadise: DiagramDef = scene({
  arena: deadlyGrid,
  captions: [
    'Duplicate + Visions: bottom tile tethered to north hole',
    'Tethered plus tile swaps into north; hole moves bottom',
    'Stand on west safe tiles clear of hole & both plus AoEs',
  ],
  alt: 'In Phase 2’s 3×3 grid, Duplicate places two plus-shaped AoE tiles while Visions of Paradise links one plus tile to the empty north hole. The linked tile and the hole swap places before the plus AoEs detonate; stand on a safe tile clear of both plus patterns and the moved hole.',
  entities: [
    boss([0, -40], 180, 5.5),
    add('hole', [[0, -33.3], [0, 33.3], [0, 33.3]], 'Hole', [0, 2]),
    add('plus-a', [[0, 33.3], [0, -33.3], [0, -33.3]], 'Plus A', [0, 2]),
    add('plus-b', [33.3, 33.3], 'Plus B'),
  ],
  frames: [
    [[-34, -34], [34, -34], [-34, 0], [34, 0], [-34, 34], [-14, 0], [14, 0], [-22, 14]],
    [[-40, -6], [-26, -6], [-40, 8], [-26, 38], [-40, 38], [-26, 8], [-26, 24], [-40, 24]],
    [[-40, -6], [-26, -6], [-40, 8], [-26, 38], [-40, 24], [-26, 8], [-40, 38], [-26, 24]],
  ],
  effects: [
    { kind: 'tether', from: 'hole', to: 'plus-a', tone: 'warn', steps: [0, 1] },
    // Swapped Plus A centered at [1, 0] hits [1,0], [0,0], [2,0], [1,1]
    { kind: 'cell', cell: [1, 0], resolve: 2, steps: [1, 2] },
    { kind: 'cell', cell: [0, 0], resolve: 2, steps: [1, 2] },
    { kind: 'cell', cell: [2, 0], resolve: 2, steps: [1, 2] },
    { kind: 'cell', cell: [1, 1], resolve: 2, steps: [1, 2] },
    // Stationary Plus B centered at [2, 2] hits [2,2], [1,2], [2,1]
    { kind: 'cell', cell: [2, 2], resolve: 2, steps: [0, 2] },
    { kind: 'cell', cell: [1, 2], resolve: 2, steps: [0, 2] },
    { kind: 'cell', cell: [2, 1], resolve: 2, steps: [0, 2] },
    { kind: 'arrow', from: [12, 2], to: [-24, 10], steps: [0, 1] },
  ],
  keyStep: 2,
});

const stellarBurst: DiagramDef = scene({
  arena: deadlyGrid,
  captions: [
    'Stellar Burst: one player drawn in & crystal-marked',
    'Stack on crystal target clear of north hole & edges',
  ],
  alt: 'Eald’narche pulls one player inward, encases them in a crystal, and targets them with a stack marker. The party gathers on the trapped player while avoiding the north grid hole and outer edges.',
  entities: [
    boss([0, -14], 180, 5.5),
    add('hole', [0, -33.3], 'Hole'),
    add('crystal', [0, 14], 'Crystal', [0, 1]),
  ],
  frames: [
    [[0, -2], [28, -28], [-32, 0], [32, 0], [-28, 30], [-28, -28], [-22, 16], [28, 30]],
    [[10, 2], [12, 14], [-10, 2], [10, 26], [-10, 26], [0, 14], [-12, 14], [0, 2]],
  ],
  effects: [
    { kind: 'marker', marker: 'stack', on: 'd2', r: 15, resolve: 1, steps: [0, 1] },
    { kind: 'arrow', from: [-28, 24], to: [-12, 18], steps: [0, 1] },
    { kind: 'arrow', from: [28, 24], to: [12, 18], steps: [0, 1] },
  ],
  keyStep: 1,
});

const ancientTriad: DiagramDef = scene({
  arena: deadlyGrid,
  captions: [
    'Ancient Triad: south Quicksand, Fire Orbs & center Water',
    'Avoid Quicksand & center blast; read Fire Orb lines',
    'Step into center donut clear of Fire Orbs & Quicksand',
  ],
  alt: 'Representative Ancient Triad example (Quicksand, Fire Orbs, and Water proximity/donut): stay off the south quicksand tiles (which inflict lethal Six Fulms Under), dodge the center water point-blank, and step into the center water donut clear of both Fire Orb line AoEs.',
  entities: [
    boss([0, -40], 180, 5.5),
    add('hole', [0, -33.3], 'Hole'),
    add('orb-w', [-33.3, 0], 'Fire Orb'),
    add('orb-e', [33.3, 0], 'Fire Orb'),
  ],
  frames: [
    [[-34, -34], [34, -34], [-34, -18], [34, -18], [-22, -26], [22, -26], [-26, 12], [26, 12]],
    [[-38, -38], [38, -38], [-38, -24], [38, -24], [-24, -36], [24, -36], [-24, -22], [24, -22]],
    [[5.431795604530724, -13.444165891218418], [-13.347320375060384, 5.665601363094471], [-5.665601363094483, -13.347320375060379], [13.444165891218418, 5.431795604530725], [5.665601363094475, 13.347320375060383], [-13.444165891218418, -5.431795604530723], [-5.431795604530724, 13.444165891218418], [13.347320375060384, -5.665601363094472]],
  ],
  effects: [
    // South 3-tile line becomes persistent Quicksand
    { kind: 'cell', cell: [0, 2], tone: 'warn' },
    { kind: 'cell', cell: [1, 2], tone: 'warn' },
    { kind: 'cell', cell: [2, 2], tone: 'warn' },
    // Water center point-blank (Step 1) then concentric donut (Step 2)
    { kind: 'circle', at: [0, 0], r: 22, tone: 'ice', resolve: 1, steps: [0, 1] },
    { kind: 'donut', at: [0, 0], inner: 20, outer: 55, tone: 'ice', resolve: 2, steps: [1, 2] },
    // Fire orb lines firing north along West and East columns
    { kind: 'line', from: [-33.3, 0], dir: 0, width: 16, length: 50, tone: 'fire', resolve: 2, steps: [1, 2] },
    { kind: 'line', from: [33.3, 0], dir: 0, width: 16, length: 50, tone: 'fire', resolve: 2, steps: [1, 2] },
    { kind: 'arrow', from: [-26, -24], to: [-8, -6], steps: [1, 2] },
    { kind: 'arrow', from: [26, -24], to: [8, -6], steps: [1, 2] },
  ],
  keyStep: 2,
});

export const sanDoriaTheSecondWalk = withVisuals(baseGuide, {
  'faithbound-kirin/wrought-arms-and-sequences': kirinArms,
  'faithbound-kirin/crimson-riddle': crimsonRiddle,
  'faithbound-kirin/summon-shijin': summonShijin,
  'faithbound-kirin/mighty-grip-and-deadly-hold': deadlyHold,
  'ultima-and-omega/tractor-beam-and-edges': tractorBeam,
  'ultima-and-omega/mana-screen-and-energy-orb': manaScreen,
  'ultima-and-omega/tractor-field': tractorField,
  'ultima-and-omega/antimatter-and-chemical-bomb': chemicalBomb,
  'kamlanaut/sublime-elements': sublimeElements,
  'kamlanaut/light-blade-and-great-wheel': lightBlade,
  'kamlanaut/princely-blow': princelyBlow,
  'kamlanaut/illumed-facet-and-shield-bash': illumedFacet,
  'ealdnarche/cronos-sling-and-warp': cronosSling,
  'ealdnarche/duplicate-and-visions': visionsOfParadise,
  'ealdnarche/stellar-burst': stellarBurst,
  'ealdnarche/ancient-triad': ancientTriad,
});
