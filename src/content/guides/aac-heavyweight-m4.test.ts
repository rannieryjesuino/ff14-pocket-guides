import { describe, expect, it } from 'vitest';
import { atStepVec, entityPos } from '../../diagram/geometry';
import type { PlayerEntity } from '../../diagram/types';
import { aacHeavyweightM4 } from './aac-heavyweight-m4';

const mechanic = (id: string) => aacHeavyweightM4.encounters[0]!.mechanics.find((m) => m.id === id)!.diagram!;
const players = (id: string) => mechanic(id).entities.filter((e): e is PlayerEntity => e.kind === 'player');

describe('Heavyweight M4 illustrated resolve states', () => {
  it('keeps all eight players within the rectangular floor', () => {
    for (const id of ['scourge', 'reach', 'coil', 'visceral']) {
      const diagram = mechanic(id);
      expect(diagram.arena).toMatchObject({ shape: 'rectangle', heightRatio: 0.8, edge: 'deadly' });
      expect(players(id)).toHaveLength(8);
      for (const player of players(id)) {
        for (let step = 0; step < diagram.steps.length; step++) {
          const [x, y] = atStepVec(player.pos, step);
          expect(Math.abs(x)).toBeLessThan(50);
          expect(Math.abs(y)).toBeLessThan(40);
        }
      }
    }
  });
  it('puts the party away from the transformed arm and behind the head', () => {
    for (const player of players('scourge')) expect(atStepVec(player.pos, 1)[0]).toBeLessThan(0);
    for (const player of players('reach')) expect(atStepVec(player.pos, 1)[0]).toBeLessThan(-25);
  });
  it('routes every moving token through the open coil arc without overlapping other centers', () => {
    const diagram = mechanic('coil');
    const party = players('coil');
    const crossed = new Set<string>();
    for (let step = 1; step < diagram.steps.length; step++) {
      let previous = party.map((p) => entityPos(p, step, 0));
      for (let sample = 1; sample <= 200; sample++) {
        const current = party.map((p) => entityPos(p, step, sample / 200));
        for (let i = 0; i < party.length; i++) {
          const before = previous[i]!; const after = current[i]!;
          if (Math.hypot(...before) < 23 && Math.hypot(...after) >= 23) {
            const angle = (Math.atan2(after[0], -after[1]) * 180 / Math.PI + 360) % 360;
            expect(angle).toBeGreaterThanOrEqual(287);
            expect(angle).toBeLessThanOrEqual(343);
            crossed.add(party[i]!.id);
          }
          for (let j = i + 1; j < party.length; j++) {
            expect(Math.hypot(after[0] - current[j]![0], after[1] - current[j]![1])).toBeGreaterThan(8.9);
          }
        }
        previous = current;
      }
    }
    expect(crossed.size).toBe(8);
  });
  it('moves everyone outside the coil center and separates tank circles', () => {
    for (const player of players('coil')) {
      const [x, y] = atStepVec(player.pos, mechanic('coil').steps.length - 1);
      expect(Math.hypot(x, y)).toBeGreaterThan(25);
    }
    const group = players('visceral');
    const [t1, t2] = group.filter((p) => p.role === 'tank').map((p) => atStepVec(p.pos, 1));
    expect(Math.hypot(t1![0] - t2![0], t1![1] - t2![1])).toBeGreaterThan(18);
    for (const player of group.filter((p) => p.role !== 'tank')) {
      const [x, y] = atStepVec(player.pos, 1);
      for (const tank of [t1!, t2!]) expect(Math.hypot(x - tank[0], y - tank[1])).toBeGreaterThan(14);
    }
  });
});
