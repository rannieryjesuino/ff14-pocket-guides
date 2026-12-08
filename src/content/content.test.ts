import { describe, expect, it } from 'vitest';
import { atStepVec } from '../diagram/geometry';
import {
  duties,
  getDuty,
  getGuideMeta,
  getLoadedGuide,
  guideCoverage,
  guideIndex,
  loadAllGuides,
  loadGuide,
  roulettes,
  search,
} from './index';
import { validateContent, validateDiagram } from './validate';
import { filterCatalog } from './filter';
import { resolveMechanic, strategyFor, summaryMechanics } from './resolve';
import type { Guide } from './types';
import type { PlayerEntity, Vec } from '../diagram/types';

const guides = await loadAllGuides();
describe('Heavyweight M3 tether resolve', () => {
  it('puts each tank between its portal and threatened rock', () => {
    const guide = guides.find((g) => g.dutyId === 'aac-heavyweight-m3')!;
    const diagram = guide.encounters[0]!.mechanics.find((m) => m.id === 'fatality')!.diagram!;
    const tanks = diagram.entities.filter((e): e is PlayerEntity => e.kind === 'player' && e.role === 'tank');
    expect(tanks.map((tank) => atStepVec(tank.pos, 1))).toEqual([[0, -35], [0, 35]]);
  });
});

describe('Heavyweight M2 fire explosion resolve', () => {
  it('keeps player centers clear of both illustrative blasts', () => {
    const guide = guides.find((g) => g.dutyId === 'aac-heavyweight-m2')!;
    const diagram = guide.encounters[0]!.mechanics.find((m) => m.id === 'wave-fire')!.diagram!;
    const players = diagram.entities.filter((e): e is PlayerEntity => e.kind === 'player');
    for (const player of players) {
      const [x, y] = atStepVec(player.pos, 1);
      expect(Math.hypot(x + 28, y + 28)).toBeGreaterThan(16);
      expect(Math.hypot(x - 28, y - 28)).toBeGreaterThan(16);
    }
  });
});

describe('Cruiserweight M4 resolve geometry', () => {
  const guide = guides.find((g) => g.dutyId === 'aac-cruiserweight-m4')!;
  const diagram = (id: string) => guide.encounters[0]!.mechanics.find((m) => m.id === id)!.diagram!;

  it('stacks only both tanks in the Great Divide line while non-tanks stay clear', () => {
    const d = diagram('great-divide');
    const tanks = d.entities.filter((e) => e.kind === 'player' && e.role === 'tank').map((e) => atStepVec(e.pos, 1));
    const others = d.entities.filter((e) => e.kind === 'player' && e.role !== 'tank').map((e) => atStepVec(e.pos, 1));
    expect(tanks).toHaveLength(2);
    expect(others).toHaveLength(6);
    for (const [x, y] of tanks) {
      expect(Math.abs(x)).toBeLessThan(7);
      expect(y).toBeLessThan(0);
    }
    expect(Math.hypot(tanks[0]![0] - tanks[1]![0], tanks[0]![1] - tanks[1]![1])).toBeGreaterThanOrEqual(12);
    for (const [x, y] of others) expect(Math.abs(x) >= 7 || y >= 0).toBe(true);
  });

  it("places Wolves' Reign moved boss and cone at opposite end of dash with safe flanks", () => {
    const d = diagram('wolves-reign');
    expect(d.entities.filter((e) => e.kind === 'add')).toHaveLength(3);
    const b = d.entities.find((e) => e.kind === 'boss')!;
    expect(atStepVec(b.pos, 3)).toEqual([0, 40]);
    const ps = d.entities.filter((e) => e.kind === 'player').map((e) => atStepVec(e.pos, 3));
    expect(ps).toHaveLength(8);
    for (const [x, y] of ps) {
      expect(Math.hypot(x, y)).toBeLessThan(50);
      expect(Math.abs(x)).toBeGreaterThan(40 - y);
    }
  });

  it('keeps Beckon Moonlight party in safe quarters and Shadowchase behind five clones', () => {
    const moon = diagram('beckon-moonlight');
    expect(moon.entities.filter((e) => e.kind === 'add')).toHaveLength(4);
    for (const p of moon.entities.filter((e) => e.kind === 'player')) {
      for (const s of [1, 2]) {
        const [x, y] = atStepVec(p.pos, s);
        expect(x).toBeLessThan(0);
        expect(y).toBeLessThan(0);
      }
      for (const s of [3, 4]) {
        const [x, y] = atStepVec(p.pos, s);
        expect(x).toBeGreaterThan(0);
        expect(y).toBeGreaterThan(0);
      }
    }
    const chase = diagram('shadowchase');
    expect(chase.entities.filter((e) => e.kind === 'add')).toHaveLength(5);
    for (const p of chase.entities.filter((e) => e.kind === 'player')) {
      const [x, y] = atStepVec(p.pos, 1);
      expect(Math.hypot(x, y)).toBeLessThan(30);
    }
  });

  it('shows three slashed pillars without early ground AoEs in Terrestrial Titans', () => {
    const d = diagram('terrestrial-titans');
    expect(d.entities.filter((e) => e.kind === 'add')).toHaveLength(3);
    const lines = d.effects.filter((e) => e.kind === 'line');
    expect(lines).toHaveLength(3);
    expect(lines.every((l) => l.steps?.[0] === 1 && l.resolve === 1)).toBe(true);
    for (const p of d.entities.filter((e) => e.kind === 'player')) {
      const [x, y] = atStepVec(p.pos, 1);
      expect(Math.hypot(x, y)).toBeLessThan(50);
      expect(x <= -19 && y >= -24 && y <= 28).toBe(false);
      expect(y <= -17 && y >= -31 && x >= -26 && x <= 26).toBe(false);
      expect(y >= 19 && y <= 33 && x >= 0 && x <= 42).toBe(false);
    }
  });
});

