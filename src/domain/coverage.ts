import type {
  BossEncounter,
  CatalogDuty,
  CoverageStatus,
  DutyGuide,
  DutyVariant,
  Mechanic,
  MechanicPriority,
  MechanicStrategyOverride,
} from '../types/domain';

export interface GuideCoverageSummary {
  overall: CoverageStatus;
  summaryStatus: CoverageStatus;
  detailedStatus: CoverageStatus;
  documentedBosses: number;
  totalBosses: number;
  label: string;
}

const PRIORITY_WEIGHT: Record<MechanicPriority, number> = {
  wipe: 0,
  lethal: 1,
  high: 2,
  info: 3,
};

function aggregateCoverage(statuses: CoverageStatus[]): CoverageStatus {
  if (statuses.length === 0) return 'unavailable';
  if (statuses.every((s) => s === 'complete')) return 'complete';
  if (statuses.every((s) => s === 'unavailable')) return 'unavailable';
  return 'partial';
}

export function getVariantCoverage(
  variant: DutyVariant,
  guidesById: Record<string, DutyGuide>,
): GuideCoverageSummary {
  const totalBosses = variant.bossNames.length;
  if (!variant.guideId) {
    return {
      overall: 'unavailable',
      summaryStatus: 'unavailable',
      detailedStatus: 'unavailable',
      documentedBosses: 0,
      totalBosses,
      label: 'No guide yet',
    };
  }

  const guide = guidesById[variant.guideId];
  if (!guide || guide.encounters.length === 0) {
    return {
      overall: 'unavailable',
      summaryStatus: 'unavailable',
      detailedStatus: 'unavailable',
      documentedBosses: 0,
      totalBosses,
      label: 'No guide yet',
    };
  }

  const summaryStatuses = guide.encounters.map((e) => e.summaryCoverage);
  const detailedStatuses = guide.encounters.map((e) => e.detailedCoverage);

  // If catalog lists more bosses than guide encounters, pad with unavailable
  while (summaryStatuses.length < totalBosses) {
    summaryStatuses.push('unavailable');
    detailedStatuses.push('unavailable');
  }

  const summaryStatus = aggregateCoverage(summaryStatuses);
  const detailedStatus = aggregateCoverage(detailedStatuses);

  const documentedBosses = guide.encounters.filter(
    (e) => e.summaryCoverage !== 'unavailable' || e.detailedCoverage !== 'unavailable',
  ).length;

  let overall: CoverageStatus = 'partial';
  if (summaryStatus === 'complete' && detailedStatus === 'complete') {
    overall = 'complete';
  } else if (summaryStatus === 'unavailable' && detailedStatus === 'unavailable') {
    overall = 'unavailable';
  }

  let label = 'Partial guide';
  if (overall === 'complete') {
    label = 'Summary & Detailed';
  } else if (overall === 'unavailable') {
    label = 'No guide yet';
  } else if (summaryStatus === 'complete' && detailedStatus === 'unavailable') {
    label = 'Summary only';
  } else if (summaryStatus === 'complete' && detailedStatus === 'partial') {
    label = 'Summary · Detailed partial';
  } else {
    label = `${documentedBosses}/${totalBosses} bosses`;
  }

  return {
    overall,
    summaryStatus,
    detailedStatus,
    documentedBosses,
    totalBosses,
    label,
  };
}

export function getDutyCoverage(
  duty: CatalogDuty,
  guidesById: Record<string, DutyGuide>,
): CoverageStatus {
  const statuses = duty.variants.map((v) => getVariantCoverage(v, guidesById).overall);
  return aggregateCoverage(statuses);
}

export function resolveMechanicForStrategy(
  mechanic: Mechanic,
  strategyId?: string,
): Mechanic {
  if (!strategyId || !mechanic.strategyOverrides?.[strategyId]) {
    return mechanic;
  }
  const override: MechanicStrategyOverride = mechanic.strategyOverrides[strategyId];
  return {
    ...mechanic,
    essentialAction: override.essentialAction ?? mechanic.essentialAction,
    consequence: override.consequence ?? mechanic.consequence,
    roleCues: override.roleCues ?? mechanic.roleCues,
    diagram: override.diagram ?? mechanic.diagram,
    details: override.execution
      ? {
          ...mechanic.details,
          execution: override.execution,
        }
      : mechanic.details,
  };
}

export function getOrderedMechanics(
  encounter: BossEncounter,
  depth: 'summary' | 'detailed',
  strategyId?: string,
): Mechanic[] {
  const resolved = encounter.mechanics.map((m) => resolveMechanicForStrategy(m, strategyId));

  if (depth === 'summary') {
    return resolved
      .filter((m) => m.depth === 'summary')
      .sort((a, b) => {
        const diff = PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority];
        if (diff !== 0) return diff;
        return (a.sequenceOrder ?? 999) - (b.sequenceOrder ?? 999);
      });
  }

  // Detailed mode: chronological / phase order where verified, keeping variable mechanics labeled
  const phaseIndex = (phase?: string) => {
    if (!phase || !encounter.phases) return 999;
    const idx = encounter.phases.indexOf(phase);
    return idx === -1 ? 999 : idx;
  };

  return [...resolved].sort((a, b) => {
    const pDiff = phaseIndex(a.phase) - phaseIndex(b.phase);
    if (pDiff !== 0) return pDiff;
    const sDiff = (a.sequenceOrder ?? 999) - (b.sequenceOrder ?? 999);
    if (sDiff !== 0) return sDiff;
    return PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority];
  });
}

export function getDefaultStrategyId(encounter: BossEncounter): string | undefined {
  if (!encounter.strategies || encounter.strategies.length === 0) return undefined;
  return (encounter.strategies.find((s) => s.isDefault) ?? encounter.strategies[0]).id;
}
