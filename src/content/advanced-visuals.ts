import { boss, box, circle, cone, flail, line, object, player, playersAt, ring, schematic, sequence, shiningSlices } from './diagrams'
import type { ArenaDiagram, Frame, PlayerId, Point, Tone } from './model'

export const savageFlail: ArenaDiagram = {
  arena: 'square', alternatives: true,
  description: 'The panels compare weapon tells. In the fight, read the two displayed weapons and resolve them in that order.',
  frames: [
    { ...flail.frames[0]!, label: 'Take the half opposite the Sickle' },
    { label: 'Move away for Morningstar', tokens: [boss(), player('T1', [49, 16]), player('D1', [78, 76])],
      zones: [circle([50, 50], 25, 'danger')], paths: [[[65, 65], [72, 72]]] },
    { label: 'Move close for Chakram', tokens: [boss(), player('T1', [51, 39]), player('D1', [57, 56])],
      zones: [ring([50, 50], 15, 67), circle([50, 50], 15, 'safe')], paths: [[[80, 72], [65, 61]]] },
  ],
}

const inner: Point[] = [[50, 35], [65, 50], [50, 65], [35, 50]]
const outer: Point[] = [[17, 17], [83, 17], [83, 83], [17, 83]]

function shackleFrame(label: string, pair: number): Frame {
  const positions = [...inner, ...outer]
  const ids: PlayerId[] = ['H1', 'T1', 'H2', 'T2', 'D1', 'D2', 'D3', 'D4']
  return {
    label, tokens: ids.map((id, i) => player(id, positions[i]!, i === pair || i === pair + 4 ? 'debuff' : undefined)),
    zones: positions.map((at, i) => circle(at, 7, i >= 4 ? 'fire' : 'void')),
  }
}

const shackleLegend = { fire: 'Red spots', void: 'Purple spots' }
export const shackles: ArenaDiagram = {
  ...schematic('Example party positions for near and far groups. The red holder and their three farthest partners are outside. The purple holder and their closest three are inside. Party assignments vary.',
    shackleFrame('Spread with red outside and purple inside', 0)),
  legend: shackleLegend,
}

export const fourfold: ArenaDiagram = {
  ...schematic('One example of assigned timer spots. The outlined pair resolves while all eight hold their spots. Use your own party’s timer assignments.',
    shackleFrame('3 seconds · first pair', 0), shackleFrame('8 seconds · second pair', 1),
    shackleFrame('13 seconds · third pair', 2), shackleFrame('18 seconds · final pair', 3)),
  legend: shackleLegend,
}

const grid: Point[] = [[10, 10], [37, 10], [64, 10], [10, 37], [37, 37], [64, 37], [10, 64], [37, 64], [64, 64]]
export const intemperance: ArenaDiagram = {
  arena: 'square',
  description: 'One high-hand example with three ice gems in the south. Three players are shown. The crystal-free center is a hold spot for players who already have the element they need for the last burst.',
  legend: { void: 'Lethal gem', safe: 'Empty center', ice: 'Ice gem', fire: 'Fire gem' },
  frames: ([
    { label: 'High hand means top gems first', colors: ['fire','ice','fire','ice','safe','ice','fire','ice','fire'], spots: [[23,23],[50,23],[23,50]] },
    { label: 'Middle gems resolve. Swap or wait at center.', colors: ['void','fire','void','void','safe','void','void','ice','void'], spots: [[50,77],[50,23],[50,50]] },
    { label: 'Return to your tile for the final burst', colors: ['fire','ice','fire','fire','safe','fire','fire','ice','fire'], spots: [[23,23],[50,23],[23,50]] },
  ] satisfies { label: string; colors: Tone[]; spots: Point[] }[]).map(({ label, colors, spots }) => ({
    label,
    zones: grid.map((at, i) => box(at, 26, 26, colors[i]!)),
    tokens: playersAt(['D1', 'H1', 'T1'], spots),
  })),
}

export const timeShackles: ArenaDiagram = {
  arena: 'circle', description: 'Two sections shown. The debuff holder takes red and the party takes white in this example. Either color can be the holder’s color.',
  legend: { danger: 'Holder’s color', light: 'Party’s color' },
  frames: [{ label: 'Debuff holder on the opposite color',
    zones: shiningSlices(true, 'light'),
    tokens: [boss(), player('D1', [50, 19], 'debuff'), player('T1', [65, 22]), player('H1', [76, 29]), player('D2', [78, 41])],
  }],
}

export const brambles = schematic('Example pair only. Supports and DPS separate in opposite directions after the brambles connect.',
  { label: 'Start together, then separate', tokens: [player('T1', [50, 39]), player('D1', [50, 61])],
    zones: [line([50, 44], [50, 56], 1.1, 'tether')], paths: [[[50, 32], [50, 18]], [[50, 68], [50, 82]]] },
  { label: 'Keep running until the tether breaks', tokens: [player('T1', [50, 17]), player('D1', [50, 83])] },
)

