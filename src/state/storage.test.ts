import { describe, expect, it } from 'vitest';
import {
  DEFAULT_PERSONAL_STATE,
  MAX_RECENT_HISTORY,
  parsePersonalState,
  recordRecentVisit,
} from './storage';

describe('Personal State Persistence & Sanitization', () => {
  it('returns sensible defaults when storage is absent or corrupted', () => {
    expect(parsePersonalState(null)).toEqual(DEFAULT_PERSONAL_STATE);
    expect(parsePersonalState('{bad json')).toEqual(DEFAULT_PERSONAL_STATE);
  });

  it('falls back invalid enum fields while preserving valid preferences', () => {
    const parsed = parsePersonalState(
      JSON.stringify({
        theme: 'invalid-theme',
        density: 'compact',
        depth: 'detailed',
        role: 'healer',
        favorites: ['the-aurum-vale', 'the-aurum-vale', 42],
        unlockedDuties: { 'the-aurum-vale': true, bad: 'yes' },
      }),
    );

    expect(parsed.theme).toBe('dark');
    expect(parsed.density).toBe('compact');
    expect(parsed.depth).toBe('detailed');
    expect(parsed.role).toBe('healer');
    expect(parsed.favorites).toEqual(['the-aurum-vale']);
    expect(parsed.unlockedDuties).toEqual({ 'the-aurum-vale': true });
  });

  it('deduplicates and caps recent visit history', () => {
    let history = recordRecentVisit([], {
      dutyId: 'the-aurum-vale',
      variantId: 'normal',
      bossId: 'locksmith',
    }, '2026-11-29T10:00:00Z');

    history = recordRecentVisit(history, {
      dutyId: 'the-aurum-vale',
      variantId: 'normal',
      bossId: 'coincounter',
    }, '2026-11-29T10:05:00Z');

    expect(history).toHaveLength(1);
    expect(history[0].bossId).toBe('coincounter');

    for (let i = 0; i < 20; i++) {
      history = recordRecentVisit(history, {
        dutyId: `duty-${i}`,
        variantId: 'normal',
      });
    }
    expect(history).toHaveLength(MAX_RECENT_HISTORY);
  });
});
