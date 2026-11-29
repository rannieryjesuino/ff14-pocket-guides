import { describe, expect, it } from 'vitest';
import { CATALOG_DUTIES, ROULETTES } from '../data/catalog';
import { ALL_GUIDES, GUIDES_BY_ID } from '../data/guides';
import { validateContentDataset } from './validation';
import type { CatalogDuty } from '../types/domain';

describe('Content & Schema Validation', () => {
  it('validates the entire catalog, roulettes, and MVP guides with zero errors', () => {
    const issues = validateContentDataset(CATALOG_DUTIES, ROULETTES, GUIDES_BY_ID);
    const errors = issues.filter((i) => i.level === 'error');
    expect(errors).toEqual([]);
  });

  it('keeps all MVP drafted guides marked pending_review until maintainer approval', () => {
    expect(ALL_GUIDES.length).toBeGreaterThanOrEqual(7);
    for (const guide of ALL_GUIDES) {
      expect(guide.reviewStatus).toBe('pending_review');
      expect(guide.sources.length).toBeGreaterThan(0);
      expect(guide.verifiedPatch.length).toBeGreaterThan(0);
    }
  });

  it('never assigns Extreme, Savage, or Ultimate duties to a standard Duty Roulette', () => {
    for (const duty of CATALOG_DUTIES) {
      for (const variant of duty.variants) {
        if (
          variant.difficulty === 'extreme' ||
          variant.difficulty === 'savage' ||
          variant.difficulty === 'ultimate'
        ) {
          expect(variant.roulettes).toEqual([]);
        }
      }
    }
  });

  it('ensures 100% of documented mechanics include a valid functional diagram', () => {
    let mechanicCount = 0;
    for (const guide of ALL_GUIDES) {
      for (const encounter of guide.encounters) {
        for (const mechanic of encounter.mechanics) {
          mechanicCount += 1;
          expect(mechanic.diagram).toBeDefined();
          expect(['template', 'scene', 'custom']).toContain(mechanic.diagram.mode);
        }
      }
    }
    expect(mechanicCount).toBeGreaterThanOrEqual(40);
  });

  it('rejects a mechanic missing a functional diagram in validator', () => {
    const sampleGuide = ALL_GUIDES[0];
    const brokenGuide = {
      ...sampleGuide,
      encounters: [
        {
          ...sampleGuide.encounters[0],
          mechanics: [
            {
              ...sampleGuide.encounters[0].mechanics[0],
              diagram: undefined as never,
            },
          ],
        },
      ],
    };

    const issues = validateContentDataset(CATALOG_DUTIES, ROULETTES, {
      ...GUIDES_BY_ID,
      [sampleGuide.id]: brokenGuide,
    });
    expect(
      issues.some(
        (i) => i.level === 'error' && i.message.includes('functional diagram'),
      ),
    ).toBe(true);
  });

  it('rejects invalid advanced roulette assignments in validator', () => {
    const badDuty: CatalogDuty = {
      id: 'bad-savage',
      officialName: 'Bad Savage',
      contentType: 'savage-raid',
      expansion: 'ew',
      summaryTagline: 'Invalid test entry',
      variants: [
        {
          id: 'savage',
          difficulty: 'savage',
          officialName: 'Bad Savage',
          level: 90,
          patch: '6.05',
          partySize: 8,
          roulettes: ['normal-raids'],
          bossNames: ['Boss'],
        },
      ],
    };

    const issues = validateContentDataset([badDuty], ROULETTES, {});
    expect(issues.some((i) => i.level === 'error' && i.message.includes('Advanced difficulty'))).toBe(
      true,
    );
  });
});