describe('Heavyweight M1 resolve geometry', () => {
  const guide = guides.find((g) => g.dutyId === 'aac-heavyweight-m1')!;
  const diagram = (id: string) => guide.encounters[0]!.mechanics.find((m) => m.id === id)!.diagram!;
  const party = (id: string) => diagram(id).entities.filter((e): e is PlayerEntity => e.kind === 'player');
  const dist = (a: Vec, b: Vec) => Math.hypot(a[0] - b[0], a[1] - b[1]);

  it('keeps all eight players on the safe flank for each Half Moon hit and separates Hardcore tanks', () => {
    for (const p of party('half-moon')) {
      expect(atStepVec(p.pos, 1)[0]).toBeLessThan(-10);
      expect(atStepVec(p.pos, 2)[0]).toBeGreaterThan(10);
    }
    const hc = party('hardcore');
    for (const p of hc.filter((e) => e.role !== 'tank')) {
      expect(atStepVec(p.pos, 0)).toEqual(atStepVec(p.pos, 1));
    }
    const t1 = atStepVec(hc.find((e) => e.id === 't1')!.pos, 1);
    const t2 = atStepVec(hc.find((e) => e.id === 't2')!.pos, 1);
    expect(dist(t1, t2)).toBeGreaterThan(36);
    for (const p of hc.filter((e) => e.role !== 'tank')) {
      const pos = atStepVec(p.pos, 1);
      expect(dist(pos, t1)).toBeGreaterThan(18);
      expect(dist(pos, t2)).toBeGreaterThan(18);
    }
  });

  it('resolves the center then distinct 2, 3, and 5 bat waves with all players safe', () => {
    const d = diagram('vamp-stomp');
    const bats = d.entities.filter((e) => e.kind === 'add');
    expect(bats).toHaveLength(10);
    const players = party('vamp-stomp');
    for (const p of players) {
      const [x, y] = atStepVec(p.pos, 1);
      expect(Math.hypot(x, y)).toBeGreaterThan(14);
    }
    for (const [prefix, step, count] of [['in', 2, 2], ['mid', 3, 3], ['out', 4, 5]] as const) {
      const wave = bats.filter((e) => e.id.startsWith(`bat-${prefix}-`));
      expect(wave).toHaveLength(count);
      const circles = d.effects.filter((e) => e.kind === 'circle' && e.resolve === step);
      expect(circles).toHaveLength(count);
      for (const b of wave) {
        expect(circles.some((e) => e.kind === 'circle' && e.at === b.id)).toBe(true);
        for (const p of players) expect(dist(atStepVec(p.pos, step), atStepVec(b.pos, step))).toBeGreaterThan(10);
      }
    }
  });

  it('keeps the party on the narrowing Coffinmaker footprint and splits Penetrating Pitch onto separate 2x1 tiles', () => {
    const mins = [-25, -25, 0, 25];
    for (let step = 0; step < 4; step++) {
      for (const p of party('coffinmaker')) {
        const [x, y] = atStepVec(p.pos, step);
        expect(Math.abs(x)).toBeLessThan(25);
        expect(y).toBeGreaterThan(mins[step]!);
        expect(y).toBeLessThan(50);
      }
    }
    const pitchPlayers = party('penetrating-pitch');
    const stacks = diagram('penetrating-pitch').effects.filter((e) => e.kind === 'marker' && e.marker === 'stack');
    expect(stacks).toHaveLength(2);
    const west = pitchPlayers.filter((p) => atStepVec(p.pos, 1)[0] < 0);
    const east = pitchPlayers.filter((p) => atStepVec(p.pos, 1)[0] > 0);
    expect(west).toHaveLength(4);
    expect(east).toHaveLength(4);
    expect(west.every((p) => atStepVec(p.pos, 1)[1] > 25 && atStepVec(p.pos, 1)[1] < 50)).toBe(true);
    expect(east.every((p) => atStepVec(p.pos, 1)[1] > 25 && atStepVec(p.pos, 1)[1] < 50)).toBe(true);
  });

  it('keeps Aetherletting outside the rim and crossed lanes, and soaks both Plummet towers with two Fatal Flails', () => {
    const aether = diagram('aetherletting');
    expect(aether.effects.filter((e) => e.kind === 'puddle')).toHaveLength(4);
    for (const p of party('aetherletting')) {
      const s1 = atStepVec(p.pos, 1);
      expect(Math.hypot(s1[0], s1[1])).toBeLessThan(42);
      const [x2, y2] = atStepVec(p.pos, 2);
      expect(Math.hypot(x2, y2)).toBeLessThan(43);
      expect(Math.min(Math.abs(Math.abs(x2) - 26), Math.abs(Math.abs(y2) - 26))).toBeGreaterThanOrEqual(5);
    }
    const plummet = diagram('plummet-flails');
    const towers = plummet.effects.filter((e) => e.kind === 'tower');
    expect(towers).toHaveLength(2);
    expect(plummet.entities.filter((e) => e.kind === 'add')).toHaveLength(2);
    const p1 = party('plummet-flails').map((p) => atStepVec(p.pos, 1));
    for (const t of towers) {
      if (t.kind !== 'tower' || typeof t.at === 'string') throw new Error('Expected fixed tower');
      expect(p1.filter((pos) => dist(pos, t.at as Vec) < t.r).length).toBeGreaterThanOrEqual(1);
    }
    for (const pos of p1) expect(Math.abs(pos[0])).toBeLessThan(25);
  });
});

