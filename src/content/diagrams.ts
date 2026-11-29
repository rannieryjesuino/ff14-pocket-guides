import type { ArenaDiagram, Diagram, FlowDiagram, FlowNode, Frame, PlayerId, Point, Token, Tone, Zone } from './model'

type Mark = Extract<Token, { kind: 'player' }>['mark']
export const player = (id: PlayerId, at: Point, mark?: Mark): Token => ({ id, kind: 'player', at, mark })
export const boss = (at: Point = [50, 50]): Token => ({ id: 'boss', kind: 'boss', at })
export const object = (kind: Exclude<Token['kind'], 'player'>, id: string, at: Point, label?: string): Token => ({ kind, id, at, label })
export const circle = (at: Point, radius: number, tone: Tone): Zone => ({ shape: 'circle', at, radius, tone })
export const ring = (at: Point, inner: number, radius: number, tone: Tone = 'danger'): Zone => ({ shape: 'ring', at, inner, radius, tone })
export const box = (at: Point, width: number, height: number, tone: Tone = 'danger'): Zone => ({ shape: 'rect', at, width, height, tone })
export const cone = (at: Point, radius: number, angle: number, width: number, tone: Tone = 'danger'): Zone => ({ shape: 'cone', at, radius, angle, width, tone })
export const line = (from: Point, to: Point, width: number, tone: Tone = 'danger'): Zone => ({ shape: 'line', from, to, width, tone })

export function schematic(description: string, ...frames: Frame[]): ArenaDiagram {
  return { arena: 'schematic', description, frames }
}

export function sequence(description: string, ...nodes: FlowNode[]): FlowDiagram {
  return { arena: 'flow', description, nodes }
}

export const fullParty = ['T1', 'H1', 'D1', 'D2', 'T2', 'H2', 'D3', 'D4'] as const

export function playersAt(ids: readonly PlayerId[], points: Point[]): Token[] {
  return ids.map((id, i) => player(id, points[i]!))
}

export function groundCircle(description: string): ArenaDiagram {
  return schematic(description, {
    label: 'Leave the marked spot', tokens: [player('D1', [75, 65]), player('H1', [39, 28])],
    zones: [circle([44, 62], 19, 'danger')], paths: [[[56, 62], [69, 65]]],
  })
}

export function pointBlank(description: string): ArenaDiagram {
  return schematic(description, {
    label: 'Step outside the circle', tokens: [boss(), player('T1', [50, 17]), player('D1', [83, 68])],
    zones: [circle([50, 50], 25, 'danger')], paths: [[[64, 59], [78, 66]]],
  })
}

export function frontalDodge(description: string): ArenaDiagram {
  return schematic(description, {
    label: 'Leave the frontal cone', tokens: [boss([50, 57]), player('T1', [76, 41]), player('D1', [41, 72])],
    zones: [cone([50, 57], 47, -90, 88)], paths: [[[54, 34], [69, 39]]],
  })
}

export function lineDodge(description: string): ArenaDiagram {
  return schematic(description, {
    label: 'Sidestep the line', tokens: [boss([20, 49]), player('D1', [63, 25]), player('H1', [56, 75])],
    zones: [box([24, 42], 68, 14)], paths: [[[63, 48], [63, 31]]],
  })
}

export function buster(description: string, shielded = false): FlowDiagram {
  return sequence(description,
    { symbol: 'target', label: shielded ? 'Shielded boss targets tank' : 'Active tank targeted', tone: 'danger', players: ['T1'] },
    { symbol: 'shield', label: 'Mitigate the hit', tone: 'safe', players: ['T1'] },
    { symbol: 'heal', label: 'Restore tank HP', tone: 'safe', players: ['H1'] },
  )
}

export function frontalBuster(description: string, shared = false): ArenaDiagram {
  return schematic(description, {
    label: shared ? 'Both tanks share the cone' : 'Face the hit away from the party',
    tokens: [boss([50, 57]), player('T1', [50, 33], 'target'), ...(shared ? [player('T2', [62, 33])] : []),
      player('H1', [37, 74]), player('D1', [63, 74])],
    zones: [cone([50, 57], 48, -90, 96), circle([50, 75], 20, 'safe')],
  })
}

export function morbolFruit(debuff: string): ArenaDiagram {
  const fruit = object('fruit', 'fruit', [84, 66])
  return schematic(`Example positions. Any player with ${debuff} can use an available fruit near the edge.`,
    {
      label: 'Move toward an available fruit',
      tokens: [boss(), player('T1', [44, 33]), player('D1', [61, 61], 'debuff'), fruit],
      paths: [[[66, 62], [74, 64]]],
    },
    {
      label: `Use fruit to clear ${debuff}`,
      tokens: [boss(), player('T1', [44, 33]), player('D1', [73, 66]), fruit],
      zones: [circle([80, 66], 15, 'safe')],
    },
  )
}

export const lookAway = schematic('Turn your character away from the source. The arrow indicates facing.',
  { label: 'Face away from the boss', tokens: [boss([28, 50]), player('H1', [55, 50])], paths: [[[63, 50], [84, 50]]] },
)

export const iceBlock: ArenaDiagram = {
  arena: 'deck', description: 'Example wind direction. Put the ice behind you in the direction you will be pushed.',
  frames: [
    { label: 'Align with the ice before the wind', tokens: [boss([20, 50]), player('D1', [57, 50])],
      zones: [box([85, 40], 8, 20, 'ice')], paths: [[[64, 50], [80, 50]]] },
    { label: 'The ice stops your knockback', tokens: [boss([20, 50]), player('D1', [78, 50])],
      zones: [box([85, 40], 8, 20, 'ice'), circle([78, 50], 8, 'safe')] },
  ],
}

