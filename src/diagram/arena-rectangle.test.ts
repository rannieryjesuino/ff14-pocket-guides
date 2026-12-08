import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ArenaSvg } from './ArenaSvg';
import type { ArenaDef, DiagramDef } from './types';
import { validateDiagram } from '../content/validate';

function renderArena(arena: ArenaDef) {
  const def: DiagramDef = { arena, steps: [{ caption: 'resolve' }], entities: [], effects: [{ kind: 'raidwide' }], alt: 'Arena' };
  return renderToStaticMarkup(createElement(ArenaSvg, { def, step: 0, progress: 1 }));
}

describe('arena boundaries and clipping', () => {
  it('uses the rectangle dimensions for clip, floor, rim, hazard and compass', () => {
    const svg = renderArena({ shape: 'rectangle', heightRatio: 0.8, edge: 'deadly' });
    expect(svg).toMatch(/<clipPath[^>]*><rect x="-50" y="-40" width="100" height="80"/);
    expect(svg).toContain('class="arena-hazard" x="-53" y="-43" width="106" height="86"');
    expect(svg).toMatch(/class="arena-floor"><rect x="-50" y="-40" width="100" height="80"/);
    expect(svg).toMatch(/class="arena-rim"><rect x="-50" y="-40" width="100" height="80"/);
    expect(svg).toMatch(/<g clip-path="url\(#clip-[^)]+\)">/);
    expect(svg).toContain('class="floor-guide" x1="0" y1="-40" x2="0" y2="40"');
    expect(svg).toContain('class="floor-guide" x1="-50" y1="0" x2="50" y2="0"');
    expect(svg).toContain('class="arena-compass" x="0" y="-41.6"');
  });
  it('scales both rectangle axes and the deadly rim', () => {
    const svg = renderArena({ shape: 'rectangle', heightRatio: 0.8, scale: 0.5, edge: 'deadly' });
    expect(svg).toMatch(/<clipPath[^>]*><rect x="-25" y="-20" width="50" height="40"/);
    expect(svg).toContain('class="arena-hazard" x="-28" y="-23" width="56" height="46"');
  });
  it('retains circle and square clip, edge and axes', () => {
    const circle = renderArena({ shape: 'circle', edge: 'deadly' });
    expect(circle).toMatch(/<clipPath[^>]*><circle cx="0" cy="0" r="50"/);
    expect(circle).toContain('class="arena-hazard" cx="0" cy="0" r="53"');
    const square = renderArena({ shape: 'square', edge: 'deadly' });
    expect(square).toMatch(/<clipPath[^>]*><rect x="-50" y="-50" width="100" height="100"/);
    expect(square).toContain('class="arena-hazard" x="-53" y="-53" width="106" height="106"');
    for (const svg of [circle, square]) expect(svg).toContain('class="floor-guide" x1="0" y1="-50" x2="0" y2="50"');
  });
  it('rejects invalid rectangle proportions', () => {
    const def: DiagramDef = { arena: { shape: 'rectangle', heightRatio: 0 }, steps: [{ caption: 'x' }], entities: [], effects: [], alt: 'x' };
    expect(validateDiagram(def)).toContain('rectangle heightRatio must be greater than 0 and at most 1');
  });
});