describe('Cruiserweight M3 illustrative resolve geometry', () => {
  const guide = guides.find((g) => g.dutyId === 'aac-cruiserweight-m3')!;
  const diagram = (id: string) => guide.encounters[0]!.mechanics.find((m) => m.id === id)!.diagram!;
  it('keeps distinct players inside the donut and stack tower', () => {
    for (const id of ['sword', 'slaminator']) {
      const positions = diagram(id).entities.filter((e) => e.kind === 'player').map((e) => atStepVec(e.pos, 1));
      expect(positions).toHaveLength(8);
      for (const [x, y] of positions) expect(Math.hypot(x, y)).toBeLessThan(id === 'sword' ? 22 : 24);
      for (let i = 0; i < positions.length; i++) for (let j = i + 1; j < positions.length; j++) {
        expect(Math.hypot(positions[i]![0] - positions[j]![0], positions[i]![1] - positions[j]![1])).toBeGreaterThan(12);
      }
    }
  });
  it('moves everyone out of the point blank and the illustrated lariat', () => {
    for (const p of diagram('club').entities.filter((e) => e.kind === 'player')) {
      const [x, y] = atStepVec(p.pos, 1); expect(Math.hypot(x, y)).toBeGreaterThan(25);
    }
    for (const p of diagram('lariat').entities.filter((e) => e.kind === 'player')) expect(atStepVec(p.pos, 1)[0]).toBeLessThan(-16);
  });
});
describe('Cruiserweight M2 resolve geometry', () => {
  const guide = guides.find((g) => g.dutyId === 'aac-cruiserweight-m2')!;
  const diagram = (id: string) => guide.encounters[0]!.mechanics.find((m) => m.id === id)!.diagram!;
  it('shows three jumping bombs and leaves the party outside their explosions', () => {
    const d = diagram('winged-bombs');
    const bombs = d.entities.filter((e) => e.kind === 'add');
    const party = d.entities.filter((e) => e.kind === 'player');
    expect(bombs).toHaveLength(3); expect(party).toHaveLength(8);
    for (const b of bombs) {
      const [x0,y0] = atStepVec(b.pos,0); const [x,y] = atStepVec(b.pos,1);
      expect(x).toBeGreaterThan(x0); expect(y).toBe(y0);
      for (const player of party) { const [px,py] = atStepVec(player.pos,1); expect(Math.hypot(px-x,py-y)).toBeGreaterThan(19); }
    }
  });
  it('keeps all players outside central quicksand with distinct positions', () => {
    const party = diagram('quicksand').entities.filter((e) => e.kind === 'player');
    expect(party).toHaveLength(8);
    const positions = party.map((p) => atStepVec(p.pos,1));
    for (let i=0;i<positions.length;i++) {
      expect(Math.hypot(...positions[i]!)).toBeGreaterThan(30);
      for (let j=i+1;j<positions.length;j++) expect(Math.hypot(positions[i]![0]-positions[j]![0],positions[i]![1]-positions[j]![1])).toBeGreaterThanOrEqual(12);
    }
  });
});

describe('Cruiserweight M1 selected resolve frames', () => {
  const g = guides.find((x) => x.dutyId === 'aac-cruiserweight-m1')!;
  const diagram = (id: string) => g.encounters[0]!.mechanics.find((m) => m.id === id)!.diagram!;
  it('keeps all players on the safe half for each illustrated Twist hit', () => {
    const d = diagram('twist');
    for (const p of d.entities.filter((e) => e.kind === 'player')) {
      expect(atStepVec(p.pos, 1)[0]).toBeLessThan(0);
      expect(atStepVec(p.pos, 2)[0]).toBeLessThan(0);
      expect(atStepVec(p.pos, 3)[0]).toBeGreaterThan(0);
    }
  });
  it('puts each player inside a spotlight at expiry without overlapping positions', () => {
    const d = diagram('spotlight');
    const lights = d.effects.filter((e) => e.kind === 'circle' && e.steps?.[0] === 1);
    expect(lights).toHaveLength(4);
    const positions = d.entities.filter((e) => e.kind === 'player').map((p) => atStepVec(p.pos, 1));
    expect(new Set(positions.map(String)).size).toBe(8);
    for (const [x, y] of positions) expect(lights.some((l) => l.kind === 'circle' && Array.isArray(l.at) && Math.hypot(x-l.at[0], y-l.at[1]) < l.r)).toBe(true);
  });
});
describe('M4 Stampeding Thunder floor', () => {
  it('keeps the full party on the one intact column after destruction', () => {
    const g = guides.find((x) => x.dutyId === 'aac-light-heavyweight-m4')!;
    const d = g.encounters[0]!.mechanics.find((m) => m.id === 'stampeding')!.diagram!;
    const broken = d.custom?.params?.broken as number[][][];
    expect(broken[2]).toHaveLength(12);
    const ps = d.entities.filter((e) => e.kind === 'player');
    expect(ps).toHaveLength(8);
    for (const p of ps) {
      const [x,y] = atStepVec(p.pos, 2);
      expect(x).toBeGreaterThan(-50); expect(x).toBeLessThan(-25);
      expect(Math.abs(y)).toBeLessThan(50);
    }
  });
});

describe('M3 resolve positions', () => {
  const g = guides.find((x) => x.dutyId === 'aac-light-heavyweight-m3')!;
  const d = (id: string) => g.encounters[0]!.mechanics.find((m) => m.id === id)!.diagram!;
  it('keeps Lariat players outside the charged half and centre path', () => {
    const ps = d('lariat').entities.filter((e) => e.kind === 'player');
    expect(ps).toHaveLength(8);
    for (const p of ps) expect(atStepVec(p.pos, 1)[0]).toBeLessThan(-7);
  });
  it('places one player in each tower before knockback', () => {
    const diagram = d('barrage');
    const ps = diagram.entities.filter((e) => e.kind === 'player').map((e) => atStepVec(e.pos, 1));
    const towers = diagram.effects.filter((e) => e.kind === 'tower');
    expect(towers).toHaveLength(4);
    for (const tower of towers) {
      if (tower.kind !== 'tower' || typeof tower.at === 'string') throw new Error('Expected fixed tower');
      const [x,y] = tower.at;
      expect(ps.filter(([px,py]) => Math.hypot(px-x,py-y) < tower.r)).toHaveLength(1);
    }
  });
});

