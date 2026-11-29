import type { SceneDiagramDefinition, TemplateDiagramDefinition } from '../../types/domain';

export function compileTemplateDiagram(def: TemplateDiagramDefinition): SceneDiagramDefinition {
  const shape = def.params?.arenaShape ?? 'circle';
  const deathWall = def.params?.deathWall ?? false;
  const bossLabel = def.params?.bossLabel ?? 'Boss';
  const animated = def.params?.animated ?? true;

  switch (def.templateId) {
    case 'point-blank-out':
      return {
        mode: 'scene',
        arena: { shape, showCardinals: true, deathWall },
        animated,
        altText: def.altText,
        legend: ['Red: Point-blank AoE', 'Green: Safe outer ring'],
        steps: [
          {
            label: 'Telegraph: Move out of melee range',
            durationMs: 2200,
            zones: [
              { id: 'aoe', type: 'circle', cx: 50, cy: 50, r: 28, style: 'danger', label: def.params?.dangerLabel ?? 'OUT' },
              { id: 'safe', type: 'ring-safe', cx: 50, cy: 50, innerR: 30, outerR: 43, label: def.params?.safeLabel ?? 'SAFE' },
            ],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50, facingDeg: 0 },
              { id: 't', kind: 'tank', label: 'T', x: 50, y: 34 },
              { id: 'h', kind: 'healer', label: 'H', x: 35, y: 60 },
              { id: 'd1', kind: 'dps', label: 'D1', x: 50, y: 66 },
              { id: 'd2', kind: 'dps', label: 'D2', x: 65, y: 60 },
            ],
            arrows: [
              { id: 'a1', fromX: 50, fromY: 34, toX: 50, toY: 16, style: 'move' },
              { id: 'a2', fromX: 35, fromY: 60, toX: 20, toY: 72, style: 'move' },
              { id: 'a3', fromX: 50, fromY: 66, toX: 50, toY: 84, style: 'move' },
              { id: 'a4', fromX: 65, fromY: 60, toX: 80, toY: 72, style: 'move' },
            ],
          },
          {
            label: 'Resolve: Stay outside AoE until hit finishes',
            durationMs: 2000,
            zones: [
              { id: 'aoe', type: 'circle', cx: 50, cy: 50, r: 28, style: 'danger', label: 'HIT' },
              { id: 'safe', type: 'ring-safe', cx: 50, cy: 50, innerR: 30, outerR: 43 },
            ],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50, facingDeg: 0, highlight: 'danger' },
              { id: 't', kind: 'tank', label: 'T', x: 50, y: 16, highlight: 'safe' },
              { id: 'h', kind: 'healer', label: 'H', x: 20, y: 72, highlight: 'safe' },
              { id: 'd1', kind: 'dps', label: 'D1', x: 50, y: 84, highlight: 'safe' },
              { id: 'd2', kind: 'dps', label: 'D2', x: 80, y: 72, highlight: 'safe' },
            ],
          },
        ],
      };

    case 'donut-in':
      return {
        mode: 'scene',
        arena: { shape, showCardinals: true, deathWall },
        animated,
        altText: def.altText,
        legend: ['Red ring: Donut AoE', 'Green center: Safe inside hitbox'],
        steps: [
          {
            label: 'Telegraph: Move inside boss hitbox',
            durationMs: 2200,
            zones: [
              { id: 'donut', type: 'donut', cx: 50, cy: 50, innerR: 18, outerR: 44, style: 'danger' },
              { id: 'safe', type: 'circle', cx: 50, cy: 50, r: 17, style: 'safe', label: def.params?.safeLabel ?? 'IN' },
            ],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50, facingDeg: 0 },
              { id: 't', kind: 'tank', label: 'T', x: 50, y: 20 },
              { id: 'h', kind: 'healer', label: 'H', x: 22, y: 68 },
              { id: 'd1', kind: 'dps', label: 'D1', x: 50, y: 80 },
              { id: 'd2', kind: 'dps', label: 'D2', x: 78, y: 68 },
            ],
            arrows: [
              { id: 'a1', fromX: 50, fromY: 20, toX: 50, toY: 38, style: 'move' },
              { id: 'a2', fromX: 22, fromY: 68, toX: 40, toY: 57, style: 'move' },
              { id: 'a3', fromX: 50, fromY: 80, toX: 50, toY: 62, style: 'move' },
              { id: 'a4', fromX: 78, fromY: 68, toX: 60, toY: 57, style: 'move' },
            ],
          },
          {
            label: 'Resolve: Safe tightly stacked under boss',
            durationMs: 2000,
            zones: [
              { id: 'donut', type: 'donut', cx: 50, cy: 50, innerR: 18, outerR: 44, style: 'danger' },
              { id: 'safe', type: 'circle', cx: 50, cy: 50, r: 17, style: 'safe', label: 'SAFE' },
            ],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50, facingDeg: 0 },
              { id: 't', kind: 'tank', label: 'T', x: 50, y: 38, highlight: 'safe' },
              { id: 'h', kind: 'healer', label: 'H', x: 40, y: 57, highlight: 'safe' },
              { id: 'd1', kind: 'dps', label: 'D1', x: 50, y: 62, highlight: 'safe' },
              { id: 'd2', kind: 'dps', label: 'D2', x: 60, y: 57, highlight: 'safe' },
            ],
          },
        ],
      };

    case 'gaze-look-away':
      return {
        mode: 'scene',
        arena: { shape, showCardinals: true, deathWall },
        animated: false,
        altText: def.altText,
        legend: ['Purple eye: Gaze attack', 'Arrows: Face character away'],
        steps: [
          {
            label: 'Turn your character away before cast finishes',
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 46, facingDeg: 180, highlight: 'gaze' },
              { id: 't', kind: 'tank', label: 'T', x: 50, y: 24, highlight: 'safe' },
              { id: 'h', kind: 'healer', label: 'H', x: 28, y: 68, highlight: 'safe' },
              { id: 'd1', kind: 'dps', label: 'D1', x: 50, y: 74, highlight: 'safe' },
              { id: 'd2', kind: 'dps', label: 'D2', x: 72, y: 68, highlight: 'safe' },
            ],
            markers: [{ id: 'eye', type: 'gaze', x: 50, y: 46, label: 'LOOK AWAY' }],
            arrows: [
              { id: 'l1', fromX: 50, fromY: 22, toX: 50, toY: 11, style: 'look-away' },
              { id: 'l2', fromX: 27, fromY: 70, toX: 16, toY: 80, style: 'look-away' },
              { id: 'l3', fromX: 50, fromY: 76, toX: 50, toY: 89, style: 'look-away' },
              { id: 'l4', fromX: 73, fromY: 70, toX: 84, toY: 80, style: 'look-away' },
            ],
          },
        ],
      };

    case 'frontal-cleave':
    case 'tankbuster-cone':
      return {
        mode: 'scene',
        arena: { shape, showCardinals: true, deathWall },
        animated: def.params?.animated ?? false,
        altText: def.altText,
        legend: ['Red cone: Frontal cleave', 'Tank faces boss North away from party'],
        steps: [
          {
            label: 'Tank points boss North; party stays behind',
            durationMs: 2200,
            zones: [
              { id: 'cone', type: 'cone', cx: 50, cy: 50, r: 40, startAngleDeg: -50, endAngleDeg: 50, style: 'danger', label: 'CLEAVE' },
              { id: 'safe', type: 'cone', cx: 50, cy: 50, r: 38, startAngleDeg: 115, endAngleDeg: 245, style: 'safe', label: 'PARTY SAFE' },
            ],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50, facingDeg: 0 },
              { id: 't', kind: 'tank', label: 'MT', x: 50, y: 27, highlight: 'danger' },
              { id: 'h', kind: 'healer', label: 'H', x: 38, y: 74, highlight: 'safe' },
              { id: 'd1', kind: 'dps', label: 'D1', x: 50, y: 78, highlight: 'safe' },
              { id: 'd2', kind: 'dps', label: 'D2', x: 62, y: 74, highlight: 'safe' },
            ],
            markers:
              def.templateId === 'tankbuster-cone'
                ? [{ id: 'tb', type: 'tankbuster', x: 50, y: 27, label: 'MITIGATE' }]
                : undefined,
          },
        ],
      };

    case 'half-room-cleave': {
      const side = def.params?.cleaveSide ?? 'right';
      const dangerX = side === 'right' ? 50 : 8;
      const safeX = side === 'right' ? 8 : 50;
      const startX = side === 'right' ? 68 : 32;
      const endX = side === 'right' ? 30 : 70;
      return {
        mode: 'scene',
        arena: { shape, showCardinals: true, deathWall },
        animated,
        altText: def.altText,
        legend: ['Red half: Cleaved side', 'Green half: Safe side'],
        steps: [
          {
            label: `Watch glowing side and cross to the safe half`,
            durationMs: 2200,
            zones: [
              { id: 'd', type: 'rect', x: dangerX, y: 10, width: 42, height: 80, style: 'danger', label: 'CLEAVE' },
              { id: 's', type: 'rect', x: safeX, y: 10, width: 42, height: 80, style: 'safe', label: 'SAFE' },
            ],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50, facingDeg: 0 },
              { id: 't', kind: 'tank', label: 'T', x: 50, y: 30 },
              { id: 'p1', kind: 'healer', label: 'H', x: startX, y: 60 },
              { id: 'p2', kind: 'dps', label: 'D', x: startX, y: 74 },
            ],
            arrows: [
              { id: 'm1', fromX: startX, fromY: 60, toX: endX, toY: 60, style: 'move' },
              { id: 'm2', fromX: startX, fromY: 74, toX: endX, toY: 74, style: 'move' },
            ],
          },
          {
            label: 'Resolve: Half-room sweep hits opposite side',
            durationMs: 1900,
            zones: [
              { id: 'd', type: 'rect', x: dangerX, y: 10, width: 42, height: 80, style: 'danger', label: 'HIT' },
              { id: 's', type: 'rect', x: safeX, y: 10, width: 42, height: 80, style: 'safe', label: 'SAFE' },
            ],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50, facingDeg: 0 },
              { id: 't', kind: 'tank', label: 'T', x: endX + (side === 'right' ? 12 : -12), y: 30, highlight: 'safe' },
              { id: 'p1', kind: 'healer', label: 'H', x: endX, y: 60, highlight: 'safe' },
              { id: 'p2', kind: 'dps', label: 'D', x: endX, y: 74, highlight: 'safe' },
            ],
          },
        ],
      };
    }

    case 'stack-group':
      return {
        mode: 'scene',
        arena: { shape, showCardinals: true, deathWall },
        animated,
        altText: def.altText,
        legend: ['Amber arrows: Shared stack marker'],
        steps: [
          {
            label: 'Stack marker appears — group tightly to share damage',
            durationMs: 2100,
            zones: [{ id: 'st', type: 'circle', cx: 50, cy: 66, r: 15, style: 'stack', label: 'STACK' }],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 40, facingDeg: 0 },
              { id: 't', kind: 'tank', label: 'T', x: 50, y: 22 },
              { id: 'h', kind: 'healer', label: 'H', x: 50, y: 66, highlight: 'stack' },
              { id: 'd1', kind: 'dps', label: 'D1', x: 26, y: 64 },
              { id: 'd2', kind: 'dps', label: 'D2', x: 74, y: 64 },
            ],
            markers: [{ id: 'm-st', type: 'stack', x: 50, y: 66 }],
            arrows: [
              { id: 'a1', fromX: 26, fromY: 64, toX: 43, toY: 66, style: 'move' },
              { id: 'a2', fromX: 74, fromY: 64, toX: 57, toY: 66, style: 'move' },
            ],
          },
          {
            label: 'Resolve: Party splits damage together',
            durationMs: 1900,
            zones: [{ id: 'st', type: 'circle', cx: 50, cy: 66, r: 15, style: 'stack' }],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 40, facingDeg: 0 },
              { id: 't', kind: 'tank', label: 'T', x: 50, y: 22 },
              { id: 'h', kind: 'healer', label: 'H', x: 50, y: 66, highlight: 'safe' },
              { id: 'd1', kind: 'dps', label: 'D1', x: 42, y: 66, highlight: 'safe' },
              { id: 'd2', kind: 'dps', label: 'D2', x: 58, y: 66, highlight: 'safe' },
            ],
            markers: [{ id: 'm-st', type: 'stack', x: 50, y: 66 }],
          },
        ],
      };

    case 'spread-clock':
      return {
        mode: 'scene',
        arena: { shape, showCardinals: true, deathWall },
        animated,
        altText: def.altText,
        legend: ['Spread rings: Do not overlap teammates'],
        steps: [
          {
            label: 'Spread markers appear — separate to clock positions',
            durationMs: 2100,
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50, facingDeg: 0 },
              { id: 'mt', kind: 'tank', label: 'MT', x: 50, y: 34 },
              { id: 'ot', kind: 'tank', label: 'OT', x: 50, y: 64 },
              { id: 'h1', kind: 'healer', label: 'H1', x: 38, y: 50 },
              { id: 'h2', kind: 'healer', label: 'H2', x: 62, y: 50 },
              { id: 'd1', kind: 'dps', label: 'D1', x: 40, y: 62 },
              { id: 'd2', kind: 'dps', label: 'D2', x: 60, y: 62 },
            ],
            arrows: [
              { id: 'a1', fromX: 50, fromY: 34, toX: 50, toY: 18, style: 'move' },
              { id: 'a2', fromX: 50, fromY: 64, toX: 50, toY: 82, style: 'move' },
              { id: 'a3', fromX: 38, fromY: 50, toX: 20, toY: 46, style: 'move' },
              { id: 'a4', fromX: 62, fromY: 50, toX: 80, toY: 46, style: 'move' },
              { id: 'a5', fromX: 40, fromY: 62, toX: 26, toY: 74, style: 'move' },
              { id: 'a6', fromX: 60, fromY: 62, toX: 74, toY: 74, style: 'move' },
            ],
          },
          {
            label: 'Resolve: Individual AoEs detonate cleanly',
            durationMs: 1900,
            zones: [
              { id: 'z1', type: 'circle', cx: 50, cy: 18, r: 10, style: 'spread' },
              { id: 'z2', type: 'circle', cx: 50, cy: 82, r: 10, style: 'spread' },
              { id: 'z3', type: 'circle', cx: 20, cy: 46, r: 10, style: 'spread' },
              { id: 'z4', type: 'circle', cx: 80, cy: 46, r: 10, style: 'spread' },
              { id: 'z5', type: 'circle', cx: 26, cy: 74, r: 10, style: 'spread' },
              { id: 'z6', type: 'circle', cx: 74, cy: 74, r: 10, style: 'spread' },
            ],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50, facingDeg: 0 },
              { id: 'mt', kind: 'tank', label: 'MT', x: 50, y: 18, highlight: 'safe' },
              { id: 'ot', kind: 'tank', label: 'OT', x: 50, y: 82, highlight: 'safe' },
              { id: 'h1', kind: 'healer', label: 'H1', x: 20, y: 46, highlight: 'safe' },
              { id: 'h2', kind: 'healer', label: 'H2', x: 80, y: 46, highlight: 'safe' },
              { id: 'd1', kind: 'dps', label: 'D1', x: 26, y: 74, highlight: 'safe' },
              { id: 'd2', kind: 'dps', label: 'D2', x: 74, y: 74, highlight: 'safe' },
            ],
          },
        ],
      };

    case 'knockback-wall':
      return {
        mode: 'scene',
        arena: { shape, showCardinals: true, deathWall: true },
        animated,
        altText: def.altText,
        legend: ['Cyan rings: Knockback source', 'Use Arm’s Length / Surecast or angle toward safe space'],
        steps: [
          {
            label: 'Move close to knockback origin (or press anti-knockback)',
            durationMs: 2200,
            zones: [{ id: 'kb', type: 'circle', cx: 50, cy: 50, r: 16, style: 'safe', label: 'STAND HERE' }],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50, facingDeg: 0 },
              { id: 'p1', kind: 'party', label: 'P', x: 50, y: 63 },
            ],
            markers: [{ id: 'mkb', type: 'knockback', x: 50, y: 50 }],
            arrows: [{ id: 'kb1', fromX: 50, fromY: 63, toX: 50, toY: 84, style: 'knockback', label: 'PUSH' }],
          },
          {
            label: 'Knockback resolves — stay inside platform edge',
            durationMs: 1900,
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50, facingDeg: 0 },
              { id: 'p1', kind: 'party', label: 'P', x: 50, y: 84, highlight: 'safe' },
            ],
            markers: [{ id: 'mkb', type: 'knockback', x: 50, y: 50 }],
          },
        ],
      };

    case 'tank-swap-buster':
      return {
        mode: 'scene',
        arena: { shape, showCardinals: true, deathWall },
        animated,
        altText: def.altText,
        legend: ['MT takes hit 1 + Vuln', 'OT Provokes during cast to take hit 2'],
        steps: [
          {
            label: 'Cast starts: MT mitigates; OT prepares Provoke',
            durationMs: 2200,
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 48, facingDeg: 0 },
              { id: 'mt', kind: 'tank', label: 'MT', x: 50, y: 26, highlight: 'danger', badge: 'HIT 1' },
              { id: 'ot', kind: 'tank', label: 'OT', x: 68, y: 34, badge: 'PROVOKE' },
              { id: 'party', kind: 'party', label: 'Party', x: 50, y: 74, highlight: 'safe' },
            ],
            markers: [{ id: 'tb1', type: 'tankbuster', x: 50, y: 26 }],
            arrows: [
              { id: 'sw1', fromX: 68, fromY: 34, toX: 50, toY: 26, style: 'move' },
              { id: 'sw2', fromX: 50, fromY: 26, toX: 32, toY: 34, style: 'move', dashed: true },
            ],
          },
          {
            label: 'Swap complete: OT holds boss for follow-up hit',
            durationMs: 2200,
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 48, facingDeg: 0 },
              { id: 'mt', kind: 'tank', label: 'MT', x: 32, y: 34, highlight: 'safe', badge: 'VULN' },
              { id: 'ot', kind: 'tank', label: 'OT', x: 50, y: 26, highlight: 'danger', badge: 'HIT 2' },
              { id: 'party', kind: 'party', label: 'Party', x: 50, y: 74, highlight: 'safe' },
            ],
            markers: [{ id: 'tb2', type: 'tankbuster', x: 50, y: 26 }],
          },
        ],
      };
  }
}