export const rootBrambles = schematic('Example opposite corner origins. Avoid the star-shaped root paths and break tethers toward the unblocked corners.',
  { label: 'Read the two root origins', tokens: [object('crystal', 'root-1', [82, 16]), object('crystal', 'root-2', [18, 84]), player('H1', [46, 45]), player('D1', [55, 55])],
    zones: [line([48, 47], [54, 54], 1, 'tether')], paths: [[[41, 39], [24, 23]], [[61, 62], [76, 76]]] },
  { label: 'Break tethers into the uncovered corners',
    tokens: [object('crystal', 'root-1', [82, 16]), object('crystal', 'root-2', [18, 84]), player('H1', [27, 34]), player('D1', [70, 69])],
    zones: [line([82, 16], [18, 84], 4), line([82, 16], [9, 16], 4), line([82, 16], [82, 91], 4),
      line([18, 84], [18, 9], 4), line([18, 84], [91, 84], 4), line([82, 16], [93, 27], 4), line([18, 84], [7, 73], 4)] },
)

function relayStart(): Frame {
  return {
    label: 'Take the hit apart from the party',
    tokens: [boss([50, 24]), player('D1', [76, 54], 'target'), player('H1', [34, 70]), player('T1', [46, 75])],
    zones: [line([54, 28], [72, 50], 1.2, 'tether'), circle([76, 54], 16, 'danger')],
  }
}

function handoff(next: PlayerId): Frame {
  return {
    label: next === 'T1' ? 'Assigned tank intercepts and moves out' : 'Next player intercepts and moves out',
    tokens: [boss([50, 24]), player('D1', [73, 77], 'debuff'), player(next, [66, 44], 'target'), player('H1', [35, 70])],
    zones: [line([54, 28], [62, 40], 1.2, 'tether')], paths: [[[71, 43], [82, 37]]],
  }
}

function relayContact(next: PlayerId): Frame {
  return {
    label: next === 'T1' ? 'Hold the tether during invulnerability' : 'Take the next hit alone',
    tokens: [boss([50, 24]), player('D1', [56, 74], 'debuff'), player(next, [83, 37], 'target'), player('H1', [35, 70])],
    zones: [line([55, 26], [78, 35], 1.2, 'tether'), circle([83, 37], 15, 'danger')],
  }
}

export const thunderRelay = schematic('Example of two hits. The opening target is a non-tank. The party plans the full order and avoids unprotected repeat hits.',
  relayStart(), handoff('D2'), relayContact('D2'),
)

export const invulnRelay = schematic('Example tank invulnerability handoff. Agree on how many hits the job can cover and who takes over.',
  relayStart(), handoff('T1'), relayContact('T1'),
  { label: 'Hand off to a fresh player before protection ends',
    tokens: [boss([50, 24]), player('T1', [83, 39]), player('D2', [66, 33], 'target'), player('H1', [35, 70])],
    zones: [line([54, 26], [61, 30], 1.2, 'tether')], paths: [[[72, 31], [82, 24]]] },
)

export const mistral = schematic('Example alignment. The off-tank is between Garuda and the marked healer so the tank is the closest target in the line.',
  { label: 'Marked healer lines up behind the off-tank',
    tokens: [boss([50, 23]), player('T2', [50, 45]), player('H1', [50, 67], 'target'), player('D1', [83, 21])],
    zones: [cone([50, 23], 58, 90, 150)] },
)

export const thermalLow = sequence('Midruda example. Cleanse two stacks per charge, with time to recover between cleanses.',
  { symbol: 'barrier', label: 'Bubble cleanses in order', players: ['T2', 'D1', 'D2'] },
  { symbol: 'cleanse', label: 'Mesohigh gives charge four', players: ['T2'], tone: 'safe' },
)

export const mesohigh = schematic('One of the two tethers is shown. The off-tank takes the assigned tether with two Thermal Low stacks for the fourth charge.',
  { label: 'Intercept with Thermal Low',
    tokens: [object('add', 'sister', [24, 38]), player('T2', [48, 53], 'debuff'), player('D1', [75, 66])],
    zones: [line([30, 42], [70, 64], 1.2, 'tether')], paths: [[[43, 71], [46, 61]]] },
  { label: 'The two-stack cleanse wakes Garuda',
    tokens: [boss([50, 32]), object('add', 'sister', [24, 55]), player('T2', [48, 60], 'target'), player('D1', [75, 71])],
    zones: [line([30, 56], [42, 59], 1.2, 'tether'), circle([48, 60], 10, 'safe')] },
)

export const infernalNails = schematic('One nail and one example baiter are shown. Each of the four nails needs two Eruption hits before it dies. Nail death order sets the later charges.',
  { label: 'Bait the first Eruption onto a nail', tokens: [object('crystal', 'nail', [50, 52], '1'), player('D3', [69, 62])],
    zones: [circle([53, 52], 14, 'danger')], paths: [[[58, 59], [64, 63]]] },
  { label: 'Overlap the same nail with a second hit', tokens: [object('crystal', 'nail', [50, 52], '2'), player('D3', [32, 69])],
    zones: [circle([47, 56], 15, 'danger')], paths: [[[41, 65], [36, 68]]] },
  { label: 'Destroy grown nails in the agreed order', tokens: [object('crystal', 'nail', [50, 52], '2'), player('D3', [50, 74])],
    paths: [[[50, 67], [50, 59]]] },
)

