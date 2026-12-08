import { describe, expect, it } from 'vitest';
import { atStepVec } from '../../diagram/geometry';
import type { PlayerEntity } from '../../diagram/types';
import { aacHeavyweightM2 } from './aac-heavyweight-m2';

describe('Sickest Take-off examples', () => {
  it.each([['takeoff-center', 0], ['takeoff-side', -33]] as const)('keeps %s out of the charge and away from the edge', (id, lane) => {
    const diagram = aacHeavyweightM2.encounters[0]!.mechanics.find((m) => m.id === id)!.diagram!;
    const party = diagram.entities.filter((e): e is PlayerEntity => e.kind === 'player');
    expect(party).toHaveLength(8);
    for (const player of party) {
      const [x0,y0] = atStepVec(player.pos,0); const [x1,y1] = atStepVec(player.pos,1);
      expect(Math.abs(x0 - lane)).toBeGreaterThan(16.5);
      expect(Math.abs(x1 - lane)).toBeGreaterThan(16.5);
      expect(Math.abs(x1)).toBeLessThan(44.5);
      expect(Math.abs(y1)).toBeLessThan(44.5);
      expect(x0 * (y1 + 50) - x1 * (y0 + 50)).toBeCloseTo(0);
      expect(Math.hypot(x1,y1 + 50)).toBeGreaterThan(Math.hypot(x0,y0 + 50));
      if (id === 'takeoff-side') expect(Math.hypot(x1 - 28,y1 - 22)).toBeGreaterThan(12.5);
    }
  });
});
