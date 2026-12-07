import { describe, expect, it } from 'vitest';
import { duties, expansions } from '../content/catalog';
import { countConsoleDuties, dutyConsoleGroups } from './dutyConsoleGroups';

describe('Duty Console expansion groups', () => {
  it.each(['trial', 'normal-raid', 'alliance-raid', 'dungeon', 'ultimate'] as const)(
    'lists all %s variants once inside their expansion, in expansion order',
    (category) => {
      const categoryDuties = duties.filter(({ type }) => type === category);
      const groups = dutyConsoleGroups(category);
      expect(groups.map(({ expansion }) => expansion.id)).toEqual(
        expansions.filter(({ id }) => categoryDuties.some((duty) => duty.expansion === id)).map(({ id }) => id),
      );
      expect(groups.flatMap(({ rows }) => rows.map(({ key }) => key)).sort()).toEqual(
        categoryDuties.flatMap(({ id, variants }) => variants.map(({ difficulty }) => `${id}:${difficulty}`)).sort(),
      );
      for (const { expansion, rows, series, standalone } of groups) {
        expect(rows.every(({ duty }) => duty.expansion === expansion.id)).toBe(true);
        expect(countConsoleDuties(rows)).toBe(categoryDuties.filter((duty) => duty.expansion === expansion.id).length);
        expect([...standalone, ...series.flatMap((group) => group.rows)].map(({ key }) => key).sort())
          .toEqual(rows.map(({ key }) => key).sort());
      }
    },
  );

  it('keeps the three Pandæmonium tiers nested in Endwalker, with P9–P12 in turn order', () => {
    const series = dutyConsoleGroups('normal-raid').find(({ expansion }) => expansion.id === 'ew')?.series;
    expect(series?.map(({ name }) => name)).toEqual([
      'Pandæmonium · Asphodelos', 'Pandæmonium · Abyssos', 'Pandæmonium · Anabaseios',
    ]);
    expect(series?.[2]?.rows.filter(({ variant }) => variant.difficulty === 'normal').map(({ duty }) => duty.id))
      .toEqual([9, 10, 11, 12].map((turn) => `anabaseios-${turn}`));
  });
  it('groups the available Light-heavyweight duty under Dawntrail', () => {
    const dt = dutyConsoleGroups('normal-raid').find(({ expansion }) => expansion.id === 'dt');
    const tier = dt?.series.find(({ name }) => name === 'Arcadion · Light-heavyweight');
    expect(tier?.rows.map(({ duty }) => duty.id)).toContain('aac-light-heavyweight-m1');
    expect(dt?.standalone.some(({ duty }) => duty.id === 'aac-light-heavyweight-m1')).toBe(false);
  });

});