describe('M2 tower and stack geometry', () => {
  const guide = guides.find((g) => g.dutyId === 'aac-light-heavyweight-m2')!;
  const diagram = (id: string) => guide.encounters[0]!.mechanics.find((m) => m.id === id)!.diagram!;
  it('shows four towers with one player in each at resolve', () => {
    const d = diagram('towers');
    const towers = d.effects.filter((e) => e.kind === 'tower');
    const ps = d.entities.filter((e) => e.kind === 'player').map((e) => atStepVec(e.pos, 1));
    expect(towers).toHaveLength(4);
    for (const tower of towers) {
      if (tower.kind !== 'tower' || typeof tower.at === 'string') throw new Error('Expected fixed tower');
      const [x, y] = tower.at;
      expect(ps.filter(([px, py]) => Math.hypot(px - x, py - y) < tower.r)).toHaveLength(1);
    }
  });
  it('separates all eight spread markers at resolution', () => {
    const d = diagram('spreads');
    const ps = d.entities.filter((e) => e.kind === 'player').map((e) => atStepVec(e.pos, 1));
    const markers = d.effects.filter((e) => e.kind === 'marker' && e.marker === 'spread');
    expect(markers).toHaveLength(8);
    for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
      expect(Math.hypot(ps[i]![0] - ps[j]![0], ps[i]![1] - ps[j]![1])).toBeGreaterThan(12);
    }
  });
  it('puts exactly four players in each non-overlapping stack', () => {
    const d = diagram('heartsick');
    const ps = d.entities.filter((e) => e.kind === 'player');
    const markers = d.effects.filter((e) => e.kind === 'marker' && e.marker === 'stack');
    expect(markers).toHaveLength(2);
    for (const step of [0, 1]) {
      const positions = ps.map((p) => atStepVec(p.pos, step));
      for (let i = 0; i < positions.length; i++) for (let j = i + 1; j < positions.length; j++) {
        expect(Math.hypot(positions[i]![0] - positions[j]![0], positions[i]![1] - positions[j]![1])).toBeGreaterThanOrEqual(12);
      }
    }
    for (const marker of markers) {
      if (marker.kind !== 'marker') throw new Error('Expected stack');
      const target = ps.find((p) => p.id === marker.on)!;
      const [x, y] = atStepVec(target.pos, 1);
      expect(ps.filter((p) => { const [px, py] = atStepVec(p.pos, 1); return Math.hypot(px-x, py-y) <= marker.r!; })).toHaveLength(4);
    }
  });
});


describe('M1 floor and resolve positions', () => {
  const guide = guides.find((g) => g.dutyId === 'aac-light-heavyweight-m1')!;
  const diagram = (id: string) => guide.encounters[0]!.mechanics.find((m) => m.id === id)!.diagram!;
  const tile = ([x, y]: [number, number]) => [Math.floor((x + 50) / 25), Math.floor((y + 50) / 25)];
  const same = (a: number[], b: number[]) => a[0] === b[0] && a[1] === b[1];
  const party = (id: string) => diagram(id).entities.filter((e) => e.kind === 'player');
  it('keeps all players off each illustrated Mouser pair and broken tile', () => {
    const d = diagram('mouser');
    expect(party('mouser')).toHaveLength(8);
    for (const step of [1, 3]) {
      const hits = d.effects.filter((e) => e.kind === 'line' && e.resolve === step);
      expect(hits).toHaveLength(2);
      for (const p of party('mouser')) {
        const pos = atStepVec(p.pos, step);
        expect(Math.abs(pos[0])).toBeLessThan(50); expect(Math.abs(pos[1])).toBeLessThan(50);
        for (const hit of hits) {
          if (hit.kind !== 'line' || typeof hit.from === 'string') throw new Error('Expected fixed tile hit');
          expect(Math.abs(pos[0] - hit.from[0]) >= hit.width / 2 || pos[1] >= -25).toBe(true);
        }
        if (step === 3) expect(same(tile(pos), [0, 0])).toBe(false);
      }
    }
  });
  it('lands the selected player on a previously intact tile, then marks it damaged', () => {
    const d = diagram('elevate');
    const target = d.entities.find((e) => e.id === 't1');
    if (!target) throw new Error('Missing target');
    const start = atStepVec(target.pos, 0); const end = atStepVec(target.pos, 1);
    const cracked = d.custom?.params?.cracked as number[][][];
    expect(Math.hypot(end[0] - start[0], end[1] - start[1])).toBe(25);
    expect(cracked[0]!.some((t) => same(t, tile(end)))).toBe(false);
    expect(cracked[1]!.some((t) => same(t, tile(end)))).toBe(true);
  });
  it('keeps knockback landings on the board and away from shown gaps', () => {
    for (const p of party('shockwave')) {
      const start = atStepVec(p.pos, 0); const end = atStepVec(p.pos, 1);
      expect(Math.hypot(...end)).toBeGreaterThan(Math.hypot(...start));
      expect(Math.abs(end[0])).toBeLessThan(50); expect(Math.abs(end[1])).toBeLessThan(50);
      expect([[3, 0], [0, 3]].some((gap) => same(gap, tile(end)))).toBe(false);
      expect(end[0] * start[1] - end[1] * start[0]).toBeCloseTo(0);
    }
  });
  it('places the party outside each resolving half-cleave', () => {
    const d = diagram('one-two-paw');
    expect(d.custom?.params?.clawOrder).toBe(true);
    for (const p of party('one-two-paw')) {
      expect(atStepVec(p.pos, 1)[0]).toBeLessThan(0);
      expect(atStepVec(p.pos, 2)[0]).toBeGreaterThan(0);
    }
  });
  it('spreads all eight markers without overlapping at resolution', () => {
    const ps = party('grimalkin-gale').map((p) => atStepVec(p.pos, 1));
    expect(ps).toHaveLength(8);
    for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
      expect(Math.hypot(ps[i]![0] - ps[j]![0], ps[i]![1] - ps[j]![1])).toBeGreaterThan(12);
    }
  });
});


