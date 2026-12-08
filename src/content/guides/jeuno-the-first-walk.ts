import { FULL_PARTY, players, ring } from '../../diagram/templates';
import type { ArenaDef, BossEntity, DiagramDef, Effect, Entity, Vec } from '../../diagram/types';
import { jeunoTheFirstWalkMoveset as inventory } from '../movesets/jeuno-the-first-walk';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const ALLIANCE = 'One 8-player party of the 24-player alliance shown';

const circle: ArenaDef = { shape: 'circle' };
const deadlySquare: ArenaDef = { shape: 'square', edge: 'deadly' };
const square: ArenaDef = { shape: 'square' };

/** Spacious default staging: T1 north of boss, remaining 7 spread cleanly in south arc (>= 11 units apart). */
const STAGING: Vec[] = [
  [0, -16],   // T1
  [18, -10],  // T2
  [-24, 10],  // H1
  [24, 10],   // H2
  [-32, 24],  // D1
  [-12, 26],  // D2
  [12, 26],   // D3
  [32, 24],   // D4
];

const boss = (pos: Vec | Vec[] = [0, 0], facing?: number | number[], size?: number): BossEntity => ({
  kind: 'boss',
  id: 'boss',
  pos,
  facing,
  ...(size ? { size } : {}),
});

const add = (id: string, pos: Vec | Vec[], label: string, steps?: [number, number]): Entity => ({
  kind: 'add',
  id,
  pos,
  label,
  steps,
  size: 3.4,
});

function scene(opts: {
  captions: string[];
  alt: string;
  frames: Vec[][];
  effects: Effect[];
  entities?: Entity[];
  arena?: ArenaDef;
  keyStep?: number;
}): DiagramDef {
  return {
    arena: opts.arena ?? circle,
    steps: opts.captions.map((caption, i) => ({
      caption,
      duration: opts.captions.length === 1 ? undefined : i === 0 ? 1900 : 2300,
    })),
    entities: [
      ...(opts.entities ?? [boss()]),
      ...players(
        FULL_PARTY,
        Object.fromEntries(FULL_PARTY.map(({ id }, i) => [id, opts.frames.map((frame) => frame[i]!)])),
      ),
    ],
    effects: opts.effects,
    alt: opts.alt,
    ...(opts.captions.length > 1 ? { keyStep: opts.keyStep ?? opts.captions.length - 1 } : {}),
    note: ALLIANCE,
  };
}

