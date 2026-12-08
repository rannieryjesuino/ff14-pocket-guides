import { describe, expect, it } from 'vitest';
import { atStepVec, inRange } from '../../diagram/geometry';
import type { PlayerEntity } from '../../diagram/types';
import { aacHeavyweightM3 } from './aac-heavyweight-m3';

describe('Double Tyrannihilation line of sight', () => {
  const diagram = aacHeavyweightM3.encounters[0]!.mechanics.find((m) => m.id === 'double')!.diagram!;
  it('keeps the boss, first and second rocks aligned and removes the first before the second hit', () => {
    const boss = diagram.entities.find((e) => e.id === 'boss')!;
    const near = diagram.entities.find((e) => e.id === 'near-rock')!;
    const far = diagram.entities.find((e) => e.id === 'far-rock')!;
    expect([atStepVec(boss.pos, 0), atStepVec(near.pos, 0), atStepVec(far.pos, 0)]).toEqual([[0,-43], [0,-23], [0,-5]]);
    expect(inRange(near.steps, 1)).toBe(true);
    expect(inRange(near.steps, 2)).toBe(false);
    expect(inRange(far.steps, 2)).toBe(true);
    expect(inRange(far.steps, 3)).toBe(false);
  });
  it('holds all eight players behind the farther rock within the illustrative shadow', () => {
    const party = diagram.entities.filter((e): e is PlayerEntity => e.kind === 'player');
    expect(party).toHaveLength(8);
    for (const step of [1, 2]) for (const player of party) {
      const [x,y] = atStepVec(player.pos, step);
      expect(y).toBeGreaterThan(-5);
      expect(Math.abs(x)).toBeLessThan((y + 5) * Math.tan(35 * Math.PI / 180));
    }
  });
});