describe('Unmaking diagram semantics', () => {
  const guide = guides.find((g) => g.dutyId === 'the-unmaking')!;
  const diagram = (id: string) => guide.encounters[0]!.mechanics.find((m) => m.id === id)!.diagram!;
  it('keeps the entire party outside the illustrated gate explosion at resolution', () => {
    const d = diagram('naught-grows');
    const circle = d.effects.find((e) => e.kind === 'circle');
    expect(circle).toMatchObject({ kind: 'circle', at: 'gate', resolve: 1 });
    if (!circle || circle.kind !== 'circle') throw new Error('Missing gate circle');
    for (const player of d.entities.filter((e) => e.kind === 'player')) {
      const [x, y] = atStepVec(player.pos, 1);
      expect(Math.hypot(x, y + 50)).toBeGreaterThan(circle.r);
      expect(Math.hypot(x, y)).toBeLessThan(50);
    }
  });
  it('marks both tanks and places the party away from their shown danger areas', () => {
    const d = diagram('deep-freeze');
    const markers = d.effects.filter((e) => e.kind === 'marker');
    expect(markers.map((m) => m.kind === 'marker' && m.on).sort()).toEqual(['t1', 't2']);
    const tanks = d.entities.filter((e) => e.kind === 'player' && e.role === 'tank');
    const others = d.entities.filter((e) => e.kind === 'player' && e.role !== 'tank');
    for (const t of tanks) for (const p of others) {
      const [tx, ty] = atStepVec(t.pos, 1); const [x, y] = atStepVec(p.pos, 1);
      expect(Math.hypot(tx - x, ty - y)).toBeGreaterThan(12);
    }
  });
});


describe('Hell on Rails diagram semantics', () => {
  const guide = guides.find((g) => g.dutyId === 'hell-on-rails')!;
  const diagram = (id: string) => guide.encounters[0]!.mechanics.find((m) => m.id === id)!.diagram!;
  it('keeps every player behind the front two rows after the pull', () => {
    const d = diagram('windpipe');
    expect(d.effects).toContainEqual(expect.objectContaining({ kind: 'line', width: 100, length: 33.33, resolve: 2 }));
    for (const player of d.entities.filter((e) => e.kind === 'player')) {
      const [x, y] = atStepVec(player.pos, 2);
      expect(y).toBeGreaterThan(-50 + 33.33);
      expect(Math.abs(x)).toBeLessThan(50);
      expect(Math.abs(y)).toBeLessThan(50);
    }
  });
  it('places all eight players in the shared tower at resolution', () => {
    const d = diagram('derailment-siege');
    for (const player of d.entities.filter((e) => e.kind === 'player')) {
      const [x, y] = atStepVec(player.pos, 1);
      expect(Math.hypot(x, y + 20)).toBeLessThan(21);
    }
    expect(d.entities.filter((e) => e.kind === 'player')).toHaveLength(8);
  });
});