const guide: Guide = {
  dutyId: inventory.dutyId,
  difficulty: 'normal',
  sources: inventory.sources,
  validation: {
    status: 'approved', reviewedBy: 'Ranniery',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: inventory.researchedOn,
    notes:
      'Partial Summary Normal guide authored from Community Wiki (oldid 1570411), Icy Veins Normal guide, and Lodestone duty metadata after Astri\'s independent pre-card moveset audit. No Detailed phase timelines authored yet; no in-game observation, video review, or combat-log capture. Lower-priority casts, loops, and undocumented transit trash remain recorded as gaps in src/content/movesets/jeuno-the-first-walk.ts.',
  },
  encounters: [
    {
      id: 'despot',
      name: "Despot (Ru'Aun Gardens Transit)",
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Miniboss pull before The Ark Angels. After Scrapline Storm draws the alliance in, step out for the late-telegraphed point-blank AoE, then move right back in for the late-telegraphed donut AoE.',
      mechanics: [
        {
          id: 'scrapline-storm',
          name: 'Scrapline Storm (Draw-in, Out, In)',
          tell: 'Despot telegraphs a draw-in, then triggers a late-telegraphed point-blank AoE followed immediately by a late-telegraphed donut AoE.',
          categories: ['aoe', 'donut'],
          severity: 'high',
          summary: true,
          action:
            'After Scrapline Storm pulls everyone in, run outside melee range for the point-blank blast, then step back under Despot for the donut.',
          consequence: 'Getting clipped by the point-blank or outer donut blast deals avoidable AoE damage.',
          roles: {
            tank: 'Hold Despot away from cramped walls so all alliances have room to step out and back in.',
            healer: 'Heal anyone clipped during the quick out-then-in sequence.',
          },
          details: [
            'Both follow-up AoEs have late ground telegraphs—start moving outward as soon as the draw-in resolves.',
            "Ordinary transit trash in Lower Jeuno, The Boyahda Tree, and Ru'Aun Gardens has no special mechanics documented beyond routine pulls.",
          ],
        },
      ],
    },
    {
      id: 'prishe-of-the-distant-chains',
      name: 'Prishe of the Distant Chains',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Open-edged arena where falling off kills. Count Prishe\'s 1–3 fist glows ("Wait for it...") for Knuckle Sandwich ring sizes and Auroral Uppercut knockback distances, spread Holy circles to prevent lethal overlaps, and stack all three alliance tanks on Nullifying Dropkick.',
      mechanics: [
        {
          id: 'knuckle-sandwich',
          name: 'Knuckle Sandwich',
          tell: 'Prishe tethers a floor point with three concentric colored rings (yellow, orange, purple), glows blue, and voices "Wait for it..." 1–3 times.',
          categories: ['aoe', 'donut'],
          severity: 'high',
          summary: true,
          action:
            'Count 1–3 glows ("Wait for it...") to match the yellow, orange, or purple ring, wait outside it for the circle blast, then step inside for the untelegraphed donut.',
          consequence: 'Standing inside the charged circle or staying outside for the untelegraphed follow-up donut deals heavy avoidable damage.',
          details: [
            '1 glow = inner yellow ring; 2 glows = middle orange ring; 3 glows = outer purple ring.',
            'Later in the fight, Banishga IV luminous orbs overlap Knuckle Sandwich; track the orb cascade order alongside the charge count.',
          ],
        },
        {
          id: 'nullifying-dropkick',
          name: 'Nullifying Dropkick',
          tell: 'Tankbuster stack marker appears on the main tank.',
          categories: ['tankbuster', 'stack'],
          severity: 'high',
          summary: true,
          action:
            'All three alliance tanks stack on the main tank to share the physical hit while non-tanks stay behind Prishe.',
          consequence: 'Failing to stack forces the main tank to absorb heavy unshared physical tankbuster damage.',
          roles: {
            tank: 'Stack directly on the main tank with mitigation whether you are main-tanking or off-tanking from another party.',
            healer: 'Shield and top off the stacked tanks through the impact.',
          },
          details: [
            'Each 8-player alliance party fields one tank in Duty Finder; all three alliances\' tanks share the marker.',
          ],
        },
        {
          id: 'holy',
          name: 'Holy',
          tell: 'Spread markers appear on random players across the alliance.',
          categories: ['spread', 'debuff'],
          severity: 'lethal',
          summary: true,
          action: 'Spread apart immediately so no two Holy circles overlap.',
          consequence: 'Holy inflicts Light Resistance Down, making any overlapping spread hit lethal.',
          roles: {
            healer: 'Stabilize spread targets quickly if players take damage close to other AoEs.',
            dps: 'Clear out of melee congestion as soon as spread markers appear.',
          },
        },
        {
          id: 'auroral-uppercut',
          name: 'Crystalline Thorns & Auroral Uppercut',
          tell: 'Floor spikes leave only the center squares and two opposite L-shaped corners safe; Prishe charges 1–3 times and shows three personal knockback trajectories.',
          categories: ['knockback', 'arena', 'debuff'],
          severity: 'lethal',
          summary: true,
          action:
            'Match Prishe\'s 1–3 fist glows ("Wait for it...") to your trajectory arcs and aim to land in the center (1 charge) or an L-shaped corner (2–3 charges)—not on spikes or off the edge.',
          consequence:
            'Being knocked off the open platform kills instantly; landing on Crystalline Thorns inflicts Stun (5s) and Sustained Damage, and the knockback adds Vulnerability Up.',
          details: [
            'You only see your own three colored trajectory lines.',
            'Later repeats combine Crystalline Thorns and Auroral Uppercut with three Banish Storm staves whose traveling AoEs stay active during the windup.',
          ],
        },
      ],
    },
    {
      id: 'fafnir-the-forgotten',
      name: 'Fafnir the Forgotten',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Read Fafnir\'s glowing body parts during Offensive Posture, burn Darter adds before Venom enrages, navigate cascading donuts and moving whirlwinds during Tempestuous Winds, and check head vs. wings for Absolute or Winged Terror.',
      mechanics: [
        {
          id: 'offensive-posture',
          name: 'Offensive Posture (Tail / Mouth / Claws)',
          tell: 'Tail glow = 270° rear/flank cleave (Spike Flail); mouth glow = donut + lava ring (Dragon Breath); claw glow = point-blank AoE (Touchdown).',
          categories: ['cleave', 'donut', 'aoe', 'arena', 'debuff'],
          severity: 'high',
          summary: true,
          action:
            'Move directly in front of Fafnir on tail glow, inside Fafnir on mouth glow, and outside on claw glow—exiting where the lava ring begins dissipating if Touchdown follows Dragon Breath.',
          consequence:
            'Spike Flail inflicts Sustained Damage (8s), Dragon Breath inflicts Burns and leaves lava, and Touchdown inflicts cleansable Concussion (10s).',
          roles: {
            tank: 'Hold Fafnir near center and expect Spike Flail to require standing cleanly in front; pull clear of lava if needed.',
            healer: 'Cleanse Concussion (10s) with Esuna if anyone gets clipped by Touchdown, and heal Burns/Sustained Damage.',
          },
          details: [
            'Warning messages appear only the first time each animation occurs; later Offensive Posture casts pick animations randomly.',
            'Dragon Breath\'s temporary lava ring begins dissipating from the exact point where Fafnir started the breath.',
          ],
        },
        {
          id: 'darter-adds',
          name: 'Darter Adds',
          tell: '"Darters gather in the aery." as multiple Darter adds spawn.',
          categories: ['adds', 'cleave', 'debuff'],
          severity: 'high',
          summary: true,
          action: 'Tanks pick up the Darters and face them away while DPS burn them down before they enrage with Venom.',
          consequence:
            'If Darters stay alive too long, they continuously cast untelegraphed Venom frontal cleaves dealing massive damage and inflicting Toxicosis.',
          roles: {
            tank: 'Pick up spawning Darters across the alliances and face them away from the raid.',
            dps: 'Switch to Darters immediately; a second wave also spawns later after Absolute or Winged Terror.',
          },
          details: [
            'Initially Darters only use minor Pestilent Sphere hits on random players before their Venom enrage kicks in.',
          ],
        },
        {
          id: 'tempestuous-winds',
          name: 'Tempestuous Winds (Cascading Donuts & Whirlwinds)',
          tell: 'Fafnir jumps to the edge ("Tempestuous winds begin blowing..."), spawns a purple circle or donut with arrows, and sends moving whirlwinds across the arena.',
          categories: ['donut', 'aoe', 'spread', 'adds', 'debuff'],
          severity: 'high',
          summary: true,
          action:
            'Dodge in or out through the cascading purple donut rings while avoiding moving whirlwinds, four random Horrid Roar circles, and three large spread markers.',
          consequence:
            'Touching whirlwinds inflicts Windburn, Horrid Roar inflicts Hysteria (3s), and stacked spreads deal heavy damage.',
          roles: {
            healer: 'Heal spread targets and recover players afflicted by Windburn or Horrid Roar.',
            dps: 'Fafnir gains Directional Disregard at the edge, so keep attacking from any angle while dodging.',
          },
          details: [
            'Purple circle with arrows = rings cascade outward; purple donut with arrows = rings cascade inward.',
            'The phase ends when the whirlwinds dissipate and Fafnir returns to the center.',
          ],
        },
        {
          id: 'absolute-and-winged-terror',
          name: 'Absolute Terror / Winged Terror',
          tell: 'Fafnir flies to one edge: glowing purple head = center frontal line (Absolute Terror); glowing purple wings = two side lines (Winged Terror).',
          categories: ['line'],
          severity: 'high',
          summary: true,
          action:
            'Move to Fafnir\'s sides when its head glows purple (Absolute Terror), or stand straight in front of Fafnir when its wings glow purple (Winged Terror).',
          consequence: 'Both attacks fire wide late-telegraphed line AoEs down the arena.',
          details: [
            'Followed afterward by another Darter wave, Dark Matter Blast, and Horrid Roar.',
          ],
        },
      ],
    },
    {
      id: 'the-ark-angels',
      name: 'The Ark Angels',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Five co-bosses with shared HP balancing. Match your Hero buff color during The Decisive Battle, separate the three alliance Dragonfall stacks, kite Utsusemi clones away from Mighty Strikes, and prioritize Ark Shield plus interrupts for Mijin Gakure and Critical Reaver.',
      mechanics: [
        {
          id: 'the-decisive-battle',
          name: 'The Decisive Battle & Co-Boss Phases',
          tell: 'At pull, MR, GK, and TT each tether one alliance with Epic, Fated, or Vaunted Hero matching one boss\'s Villain color.',
          categories: ['tether', 'debuff', 'adds'],
          severity: 'high',
          summary: true,
          action:
            'Attack only the Ark Angel matching your Hero buff color in Phase 1; once HM and EV enter, color locks end and alliances can cleave all active bosses grouped center.',
          consequence:
            'Attacking a mismatched boss during The Decisive Battle deals zero damage; large HP disparities trigger health transfers from higher-HP bosses.',
          roles: {
            tank: 'Keep active Ark Angels grouped near the center—unlike many multi-boss fights, they do not need to be separated.',
            dps: 'Verify your Hero tether color in Phase 1, then cleave all five bosses once MR, TT, and GK return.',
          },
          details: [
            'You only see your own alliance\'s tether; each boss wears an overhead colored Villain icon.',
            'When MR, GK, and TT vanish, HM and EV appear and color restrictions disappear for the rest of the fight.',
            'Later, MR, TT, and GK return sequentially until all five Ark Angels are active simultaneously.',
          ],
        },
        {
          id: 'dragonfall',
          name: 'Dragonfall',
          tell: 'Ark Angel GK tethers one healer from each of the three alliances with stack markers.',
          categories: ['stack', 'tether', 'debuff'],
          severity: 'lethal',
          summary: true,
          action: 'Keep the three alliance groups separated and stack only with your own alliance\'s tethered healer.',
          consequence: 'Dragonfall inflicts Piercing Resistance Down, making any overlap between two alliance stacks lethal.',
          roles: {
            healer: 'If tethered, take your stack away from the other two alliances\' healers and heal the split physical hit.',
            dps: 'Stack tightly on your own alliance\'s healer only; keep clear of other alliances\' stacks.',
          },
        },
        {
          id: 'utsusemi',
          name: 'Utsusemi & Mighty Strikes',
          tell: 'Ark Angel HM summons four clones tethered to random players with running markers while casting Mighty Strikes.',
          categories: ['adds', 'tether'],
          severity: 'lethal',
          summary: true,
          action: 'If a clone tethers you, keep running away so it never catches you while Mighty Strikes is active.',
          consequence: 'Mighty Strikes forces clones\' melee hits to critically strike, dealing massive, likely fatal damage on contact.',
          roles: {
            dps: 'Kite tethered clones along open edges without clipping into stacked groups.',
            healer: 'Watch for Cross Reaver line AoEs overlapping movement and stabilize anyone grazed.',
          },
        },
        {
          id: 'mijin-gakure-and-interrupts',
          name: 'Ark Shield, Mijin Gakure & Interrupts',
          tell: 'EV becomes untargetable behind Ark Shield ("Ark Angel HM is preparing a powerful jutsu..."); TT also incants Meteor, and HM casts Critical Reaver at critical HP.',
          categories: ['adds', 'enrage'],
          severity: 'lethal',
          summary: true,
          action:
            'Destroy Ark Shield immediately so HM can be interrupted during Mijin Gakure; also interrupt TT\'s Meteor and HM\'s cast version of Critical Reaver.',
          consequence:
            'Uninterrupted Mijin Gakure or the low-HP cast version of Critical Reaver wipes the raid; un-interrupted Meteor deals heavy raidwide damage.',
          roles: {
            tank: 'Hold Interject ready for Mijin Gakure (once Ark Shield breaks), TT\'s Meteor, and HM\'s low-HP Critical Reaver.',
            healer: 'Heal through the instant 4-hit Critical Reaver when HM hits critical HP before the interruptible wipe cast starts.',
            dps: 'Hard-swap onto Ark Shield immediately; ranged physical DPS can also interrupt with Head Graze.',
          },
          details: [
            'At critical HP, HM jumps center, casts Mighty Strikes, deals an instant 4-hit Critical Reaver, and then starts the interruptible raid-wipe cast.',
          ],
        },
      ],
    },
    {
      id: 'shadow-lord',
      name: 'Shadow Lord',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Final boss with Phase 2 Nightfall upgrade. Read sweeping Giga Slash cleaves and hand-orb Implosions (and Lordly Shadow clone echoes in Phase 2), follow inward/outward spikes on the four-platform Cthonic Fury arena, angle Dark Nebula knockbacks, and mitigate Tera Slash.',
      mechanics: [
        {
          id: 'giga-slash-and-implosion',
          name: 'Giga Slash & Implosion (Boss + Clones)',
          tell: '"The Shadow Lord readies his blade..." (2–3 sweeping cleaves) or "...concentrates energy in the palms of his hands..." (one enlarged orb); Phase 2 Shadow Spawn summons clones.',
          categories: ['cleave', 'adds'],
          severity: 'high',
          summary: true,
          action:
            'Move opposite each Giga Slash cleave and toward the smaller orb side for Implosion; in Phase 2, track Lordly Shadow clones echoing both attacks.',
          consequence: 'Getting caught in late-telegraphed cleaves or half-room Implosion hits inflicts heavy avoidable damage.',
          roles: {
            tank: 'Keep Shadow Lord steady; Nightfall grants him Directional Disregard in Phase 2 so melee can strike from any side.',
            dps: 'Count all 3 Giga Slash: Nightfall swings plus the clone\'s 2 follow-ups (5 cleaves total), and dodge both Implosions in sequence.',
          },
          details: [
            'Phase 1 Giga Slash cleaves ~225° on one side, then 270° leaving the opposite side safe.',
            'Phase 2 Giga Slash: Nightfall adds a third N/S cleave after E/W, and Shadow Spawn clones also echo Implosion immediately after the boss.',
          ],
        },
        {
          id: 'cthonic-fury-and-burning-moat',
          name: 'Cthonic Fury & Dark Sigils (Burning Moat)',
          tell: 'Cthonic Fury splits the floor into four corner platforms linked by walkways; "Hatred spills forth..." spawns inward- or outward-pointing orange spikes.',
          categories: ['arena', 'aoe', 'donut', 'spread'],
          severity: 'high',
          summary: true,
          action:
            'Stay on the four platforms or walkways and read spike orientation: circular inward = walkways safe; circular outward = platforms safe; square inward = outside; square outward = inside.',
          consequence: 'Standing in the surrounding void or inside the spiked detonation area deals heavy damage.',
          details: [
            'Early Phase 1 demonstrates each shape twice to show both inward and outward tells, then combines circle and square spikes together.',
            'Phase 2 Cthonic Fury adds spread markers on multiple random players during the sigils.',
          ],
        },
        {
          id: 'dark-nebula',
          name: 'Dark Nebula',
          tell: 'Purple knockback lines appear along platform edges (one line in Phase 1; four sequential side lines in Phase 2).',
          categories: ['knockback', 'arena', 'cleave'],
          severity: 'high',
          summary: true,
          action:
            'Stand by the purple line to be knocked safely across to the opposite platform (or use knockback immunity); in Phase 2, ride four sequential pushes clockwise or counterclockwise and dodge Giga Slash: Nightfall on the fourth platform.',
          consequence: 'Bad knockback angles push you into the dangerous floor surrounding the platforms.',
          roles: {
            tank: 'Use Arm\'s Length / Surecast if staying put, or follow the four-platform knockback rotation in Phase 2.',
          },
        },
        {
          id: 'tera-slash',
          name: 'Tera Slash & Doom Arc',
          tell: '15s / 10s / 5s countdown messages precede Tera Slash after Nightfall; later in Phase 2, Doom Arc casts a long raidwide that stacks Damage Up.',
          categories: ['raidwide', 'debuff'],
          severity: 'lethal',
          summary: true,
          action:
            'Layer party mitigation and shields for the Tera Slash countdown; heal Doom Arc\'s 15s Bleeding and defeat Shadow Lord before Damage Up stacks overwhelm healing.',
          consequence:
            'Unmitigated Tera Slash can one-shot lower item level players; Doom Arc inflicts heavy raidwide damage, 15s Bleeding, and a Damage Up stack on the boss.',
          roles: {
            tank: 'Commit Reprisal and party barriers for Tera Slash and repeated Doom Arc casts.',
            healer: 'Pre-shield Tera Slash and keep AoE HoTs/heals rolling through Doom Arc\'s 15-second Bleeding.',
            dps: 'Use Feint, Addle, and ranged mitigation on Tera Slash, and burn hard during the Phase 2 loop.',
          },
        },
      ],
    },
  ],
};

