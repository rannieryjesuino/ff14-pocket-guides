import { useState } from 'react';
import { getDuty, getGuideMeta, getVariant, guideCoverage, hasGuide, roulettes, variantKey } from '../content';
import type { CatalogRow } from '../content/filter';
import type { ReactNode } from 'react';
import type { DutyType } from '../content/types';
import { t } from '../i18n';
import { href } from '../router';
import { useStore } from '../state/store';
import { DutyArt, artFor, dutyCoverFor } from '../ui/Art';
import { CoverageBadge, coverageText, typeIcon } from '../ui/bits';
import { DutyRow } from '../ui/DutyRow';
import { Icon } from '../ui/Icon';
import { SearchBox } from '../ui/Search';
import { countConsoleDuties, dutyConsoleGroups } from './dutyConsoleGroups';
import './dutyConsoleGroups.css';

type Category = DutyType | 'roulette';
const categories: { id: Category; label: string }[] = [
  { id: 'roulette', label: 'Duty Roulette' }, { id: 'trial', label: 'Trials' },
  { id: 'normal-raid', label: 'Normal Raids' }, { id: 'alliance-raid', label: 'Alliance Raids' },
  { id: 'dungeon', label: 'Dungeons' }, { id: 'ultimate', label: 'Ultimate' },
];

const defaultDuty = 'deltascape-v1:normal';
const groupsByCategory = new Map(categories.flatMap(({ id }) =>
  id === 'roulette' ? [] : [[id, dutyConsoleGroups(id)] as const],
));

function ConsoleGroup({ label, count, open, onToggle, kind, children }: {
  label: string; count: number; open: boolean; onToggle: () => void;
  kind: 'expansion' | 'series'; children: ReactNode;
}) {
  return <section className={`console-group console-${kind}`}>
    <button className="console-series-toggle console-group-toggle" aria-expanded={open} onClick={onToggle}>
      <span><span aria-hidden="true">{open ? '▾' : '▸'}</span> {label}</span>
      <small>{count} {count === 1 ? 'duty' : 'duties'}</small>
    </button>
    {open && children}
  </section>;
}