describe('content validation', () => {
  it('has no reference, coverage or diagram errors', () => {
    expect(validateContent(duties, roulettes, guides)).toEqual([]);
  });

  it('covers all documented duties', () => {
    const keys = guides.map((g) => `${g.dutyId}:${g.difficulty}`).sort();
    expect(keys).toEqual(
      [
        'alexander-1:normal',
        'alexander-10:normal',
        'alexander-11:normal',
        'alexander-12:normal',
        'alexander-2:normal',
        'alexander-3:normal',
        'alexander-4:normal',
        'alexander-5:normal',
        'alexander-6:normal',
        'alexander-7:normal',
        'alexander-8:normal',
        'alexander-9:normal',
        'asphodelos-1:normal',
        'asphodelos-1:savage',
        'aurum-vale:normal',
        'bowl-of-embers:hard',
        'chimera:normal',
        'cloud-deck:normal',
        'dancing-plague:extreme',
        'dancing-plague:normal',
        'deltascape-v1:normal',
        'deltascape-v2:normal',
        'deltascape-v3:normal',
        'deltascape-v4:normal',
        'sigmascape-v1:normal',
        'sigmascape-v2:normal',
        'sigmascape-v3:normal',
        'sigmascape-v4:normal',
        'alphascape-v1:normal',
        'alphascape-v2:normal',
        'alphascape-v3:normal',
        'alphascape-v4:normal',
        'anabaseios-11:normal',
        'edens-gate-resurrection:normal',
        'edens-gate-descent:normal',
        'edens-gate-inundation:normal',
        'edens-gate-sepulture:normal',
        'edens-verse-fulmination:normal',
        'edens-verse-furor:normal',
        'edens-verse-iconoclasm:normal',
        'edens-verse-refulgence:normal',
        'edens-promise-umbra:normal',
        'edens-promise-litany:normal',
        'edens-promise-anamorphosis:normal',
        'edens-promise-eternity:normal',
        'crown-of-the-immaculate:normal',
        'seat-of-sacrifice:normal',
        'dying-gasp:normal',
        'dun-scaith:normal',
        'howling-eye:hard',
        'labyrinth-of-the-ancients:normal',
        'mount-ordeals:normal',
        'navel:hard',
        'orbonne-monastery:normal',
        'the-abyssal-fracture:normal',
        'the-gilded-araya:normal',
        'the-windward-wilds:normal',
        'the-ageless-necropolis:normal',
        'recollection:normal',
        'aac-heavyweight-m1:normal',
        'aac-light-heavyweight-m1:normal',
        'aac-heavyweight-m4:normal',
        'aac-heavyweight-m3:normal',
        'aac-heavyweight-m2:normal',
        'aac-cruiserweight-m4:normal',
        'aac-cruiserweight-m3:normal',
        'aac-cruiserweight-m2:normal',
        'aac-cruiserweight-m1:normal',
        'aac-light-heavyweight-m4:normal',
        'aac-light-heavyweight-m3:normal',
        'aac-light-heavyweight-m2:normal',
        'the-unmaking:normal',
        'hell-on-rails:normal',
        'worqor-lar-dor:normal',
        'everkeep:normal',
        'jeuno-the-first-walk:normal',
        'san-doria-the-second-walk:normal',
        'windurst-the-third-walk:normal',
        'asphodelos-2:normal',
        'asphodelos-3:normal',
        'asphodelos-4:normal',
        'abyssos-5:normal',
        'abyssos-6:normal',
        'abyssos-7:normal',
        'abyssos-8:normal',
        'anabaseios-9:normal',
        'anabaseios-10:normal',
        'anabaseios-12:normal',
        'the-copied-factory:normal',
        'the-puppets-bunker:normal',
        'the-voidcast-dais:normal',
        'the-tower-at-paradigms-breach:normal',
        'aglaia:normal',
        'euphrosyne:normal',
        'thaleia:normal',
        'the-mothercrystal:normal',
        'pool-of-tribute:normal',
        'royal-menagerie:normal',
        'emanation:normal',
        'jade-stoa:normal',
        'wreath-of-snakes:normal',
        'hells-kier:normal',
        'castrum-fluminis:normal',
        'castrum-marinum:normal',
        'the-dark-inside:normal',
        'the-interphos:normal',
        'great-hunt:normal',
        'kugane-ohashi:normal',
        'cinder-drift:normal',
        'ridorana-lighthouse:normal',
        'royal-city-of-rabanastre:normal',
        'syrcus-tower:normal',
        'thornmarch:hard',
        'uwu:ultimate',
        'void-ark:normal',
        'weeping-city:normal',
        'world-of-darkness:normal',
        'hydra:normal',
        'whorleater:hard',
        'battle-on-the-big-bridge:normal',
        'storms-crown:normal',
        'striking-tree:hard',
        'akh-afah-amphitheatre:hard',
        'dragons-neck:normal',
        'chrysalis:normal',
        'battle-in-the-big-keep:normal',
        'thok-ast-thok:hard',
        'limitless-blue:hard',
        'singularity-reactor:normal',
        'containment-bay-s1t7:normal',
        'final-steps-of-faith:normal',
        'containment-bay-p1t6:normal',
        'containment-bay-z1t9:normal',
        'the-final-day:normal',
      ].sort(),
    );
  });

  it('gives every documented mechanic a functional diagram', () => {
    const all = guides.flatMap((g) => g.encounters.flatMap((e) => e.mechanics));
    const pending = all.filter((m) => !m.diagram);
    expect(pending).toEqual([]);
  });

  it('keeps the Interphos Aethertithe example on the floor with a moving full party', () => {
    const mechanic = guides
      .find((g) => g.dutyId === 'the-interphos')!
      .encounters.find((e) => e.id === 'queen-eternal')!
      .mechanics.find((m) => m.id === 'aethertithe')!;
    const diagram = mechanic.diagram!;
    const cones = diagram.effects.filter((effect) => effect.kind === 'cone');
    expect(cones).toHaveLength(1);
    expect(cones[0]).toMatchObject({ at: 'boss', dir: 180 });
    const party = diagram.entities.filter((entity): entity is PlayerEntity => entity.kind === 'player');
    expect(party).toHaveLength(8);
    const atStep = (value: Vec | Vec[], step: number): Vec => Array.isArray(value[0]) ? (value as Vec[])[step]! : value as Vec;
    for (const step of [0, 1]) {
      const positions = party.map((player) => atStep(player.pos, step));
      expect(new Set(positions.map((position) => `${position[0]},${position[1]}`)).size).toBe(8);
      expect(positions.every((position) => position[0] >= -50 && position[0] <= 50 && position[1] >= -50 && position[1] <= 50)).toBe(true);
    }
    expect(party.some((player) => atStep(player.pos, 0)[0] !== atStep(player.pos, 1)[0])).toBe(true);
    const boss = diagram.entities.find((entity) => entity.kind === 'boss');
    expect(boss?.kind).toBe('boss');
    if (boss?.kind === 'boss') {
      const origin = atStep(boss.pos, 1);
      for (const position of party.map((player) => atStep(player.pos, 1))) {
        const dx = position[0] - origin[0];
        const dy = position[1] - origin[1];
        const distance = Math.hypot(dx, dy);
        const angle = Math.abs(((Math.atan2(dx, -dy) * 180 / Math.PI - 180 + 540) % 360) - 180);
        expect(distance > 95 || angle > 18).toBe(true);
      }
    }
    expect(diagram.alt).toContain('One illustrative');
  });

  it('keeps review attribution consistent with the registered guide status', () => {
    for (const { validation } of guides) {
      expect(Boolean(validation.reviewedBy)).toBe(validation.status === 'approved');
    }
  });

  it('detects broken references', () => {
    const broken: Guide = {
      dutyId: 'nope',
      difficulty: 'normal',
      encounters: [
        {
          id: 'e',
          name: 'E',
          coverage: { summary: 'complete', detailed: 'partial' },
          mechanics: [{ id: 'm', name: 'M', categories: [], severity: 'lethal', action: 'Do it', summary: false }],
          phases: [{ id: 'p', name: 'P', order: 'fixed', sequence: [{ mechanic: 'missing' }] }],
        },
      ],
      sources: [],
      validation: { status: 'approved', aiAssisted: true, patchVerified: null, researchedOn: '2026-01-01' },
    };
    const errors = validateContent(duties, roulettes, [broken]);
    expect(errors.some((e) => e.includes('unknown duty'))).toBe(true);
    expect(errors.some((e) => e.includes('unknown mechanic missing'))).toBe(true);
    expect(errors.some((e) => e.includes('lethal mechanics must be included'))).toBe(true);
    expect(errors.some((e) => e.includes('without summary mechanics'))).toBe(true);
    expect(errors.some((e) => e.includes('reviewedBy'))).toBe(true);
    expect(errors.some((e) => e.includes('at least one source'))).toBe(true);
  });

  it('detects diagram anchors to missing entities', () => {
    const problems = validateDiagram({
      arena: { shape: 'circle' },
      steps: [{ caption: 'a' }],
      entities: [],
      effects: [{ kind: 'marker', marker: 'stack', on: 'ghost' }],
      alt: 'x',
      keyStep: 3,
    });
    expect(problems).toContain('effect #0 (marker) references unknown entity ghost');
    expect(problems).toContain('keyStep 3 out of range');
  });

  it('requires diagrams to draw the full party composition', () => {
    const def = {
      arena: { shape: 'circle' as const },
      steps: [{ caption: 'a' }],
      entities: [{ kind: 'player' as const, id: 't1', role: 'healer' as const, label: 'T1', pos: [0, 0] as [number, number] }],
      effects: [],
      alt: 'x',
    };
    const light = validateDiagram(def, 4);
    expect(light).toContain('party incomplete, missing H1, D1, D2 (draw the full 4-player party)');
    expect(light).toContain('token T1 must have role tank');
    expect(validateDiagram(def, 24).some((p) => p.includes('missing T2, H1, H2, D1, D2, D3, D4'))).toBe(true);
  });
});

