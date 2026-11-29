import { boss, box, circle, cone, fullParty, line, object, player, playersAt, ring, schematic, sequence } from './diagrams'
import type { ArenaDiagram } from './model'

export const eyeOfBeholder = schematic('Example facing. The partial donut leaves a close opening; 100-Tonze Swing then hits near Coincounter.',
  { label: 'Stay close for Eye of the Beholder',
    tokens: [boss(), player('D1', [53, 34])],
    zones: [cone([50, 50], 55, -90, 240), circle([50, 50], 23, 'safe')] },
  { label: 'Move out for 100-Tonze Swing',
    tokens: [boss(), player('D1', [53, 15])],
    zones: [circle([50, 50], 27, 'danger')], paths: [[[53, 33], [53, 23]]] },
)

export const sow = schematic('Illustrative fruit positions. The attackable fruit must die before the seedlings hatch.',
  { label: 'Attack the spawned fruit', tokens: [
    boss([50, 24]), player('D1', [43, 56]), player('D2', [59, 58]),
    ...([24, 37, 50, 63, 76] as const).map((x, index) => object('fruit', `sprout-${index}`, [x, 73])),
  ], paths: [[[43, 63], [43, 70]], [[61, 65], [62, 70]]] },
)

export const voidDeath: ArenaDiagram = {
  arena: 'deck', description: 'Illustrative vortex location. Show the same outward response on both pulls.',
  frames: [
    { label: 'Run away as the vortex opens', zones: [circle([36, 50], 14, 'danger')],
      tokens: [player('D1', [63, 50])], paths: [[[68, 50], [84, 50]]] },
    { label: 'Keep running after the pull', zones: [circle([36, 50], 14, 'danger')],
      tokens: [player('D1', [54, 50])], paths: [[[60, 50], [84, 50]]] },
    { label: 'Stay outside through the second pull', zones: [circle([36, 50], 14, 'danger')],
      tokens: [player('D1', [67, 50])], paths: [[[72, 50], [85, 50]]] },
  ],
}

export const doomsay = sequence('Any targeted player can receive Doom. The healer cleanses their Doom before it expires.',
  { symbol: 'doom', label: 'Doom on party list', tone: 'danger', players: ['D1'] },
  { symbol: 'cleanse', label: 'Cast Esuna before expiry', tone: 'safe', players: ['H1'] },
)

export const voidAero3: ArenaDiagram = {
  arena: 'deck', description: 'Example wind line. Align from the center through your character into a purple wall.',
  legend: { void: 'Purple barrier' },
  frames: [
    { label: 'Line up with a purple wall', zones: [circle([50, 50], 11, 'danger'), box([6, 35], 5, 30, 'void'), box([89, 35], 5, 30, 'void')],
      tokens: [player('D1', [70, 50])], paths: [[[76, 50], [86, 50]]] },
    { label: 'Let the wall catch the knockback', zones: [box([6, 35], 5, 30, 'void'), box([89, 35], 5, 30, 'void')],
      tokens: [player('D1', [83, 50])] },
  ],
}

export const voidDeath4: ArenaDiagram = {
  arena: 'deck', description: 'Example tile pattern. Step onto the unmarked deck before the dark squares finish pulsing.',
  frames: [{ label: 'Stand off the dark tiles', zones: [box([31, 28], 19, 19, 'void'), box([50, 47], 19, 19, 'void')],
    tokens: [player('D1', [76, 57]), player('H1', [39, 61])], paths: [[[62, 57], [70, 57]]] }],
}

export const wormhole: ArenaDiagram = {
  arena: 'schematic', alternatives: true,
  description: 'A matches A in this example, standing in for portals of the same color. The yellow ring produces a donut. The blue orb produces a circle at its matching exit.',
  legend: { fire: 'Ring tether', ice: 'Orb tether' },
  frames: [
    { label: 'Yellow ring: stand under the matching exit',
      zones: [ring([66, 50], 16, 100), circle([66, 50], 16, 'safe'), line([20, 39], [20, 60], 1.1, 'fire')],
      tokens: [object('orb', 'incoming', [20, 34], '○'), object('portal', 'origin', [20, 66], 'A'), object('portal', 'exit', [66, 43], 'A'), player('D1', [66, 56])] },
    { label: 'Blue orb: move away from the matching exit',
      zones: [circle([66, 50], 23, 'danger'), line([20, 39], [20, 60], 1.1, 'ice')],
      tokens: [object('orb', 'incoming', [20, 34], '●'), object('portal', 'origin', [20, 66], 'A'), object('portal', 'exit', [66, 50], 'A'), player('D1', [29, 30])],
      paths: [[[55, 48], [37, 34]]] },
  ],
}

