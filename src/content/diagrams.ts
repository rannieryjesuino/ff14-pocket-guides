import type { Diagram, Point, Token, Zone } from './model'

export const player = (at: Point, id = 'player', label?: string): Token => ({ id, kind: 'player', at, label })
export const boss = (at: Point = [50, 50]): Token => ({ id: 'boss', kind: 'boss', at })
export const circle = (at: Point, radius: number, tone: Zone['tone']): Zone => ({ shape: 'circle', at, radius, tone })

export const morbolFruit: Diagram = {
  arena: 'schematic',
  description: 'Example positions. Move from the boss to a nearby fruit along the edge and interact to clear your stacks.',
  frames: [
    {
      label: 'Move to a fruit at the edge',
      tokens: [boss(), player([60, 59]), { id: 'fruit', kind: 'fruit', at: [86, 70] }],
      path: [[64, 61], [80, 68]],
    },
    {
      label: 'Interact to clear your stacks',
      tokens: [boss(), player([78, 68]), { id: 'fruit', kind: 'fruit', at: [86, 70] }],
      zones: [circle([83, 69], 13, 'safe')],
    },
  ],
}

export function pointBlank(arena: Diagram['arena'], description: string): Diagram {
  return {
    arena, description,
    frames: [{
      label: 'Step outside the circle',
      tokens: [boss(), player([83, 68])],
      zones: [circle([50, 50], 25, 'danger')],
      path: [[64, 59], [78, 66]],
    }],
  }
}

export const lookAway: Diagram = {
  arena: 'schematic',
  description: 'Turn your character to face away from the source of the gaze.',
  frames: [{ label: 'Face away from the boss', tokens: [boss([30, 50]), player([57, 50])], path: [[63, 50], [84, 50]] }],
}

export const iceBlock: Diagram = {
  arena: 'deck',
  description: 'Example knockback direction. Stand between the wind and the ice so the block catches you.',
  frames: [
    {
      label: 'Get in line with the ice block',
      tokens: [boss([22, 50]), player([59, 50])],
      zones: [{ shape: 'rect', at: [85, 41], width: 8, height: 18, tone: 'ice' }],
      path: [[65, 50], [81, 50]],
    },
    {
      label: 'Let the ice stop the knockback',
      tokens: [boss([22, 50]), player([80, 50])],
      zones: [{ shape: 'rect', at: [85, 41], width: 8, height: 18, tone: 'ice' }, circle([79, 50], 8, 'safe')],
    },
  ],
}

export const flail: Diagram = {
  arena: 'square',
  description: 'Example from overhead. One entire half is dangerous. Read the raised flail in game to identify which half.',
  frames: [
    {
      label: 'Identify the side with the spinning flail',
      tokens: [boss(), player([35, 70])],
      zones: [{ shape: 'rect', at: [50, 6], width: 44, height: 88, tone: 'danger' }],
    },
    {
      label: 'Cross to the opposite half if needed',
      tokens: [boss(), player([35, 70])],
      zones: [
        { shape: 'rect', at: [50, 6], width: 44, height: 88, tone: 'danger' },
        { shape: 'rect', at: [6, 6], width: 44, height: 88, tone: 'safe' },
      ],
      path: [[65, 70], [42, 70]],
    },
  ],
}

export const phantomRune: Diagram = {
  arena: 'square',
  description: 'The tell determines which pattern happens. The two frames show alternatives.',
  frames: [
    { label: 'Wings open: move out', tokens: [boss(), player([82, 74])], zones: [circle([50, 50], 28, 'danger')] },
    { label: 'Staff spins: move underneath', tokens: [boss(), player([52, 56])], zones: [{ shape: 'ring', at: [50, 50], radius: 64, inner: 13, tone: 'danger' }, circle([50, 50], 13, 'safe')] },
  ],
}

function partyTokens(points: Point[]): Token[] {
  return points.map((at, i) => player(at, `player-${i}`))
}

export const flameRune: Diagram = {
  arena: 'schematic',
  description: 'Example grouping. In Normal, the party shares one stack in water. The diagram focuses on the selected puddle.',
  frames: [{
    label: 'Share the stack inside water',
    zones: [circle([50, 50], 24, 'water')],
    tokens: partyTokens([[42, 43], [50, 43], [58, 43], [42, 51], [50, 51], [58, 51], [46, 59], [54, 59]]),
  }],
}

export const splitFlame: Diagram = {
  arena: 'schematic',
  description: 'Example group positions. In Extreme, the two light parties share separate stacks in separate puddles.',
  frames: [{
    label: 'One light party per chosen puddle',
    zones: [circle([50, 24], 15, 'water'), circle([50, 76], 15, 'water')],
    tokens: partyTokens([[46, 20], [54, 20], [46, 28], [54, 28], [46, 72], [54, 72], [46, 80], [54, 80]]),
  }],
}

export const fourfold: Diagram = {
  arena: 'schematic',
  description: 'Schematic for one resolving timer pair. The red holder stands farther from the party than the purple holder. Other players keep assigned distances.',
  frames: [{
    label: 'Red farther out, purple closer in',
    tokens: [player([79, 23], 'red', 'R'), player([43, 45], 'purple', 'P'), player([50, 61], 'party'), player([37, 57], 'party-2'), player([50, 48], 'party-3')],
    zones: [circle([79, 23], 10, 'danger'), circle([43, 45], 9, 'neutral')],
  }],
}

export const awakening: Diagram = {
  arena: 'schematic',
  description: 'Example pillar pickup sequence after an awakened primal. Use the party’s assigned recipients.',
  frames: [
    { label: 'Defeat the awakened primal', tokens: [boss(), player([31, 66], 'assigned', 'A')] },
    { label: 'Assigned player takes the pillar', tokens: [{ id: 'pillar', kind: 'tower', at: [50, 50] }, player([42, 56], 'assigned', 'A')], path: [[32, 63], [40, 57]] },
  ],
}
