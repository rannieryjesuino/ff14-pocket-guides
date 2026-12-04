import { useId, useLayoutEffect, useRef } from 'react';
import { resolveMechanic, unsequencedMechanics } from '../content/resolve';
import type { Encounter, Role } from '../content/types';
import type { Depth } from '../state/store';
import { t } from '../i18n';
import { Icon } from '../ui/Icon';
import { MechanicCard } from './MechanicCard';
import { consoleMechanics, consoleRisk } from './console-model';

interface Props {
  encounter: Encounter;
  depth: Depth;
  role: Role | null;
  strategy?: string;
  autoplay: boolean;
  compact: boolean;
  selected?: string;
  onSelect: (id: string) => void;
}

export function DutyConsoleEncounter({ encounter, depth, role, strategy, autoplay, compact, selected, onSelect }: Props) {
  const selectId = useId();
  const workspace = useRef<HTMLDivElement>(null);
  const focusAfterPhase = useRef(false);
  useLayoutEffect(() => {
    if (!focusAfterPhase.current) return;
    focusAfterPhase.current = false;
    workspace.current?.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    workspace.current?.focus({ preventScroll: true });
  }, [selected]);

  const { detailed, items, active } = consoleMechanics(encounter, depth, selected);
  if (encounter.coverage.summary === 'none' || !active) return <div className="notice notice-empty"><Icon name="book" size={22}/><div><strong>{t('coverage.notCovered')}</strong><p>{t('coverage.notCoveredBody')}</p></div></div>;
  const index = items.indexOf(active);
  const nextCritical = items.find((m, i) => i > index && m.severity === 'lethal') ?? items.find((m) => m.severity === 'lethal');
  const byId = new Map(encounter.mechanics.map((m) => [m.id, m]));
  const phases = encounter.phases?.filter((p) => p.sequence.some((item) => 'mechanic' in item && item.mechanic === active.id)) ?? [];
  const selectPhase = (id: string) => {
    if (id === active.id) {
      workspace.current?.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      workspace.current?.focus({ preventScroll: true });
    } else { focusAfterPhase.current = true; onSelect(id); }
  };
  return <div className="mechanic-console">
    <nav className="mechanic-rail" aria-label={`Mechanics for ${encounter.name}`}>
      <div className="mechanic-rail-title">MECHANICS <span>{items.length}</span></div>
      <p className="risk-legend">◆ Lethal · ▲ High · ● Moderate<br/>○ Low · ? Unclassified — guide severity, not a safety guarantee</p>
      {nextCritical && <button type="button" className="critical-jump" onClick={() => onSelect(nextCritical.id)}>Find next lethal ↓</button>}
      {items.map((m, i) => { const risk = consoleRisk(m.severity); return <button type="button" key={m.id} className={m.id === active.id ? 'selected' : ''} aria-current={m.id === active.id ? 'true' : undefined} onClick={() => onSelect(m.id)}><span className="mechanic-number">{String(i + 1).padStart(2, '0')}</span><span className="mechanic-name-label">{m.name}</span><span className={`risk-label risk-${risk.kind}`}>{risk.symbol} {risk.label}</span></button>; })}
    </nav>
    <div className="mechanic-workspace" ref={workspace} tabIndex={-1}>
      <div className="mechanic-mobile-select"><label htmlFor={selectId}>Mechanic</label><select id={selectId} value={active.id} onChange={(e) => onSelect(e.target.value)}>{items.map((m) => { const risk = consoleRisk(m.severity); return <option key={m.id} value={m.id}>{risk.symbol} {risk.label.toUpperCase()} · {m.name}</option>; })}</select><span className="risk-legend">◆ Lethal · ▲ High · ● Moderate · ○ Low · ? Unclassified</span>{nextCritical && <button type="button" className="critical-jump" onClick={() => onSelect(nextCritical.id)}>Find next lethal ↓</button>}</div>
      <div className="mechanic-workspace-head"><span>ENCOUNTER / {encounter.name.toUpperCase()}</span><span>{index + 1} / {items.length}</span></div>
      {(encounter.coverage.summary === 'partial' || (detailed && encounter.coverage.detailed === 'partial') || (depth === 'detailed' && !detailed)) && <p className="console-note">{depth === 'detailed' && !detailed ? t('coverage.detailedMissing') : t('coverage.partialEncounter')}</p>}
      {detailed && phases.map((p) => <p key={p.id} className="console-note"><strong>{p.name}</strong>{p.trigger && <> · {p.trigger}</>} · {t(p.order === 'fixed' ? 'phase.fixed' : 'phase.variable')}</p>)}
      <MechanicCard key={active.id} mechanic={resolveMechanic(active, strategy)} role={role} autoplay={autoplay} compact={compact} detailOnly={!active.summary} />
      {detailed && phases.flatMap((p) => p.sequence.filter((item) => 'mechanic' in item && item.mechanic === active.id && item.note).map((item, i) => <p key={`${p.id}-${i}`} className="console-note"><strong>{p.name}:</strong> {item.note}</p>))}
      <div className="mechanic-pager"><button type="button" disabled={index <= 0} onClick={() => onSelect(items[index - 1]!.id)}>← Previous</button><button type="button" disabled={index >= items.length - 1} onClick={() => onSelect(items[index + 1]!.id)}>Next →</button></div>
      {detailed && encounter.phases && <details className="console-phases"><summary>Encounter phases and sequence</summary><p>Repeated mechanics appear each time they are listed.</p>{encounter.phases.map((phase) => <section key={phase.id}><h3>{phase.name}</h3><p>{phase.trigger && <>{phase.trigger} · </>}{t(phase.order === 'fixed' ? 'phase.fixed' : 'phase.variable')}</p><ol>{phase.sequence.map((item, i) => 'mechanic' in item ? <li key={i}><button type="button" onClick={() => selectPhase(item.mechanic)}>{byId.get(item.mechanic)?.name ?? item.mechanic}</button>{item.note && <> — {item.note}</>}</li> : <li key={i}>{item.note}</li>)}</ol></section>)}{unsequencedMechanics(encounter).length > 0 && <section><h3>{t('phase.other')}</h3><ul>{unsequencedMechanics(encounter).map((m) => <li key={m.id}><button type="button" onClick={() => selectPhase(m.id)}>{m.name}</button></li>)}</ul></section>}</details>}
    </div>
  </div>;
}
