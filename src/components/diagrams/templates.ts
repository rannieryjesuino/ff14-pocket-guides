import type { SceneDiagramDefinition, TemplateDiagramDefinition } from '../../types/domain';

export function compileTemplateDiagram(def: TemplateDiagramDefinition): SceneDiagramDefinition {
  const shape = def.params?.arenaShape ?? 'circle';
  const deathWall = def.params?.deathWall ?? false;
  const bossLabel = def.params?.bossLabel ?? 'Boss';
  const animated = def.params?.animated ?? true;
  const partySize = def.params?.partySize ?? 4;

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
              { id: 't1', kind: 'tank', label: 'T1', x: 50, y: 34 },
              { id: 'h1', kind: 'healer', label: 'H1', x: 35, y: 60 },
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
              { id: 't1', kind: 'tank', label: 'T1', x: 50, y: 16, highlight: 'safe' },
              { id: 'h1', kind: 'healer', label: 'H1', x: 20, y: 72, highlight: 'safe' },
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
              { id: 't1', kind: 'tank', label: 'T1', x: 50, y: 20 },
              { id: 'h1', kind: 'healer', label: 'H1', x: 22, y: 68 },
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
              { id: 't1', kind: 'tank', label: 'T1', x: 50, y: 38, highlight: 'safe' },
              { id: 'h1', kind: 'healer', label: 'H1', x: 40, y: 57, highlight: 'safe' },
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
              { id: 't1', kind: 'tank', label: 'T1', x: 50, y: 24, highlight: 'safe' },
              { id: 'h1', kind: 'healer', label: 'H1', x: 28, y: 68, highlight: 'safe' },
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
        legend: ['Red cone: Frontal cleave', 'T1 faces boss North away from party'],
        steps: [
          {
            label:
              partySize === 8
                ? 'T1 faces boss North & mitigates; rest of party stays behind'
                : 'T1 points boss North; party stays safely behind',
            durationMs: 2200,
            zones: [
              { id: 'cone', type: 'cone', cx: 50, cy: 50, r: 40, startAngleDeg: -50, endAngleDeg: 50, style: 'danger', label: def.params?.dangerLabel ?? 'CLEAVE' },
              { id: 'safe', type: 'cone', cx: 50, cy: 50, r: 38, startAngleDeg: 115, endAngleDeg: 245, style: 'safe', label: 'PARTY SAFE' },
            ],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50, facingDeg: 0 },
              { id: 't1', kind: 'tank', label: 'T1', x: 50, y: 27, highlight: 'danger' },
              ...(partySize === 8 ? [{ id: 't2', kind: 'tank' as const, label: 'T2', x: 64, y: 34 }] : []),
              { id: 'h1', kind: 'healer', label: 'H1', x: 36, y: 74, highlight: 'safe' },
              { id: 'd1', kind: 'dps', label: 'D1', x: 50, y: 78, highlight: 'safe' },
              { id: 'd2', kind: 'dps', label: 'D2', x: 64, y: 74, highlight: 'safe' },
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
      const endX = side === 'right' ? 28 : 72;
      return {
        mode: 'scene',
        arena: { shape, showCardinals: true, deathWall },
        animated,
        altText: def.altText,
        legend: ['Red half: Cleaved side', 'Green half: Safe side'],
        steps: [
          {
            label: 'Watch glowing side and cross to the safe half',
            durationMs: 2200,
            zones: [
              { id: 'd', type: 'rect', x: dangerX, y: 10, width: 42, height: 80, style: 'danger', label: 'CLEAVE' },
              { id: 's', type: 'rect', x: safeX, y: 10, width: 42, height: 80, style: 'safe', label: 'SAFE' },
            ],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50, facingDeg: 0 },
              { id: 't1', kind: 'tank', label: 'T1', x: 50, y: 28 },
              { id: 'h1', kind: 'healer', label: 'H1', x: startX, y: 58 },
              { id: 'd1', kind: 'dps', label: 'D1', x: startX, y: 76 },
            ],
            arrows: [
              { id: 'm1', fromX: startX, fromY: 58, toX: endX, toY: 58, style: 'move' },
              { id: 'm2', fromX: startX, fromY: 76, toX: endX, toY: 76, style: 'move' },
            ],
          },
          {
            label: 'Resolve: Half-room sweep hits cleaved side',
            durationMs: 1900,
            zones: [
              { id: 'd', type: 'rect', x: dangerX, y: 10, width: 42, height: 80, style: 'danger', label: 'HIT' },
              { id: 's', type: 'rect', x: safeX, y: 10, width: 42, height: 80, style: 'safe', label: 'SAFE' },
            ],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50, facingDeg: 0 },
              { id: 't1', kind: 'tank', label: 'T1', x: endX + (side === 'right' ? 12 : -12), y: 28, highlight: 'safe' },
              { id: 'h1', kind: 'healer', label: 'H1', x: endX, y: 58, highlight: 'safe' },
              { id: 'd1', kind: 'dps', label: 'D1', x: endX, y: 76, highlight: 'safe' },
            ],
          },
        ],
      };
    }

    case 'flank-cleave':
      return {
        mode: 'scene',
        arena: { shape, showCardinals: true, deathWall },
        animated,
        altText: def.altText,
        legend: ['Red flanks: Left & Right cleaved', 'Green front/back: Safe'],
        steps: [
          {
            label: 'Wings flare — move directly behind (or in front of) boss',
            durationMs: 2100,
            zones: [
              { id: 'l', type: 'cone', cx: 50, cy: 50, r: 42, startAngleDeg: 215, endAngleDeg: 325, style: 'danger', label: 'FLANK' },
              { id: 'r', type: 'cone', cx: 50, cy: 50, r: 42, startAngleDeg: 35, endAngleDeg: 145, style: 'danger', label: 'FLANK' },
              { id: 's', type: 'cone', cx: 50, cy: 50, r: 38, startAngleDeg: 145, endAngleDeg: 215, style: 'safe', label: 'SAFE' },
            ],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50, facingDeg: 0 },
              { id: 't1', kind: 'tank', label: 'T1', x: 50, y: 25, highlight: 'safe' },
              { id: 'h1', kind: 'healer', label: 'H1', x: 26, y: 54 },
              { id: 'd1', kind: 'dps', label: 'D1', x: 74, y: 54 },
            ],
            arrows: [
              { id: 'a1', fromX: 26, fromY: 54, toX: 43, toY: 74, style: 'move' },
              { id: 'a2', fromX: 74, fromY: 54, toX: 57, toY: 74, style: 'move' },
            ],
          },
          {
            label: 'Flanks cleave cleanly — party safe directly behind boss',
            durationMs: 1900,
            zones: [
              { id: 'l', type: 'cone', cx: 50, cy: 50, r: 42, startAngleDeg: 215, endAngleDeg: 325, style: 'danger' },
              { id: 'r', type: 'cone', cx: 50, cy: 50, r: 42, startAngleDeg: 35, endAngleDeg: 145, style: 'danger' },
              { id: 's', type: 'cone', cx: 50, cy: 50, r: 38, startAngleDeg: 145, endAngleDeg: 215, style: 'safe', label: 'SAFE' },
            ],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50, facingDeg: 0 },
              { id: 't1', kind: 'tank', label: 'T1', x: 50, y: 25, highlight: 'safe' },
              { id: 'h1', kind: 'healer', label: 'H1', x: 43, y: 74, highlight: 'safe' },
              { id: 'd1', kind: 'dps', label: 'D1', x: 57, y: 74, highlight: 'safe' },
            ],
          },
        ],
      };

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
              { id: 't1', kind: 'tank', label: 'T1', x: 50, y: 22 },
              { id: 'h1', kind: 'healer', label: 'H1', x: 50, y: 66, highlight: 'stack' },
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
              { id: 't1', kind: 'tank', label: 'T1', x: 50, y: 22 },
              { id: 'h1', kind: 'healer', label: 'H1', x: 50, y: 66, highlight: 'safe' },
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
            label: 'Spread markers appear — separate cleanly around boss',
            durationMs: 2100,
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50, facingDeg: 0 },
              { id: 't1', kind: 'tank', label: 'T1', x: 50, y: 34 },
              { id: 't2', kind: 'tank', label: 'T2', x: 50, y: 64 },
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
              { id: 't1', kind: 'tank', label: 'T1', x: 50, y: 18, highlight: 'safe' },
              { id: 't2', kind: 'tank', label: 'T2', x: 50, y: 82, highlight: 'safe' },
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
        legend: ['Cyan rings: Knockback origin', 'Angle toward open arena or use Arm’s Length / Surecast'],
        steps: [
          {
            label: 'Move close to knockback origin (or press anti-knockback)',
            durationMs: 2200,
            zones: [{ id: 'kb', type: 'circle', cx: 50, cy: 50, r: 16, style: 'safe', label: 'CLOSE' }],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50, facingDeg: 0 },
              { id: 't1', kind: 'tank', label: 'T1', x: 50, y: 36 },
              { id: 'h1', kind: 'healer', label: 'H1', x: 40, y: 62 },
              { id: 'd1', kind: 'dps', label: 'D1', x: 60, y: 62 },
            ],
            markers: [{ id: 'mkb', type: 'knockback', x: 50, y: 50 }],
            arrows: [{ id: 'kb1', fromX: 50, fromY: 64, toX: 50, toY: 84, style: 'knockback', label: 'PUSH' }],
          },
          {
            label: 'Knockback resolves — stay inside platform edge',
            durationMs: 1900,
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50, facingDeg: 0 },
              { id: 't1', kind: 'tank', label: 'T1', x: 50, y: 18, highlight: 'safe' },
              { id: 'h1', kind: 'healer', label: 'H1', x: 32, y: 80, highlight: 'safe' },
              { id: 'd1', kind: 'dps', label: 'D1', x: 68, y: 80, highlight: 'safe' },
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
        legend: ['T1 takes hit 1 + Vuln', 'T2 Provokes during cast to take hit 2'],
        steps: [
          {
            label: 'Cast starts: T1 mitigates; T2 prepares Provoke',
            durationMs: 2200,
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 48, facingDeg: 0 },
              { id: 't1', kind: 'tank', label: 'T1', x: 50, y: 26, highlight: 'danger', badge: 'HIT 1' },
              { id: 't2', kind: 'tank', label: 'T2', x: 68, y: 34, badge: 'PROVOKE' },
              { id: 'h1', kind: 'healer', label: 'H1', x: 38, y: 74, highlight: 'safe' },
              { id: 'd1', kind: 'dps', label: 'D1', x: 62, y: 74, highlight: 'safe' },
            ],
            markers: [{ id: 'tb1', type: 'tankbuster', x: 50, y: 26 }],
            arrows: [
              { id: 'sw1', fromX: 68, fromY: 34, toX: 50, toY: 26, style: 'move' },
              { id: 'sw2', fromX: 50, fromY: 26, toX: 32, toY: 34, style: 'move', dashed: true },
            ],
          },
          {
            label: 'Swap complete: T2 holds boss for follow-up hit',
            durationMs: 2200,
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 48, facingDeg: 0 },
              { id: 't1', kind: 'tank', label: 'T1', x: 32, y: 34, highlight: 'safe', badge: 'VULN' },
              { id: 't2', kind: 'tank', label: 'T2', x: 50, y: 26, highlight: 'danger', badge: 'HIT 2' },
              { id: 'h1', kind: 'healer', label: 'H1', x: 38, y: 74, highlight: 'safe' },
              { id: 'd1', kind: 'dps', label: 'D1', x: 62, y: 74, highlight: 'safe' },
            ],
            markers: [{ id: 'tb2', type: 'tankbuster', x: 50, y: 26 }],
          },
        ],
      };

    case 'line-aoe':
      return {
        mode: 'scene',
        arena: { shape, showCardinals: false, deathWall },
        animated: def.params?.animated ?? false,
        altText: def.altText,
        legend: ['Red line: Targeted beam AoE', 'Sidestep perpendicular to line'],
        steps: [
          {
            label: 'Boss targets a player — sidestep out of the line laser',
            zones: [
              { id: 'ln', type: 'rect', x: 43, y: 44, width: 14, height: 48, style: 'danger', label: def.params?.dangerLabel ?? 'LINE' },
            ],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 38, facingDeg: 180 },
              { id: 't1', kind: 'tank', label: 'T1', x: 50, y: 18, highlight: 'safe' },
              { id: 'h1', kind: 'healer', label: 'H1', x: 26, y: 66, highlight: 'safe' },
              { id: 'd1', kind: 'dps', label: 'D1', x: 50, y: 74, highlight: 'danger' },
              { id: 'd2', kind: 'dps', label: 'D2', x: 74, y: 66, highlight: 'safe' },
            ],
            arrows: [{ id: 'ss', fromX: 50, fromY: 74, toX: 66, toY: 74, style: 'move', label: 'STEP' }],
          },
        ],
      };

    case 'puddle-dodge':
      return {
        mode: 'scene',
        arena: { shape, showCardinals: false, deathWall },
        animated: def.params?.animated ?? false,
        altText: def.altText,
        legend: ['Red circles: Targeted AoEs', 'Step out onto clean ground'],
        steps: [
          {
            label: 'Step out of targeted ground circles before detonation',
            zones: [
              { id: 'p1', type: 'circle', cx: 30, cy: 66, r: 12, style: 'danger' },
              { id: 'p2', type: 'circle', cx: 68, cy: 64, r: 12, style: 'danger' },
            ],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 36, facingDeg: 0 },
              { id: 't1', kind: 'tank', label: 'T1', x: 50, y: 18, highlight: 'safe' },
              { id: 'h1', kind: 'healer', label: 'H1', x: 30, y: 66 },
              { id: 'd1', kind: 'dps', label: 'D1', x: 68, y: 64 },
              { id: 'd2', kind: 'dps', label: 'D2', x: 50, y: 74, highlight: 'safe' },
            ],
            arrows: [
              { id: 'a1', fromX: 30, fromY: 66, toX: 16, toY: 54, style: 'move' },
              { id: 'a2', fromX: 68, fromY: 64, toX: 82, toY: 52, style: 'move' },
            ],
          },
        ],
      };

    case 'raidwide-mitigate':
      return {
        mode: 'scene',
        arena: { shape, showCardinals: false, deathWall },
        animated: false,
        altText: def.altText,
        legend: ['Arena-wide damage: Group for shields/heals', 'Tanks & DPS layer Reprisal / Addle'],
        steps: [
          {
            label: def.params?.actionLabel ?? 'Group near center for raid shields & AoE heals',
            zones: [
              { id: 'rw', type: 'circle', cx: 50, cy: 50, r: 42, style: 'fire' },
              { id: 'heal', type: 'circle', cx: 50, cy: 62, r: 22, style: 'safe', label: 'HEAL RANGE' },
            ],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 36, facingDeg: 0, highlight: 'danger', badge: 'RAIDWIDE' },
              { id: 't1', kind: 'tank', label: 'T1', x: 50, y: 18, badge: 'MIT' },
              ...(partySize === 8 ? [{ id: 't2', kind: 'tank' as const, label: 'T2', x: 66, y: 24 }] : []),
              { id: 'h1', kind: 'healer', label: 'H1', x: 42, y: 64, highlight: 'safe', badge: 'SHIELD' },
              ...(partySize === 8 ? [{ id: 'h2', kind: 'healer' as const, label: 'H2', x: 58, y: 64, highlight: 'safe' as const }] : []),
              { id: 'd1', kind: 'dps', label: 'D1', x: 34, y: 54 },
              { id: 'd2', kind: 'dps', label: 'D2', x: 66, y: 54 },
            ],
          },
        ],
      };

    case 'adds-priority': {
      const adds = def.params?.addLabels ?? ['Add 1', 'Add 2', 'Add 3'];
      return {
        mode: 'scene',
        arena: { shape, showCardinals: true, deathWall },
        animated: false,
        altText: def.altText,
        legend: ['Triangles: Priority adds', 'DPS burn adds first; Tanks hold aggro'],
        steps: [
          {
            label: def.params?.actionLabel ?? 'Switch targets and burn adds down immediately',
            entities: [
              { id: 'add1', kind: 'add', label: adds[0] ?? 'Add', x: 76, y: 48, highlight: 'danger', badge: '#1 KILL' },
              { id: 'add2', kind: 'add', label: adds[1] ?? 'Add', x: 50, y: 78, badge: '#2' },
              ...(adds[2] ? [{ id: 'add3', kind: 'add' as const, label: adds[2], x: 24, y: 48, badge: '#3' }] : []),
              { id: 't1', kind: 'tank', label: 'T1', x: 38, y: 36 },
              ...(partySize >= 8 ? [{ id: 't2', kind: 'tank' as const, label: 'T2', x: 62, y: 36 }] : []),
              { id: 'h1', kind: 'healer', label: 'H1', x: 50, y: 52 },
              { id: 'd1', kind: 'dps', label: 'D1', x: 66, y: 54, highlight: 'safe' },
              { id: 'd2', kind: 'dps', label: 'D2', x: 66, y: 66, highlight: 'safe' },
            ],
            arrows: [
              { id: 'f1', fromX: 66, fromY: 54, toX: 74, toY: 50, style: 'move' },
              { id: 'f2', fromX: 66, fromY: 66, toX: 74, toY: 54, style: 'move' },
            ],
          },
        ],
      };
    }

    case 'tower-soak':
      return {
        mode: 'scene',
        arena: { shape, showCardinals: true, deathWall },
        animated: false,
        altText: def.altText,
        legend: ['Gold circles: Towers — at least 1 player per circle'],
        steps: [
          {
            label: 'Ensure every glowing tower circle has at least 1 player inside',
            zones: [
              { id: 'tw1', type: 'circle', cx: 28, cy: 28, r: 12, style: 'tower' },
              { id: 'tw2', type: 'circle', cx: 72, cy: 28, r: 12, style: 'tower' },
              { id: 'tw3', type: 'circle', cx: 28, cy: 72, r: 12, style: 'tower' },
              { id: 'tw4', type: 'circle', cx: 72, cy: 72, r: 12, style: 'tower' },
            ],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50 },
              { id: 't1', kind: 'tank', label: 'T1', x: 28, y: 28, highlight: 'safe' },
              { id: 'h1', kind: 'healer', label: 'H1', x: 72, y: 28, highlight: 'safe' },
              { id: 'd1', kind: 'dps', label: 'D1', x: 28, y: 72, highlight: 'safe' },
              { id: 'd2', kind: 'dps', label: 'D2', x: 72, y: 72, highlight: 'safe' },
            ],
          },
        ],
      };

    case 'tether-stretch':
      return {
        mode: 'scene',
        arena: { shape, showCardinals: true, deathWall },
        animated,
        altText: def.altText,
        legend: ['Red tether: Run opposite directions to snap chain'],
        steps: [
          {
            label: 'Tether links partners — run apart toward opposite safe corners',
            durationMs: 2100,
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50 },
              { id: 't1', kind: 'tank', label: 'T1', x: 42, y: 38, highlight: 'tether' },
              { id: 'd1', kind: 'dps', label: 'D1', x: 58, y: 62, highlight: 'tether' },
              { id: 'h1', kind: 'healer', label: 'H1', x: 38, y: 58 },
            ],
            arrows: [
              { id: 'tt', fromX: 42, fromY: 38, toX: 58, toY: 62, style: 'tether', label: 'STRETCH' },
              { id: 'm1', fromX: 42, fromY: 38, toX: 22, toY: 20, style: 'move' },
              { id: 'm2', fromX: 58, fromY: 62, toX: 78, toY: 80, style: 'move' },
            ],
          },
          {
            label: 'Tether snaps cleanly once stretched far apart',
            durationMs: 1900,
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50 },
              { id: 't1', kind: 'tank', label: 'T1', x: 22, y: 20, highlight: 'safe', badge: 'SNAPPED' },
              { id: 'd1', kind: 'dps', label: 'D1', x: 78, y: 80, highlight: 'safe', badge: 'SNAPPED' },
              { id: 'h1', kind: 'healer', label: 'H1', x: 38, y: 58, highlight: 'safe' },
            ],
          },
        ],
      };

    case 'freeze-stop':
      return {
        mode: 'scene',
        arena: { shape, showCardinals: false, deathWall },
        animated: false,
        altText: def.altText,
        legend: ['Purple arena tint: Stop moving & sheath/cancel casts until clear'],
        steps: [
          {
            label: 'STOP ALL MOVEMENT until floor darkness fades completely',
            zones: [
              { id: 'frz', type: 'circle', cx: 50, cy: 50, r: 42, style: 'void' },
            ],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 40, badge: 'STOP MOVING' },
              { id: 't1', kind: 'tank', label: 'T1', x: 50, y: 20, highlight: 'safe' },
              { id: 'h1', kind: 'healer', label: 'H1', x: 32, y: 68, highlight: 'safe' },
              { id: 'd1', kind: 'dps', label: 'D1', x: 50, y: 74, highlight: 'safe' },
              { id: 'd2', kind: 'dps', label: 'D2', x: 68, y: 68, highlight: 'safe' },
            ],
          },
        ],
      };

    case 'cleanse-esuna':
      return {
        mode: 'scene',
        arena: { shape, showCardinals: false, deathWall },
        animated: false,
        altText: def.altText,
        legend: ['DOOM badge (white cleansable bar): Healer casts Esuna immediately'],
        steps: [
          {
            label: 'Healers Esuna Doom targets immediately; stay in heal range',
            zones: [
              { id: 'rng', type: 'circle', cx: 50, cy: 62, r: 24, style: 'safe', label: 'ESUNA RANGE' },
            ],
            markers: [
              { id: 'dm1', type: 'doom', x: 38, y: 68, label: 'DOOM' },
              { id: 'dm2', type: 'doom', x: 64, y: 68, label: 'DOOM' },
            ],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 28 },
              { id: 't1', kind: 'tank', label: 'T1', x: 50, y: 14 },
              { id: 'h1', kind: 'healer', label: 'H1', x: 50, y: 54, highlight: 'safe', badge: 'ESUNA' },
              { id: 'd1', kind: 'dps', label: 'D1', x: 38, y: 68, highlight: 'danger' },
              { id: 'd2', kind: 'dps', label: 'D2', x: 64, y: 68, highlight: 'danger' },
            ],
            arrows: [
              { id: 'es1', fromX: 50, fromY: 54, toX: 41, toY: 64, style: 'tether-safe' },
              { id: 'es2', fromX: 50, fromY: 54, toX: 61, toY: 64, style: 'tether-safe' },
            ],
          },
        ],
      };

    case 'expanding-rings':
      return {
        mode: 'scene',
        arena: { shape, showCardinals: true, deathWall },
        animated,
        altText: def.altText,
        legend: ['Blue circles: Sequential ice blasts — wait outer, step into center'],
        steps: [
          {
            label: 'Step 1: Wait on outer edge while center ice blast detonates first',
            durationMs: 2100,
            zones: [
              { id: 'ic0', type: 'circle', cx: 50, cy: 50, r: 22, style: 'ice', label: 'BLAST 1' },
              { id: 'sf0', type: 'ring-safe', cx: 50, cy: 50, innerR: 28, outerR: 42 },
            ],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50 },
              { id: 't1', kind: 'tank', label: 'T1', x: 50, y: 18, highlight: 'safe' },
              { id: 'h1', kind: 'healer', label: 'H1', x: 20, y: 66, highlight: 'safe' },
              { id: 'd1', kind: 'dps', label: 'D1', x: 80, y: 66, highlight: 'safe' },
            ],
            arrows: [
              { id: 'm1', fromX: 50, fromY: 18, toX: 50, toY: 36, style: 'move' },
              { id: 'm2', fromX: 20, fromY: 66, toX: 40, toY: 56, style: 'move' },
              { id: 'm3', fromX: 80, fromY: 66, toX: 60, toY: 56, style: 'move' },
            ],
          },
          {
            label: 'Step 2: Step INTO center immediately as outer ring blasts fire',
            durationMs: 2100,
            zones: [
              { id: 'ic1', type: 'donut', cx: 50, cy: 50, innerR: 22, outerR: 44, style: 'ice', label: 'BLAST 2' },
              { id: 'sf1', type: 'circle', cx: 50, cy: 50, r: 20, style: 'safe', label: 'CENTER SAFE' },
            ],
            entities: [
              { id: 'boss', kind: 'boss', label: bossLabel, x: 50, y: 50 },
              { id: 't1', kind: 'tank', label: 'T1', x: 50, y: 36, highlight: 'safe' },
              { id: 'h1', kind: 'healer', label: 'H1', x: 40, y: 56, highlight: 'safe' },
              { id: 'd1', kind: 'dps', label: 'D1', x: 60, y: 56, highlight: 'safe' },
            ],
          },
        ],
      };
  }
}