export const flail: ArenaDiagram = {
  arena: 'square', description: 'One orientation shown. The spinning flail identifies the half that will be struck.',
  frames: [{
    label: 'Take the half opposite the flail', tokens: [boss(), player('T1', [32, 32]), player('D1', [34, 69])],
    zones: [box([50, 6], 44, 88), box([6, 6], 44, 88, 'safe')], paths: [[[67, 69], [43, 69]]],
  }],
}

export const phantomRune: ArenaDiagram = {
  arena: 'square', alternatives: true, description: 'The wings and spinning staff are alternate tells for a circle and a donut.',
  frames: [
    { label: 'Dodge out when the wings open', tokens: [boss(), player('D1', [82, 75])],
      zones: [circle([50, 50], 28, 'danger')], paths: [[[64, 62], [76, 70]]] },
    { label: 'Move under the spinning staff', tokens: [boss(), player('D1', [55, 58])],
      zones: [ring([50, 50], 16, 65), circle([50, 50], 16, 'safe')], paths: [[[77, 75], [64, 65]]] },
  ],
}

export const flameRune = schematic('Normal shares one stack in water. Only the selected puddle is pictured.',
  { label: 'One stack inside a water puddle', zones: [circle([50, 50], 30, 'water')],
    tokens: playersAt(fullParty, [[38, 37], [50, 35], [62, 37], [36, 51], [50, 50], [64, 51], [43, 65], [57, 65]]) },
)

export const splitFlame = schematic('Extreme uses two separate puddles and two light parties. Agree on your two puddles.',
  { label: 'One light party per puddle', zones: [circle([50, 26], 20, 'water'), circle([50, 74], 20, 'water')],
    tokens: playersAt(fullParty, [[44, 20], [56, 20], [44, 32], [56, 32], [44, 68], [56, 68], [44, 80], [56, 80]]) },
)

export function shiningSlices(redIsUnsafe: boolean, cool: Tone): Zone[] {
  return [
    circle([50, 50], 44, 'neutral'),
    cone([50, 50], 44, -90, 44, redIsUnsafe ? 'danger' : 'fire'),
    cone([50, 50], 44, -45, 44, redIsUnsafe ? cool : 'danger'),
  ]
}

export function aetherchain(savage = false): ArenaDiagram {
  const cool: Tone = savage ? 'light' : 'ice'
  return {
    arena: 'circle', alternatives: true,
    description: `Two adjacent sections of the patterned floor are shown. Stand in the opposite color to the orbs circling him. ${savage ? 'Read inner or outer separately if Aetherflail is also in play.' : ''}`.trim(),
    legend: { fire: 'Red slice', ice: 'Blue slice', light: 'White slice' },
    frames: ([true, false] as const).map(red => ({
      label: red ? 'Move off red when the orbs are red' : savage ? 'Move off white when the orbs are white' : 'Move off blue when the orbs are blue',
      zones: shiningSlices(red, cool),
      tokens: [boss(), ...([38, 52, 64] as const).map((x, i) => object('orb', `cast-orb-${i}`, [x, 64], red ? 'R' : savage ? 'W' : 'B')),
        player('D1', red ? [74, 27] : [50, 20])],
    })),
  }
}

export function frostDance(extreme = false): ArenaDiagram {
  return schematic(`Example adjacent circles, not the full pattern. Wait on a later telegraph until the earlier circle resolves, then step into it. Spread for ${extreme ? 'Uplift' : 'Mist Rune'}.`,
    { label: 'Wait on a later circle', zones: [circle([50, 50], 21, 'danger'), circle([78, 50], 19, 'ice')],
      tokens: [player('D1', [77, 50])] },
    { label: 'Step into the cleared circle', zones: [circle([50, 50], 18, 'safe'), circle([78, 50], 19, 'danger')],
      tokens: [player('D1', [48, 50])] },
    { label: extreme ? 'Spread for Uplift' : 'Spread for Mist Rune', zones: [circle([75, 68], 15, 'danger'), circle([25, 68], 15, 'danger')],
      tokens: [player('D1', [75, 68], 'target'), player('H1', [25, 68], 'target'), player('T1', [50, 25])] },
  )
}

export function faerieAdds(description: string): ArenaDiagram {
  return schematic(description, {
    label: 'Split the tanked adds and switch targets',
    tokens: [object('add', 'puck', [50, 28], 'P'), object('add', 'peaseblossom', [23, 66], 'Pe'), object('add', 'mustardseed', [77, 66], 'M'),
      player('T1', [50, 15]), player('T2', [15, 55]), player('H1', [48, 61]), player('D1', [60, 69])],
  })
}

export function awakening(taker?: PlayerId): Diagram {
  if (!taker) {
    return sequence('The party assigns a caster, a healer and a melee across the three primal pillars.',
      { symbol: 'shatter', label: 'Awakened primal falls' }, { symbol: 'limit', label: 'Assigned player takes Beyond Limits', tone: 'safe' })
  }
  return schematic('Example pickup after an awakened primal. Preserve the party’s assigned Beyond Limits recipients.',
    { label: 'Defeat the awakened primal', tokens: [boss(), player(taker, [31, 66])] },
    { label: 'Assigned player collects the light', tokens: [object('tower', 'pillar', [50, 50]), player(taker, [43, 58])], paths: [[[32, 65], [39, 60]]] },
  )
}
