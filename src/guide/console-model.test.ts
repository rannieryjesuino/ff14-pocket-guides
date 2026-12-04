import { describe, expect, it } from 'vitest';
import type { Encounter, Mechanic } from '../content/types';
import { consoleMechanics, consoleRisk } from './console-model';

const mechanic = (id: string, summary: boolean, severity: Mechanic['severity']): Mechanic => ({ id, name: id, summary, severity, action: id, categories: [] });
const encounter: Encounter = {
  id: 'test', name: 'Test', coverage: { summary: 'partial', detailed: 'partial' },
  mechanics: [mechanic('later', true, 'high'), mechanic('extra', false, 'moderate'), mechanic('first', true, 'lethal')],
  phases: [{ id: 'phase', name: 'Phase', order: 'variable', sequence: [{ mechanic: 'first' }, { note: 'A warning' }, { mechanic: 'later' }, { mechanic: 'first', note: 'Repeat' }] }],
};

describe('console mechanics', () => {
  it('preserves phase order and leaves unsequenced mechanics accessible', () => {
    const result = consoleMechanics(encounter, 'detailed');
    expect(result.items.map((m) => m.id)).toEqual(['first', 'later', 'extra']);
    expect(result.detailed).toBe(true);
  });
  it('keeps a direct link to a detailed-only mechanic in Summary', () => {
    const result = consoleMechanics(encounter, 'summary', 'extra');
    expect(result.items.map((m) => m.id)).toEqual(['first', 'later', 'extra']);
    expect(result.active?.id).toBe('extra');
  });
  it('returns no active mechanic for an encounter without coverage', () => {
    expect(consoleMechanics({ ...encounter, mechanics: [], phases: [] }, 'summary').active).toBeUndefined();
  });
  it('does not label an unknown severity as safe', () => {
    expect(consoleRisk(undefined).label).toBe('Unclassified');
  });
});
