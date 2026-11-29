import type { CatalogDuty, DutyGuide, RouletteDefinition } from '../types/domain';

export interface ValidationIssue {
  level: 'error' | 'warning';
  scope: string;
  message: string;
}

const VALID_CUSTOM_DIAGRAMS = new Set(['p1s-intemperance', 'uwu-ultima-predation']);
const VALID_TEMPLATES = new Set([
  'point-blank-out',
  'donut-in',
  'frontal-cleave',
  'half-room-cleave',
  'gaze-look-away',
  'stack-group',
  'spread-clock',
  'knockback-wall',
  'tankbuster-cone',
  'tank-swap-buster',
  'line-aoe',
  'puddle-dodge',
  'raidwide-mitigate',
  'adds-priority',
  'tower-soak',
  'tether-stretch',
  'freeze-stop',
  'flank-cleave',
  'cleanse-esuna',
  'expanding-rings',
]);

export function validateContentDataset(
  duties: CatalogDuty[],
  roulettes: RouletteDefinition[],
  guidesById: Record<string, DutyGuide>,
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const rouletteIds = new Set(roulettes.map((r) => r.id));
  const dutyIds = new Set<string>();
  const variantGuideRefs = new Map<string, { dutyId: string; variantId: string }>();

  for (const duty of duties) {
    if (dutyIds.has(duty.id)) {
      issues.push({
        level: 'error',
        scope: `catalog:${duty.id}`,
        message: `Duplicate duty id "${duty.id}"`,
      });
    }
    dutyIds.add(duty.id);

    if (duty.variants.length === 0) {
      issues.push({
        level: 'error',
        scope: `catalog:${duty.id}`,
        message: 'Duty must have at least one variant',
      });
    }

    const variantIds = new Set<string>();
    for (const variant of duty.variants) {
      if (variantIds.has(variant.id)) {
        issues.push({
          level: 'error',
          scope: `catalog:${duty.id}:${variant.id}`,
          message: `Duplicate variant id "${variant.id}"`,
        });
      }
      variantIds.add(variant.id);

      // Extreme, Savage, Ultimate must never be assigned to standard roulettes
      if (
        (variant.difficulty === 'extreme' ||
          variant.difficulty === 'savage' ||
          variant.difficulty === 'ultimate') &&
        variant.roulettes.length > 0
      ) {
        issues.push({
          level: 'error',
          scope: `catalog:${duty.id}:${variant.id}`,
          message: `Advanced difficulty (${variant.difficulty}) must not be assigned to a standard Duty Roulette`,
        });
      }

      for (const rId of variant.roulettes) {
        if (!rouletteIds.has(rId)) {
          issues.push({
            level: 'error',
            scope: `catalog:${duty.id}:${variant.id}`,
            message: `Unknown roulette id "${rId}"`,
          });
        }
      }

      if (variant.guideId) {
        variantGuideRefs.set(variant.guideId, { dutyId: duty.id, variantId: variant.id });
        if (!guidesById[variant.guideId]) {
          issues.push({
            level: 'error',
            scope: `catalog:${duty.id}:${variant.id}`,
            message: `Referenced guide "${variant.guideId}" does not exist`,
          });
        }
      }
    }
  }

  for (const [key, guide] of Object.entries(guidesById)) {
    if (guide.id !== key) {
      issues.push({
        level: 'error',
        scope: `guide:${key}`,
        message: `Guide key "${key}" does not match guide.id "${guide.id}"`,
      });
    }

    const ref = variantGuideRefs.get(guide.id);
    if (!ref || ref.dutyId !== guide.dutyId || ref.variantId !== guide.variantId) {
      issues.push({
        level: 'error',
        scope: `guide:${guide.id}`,
        message: `Guide is not referenced by matching catalog duty/variant (${guide.dutyId}:${guide.variantId})`,
      });
    }

    if (guide.sources.length === 0) {
      issues.push({
        level: 'error',
        scope: `guide:${guide.id}`,
        message: 'Guide must list at least one verifiable source reference',
      });
    }

    for (const source of guide.sources) {
      if (!source.url.startsWith('https://')) {
        issues.push({
          level: 'error',
          scope: `guide:${guide.id}`,
          message: `Source "${source.title}" must use an https:// URL`,
        });
      }
    }

    if (!guide.verifiedPatch || !guide.lastValidated) {
      issues.push({
        level: 'error',
        scope: `guide:${guide.id}`,
        message: 'Guide must include verifiedPatch and lastValidated metadata',
      });
    }

    const encounterIds = new Set<string>();
    for (const enc of guide.encounters) {
      if (encounterIds.has(enc.id)) {
        issues.push({
          level: 'error',
          scope: `guide:${guide.id}:${enc.id}`,
          message: `Duplicate boss encounter id "${enc.id}"`,
        });
      }
      encounterIds.add(enc.id);

      const summaryMechanics = enc.mechanics.filter((m) => m.depth === 'summary');
      const detailedOnlyMechanics = enc.mechanics.filter((m) => m.depth === 'detailed');

      if (enc.summaryCoverage !== 'unavailable' && summaryMechanics.length === 0) {
        issues.push({
          level: 'error',
          scope: `guide:${guide.id}:${enc.id}`,
          message: `Summary coverage is "${enc.summaryCoverage}" but encounter has 0 summary mechanics`,
        });
      }

      if (
        enc.detailedCoverage === 'complete' &&
        summaryMechanics.length === 0 &&
        detailedOnlyMechanics.length === 0
      ) {
        issues.push({
          level: 'error',
          scope: `guide:${guide.id}:${enc.id}`,
          message: 'Detailed coverage is "complete" but encounter has 0 mechanics',
        });
      }

      const validStrategyIds = new Set((enc.strategies ?? []).map((s) => s.id));
      const mechanicIds = new Set<string>();

      for (const mech of enc.mechanics) {
        if (mechanicIds.has(mech.id)) {
          issues.push({
            level: 'error',
            scope: `guide:${guide.id}:${enc.id}:${mech.id}`,
            message: `Duplicate mechanic id "${mech.id}"`,
          });
        }
        mechanicIds.add(mech.id);

        if (!mech.essentialAction.trim()) {
          issues.push({
            level: 'error',
            scope: `guide:${guide.id}:${enc.id}:${mech.id}`,
            message: 'Mechanic must have a non-empty essentialAction',
          });
        }

        if (mech.strategyOverrides) {
          for (const stratId of Object.keys(mech.strategyOverrides)) {
            if (!validStrategyIds.has(stratId)) {
              issues.push({
                level: 'error',
                scope: `guide:${guide.id}:${enc.id}:${mech.id}`,
                message: `Strategy override references undeclared strategy "${stratId}"`,
              });
            }
          }
        }

        if (!mech.diagram) {
          issues.push({
            level: 'error',
            scope: `guide:${guide.id}:${enc.id}:${mech.id}`,
            message: 'Every documented mechanic must include a functional diagram definition',
          });
        } else {
          if (mech.diagram.mode === 'template' && !VALID_TEMPLATES.has(mech.diagram.templateId)) {
            issues.push({
              level: 'error',
              scope: `guide:${guide.id}:${enc.id}:${mech.id}`,
              message: `Unknown diagram template "${mech.diagram.templateId}"`,
            });
          }
          if (mech.diagram.mode === 'custom' && !VALID_CUSTOM_DIAGRAMS.has(mech.diagram.customId)) {
            issues.push({
              level: 'error',
              scope: `guide:${guide.id}:${enc.id}:${mech.id}`,
              message: `Unknown custom diagram "${mech.diagram.customId}"`,
            });
          }
          if (mech.diagram.mode === 'scene') {
            if (mech.diagram.steps.length === 0) {
              issues.push({
                level: 'error',
                scope: `guide:${guide.id}:${enc.id}:${mech.id}`,
                message: 'Scene diagram must define at least 1 step',
              });
            }
            if (mech.diagram.animated && mech.diagram.steps.length < 2) {
              issues.push({
                level: 'warning',
                scope: `guide:${guide.id}:${enc.id}:${mech.id}`,
                message: 'Animated scene diagram should have at least 2 steps',
              });
            }
          }
        }
      }
    }
  }

  return issues;
}