const visuals: Record<string, DiagramDef> = {
  // ── 0. Despot (Transit Miniboss) ──
  'despot/scrapline-storm': scene({
    captions: [
      'Scrapline Storm: draw-in pulls party under Despot',
      'Run out past melee range for point-blank AoE',
      'Step back inside under Despot for the donut AoE',
    ],
    alt: 'Despot casts Scrapline Storm to draw the party in, then immediately fires a late-telegraphed point-blank AoE followed by a late-telegraphed donut AoE. Move out after the pull, then step back under Despot.',
    entities: [boss([0, 0], 0, 6)],
    frames: [
      [
        [0, -28], [20, -20], [-20, -20], [28, 0],
        [-28, 0], [-20, 20], [20, 20], [0, 28],
      ],
      [
        [0, -32], [24, -24], [-24, -24], [34, 0],
        [-34, 0], [-24, 24], [24, 24], [0, 32],
      ],
      [
        [0, -11], [12, -12], [-12, -12], [11, 0],
        [-11, 0], [-12, 12], [12, 12], [0, 11],
      ],
    ],
    effects: [
      { kind: 'arrow', from: [0, -26], to: [0, -13], steps: [0, 0] },
      { kind: 'arrow', from: [-24, 0], to: [-12, 0], steps: [0, 0] },
      { kind: 'arrow', from: [24, 0], to: [12, 0], steps: [0, 0] },
      { kind: 'circle', at: 'boss', r: 21, resolve: 1, steps: [0, 1] },
      { kind: 'donut', at: 'boss', inner: 21, outer: 48, resolve: 2, steps: [1, 2] },
    ],
    keyStep: 1,
  }),

  // ── 1. Prishe of the Distant Chains ──
  'prishe-of-the-distant-chains/knuckle-sandwich': scene({
    arena: deadlySquare,
    captions: [
      'Knuckle Sandwich (2 glows example): 3 rings show sizes',
      'Wait just outside ring 2 as the circle AoE hits',
      'Step inside at once for the untelegraphed donut',
    ],
    alt: 'Prishe tethers a floor point with three concentric colored rings and glows 1 to 3 times. Wait just outside the matching ring for the circle AoE, then step inside immediately for the untelegraphed follow-up donut.',
    entities: [boss([0, -34], 180), add('impact', [0, 0], '')],
    frames: [
      [[0, -16], [18, -10], [-24, 10], [24, 10], [-32, 24], [-12, 26], [12, 26], [32, 24]],
      [[-12.50339611165679, -29.456155310478078], [11.987410989309184, -29.669883346137198], [-29.669883346137198, -11.987410989309183], [29.45615531047809, -12.503396111656766], [-29.45615531047809, 12.503396111656762], [-11.987410989309184, 29.669883346137198], [12.503396111656773, 29.456155310478085], [29.669883346137198, 11.987410989309186]],
      [[0, -10], [11, -11], [-11, -11], [12, 0], [-12, 0], [-11, 11], [11, 11], [0, 10]],
    ],
    effects: [
      { kind: 'tether', from: 'boss', to: 'impact', tone: 'warn', steps: [0, 1] },
      { kind: 'circle', at: [0, 0], r: 12, tone: 'warn', steps: [0, 0] },
      { kind: 'circle', at: [0, 0], r: 22, tone: 'danger', resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [0, 0], r: 32, tone: 'poison', steps: [0, 0] },
      { kind: 'donut', at: [0, 0], inner: 23, outer: 49, tone: 'danger', resolve: 2, steps: [1, 2] },
    ],
    keyStep: 1,
  }),

  'prishe-of-the-distant-chains/nullifying-dropkick': scene({
    arena: deadlySquare,
    captions: [
      'Nullifying Dropkick: tankbuster stack on main tank',
      'All 3 alliance tanks stack north; non-tanks stay back',
    ],
    alt: 'Nullifying Dropkick targets the main tank with a shared tankbuster. All three alliance tanks (one per party; Tank B and Tank C shown as neutral markers) stack in front while everyone else stays behind Prishe.',
    entities: [
      boss([0, 0], 0),
      add('tank-b', [[-26, -16], [-9, -17]], 'Tank B'),
      add('tank-c', [[26, -16], [9, -17]], 'Tank C'),
    ],
    frames: [
      STAGING,
      [
        [0, -16],   // T1 main tank stacked north
        [0, 16],    // T2 slot stays clear south
        [-22, 14],  // H1
        [22, 14],   // H2
        [-34, 24],  // D1
        [-14, 28],  // D2
        [14, 28],   // D3
        [34, 24],   // D4
      ],
    ],
    effects: [
      { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 1, steps: [0, 1] },
      { kind: 'marker', marker: 'stack', on: 't1', r: 14, resolve: 1, steps: [0, 1] },
      { kind: 'arrow', from: [-24, -16], to: [-11, -18], steps: [0, 1] },
      { kind: 'arrow', from: [24, -16], to: [11, -18], steps: [0, 1] },
    ],
    keyStep: 1,
  }),

  'prishe-of-the-distant-chains/holy': scene({
    arena: deadlySquare,
    captions: [
      'Holy: spread markers with lethal Light Resistance Down',
      'Separate wide so no spread circles overlap',
    ],
    alt: 'Holy places spread AoE markers on random players across the alliance and inflicts Light Resistance Down, making overlaps lethal. Spread around the arena with ample space.',
    entities: [boss([0, 0], 0)],
    frames: [
      [[0, -16], [18, -10], [-24, 10], [24, 10], [-32, 24], [-12, 26], [12, 26], [32, 24]],
      [[0, -36], [25.45584412271571, -25.455844122715714], [36, -2.204364238465236e-15], [-25.455844122715718, -25.455844122715703], [-36, 6.613092715395707e-15], [-25.45584412271571, 25.455844122715718], [4.408728476930472e-15, 36], [25.455844122715714, 25.45584412271571]],
    ],
    effects: [
      ...(['t1', 'h1', 'd1', 'd3'] as const).map(
        (id): Effect => ({ kind: 'marker', marker: 'spread', on: id, r: 9, resolve: 1 }),
      ),
    ],
    keyStep: 1,
  }),

  'prishe-of-the-distant-chains/auroral-uppercut': scene({
    arena: { shape: 'square', edge: 'deadly' },
    captions: [
      'Crystalline Thorns: two L-shaped corners and the center are clear',
      'Two flashes shown: aim your own second trajectory at a clear corner',
      'Auroral Uppercut knocks players into clear corners',
    ],
    alt: 'Crystalline Thorns leaves spikes across most of the floor except the center and two opposite L-shaped corners. Read the number of glows and use the matching personal trajectory. Aim to land on a clear tile without falling off; this schematic shows the two-flash corner example.',
    entities: [boss([0, 0], 0)],
    frames: [
      [[14.6, -22.0], [20.7, -24.4], [25.6, -18.3], [22.0, -12.8], [-14.6, 22.0], [-20.7, 24.4], [-25.6, 18.3], [-22.0, 12.8]],
      [[14.6, -22.0], [20.7, -24.4], [25.6, -18.3], [22.0, -12.8], [-14.6, 22.0], [-20.7, 24.4], [-25.6, 18.3], [-22.0, 12.8]],
      [[24, -36], [34, -40], [42, -30], [36, -21], [-24, 36], [-34, 40], [-42, 30], [-36, 21]],
    ],
    effects: [
      { kind: 'circle', at: [0, 0], r: 10, tone: 'safe', steps: [0, 2] },
      { kind: 'circle', at: [25, -25], r: 16, tone: 'safe', steps: [0, 2] },
      { kind: 'circle', at: [-25, 25], r: 16, tone: 'safe', steps: [0, 2] },
      { kind: 'puddle', at: [-25, -25], r: 14, tone: 'danger', steps: [0, 2] },
      { kind: 'puddle', at: [25, 25], r: 14, tone: 'danger', steps: [0, 2] },
      { kind: 'knockback', at: 'boss', r: 22, tone: 'warn', resolve: 2, steps: [1, 2] },
      { kind: 'arrow', from: [12, -12], to: [25, -25], steps: [1, 2] },
      { kind: 'arrow', from: [-12, 12], to: [-25, 25], steps: [1, 2] },
    ],
    keyStep: 2,
  }),

  // ── 2. Fafnir the Forgotten ──
  'fafnir-the-forgotten/offensive-posture': scene({
    captions: [
      'Tail glows (Spike Flail): move directly in front',
      'Front 90° is safe; Dragon Breath / Touchdown next',
      'If Touchdown follows Breath, exit via breath start',
    ],
    alt: 'Offensive Posture depends on Fafnir\'s glowing body part: move in front for Spike Flail (270-degree tail cleave), inside for Dragon Breath (donut leaving lava), and out for Touchdown (exiting through where the lava ring begins dissipating).',
    entities: [boss([0, 0], 0)],
    frames: [
      [[0, -16], [18, -10], [-24, 10], [24, 10], [-32, 24], [-12, 26], [12, 26], [32, 24]],
      [[-8, -38], [8, -38], [12, -26], [0, -18], [-22, -37], [-12, -26], [0, -44], [22, -37]],
      [[7, -42], [0, -28], [16, -22], [-7, -42], [-22, -39], [-12, -31], [22, -39], [12, -31]],
    ],
    effects: [
      { kind: 'cone', at: 'boss', dir: 180, angle: 270, r: 50, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: 'boss', r: 19, tone: 'danger', resolve: 2, steps: [2, 2] },
      { kind: 'puddle', at: [34, 0], r: 14, tone: 'fire', steps: [1, 2] },
      { kind: 'puddle', at: [0, 34], r: 14, tone: 'fire', steps: [1, 2] },
      { kind: 'puddle', at: [-34, 0], r: 14, tone: 'fire', steps: [1, 2] },
      { kind: 'circle', at: [0, -34], r: 13, tone: 'safe', steps: [1, 2] },
    ],
    keyStep: 1,
  }),

  'fafnir-the-forgotten/darter-adds': scene({
    captions: [
      'Darter adds spawn: alliance tanks pick them up',
      'Turn Darters away and burn fast before Venom enrage',
    ],
    alt: 'Multiple Darter adds spawn across the arena. Alliance tanks pick them up and face them outward (Tank B shown as neutral marker) while DPS defeat them before they enrage with Venom frontal cleaves.',
    entities: [
      boss([0, -28], 0),
      add('darter-1', [-22, 8], 'Darter'),
      add('darter-2', [22, 8], 'Darter'),
      add('tank-b', [36, 8], 'Tank B'),
    ],
    frames: [
      [[0, -16], [18, -10], [-24, 10], [24, 10], [-32, 24], [-12, 26], [12, 26], [32, 24]],
      [[-36, -14], [0, -14], [-12, -2], [12, -2], [-10, 12], [-14, 24], [14, 24], [10, 12]],
    ],
    effects: [
      { kind: 'cone', at: 'darter-1', dir: 270, angle: 70, r: 22, tone: 'poison', resolve: 1, steps: [0, 1] },
      { kind: 'cone', at: 'darter-2', dir: 90, angle: 70, r: 22, tone: 'poison', resolve: 1, steps: [0, 1] },
      { kind: 'arrow', from: [0, -16], to: [-34, 8], steps: [0, 1] },
    ],
    keyStep: 1,
  }),

  'fafnir-the-forgotten/tempestuous-winds': scene({
    captions: [
      'Fafnir jumps north; center ring & whirlwinds spawn',
      'First donut hits; dodge outer blast, whirlwinds & roar',
      'Clear outer donut & spread markers apart',
    ],
    alt: 'During Tempestuous Winds, Fafnir jumps to the edge with Directional Disregard while concentric purple donuts cascade inward or outward alongside moving whirlwinds, four Horrid Roar circles, and three large spread markers.',
    entities: [
      boss([0, -40], 180),
      add('ww1', [-26, -18], 'Wind'),
      add('ww2', [26, -12], 'Wind'),
    ],
    frames: [
      [[0, -16], [18, -10], [-24, 10], [24, 10], [-32, 24], [-12, 26], [12, 26], [32, 24]],
      [[-14, 18], [38, 12], [-24, 28], [24, 28], [-38, 12], [0, 32], [14, 18], [-18, -28]],
      [[-10, -2], [10, -2], [-38, 12], [38, 12], [0, 10], [-10, 38], [10, 38], [26, 28]],
    ],
    effects: [
      { kind: 'circle', at: [0, 0], r: 12, tone: 'poison', resolve: 1, steps: [0, 1] },
      { kind: 'donut', at: [0, 0], inner: 17, outer: 30, tone: 'poison', resolve: 2, steps: [1, 2] },
      { kind: 'circle', at: 'ww1', r: 7, tone: 'warn', resolve: 2, steps: [0, 2] },
      { kind: 'circle', at: 'ww2', r: 7, tone: 'warn', resolve: 2, steps: [0, 2] },
      { kind: 'circle', at: [18, 8], r: 7, tone: 'fire', resolve: 2, steps: [1, 2] },
      { kind: 'marker', marker: 'spread', on: 'h1', r: 7, resolve: 2, steps: [1, 2] },
      { kind: 'marker', marker: 'spread', on: 'h2', r: 7, resolve: 2, steps: [1, 2] },
      { kind: 'marker', marker: 'spread', on: 'd4', r: 7, resolve: 2, steps: [1, 2] },
    ],
    keyStep: 2,
  }),

  'fafnir-the-forgotten/absolute-and-winged-terror': scene({
    captions: [
      'Fafnir flies north: purple head = center; wings = sides',
      'Absolute Terror (head glow): dodge to either side',
      'Winged Terror (wing glow): stand in the center lane',
    ],
    alt: 'Fafnir flies to one edge and glows purple on its head (Absolute Terror center line) or wings (Winged Terror two side lines). Step to the sides for head glow or straight in front for wing glow.',
    entities: [boss([0, -40], 180)],
    frames: [
      [[0, -16], [18, -10], [-24, 10], [24, 10], [-32, 24], [-12, 26], [12, 26], [32, 24]],
      [[-22, -24], [22, -24], [-34, -8], [34, -8], [-32, 26], [-24, 12], [24, 12], [32, 26]],
      [[-6, -20], [6, -20], [-6, -4], [6, -4], [-6, 12], [6, 12], [-6, 28], [6, 28]],
    ],
    effects: [
      { kind: 'line', from: [0, -40], dir: 180, width: 26, length: 90, tone: 'poison', resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [-28, -40], dir: 180, width: 26, length: 90, tone: 'poison', resolve: 2, steps: [1, 2] },
      { kind: 'line', from: [28, -40], dir: 180, width: 26, length: 90, tone: 'poison', resolve: 2, steps: [1, 2] },
    ],
    keyStep: 1,
  }),

  // ── 3. The Ark Angels ──
  'the-ark-angels/the-decisive-battle': scene({
    captions: [
      'The Decisive Battle: attack only your color-matched boss',
      'After MR/GK/TT fade, HM & EV enter; all 5 group center',
    ],
    alt: 'MR, GK, and TT start targetable and tether each alliance to one boss color (other alliances shown as Ally B and Ally C). After they vanish, HM and EV appear without color locks, and MR, TT, and GK later return until all five fight together.',
    entities: [
      boss([[0, -14], [0, -10]], 180),
      add('gk', [[-28, -20], [-20, -8]], 'AA GK'),
      add('tt', [[28, -20], [20, -8]], 'AA TT'),
      add('hm', [-12, -22], 'AA HM', [1, 1]),
      add('ev', [12, -22], 'AA EV', [1, 1]),
      add('ally-b', [-34, 12], 'Ally B', [0, 0]),
      add('ally-c', [34, 12], 'Ally C', [0, 0]),
    ],
    frames: [
      [[0, -30], [16, -8], [-18, 12], [18, 12], [-14, 28], [0, 20], [14, 28], [0, 36]],
      [[-12, -36], [12, -36], [-22, 16], [22, 16], [-32, 28], [-11, 28], [32, 28], [11, 28]],
    ],
    effects: [
      { kind: 'tether', from: 't1', to: 'boss', tone: 'safe', steps: [0, 0] },
      { kind: 'tether', from: 'd2', to: 'boss', tone: 'safe', steps: [0, 0] },
      { kind: 'tether', from: 'ally-b', to: 'gk', tone: 'warn', steps: [0, 0] },
      { kind: 'tether', from: 'ally-c', to: 'tt', tone: 'poison', steps: [0, 0] },
    ],
    keyStep: 0,
  }),

  'the-ark-angels/dragonfall': scene({
    captions: [
      'Dragonfall: GK tethers one healer from each alliance',
      'Stack with your own healer only—never overlap stacks',
    ],
    alt: 'Ark Angel GK tethers one healer per alliance for Dragonfall (Ally B and Ally C shown as neutral markers). Each alliance stacks separately on its own healer because Piercing Resistance Down makes overlapping stacks lethal.',
    entities: [
      boss([0, -12], 180),
      add('ally-b', [-32, -10], 'Ally B'),
      add('ally-c', [32, -10], 'Ally C'),
    ],
    frames: [
      STAGING,
      [
        [-10, 12], [10, 12], [0, 25], [14, 25],
        [-14, 25], [-10, 38], [0, 39], [10, 38],
      ],
    ],
    effects: [
      { kind: 'tether', from: 'boss', to: 'h1', tone: 'danger', steps: [0, 1] },
      { kind: 'tether', from: 'boss', to: 'ally-b', tone: 'danger', steps: [0, 1] },
      { kind: 'tether', from: 'boss', to: 'ally-c', tone: 'danger', steps: [0, 1] },
      { kind: 'marker', marker: 'stack', on: 'h1', r: 15, resolve: 1, steps: [0, 1] },
      { kind: 'marker', marker: 'stack', on: 'ally-b', r: 10, resolve: 1, steps: [0, 1] },
      { kind: 'marker', marker: 'stack', on: 'ally-c', r: 10, resolve: 1, steps: [0, 1] },
    ],
    keyStep: 1,
  }),

  'the-ark-angels/utsusemi': scene({
    captions: [
      'Utsusemi: 4 clones tether players with Mighty Strikes up',
      'Keep kiting away so your tethered clone never catches you',
    ],
    alt: 'Ark Angel HM summons four clones that tether random players while Mighty Strikes is active. Tethered players must kite away so their clone never reaches them.',
    entities: [
      boss([0, 0], 0),
      add('c1', [-18, -18], 'Clone 1'),
      add('c2', [18, -18], 'Clone 2'),
      add('c3', [-18, 18], 'Clone 3'),
      add('c4', [18, 18], 'Clone 4'),
    ],
    frames: [
      [
        [0, -16], [10, -30], [-14, 0], [10, 30],
        [-30, -10], [30, -10], [-10, 30], [0, 16],
      ],
      [
        [0, -16], [34, -26], [-14, 0], [34, 26],
        [-34, -26], [14, 0], [-34, 26], [0, 16],
      ],
    ],
    effects: [
      { kind: 'tether', from: 'c1', to: 'd1', tone: 'danger', steps: [0, 1] },
      { kind: 'tether', from: 'c2', to: 't2', tone: 'danger', steps: [0, 1] },
      { kind: 'tether', from: 'c3', to: 'd3', tone: 'danger', steps: [0, 1] },
      { kind: 'tether', from: 'c4', to: 'h2', tone: 'danger', steps: [0, 1] },
      { kind: 'arrow', from: [-28, -14], to: [-34, -24], steps: [0, 1] },
      { kind: 'arrow', from: [14, -28], to: [30, -26], steps: [0, 1] },
      { kind: 'arrow', from: [-14, 28], to: [-30, 26], steps: [0, 1] },
      { kind: 'arrow', from: [14, 28], to: [30, 26], steps: [0, 1] },
    ],
    keyStep: 1,
  }),

  'the-ark-angels/mijin-gakure-and-interrupts': scene({
    captions: [
      'EV guards HM behind Ark Shield during Mijin Gakure',
      'Destroy Ark Shield, then interrupt HM (and Critical Reaver)',
    ],
    alt: 'Ark Angel EV turns untargetable and spawns Ark Shield to guard HM as Mijin Gakure casts. Burn Ark Shield immediately so a tank or physical ranged DPS can interrupt Mijin Gakure (and later HM\'s low-HP Critical Reaver wipe cast).',
    entities: [
      boss([0, -16], 180),
      add('ev', [-22, -16], 'AA EV'),
      add('shield', [0, 2], 'Ark Shield', [0, 0]),
    ],
    frames: [
      [
        [0, 16], [16, 12], [-22, 16], [26, 16],
        [-32, 28], [-12, 28], [12, 28], [32, 28],
      ],
      [
        [0, -2], [18, -6], [-22, 16], [26, 16],
        [-32, 28], [-12, 28], [12, 28], [28, -18],
      ],
    ],
    effects: [
      { kind: 'tether', from: 'ev', to: 'boss', tone: 'warn', steps: [0, 0] },
      { kind: 'marker', marker: 'target', on: 'shield', steps: [0, 0] },
      { kind: 'marker', marker: 'target', on: 'boss', resolve: 1, steps: [1, 1] },
      { kind: 'arrow', from: [0, 14], to: [0, 2], steps: [0, 1] },
    ],
    keyStep: 1,
  }),

  // ── 4. Shadow Lord ──
  'shadow-lord/giga-slash-and-implosion': scene({
    captions: [
      'Giga Slash: first cleave hits east; stand west',
      'First cleave hits; swap east before 270° west cleave',
      'East stays safe for cleave 2; Phase 2 adds 3rd + clones',
    ],
    alt: 'Giga Slash sweeps two alternating wide cleaves (upgraded in Phase 2 to three cleaves followed by a Lordly Shadow clone echoing two more cleaves and Implosion). Dodge into each open wedge and watch the clone follow-ups.',
    entities: [
      boss([0, -10], 180),
      add('clone', [-34, -32], 'Clone'),
    ],
    frames: [
      [[-22, -18], [-34, -20], [-22, -2], [-36, -6], [-22, 12], [-36, 10], [-36, 24], [-42, -14]],
      [[-22, -18], [-34, -20], [-22, -2], [-36, -6], [-22, 12], [-36, 10], [-36, 24], [-42, -14]],
      [[20, -14], [20, -2], [32, -20], [32, -8], [34, 4], [42, -14], [40, 14], [22, 10]],
    ],
    effects: [
      { kind: 'cone', at: 'boss', dir: 90, angle: 225, r: 58, resolve: 1, steps: [0, 1] },
      { kind: 'cone', at: 'boss', dir: 270, angle: 270, r: 58, resolve: 2, steps: [1, 2] },
    ],
    keyStep: 1,
  }),

  'shadow-lord/cthonic-fury-and-burning-moat': scene({
    arena: square,
    captions: [
      'Cthonic Fury: circular spikes point inward on platforms',
      'Inward spikes hit platforms—stand on the walkways',
      'Outward spikes hit walkways—move onto the 4 platforms',
    ],
    alt: 'Cthonic Fury splits the floor into four corner platforms linked by walkways, then dark sigil spikes (Burning Moat) mark inward or outward blasts. Stand on walkways when circular spikes point inward, on platforms when they point outward, and outside/inside for square spikes.',
    entities: [boss([0, 0], 180)],
    frames: [
      [[-28, -28], [28, -28], [-28, 28], [28, 28], [-22, -16], [22, -16], [-22, 16], [22, 16]],
      [[-28, -6], [6, -28], [-6, 28], [28, 6], [-28, 6], [-6, -28], [6, 28], [28, -6]],
      [[-22, 22], [-22, -22], [22, 22], [22, -22], [-34, 34], [-34, -34], [34, 34], [34, -34]],
    ],
    effects: [
      ...([[-28, -28], [28, -28], [-28, 28], [28, 28]] as Vec[]).map(
        (p): Effect => ({ kind: 'puddle', at: p, r: 15, tone: 'safe', steps: [0, 2] }),
      ),
      { kind: 'circle', at: [0, 0], r: 14, tone: 'neutral', steps: [0, 2] },
      ...([[-28, -28], [28, -28], [-28, 28], [28, 28]] as Vec[]).map(
        (p): Effect => ({ kind: 'circle', at: p, r: 16, tone: 'danger', resolve: 1, steps: [0, 1] }),
      ),
      ...([[-28, -28], [28, -28], [-28, 28], [28, 28]] as Vec[]).map(
        (p): Effect => ({ kind: 'donut', at: p, inner: 13, outer: 27, tone: 'danger', resolve: 2, steps: [1, 2] }),
      ),
    ],
    keyStep: 1,
  }),

  'shadow-lord/dark-nebula': scene({
    arena: square,
    captions: [
      'Dark Nebula: purple edge lines telegraph knockbacks',
      'Angle pushes across to safe platforms (4x in Phase 2)',
      'Phase 2 ends with Giga Slash: Nightfall on platform 4',
    ],
    alt: 'Dark Nebula places a purple knockback line across the split arena in Phase 1 and four sequential edge knockbacks in Phase 2. Position to be pushed cleanly onto the adjacent safe platform (or use knockback immunity) and dodge Giga Slash: Nightfall at the end.',
    entities: [boss([0, 0], 180)],
    frames: [
      [[-34, -34], [-22, -34], [-34, -22], [-22, -22], [-34, 22], [-22, 22], [-34, 34], [-22, 34]],
      [[22, -34], [34, -34], [22, -22], [34, -22], [22, 22], [34, 22], [22, 34], [34, 34]],
      [[15, -40], [28, -41], [28, -28], [41, -38], [15, -27], [41, -25], [20, -14], [36, -13]],
    ],
    effects: [
      ...([[-28, -28], [28, -28], [-28, 28], [28, 28]] as Vec[]).map(
        (p): Effect => ({ kind: 'puddle', at: p, r: 15, tone: 'safe', steps: [0, 2] }),
      ),
      { kind: 'line', from: [-10, -46], dir: 180, width: 5, length: 92, tone: 'poison', resolve: 1, steps: [0, 1] },
      { kind: 'arrow', from: [-20, -28], to: [18, -28], steps: [0, 1] },
      { kind: 'arrow', from: [-20, 28], to: [18, 28], steps: [0, 1] },
      { kind: 'half', at: [0, 0], dir: 180, tone: 'danger', resolve: 2, steps: [1, 2] },
      { kind: 'arrow', from: [28, 20], to: [28, -18], steps: [1, 2] },
    ],
    keyStep: 1,
  }),

  'shadow-lord/tera-slash': scene({
    captions: ['Tera Slash: layer mitigation on countdown; heal Doom Arc Bleeding'],
    alt: 'In Phase 2, Tera Slash hits the entire alliance for massive physical damage after a 15s, 10s, and 5s countdown, and Doom Arc inflicts heavy damage, 15s Bleeding, and stacking Damage Up on Shadow Lord. Mitigate heavily and heal through.',
    entities: [boss([0, -24], 180)],
    frames: [ring(8, 22, 22, [0, 14])],
    effects: [{ kind: 'raidwide', tone: 'fire', resolve: 0 }],
  }),
};

export const jeunoTheFirstWalk = withVisuals(guide, visuals);