describe('coverage', () => {
  it('reports UWU as partial with uncovered phases', () => {
    const uwu = guides.find((g) => g.dutyId === 'uwu')!;
    const cov = guideCoverage(uwu);
    expect(cov.level).toBe('partial');
    expect(cov.summary.covered).toBe(2);
    expect(cov.summary.total).toBe(5);
  });

  it('reports a missing guide as none', () => {
    expect(guideCoverage(undefined).level).toBe('none');
  });
});

describe('search', () => {
  it('finds duties by name prefix ignoring "The"', () => {
    const hits = search('aurum');
    expect(hits[0]?.kind).toBe('duty');
    expect(hits[0]?.duty.id).toBe('aurum-vale');
  });

  it('finds bosses and mechanics', () => {
    expect(search('titania').some((h) => h.kind === 'boss')).toBe(true);
    const heavy = search('heavy hand');
    expect(heavy.some((h) => h.kind === 'mechanic' && h.mechanic.id === 'heavy-hand')).toBe(true);
  });

  it('finds duties by community short name', () => {
    expect(search('p1s')[0]?.variant.difficulty).toBe('savage');
    expect(search('uwu')[0]?.duty.id).toBe('uwu');
    expect(search('wod')[0]?.duty.id).toBe('world-of-darkness');
    expect(search('va')[0]?.duty.id).toBe('void-ark');
    expect(search('wc')[0]?.duty.id).toBe('weeping-city');
  });

  it('finds Shadow of Mhach duties, bosses, and mechanics', () => {
    expect(search('void ark')[0]?.duty.id).toBe('void-ark');
    expect(search('weeping city')[0]?.duty.id).toBe('weeping-city');
    expect(search('ozma').some((h) => h.kind === 'boss' && h.duty.id === 'weeping-city')).toBe(true);
    expect(search('mega death').some((h) => h.kind === 'mechanic' && h.mechanic.id === 'mega-death')).toBe(true);
  });

  it('finds Thornmarch (Hard) and Dhorme Chimera duties, bosses, and mechanics', () => {
    expect(search('thornmarch')[0]?.duty.id).toBe('thornmarch');
    expect(search('moggle mog').some((h) => h.kind === 'boss' && h.duty.id === 'thornmarch')).toBe(true);
    expect(search('twin pom meteor').some((h) => h.kind === 'mechanic' && h.mechanic.id === 'twin-pom-meteor')).toBe(true);
    expect(search('chimera')[0]?.duty.id).toBe('chimera');
    expect(search('dhorme').some((h) => h.kind === 'boss' && h.duty.id === 'chimera')).toBe(true);
    expect(search("ram's voice").some((h) => h.kind === 'mechanic' && h.mechanic.id === 'rams-voice')).toBe(true);
  });

  it('finds Alexander Gordias, Midas, and Creator duties, bosses, and mechanics', () => {
    expect(search('a1n')[0]?.duty.id).toBe('alexander-1');
    expect(search('a2n')[0]?.duty.id).toBe('alexander-2');
    expect(search('a3n')[0]?.duty.id).toBe('alexander-3');
    expect(search('a4n')[0]?.duty.id).toBe('alexander-4');
    expect(search('a5n')[0]?.duty.id).toBe('alexander-5');
    expect(search('a6n')[0]?.duty.id).toBe('alexander-6');
    expect(search('a7n')[0]?.duty.id).toBe('alexander-7');
    expect(search('a8n')[0]?.duty.id).toBe('alexander-8');
    expect(search('a9n')[0]?.duty.id).toBe('alexander-9');
    expect(search('a10n')[0]?.duty.id).toBe('alexander-10');
    expect(search('a11n')[0]?.duty.id).toBe('alexander-11');
    expect(search('a12n')[0]?.duty.id).toBe('alexander-12');
    expect(search('oppressor').some((h) => h.kind === 'boss' && h.duty.id === 'alexander-1')).toBe(true);
    expect(search('living liquid').some((h) => h.kind === 'boss' && h.duty.id === 'alexander-3')).toBe(true);
    expect(search('manipulator').some((h) => h.kind === 'boss' && h.duty.id === 'alexander-4')).toBe(true);
    expect(search('brute justice').some((h) => h.kind === 'boss' && h.duty.id === 'alexander-8')).toBe(true);
    expect(search('cruise chaser').some((h) => h.kind === 'boss' && h.duty.id === 'alexander-11')).toBe(true);
    expect(search('alexander prime').some((h) => h.kind === 'boss' && h.duty.id === 'alexander-12')).toBe(true);
    expect(search('ferrofluid').some((h) => h.kind === 'mechanic' && h.mechanic.id === 'ferrofluid')).toBe(true);
    expect(search('temporal stasis').some((h) => h.kind === 'mechanic' && h.mechanic.id === 'temporal-stasis')).toBe(true);
  });

  it('includes catalog-only duties', () => {
    expect(search('sastasha')[0]?.duty.id).toBe('sastasha');
  });

  it('does not match duties by short name unless it matches', () => {
    expect(search('shack').every((h) => h.kind === 'mechanic')).toBe(true);
  });

  it('ignores very short queries', () => {
    expect(search('a')).toEqual([]);
  });
});