export const debilitator: ArenaDiagram = {
  arena: 'schematic', alternatives: true,
  description: 'Flameflow checks the pools. Step on a pool that matches the element your alliance is weak to. The diagram shows the same pool before and after it flips.',
  legend: { fire: 'Red pool', water: 'Blue pool' },
  frames: [
    { label: 'Fire weakness: turn red pools blue', zones: [circle([27, 50], 15, 'fire'), circle([73, 50], 15, 'water')],
      tokens: [player('D1', [73, 50])], paths: [[[44, 50], [55, 50]]] },
    { label: 'Water weakness: turn blue pools red', zones: [circle([27, 50], 15, 'water'), circle([73, 50], 15, 'fire')],
      tokens: [player('D1', [73, 50])], paths: [[[44, 50], [55, 50]]] },
  ],
}

export const scythes = schematic('Example placement. The marked player leads their scythe away from clustered players.',
  { label: 'Drop the scythe away from the group',
    tokens: [player('D1', [77, 70], 'target'), player('H1', [40, 34]), player('T1', [50, 23])],
    zones: [circle([77, 70], 13, 'danger')], paths: [[[58, 50], [70, 62]]] },
)

export const eikonizer = schematic('Representative group from the alliance. Share damage at the center orb, then get away from the later proximity marker.',
  { label: 'Share the hit at the orb', zones: [circle([50, 50], 20, 'safe')],
    tokens: [object('orb', 'core', [50, 42]), player('T1', [39, 52]), player('H1', [50, 61]), player('D1', [61, 51])] },
  { label: 'Move away from the proximity hit',
    zones: [circle([50, 50], 25, 'danger')], tokens: [player('T1', [77, 71]), player('H1', [75, 85]), player('D1', [87, 69])],
    paths: [[[58, 58], [72, 70]]] },
)

export const shadowcourt = schematic('Examples of adds and towers. Fill one slot in each tower while defeating the Shadowcourt adds.',
  { label: 'Defeat the adds and fill the towers',
    tokens: [boss([50, 20]), object('add', 'hound', [43, 52]), object('add', 'jester', [61, 47]),
      player('T1', [52, 48]), player('D1', [49, 64]), object('tower', 'tower-1', [25, 69]), player('H1', [25, 69]),
      object('tower', 'tower-2', [76, 69]), player('D2', [76, 69])] },
)

export const thirtyThorns = schematic('The tank mitigates the hit sequence. Afterward, everyone leaves the short-range telegraph.',
  { label: 'Mitigate the three hits', tokens: [boss(), player('T1', [50, 29], 'target'), player('H1', [32, 73])],
    zones: [line([50, 37], [50, 43], 1.2)] },
  { label: 'Leave the follow-up circle', tokens: [boss(), player('T1', [50, 16]), player('H1', [28, 75])],
    zones: [circle([50, 50], 25, 'danger')], paths: [[[50, 33], [50, 22]]] },
)

export const lifegate = sequence('The large gate refills during the intermission. Clear the smaller Deathgates as they appear.',
  { symbol: 'portal', label: 'Focus the Lifegate', players: ['D1'] },
  { symbol: 'alert', label: 'Gate refills' },
  { symbol: 'shatter', label: 'Keep breaking gates', tone: 'safe', players: ['D1'] },
)

export const diabolicGate = schematic('Example split, no fixed role assignment. Some enter the central gate to defeat Shadow Dahak; others keep fighting outside.',
  { label: 'Send part of the alliance through the center',
    tokens: [object('portal', 'gate', [50, 50]), boss([50, 18]), player('T1', [34, 25]),
      player('D1', [34, 67]), player('H1', [75, 56])], paths: [[[38, 62], [46, 55]]] },
  { label: 'Inside: defeat Shadow Dahak before time runs out',
    tokens: [object('add', 'dahak', [49, 44]), player('D1', [48, 66])], zones: [ring([50, 50], 36, 68)] },
)