export function Home() {
  const [category, setCategory] = useState<Category>('normal-raid');
  const [selected, setSelected] = useState<Partial<Record<DutyType, string>>>({ 'normal-raid': defaultDuty });
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const favorites = useStore((s) => s.favorites);
  const recent = useStore((s) => s.recent);
  const groups = category === 'roulette' ? [] : groupsByCategory.get(category) ?? [];
  const rows = groups.flatMap((group) => group.rows);
  const row = category === 'roulette' ? undefined
    : rows.find((r) => r.key === selected[category]) ?? rows[0];
  function toggleGroup(key: string, defaultOpen: boolean) {
    setOpenGroups((current) => ({ ...current, [key]: !(current[key] ?? defaultOpen) }));
  }
  function renderRow(r: CatalogRow) {
    const active = r.key === row?.key;
    const hasContent = hasGuide(r.duty.id, r.variant.difficulty);
    return <div key={r.key}>
      <button className={`console-row${active ? ' selected' : ''}`} aria-pressed={active}
        onClick={() => setSelected((current) => ({ ...current, [r.duty.type]: r.key }))}>
        <span aria-hidden="true">◇</span>
        <span><strong>{r.variant.name}</strong><small>{t(`difficulty.${r.variant.difficulty}`)}</small></span>
        <span aria-hidden="true">{hasContent ? '›' : '—'}</span>
      </button>
      {active && <a className="console-row-open" href={href.duty(r.duty.id, r.variant.difficulty)}>
        {hasContent ? 'Open guide' : 'View duty'} →
      </a>}
    </div>;
  }
  const meta = row && getGuideMeta(row.duty.id, row.variant.difficulty);
  const coverage = guideCoverage(meta);
  const cover = row && dutyCoverFor(row.duty.id, row.variant.difficulty);
  return <div className="console-home">
    <div className="console-toolbar"><div><span className="console-kicker">THE ADVENTURER'S COMPANION</span><h1>Duty Console</h1></div><SearchBox /></div>
    <div className="console-frame">
      <aside className="console-rail"><h2>Duty finder</h2><p>Browse by category</p><nav aria-label="Duty categories">{categories.map((c) => <button key={c.id} className={category === c.id ? 'selected' : ''} aria-pressed={category === c.id} onClick={() => setCategory(c.id)}><Icon name={c.id === 'roulette' ? 'roulette' : typeIcon(c.id)} size={17} />{c.label}</button>)}</nav><a href={href.catalog()}>View all duties →</a></aside>
      <section className="console-list"><div className="console-section-head"><span>SELECT A DUTY</span><h2>{categories.find((c) => c.id === category)?.label}</h2></div>
        {category === 'roulette' ? <div className="console-rows">{roulettes.map((r) => <a className="console-row" key={r.id} href={href.roulette(r.id)}><span>◇</span><strong>{r.name}</strong><span>→</span></a>)}</div>
          : <div className="console-rows">{groups.map(({ expansion, rows, series, standalone }) => {
            const key = `${category}:${expansion.id}`;
            const defaultOpen = expansion.id === row?.duty.expansion;
            return <ConsoleGroup kind="expansion" key={key} label={expansion.name} count={countConsoleDuties(rows)}
              open={openGroups[key] ?? defaultOpen} onToggle={() => toggleGroup(key, defaultOpen)}>
              <div className="console-expansion-contents">
                {series.map(({ name, rows }) => {
                  const seriesKey = `${key}:${name}`;
                  const defaultSeriesOpen = rows.some((entry) => entry.key === row?.key);
                  return <ConsoleGroup kind="series" key={seriesKey} label={name} count={countConsoleDuties(rows)}
                    open={openGroups[seriesKey] ?? defaultSeriesOpen} onToggle={() => toggleGroup(seriesKey, defaultSeriesOpen)}>
                    {rows.map(renderRow)}
                  </ConsoleGroup>;
                })}
                {standalone.map(renderRow)}
              </div>
            </ConsoleGroup>;
          })}{!groups.length && <p className="muted">No duties in this category yet.</p>}</div>}
      </section>
      <section className={`console-dossier${category === 'roulette' ? ' console-roulette-dossier' : ''}`} aria-label="Selected duty">{category === 'roulette' ? <div className="console-dossier-body"><span className="console-kicker">DUTY ROULETTE</span><h2>Choose a roulette</h2><p>Select a roulette to browse its eligible duties.</p></div> : row && <><div className="console-art">{cover ? <img className="console-dossier-cover" src={cover} alt="" width={1200} height={800} /> : <><DutyArt theme={artFor(row.duty.id, row.duty.type)} /><span className="console-art-mark" aria-hidden="true">✧</span></>}</div><div className="console-dossier-body"><span className="console-kicker">DUTY DOSSIER · {t(`type.${row.duty.type}`)}</span><h2>{row.variant.name}</h2><p>{meta?.encounters.map((e) => e.name).join(' · ') || 'Duty information'}</p><div className="console-facts"><div><small>DIFFICULTY</small><strong>{t(`difficulty.${row.variant.difficulty}`)}</strong></div><div><small>PARTY</small><strong>{t('duty.players', { n: row.variant.partySize })}</strong></div><div><small>LEVEL</small><strong>{row.variant.level}</strong></div></div><p><CoverageBadge level={coverage.level} /> {meta && <small>{coverageText(coverage)}</small>}</p><a className="console-open" href={href.duty(row.duty.id, row.variant.difficulty)}>{meta ? 'Open guide' : 'View duty'} <span>→</span></a></div></>}</section>
    </div>
    <div className="console-personal"><section><h2>Favorites</h2>{favorites.length ? <ul className="duty-list">{favorites.map((id) => getDuty(id)).filter((d) => !!d).map((d) => <DutyRow key={d.id} row={{ duty: d, variant: d.variants[0]!, key: variantKey(d.id, d.variants[0]!.difficulty) }} showUnlock={false} />)}</ul> : <p className="muted">{t('home.noFavorites')}</p>}</section><section><h2>Recent duties</h2>{recent.length ? <ul className="duty-list">{recent.slice(0, 5).map((r) => ({ r, d: getDuty(r.dutyId) })).filter((x) => !!x.d).map(({ r, d }) => <DutyRow key={variantKey(r.dutyId, r.difficulty)} row={{ duty: d!, variant: getVariant(d!, r.difficulty), key: variantKey(r.dutyId, r.difficulty) }} showUnlock={false} />)}</ul> : <p className="muted">Your recently visited duties will appear here.</p>}</section></div>
  </div>;
}