describe('catalog filter', () => {
  const none = () => false;
  it('filters by roulette', () => {
    const rows = filterCatalog(duties, { roulette: 'trials' }, none);
    expect(rows.every((r) => r.variant.roulettes.includes('trials'))).toBe(true);
    expect(rows.some((r) => r.duty.id === 'dancing-plague' && r.variant.difficulty === 'normal')).toBe(true);
    expect(rows.some((r) => r.variant.difficulty === 'extreme')).toBe(false);
  });

  it('lists the level 50 primal guides in Trials and their four-player versions in Leveling', () => {
    const primalIds = ['bowl-of-embers', 'howling-eye', 'navel'];
    const trials = filterCatalog(duties, { roulette: 'trials', withGuide: true }, none)
      .filter((row) => primalIds.includes(row.duty.id));
    const leveling = filterCatalog(duties, { roulette: 'leveling' }, none)
      .filter((row) => primalIds.includes(row.duty.id));

    expect(trials.map(({ key }) => key)).toEqual(primalIds.map((id) => `${id}:hard`));
    expect(trials.every(({ variant }) => variant.level === 50 && variant.partySize === 8)).toBe(true);
    expect(leveling.map(({ key }) => key).sort()).toEqual(primalIds.map((id) => `${id}:normal`));
    expect(leveling.every(({ variant }) => variant.partySize === 4)).toBe(true);
  });

  it('filters by level range and guide availability', () => {
    const rows = filterCatalog(duties, { minLevel: 40, maxLevel: 50, withGuide: true }, none);
    expect(rows.map((r) => r.duty.id)).toEqual([
      'aurum-vale', 'chimera', 'hydra', 'battle-in-the-big-keep', 'battle-on-the-big-bridge',
      'akh-afah-amphitheatre', 'bowl-of-embers', 'chrysalis', 'dragons-neck', 'howling-eye',
      'navel', 'striking-tree', 'whorleater', 'thornmarch',
      'syrcus-tower', 'labyrinth-of-the-ancients', 'world-of-darkness',
    ]);
  });

  it('has a level 50 guide for each A Realm Reborn trial in Trials roulette', () => {
    const arrTrials = filterCatalog(duties, { roulette: 'trials' }, none)
      .filter(({ duty }) => duty.expansion === 'arr');

    expect(arrTrials).toHaveLength(13);
    expect(arrTrials.every(({ duty, variant }) =>
      variant.level === 50 && variant.partySize === 8 && getGuideMeta(duty.id, variant.difficulty),
    )).toBe(true);
  });

  it('lists all Alexander A1–A12 normal raid guides in Normal Raids', () => {
    const rows = filterCatalog(duties, { roulette: 'normal-raids', withGuide: true }, none).filter((r) =>
      r.duty.id.startsWith('alexander-'),
    );
    expect(rows.map((r) => r.key).sort()).toEqual(
      Array.from({ length: 12 }, (_, i) => `alexander-${i + 1}:normal`).sort(),
    );
    expect(rows.every((r) => r.variant.level === 60 && r.variant.partySize === 8)).toBe(true);
  });

  it('filters to unlocked duties only', () => {
    const rows = filterCatalog(duties, { unlockedOnly: true }, (key) => key === 'dun-scaith:normal');
    expect(rows.map((r) => r.key)).toEqual(['dun-scaith:normal']);
  });
});

describe('strategy and summary resolution', () => {
  const ex = guides.find((g) => g.dutyId === 'dancing-plague' && g.difficulty === 'extreme')!;

  it('falls back to the default strategy', () => {
    expect(strategyFor(ex, undefined)?.id).toBe('synced');
    expect(strategyFor(ex, 'bogus')?.id).toBe('synced');
  });

  it('applies strategy overrides without losing other roles', () => {
    const m = ex.encounters[0]!.mechanics.find((x) => x.id === 'thunder-rune')!;
    const synced = resolveMechanic(m, 'synced');
    const unsynced = resolveMechanic(m, 'unsynced');
    expect(synced.action).toBe(m.action);
    expect(unsynced.action).not.toBe(m.action);
    expect(unsynced.roles?.healer).toBeDefined();
  });

  it('orders summary mechanics by risk', () => {
    const enc = getDuty('aurum-vale') && guides.find((g) => g.dutyId === 'aurum-vale')!.encounters[0]!;
    const order = summaryMechanics(enc!).map((m) => m.severity);
    const rank = { lethal: 0, high: 1, moderate: 2, low: 3 } as const;
    expect([...order].sort((a, b) => rank[a] - rank[b])).toEqual(order);
  });
});

describe('lazy guide loading & index', () => {
  it('keeps guideIndex in sync with loaded guides', () => {
    const expected = guides.map((g) => ({
      dutyId: g.dutyId,
      difficulty: g.difficulty,
      validationStatus: g.validation.status,
      encounters: g.encounters.map((e) => ({
        id: e.id,
        name: e.name,
        coverage: e.coverage,
        mechanics: e.mechanics.map((m) => ({ id: m.id, name: m.name })),
      })),
    }));
    expect(guideIndex).toEqual(expected);
  });

  it('computes identical coverage from GuideMeta and full Guide', () => {
    for (const g of guides) {
      expect(guideCoverage(getGuideMeta(g.dutyId, g.difficulty))).toEqual(guideCoverage(g));
    }
  });

  it('loads individual guides on demand and returns undefined for catalog-only duties', async () => {
    const loaded = await loadGuide('aurum-vale', 'normal');
    expect(loaded?.dutyId).toBe('aurum-vale');
    expect(getLoadedGuide('aurum-vale', 'normal')).toBe(loaded);
    await expect(loadGuide('sastasha', 'normal')).resolves.toBeUndefined();
  });
});
