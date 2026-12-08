import { describe, expect, it } from 'vitest';
import { duties } from '../content/catalog';
import { normalRaidSeriesFor, normalRaidTurn } from './normalRaidSeries';

describe('Normal Raids in the Duty Console', () => {
  it.each([
    ['alexander-fist', 'Alexander'],
    ['deltascape-v1', 'Omega · Deltascape'],
    ['sigmascape-v4', 'Omega · Sigmascape'],
    ['alphascape-v1', 'Omega · Alphascape'],
    ['edens-gate-resurrection', "Eden's Gate"],
    ['edens-verse-refulgence', "Eden's Verse"],
    ['edens-promise-eternity', "Eden's Promise"],
    ['asphodelos-1', 'Pandæmonium · Asphodelos'],
    ['abyssos-5', 'Pandæmonium · Abyssos'],
    ['anabaseios-12', 'Pandæmonium · Anabaseios'],
    ['aac-light-heavyweight-m1', 'Arcadion · Light-heavyweight'],
    ['aac-light-heavyweight-m4', 'Arcadion · Light-heavyweight'],
    ['aac-heavyweight-m2', 'Arcadion · Heavyweight'],
    ['aac-heavyweight-m3', 'Arcadion · Heavyweight'],
    ['aac-heavyweight-m4', 'Arcadion · Heavyweight'],
    ['aac-cruiserweight-m3', 'Arcadion · Cruiserweight'],
    ['aac-cruiserweight-m2', 'Arcadion · Cruiserweight'],
  ])('groups %s under %s', (id, name) => {
    expect(normalRaidSeriesFor(id)).toBe(name);
  });

  it('groups the full current Normal Raid catalog', () => {
    const normalRaids = duties.filter(({ type }) => type === 'normal-raid');
    expect(normalRaids.length).toBeGreaterThan(0);
    expect(normalRaids.filter(({ id }) => !normalRaidSeriesFor(id))).toEqual([]);
    expect(normalRaidSeriesFor('the-mothercrystal')).toBeUndefined();
  });

  it('uses numeric turn order across difficulties', () => {
    expect(['P12N', 'P9N', 'P10N', 'P11N'].sort((a, b) => normalRaidTurn(a) - normalRaidTurn(b)))
      .toEqual(['P9N', 'P10N', 'P11N', 'P12N']);
    expect(normalRaidTurn('E3S')).toBe(normalRaidTurn('E3N'));
  });
});
