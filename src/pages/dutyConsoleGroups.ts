import { duties, expansions } from '../content/catalog';
import type { CatalogRow } from '../content/filter';
import type { DutyType } from '../content/types';
import { normalRaidSeries, normalRaidSeriesFor, normalRaidTurn } from './normalRaidSeries';

export function countConsoleDuties(rows: CatalogRow[]) {
  return new Set(rows.map(({ duty }) => duty.id)).size;
}

export function dutyConsoleGroups(category: DutyType) {
  const byExpansion = new Map<typeof expansions[number]['id'], CatalogRow[]>();
  for (const duty of duties) {
    if (duty.type !== category) continue;
    const rows = byExpansion.get(duty.expansion) ?? [];
    rows.push(...duty.variants.map((variant) => ({ duty, variant, key: `${duty.id}:${variant.difficulty}` })));
    byExpansion.set(duty.expansion, rows);
  }

  return expansions.flatMap((expansion) => {
    const rows = byExpansion.get(expansion.id);
    if (!rows?.length) return [];

    const bySeries = new Map<string, CatalogRow[]>();
    const standalone = [];
    for (const row of rows) {
      const name = category === 'normal-raid' ? normalRaidSeriesFor(row.duty.id) : undefined;
      if (!name) {
        standalone.push(row);
        continue;
      }
      const series = bySeries.get(name) ?? [];
      series.push(row);
      bySeries.set(name, series);
    }
    const series = normalRaidSeries.flatMap(([, name]) => {
      const entries = bySeries.get(name);
      if (!entries) return [];
      entries.sort((a, b) =>
        normalRaidTurn(a.variant.shortName) - normalRaidTurn(b.variant.shortName)
        || Number(b.variant.difficulty === 'normal') - Number(a.variant.difficulty === 'normal'),
      );
      return [{ name, rows: entries }];
    });
    return [{ expansion, rows, series, standalone }];
  });
}