export const ifritPillar = sequence('Ifrit’s pillar belongs to the assigned caster, healer or melee. Respect the opening Titan knockback when collecting it.',
  { symbol: 'shatter', label: 'Awakened Ifrit falls' },
  { symbol: 'alert', label: 'Respect Titan’s knockback', tone: 'danger' },
  { symbol: 'limit', label: 'Assigned player takes the light', tone: 'safe' },
)

export const searingWind = schematic('Example separation. The marked healer can be either healer. Keep the knockback away from the party.',
  { label: 'Marked healer isolates until Searing Wind ends',
    tokens: [player('H1', [24, 63], 'debuff'), player('H2', [70, 67]), player('T1', [70, 51]), player('D1', [81, 60])],
    zones: [circle([24, 63], 19, 'danger')], paths: [[[49, 65], [34, 64]]] },
)

const gaolSpots: Point[] = [[29, 68], [39, 52], [48, 36]]
const gaolTargets = playersAt(['D1', 'H1', 'D2'], gaolSpots)
const titan = boss([50, 20])
const rock = object('add', 'rock', [17, 80], 'R')

export const gaolChain = schematic('One possible side and set of marked players. Follow the active rock and agreed gaol order. The last sludge puddle must touch Titan.',
  { label: 'Align the marked players from rock to Titan', tokens: [titan, rock, ...gaolTargets] },
  { label: 'The surviving rock starts the chain',
    tokens: [titan, rock, ...gaolSpots.map((at, i) => object('tower', `gaol-${i}`, at, String(i + 1)))],
    zones: [circle([17, 80], 18, 'danger')] },
  { label: 'Chain blasts until the sludge touches Titan',
    tokens: [titan], zones: gaolSpots.map(at => circle(at, 21, 'void')) },
)

const slideEnds: Point[][] = [
  [[8, 34], [18, 71], [50, 92], [82, 71], [92, 34]],
  [[11, 52], [33, 86], [67, 86], [89, 52]],
]
export const landslide = schematic('Sample lines for the two-hit dodge. Step from a gap into the first line once it clears, before the second set lands in the gaps.',
  { label: 'Dodge the first lines', tokens: [boss([50, 25]), player('D1', [35, 68])],
    zones: slideEnds[0]!.map(end => line([50, 29], end, 6)), paths: [[[38, 72], [44, 77]]] },
  { label: 'Move into a cleared line', tokens: [boss([50, 25]), player('D1', [50, 76])],
    zones: [line([50, 38], [50, 87], 9, 'safe'), ...slideEnds[1]!.map(end => line([50, 29], end, 6))] },
)

export const selfDestruct = sequence('The assigned caster uses LB3 on the Magitek Bits and the rest of the party finishes any survivors.',
  { symbol: 'add', label: 'Six bits begin Self-Destruct', tone: 'danger' },
  { symbol: 'limit', label: 'Caster LB3 on the bits', players: ['D1'], tone: 'safe' },
  { symbol: 'shatter', label: 'Finish any survivors' },
)

export const blight = sequence('The assigned healer uses Beyond Limits to cleanse Doom with healer LB3 as soon as Down for the Count ends.',
  { symbol: 'doom', label: 'Blight leaves 1 HP and Doom', tone: 'danger' },
  { symbol: 'alert', label: 'Down for the Count ends' },
  { symbol: 'limit', label: 'Healer LB3 clears Doom', players: ['H1'], tone: 'safe' },
)

export const dark4 = sequence('The melee holding Beyond Limits uses LB3 on Lahabrea before the lethal cast completes.',
  { symbol: 'target', label: 'Lahabrea casts Dark IV', tone: 'danger' },
  { symbol: 'limit', label: 'Assigned melee uses LB3', players: ['D2'], tone: 'safe' },
)

export const ultima = sequence('Ultima requires the tank limit break plus shields during the transition.',
  { symbol: 'alert', label: 'Ultima begins casting', tone: 'danger' },
  { symbol: 'shield', label: 'Tank LB3 and party shields', players: ['T1', 'H1'], tone: 'safe' },
)

export const aethericBoom = schematic('One linked orb pair shown. Actual positions follow the knockback and the party’s agreed orb plan.',
  { label: 'Line up the knockback for the assigned soaks', tokens: [boss([49, 28]), player('T1', [43, 48]), player('H1', [62, 48])],
    paths: [[[42, 55], [39, 68]], [[65, 54], [73, 64]]] },
  { label: 'Intercept your pair before it meets',
    tokens: [object('orb', 'orb-l', [19, 64]), object('orb', 'orb-r', [83, 64]),
      player('T1', [35, 70]), player('T2', [38, 59])],
    zones: [line([24, 64], [78, 64], 1.2, 'tether')], paths: [[[24, 61], [33, 61]], [[78, 61], [65, 61]]] },
)