export const particleBeam = schematic('Only representative outer towers are shown. A tank occupies the middle tower.',
  { label: 'Tank in the center. Fill the outer towers.',
    tokens: [
      object('tower', 'center', [50, 50]), player('T1', [50, 50]),
      object('tower', 'left', [22, 68]), player('D1', [22, 68]),
      object('tower', 'right', [75, 69]), player('H1', [75, 69]),
    ] },
)

export const pitilessFlail = schematic('Example target and facing. The marked player lines up the knockback away from others; the party shares the following stack.',
  { label: 'Keep the path of the knockback clear',
    zones: [box([44, 48], 12, 46)], tokens: [boss([50, 40]), player('D1', [50, 54], 'target'), player('T1', [36, 30]), player('H1', [29, 57])],
    paths: [[[50, 61], [50, 78]]] },
  { label: 'Regroup on the marked player', zones: [circle([50, 69], 19, 'safe')],
    tokens: [boss([50, 40]), player('D1', [50, 69], 'stack'), player('H1', [38, 69]), player('T1', [61, 70])],
    paths: [[[30, 60], [34, 66]]] },
)

export const wardensWrath = sequence('The unavoidable party-wide hit damages everyone. Prepare mitigation and restore group HP.',
  { symbol: 'shield', label: 'Mitigate the cast', players: ['T1'] },
  { symbol: 'party', label: 'Raidwide hit', tone: 'danger' },
  { symbol: 'heal', label: 'Restore party HP', players: ['H1'], tone: 'safe' },
)

export const intemperateTorrent: ArenaDiagram = {
  arena: 'square', description: 'Example gem colors for two bursts. The bottom gem in each quarter hits next. Your element changes to the one you take.',
  legend: { void: 'Lethal cross', ice: 'Ice', fire: 'Fire' },
  frames: [true, false].map(fire => ({
    label: fire ? 'Fire debuff: take an ice gem' : 'Ice debuff: take a fire gem',
    zones: [box([6, 6], 38, 38, 'fire'), box([56, 6], 38, 38, 'ice'),
      box([6, 56], 38, 38, 'ice'), box([56, 56], 38, 38, 'fire'), box([44, 6], 12, 88, 'void'), box([6, 44], 88, 12, 'void')],
    tokens: [object('crystal', 'fire1', [26, 23], 'F'), object('crystal', 'ice1', [74, 23], 'I'),
      object('crystal', 'ice2', [26, 77], 'I'), object('crystal', 'fire2', [74, 77], 'F'),
      player('D1', fire ? [74, 35] : [74, 65], 'debuff')],
  })),
}

export const waterRune = schematic('Illustrative positions. In Normal, four puddles need at least one player each. Four of the eight players are shown.',
  { label: 'Cover all four puddles until they resolve', zones: [
    circle([50, 24], 12, 'water'), circle([76, 50], 12, 'water'), circle([50, 76], 12, 'water'), circle([24, 50], 12, 'water'),
  ], tokens: [player('T1', [50, 24]), player('H1', [76, 50]), player('D1', [50, 76]), player('D2', [24, 50])] },
)

export const growthRune = schematic('Example spoke pattern. Use the star marker to read the root paths and stand in the gap between them.',
  { label: 'Stand between the root paths', zones: [
    line([8, 50], [92, 50], 4), line([50, 8], [50, 92], 4),
    line([13, 13], [87, 87], 4), line([13, 87], [87, 13], 4),
  ], tokens: [object('crystal', 'root-origin', [50, 50]), player('D1', [75, 60]), player('H1', [38, 81])] },
)

export const waterClock = schematic('Extreme example clock assignments. Each of eight puddles needs a player. Agree on spots before pulling.',
  { label: 'One player at each of eight puddles', zones: [
    circle([50, 25], 10, 'water'), circle([75, 50], 10, 'water'), circle([50, 75], 10, 'water'), circle([25, 50], 10, 'water'),
    circle([22, 22], 10, 'water'), circle([78, 22], 10, 'water'), circle([78, 78], 10, 'water'), circle([22, 78], 10, 'water'),
  ], tokens: [boss(), ...playersAt(fullParty, [[50, 25], [75, 50], [22, 22], [78, 22], [50, 75], [25, 50], [78, 78], [22, 78]])] },
)
