import { describe, expect, it } from 'vitest';
import { CATALOG_DUTIES } from '../data/catalog';
import { GUIDES_BY_ID } from '../data/guides';
import {
  getDutyCoverage,
  getOrderedMechanics,
  getVariantCoverage,
} from './coverage';
import { INITIAL_CATALOG_FILTERS, filterAndSearchCatalog } from './search';

describe('Catalog Search, Filters & Coverage', () => {
  it('finds duties by mechanic name (e.g. Intemperance -> Asphodelos)', () => {
    const results = filterAndSearchCatalog(
      CATALOG_DUTIES,
      GUIDES_BY_ID,
      { ...INITIAL_CATALOG_FILTERS, query: 'Intemperance' },
      {},
    );
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].duty.id).toBe('asphodelos-the-first-circle');
    expect(results[0].matchedMechanics.some((m) => m.includes('Intemperance'))).toBe(true);
  });

  it('finds duties by boss name even for catalog-only unavailable entries', () => {
    const results = filterAndSearchCatalog(
      CATALOG_DUTIES,
      GUIDES_BY_ID,
      { ...INITIAL_CATALOG_FILTERS, query: 'Phlegethon' },
      {},
    );
    expect(results).toHaveLength(1);
    expect(results[0].duty.id).toBe('the-labyrinth-of-the-ancients');
    expect(results[0].coverage).toBe('unavailable');
  });

  it('filters strictly by personal unlock status independently of guide availability', () => {
    const unlocked = { 'the-aurum-vale': true, sastasha: true };
    const results = filterAndSearchCatalog(
      CATALOG_DUTIES,
      GUIDES_BY_ID,
      { ...INITIAL_CATALOG_FILTERS, unlockedOnly: true },
      unlocked,
    );
    const ids = results.map((r) => r.duty.id).sort();
    expect(ids).toEqual(['sastasha', 'the-aurum-vale']);
  });

  it('reports complete, partial, and unavailable coverage accurately', () => {
    const aurum = CATALOG_DUTIES.find((d) => d.id === 'the-aurum-vale')!;
    const dunScaith = CATALOG_DUTIES.find((d) => d.id === 'dun-scaith')!;
    const sastasha = CATALOG_DUTIES.find((d) => d.id === 'sastasha')!;

    expect(getDutyCoverage(aurum, GUIDES_BY_ID)).toBe('complete');
    expect(getDutyCoverage(dunScaith, GUIDES_BY_ID)).toBe('partial');
    expect(getDutyCoverage(sastasha, GUIDES_BY_ID)).toBe('unavailable');

    const dsVariantCov = getVariantCoverage(dunScaith.variants[0], GUIDES_BY_ID);
    expect(dsVariantCov.summaryStatus).toBe('complete');
    expect(dsVariantCov.detailedStatus).toBe('partial');
  });

  it('applies P1S strategy override consistently without duplicating mechanics', () => {
    const p1s = GUIDES_BY_ID['asphodelos-the-first-circle:savage'];
    const enc = p1s.encounters[0];

    const flexMechanics = getOrderedMechanics(enc, 'summary', 'tank-flex');
    const braindeadMechanics = getOrderedMechanics(enc, 'summary', 'braindead');

    const flexIntemp = flexMechanics.find((m) => m.id === 'intemperance-savage')!;
    const braindeadIntemp = braindeadMechanics.find((m) => m.id === 'intemperance-savage')!;

    expect(flexIntemp.essentialAction).toContain('flexing');
    expect(braindeadIntemp.essentialAction).toContain('NO flexing');
    expect(braindeadIntemp.diagram?.mode).toBe('custom');
    if (braindeadIntemp.diagram?.mode === 'custom') {
      expect(braindeadIntemp.diagram.config?.strategy).toBe('braindead');
    }
  });
});
