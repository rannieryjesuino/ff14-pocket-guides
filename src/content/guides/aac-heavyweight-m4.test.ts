import { describe, expect, it } from 'vitest';
import { atStepVec } from '../../diagram/geometry';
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
  it('moves everyone outside the coil center and separates tank circles', () => {
    for (const player of players('coil')) {
      const [x, y] = atStepVec(player.pos, 1);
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
