import type { Encounter, Mechanic } from '../content/types';
import { summaryMechanics, unsequencedMechanics } from '../content/resolve';
import type { Depth } from '../state/store';

/** Keep the guide's phase order, retaining repeats in the phase list itself. */
export function consoleMechanics(encounter: Encounter, depth: Depth, selected?: string) {
  const detailed = depth === 'detailed' && encounter.coverage.detailed !== 'none' && !!encounter.phases?.length;
  const byId = new Map(encounter.mechanics.map((m) => [m.id, m]));
  const ordered = encounter.phases?.flatMap((p) => p.sequence.flatMap((item) => 'mechanic' in item ? [byId.get(item.mechanic)] : []))
    .filter((m): m is Mechanic => !!m) ?? [];
  const candidates = detailed ? [...ordered, ...unsequencedMechanics(encounter)] : summaryMechanics(encounter);
  const items = candidates.filter((m, i) => candidates.findIndex((x) => x.id === m.id) === i);
  const linked = byId.get(selected ?? '');
  if (linked && !items.some((m) => m.id === linked.id)) items.push(linked);
  return { detailed, items, active: items.find((m) => m.id === selected) ?? items[0] };
}

export function consoleRisk(severity: unknown) {
  switch (severity) {
    case 'lethal': return { symbol: '◆', label: 'Lethal', kind: 'lethal' };
    case 'high': return { symbol: '▲', label: 'High', kind: 'high' };
    case 'moderate': return { symbol: '●', label: 'Moderate', kind: 'moderate' };
    case 'low': return { symbol: '○', label: 'Low', kind: 'low' };
    default: return { symbol: '?', label: 'Unclassified', kind: 'unknown' };
  }
}
