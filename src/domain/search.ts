import type {
  CatalogDuty,
  ContentType,
  CoverageStatus,
  Difficulty,
  DutyGuide,
  ExpansionId,
  RouletteId,
} from '../types/domain';
import { getDutyCoverage } from './coverage';

export interface CatalogFilterState {
  query: string;
  roulette: RouletteId | 'all';
  contentType: ContentType | 'all';
  expansion: ExpansionId | 'all';
  difficulty: Difficulty | 'all';
  availability: 'all' | 'available' | 'unavailable';
  levelRange: 'all' | '1-50' | '51-70' | '71-90' | '91-100';
  unlockedOnly: boolean;
}

export const INITIAL_CATALOG_FILTERS: CatalogFilterState = {
  query: '',
  roulette: 'all',
  contentType: 'all',
  expansion: 'all',
  difficulty: 'all',
  availability: 'all',
  levelRange: 'all',
  unlockedOnly: false,
};

export interface DutySearchMatch {
  duty: CatalogDuty;
  coverage: CoverageStatus;
  matchedMechanics: string[];
  matchedBosses: string[];
  score: number;
}

function matchesLevelRange(level: number, range: CatalogFilterState['levelRange']): boolean {
  switch (range) {
    case '1-50':
      return level >= 1 && level <= 50;
    case '51-70':
      return level >= 51 && level <= 70;
    case '71-90':
      return level >= 71 && level <= 90;
    case '91-100':
      return level >= 91 && level <= 100;
    default:
      return true;
  }
}

export function filterAndSearchCatalog(
  duties: CatalogDuty[],
  guidesById: Record<string, DutyGuide>,
  filters: CatalogFilterState,
  unlockedDuties: Record<string, boolean>,
): DutySearchMatch[] {
  const q = filters.query.trim().toLowerCase();
  const matches: DutySearchMatch[] = [];

  for (const duty of duties) {
    const coverage = getDutyCoverage(duty, guidesById);

    if (filters.unlockedOnly && !unlockedDuties[duty.id]) continue;

    if (filters.roulette !== 'all') {
      const hasRoulette = duty.variants.some((v) => v.roulettes.includes(filters.roulette as RouletteId));
      if (!hasRoulette) continue;
    }

    if (filters.contentType !== 'all' && duty.contentType !== filters.contentType) {
      // Allow savage-raid filter to match normal-raid entries that have a savage variant
      const hasSavageVariant =
        filters.contentType === 'savage-raid' &&
        duty.variants.some((v) => v.difficulty === 'savage');
      if (!hasSavageVariant) continue;
    }

    if (filters.expansion !== 'all' && duty.expansion !== filters.expansion) continue;

    if (filters.difficulty !== 'all') {
      const hasDiff = duty.variants.some((v) => v.difficulty === filters.difficulty);
      if (!hasDiff) continue;
    }

    if (filters.availability === 'available' && coverage === 'unavailable') continue;
    if (filters.availability === 'unavailable' && coverage !== 'unavailable') continue;

    if (filters.levelRange !== 'all') {
      const hasLevel = duty.variants.some((v) => matchesLevelRange(v.level, filters.levelRange));
      if (!hasLevel) continue;
    }

    if (!q) {
      matches.push({
        duty,
        coverage,
        matchedMechanics: [],
        matchedBosses: [],
        score: coverage === 'unavailable' ? 1 : 2,
      });
      continue;
    }

    let score = 0;
    const matchedBosses: string[] = [];
    const matchedMechanics: string[] = [];

    if (duty.officialName.toLowerCase().includes(q)) score += 100;
    if (duty.shortName?.toLowerCase().includes(q)) score += 90;
    if (duty.summaryTagline.toLowerCase().includes(q)) score += 25;

    for (const variant of duty.variants) {
      if (variant.officialName.toLowerCase().includes(q)) score += 85;
      for (const bossName of variant.bossNames) {
        if (bossName.toLowerCase().includes(q) && !matchedBosses.includes(bossName)) {
          matchedBosses.push(bossName);
          score += 65;
        }
      }
      const guide = variant.guideId ? guidesById[variant.guideId] : undefined;
      if (guide) {
        for (const enc of guide.encounters) {
          for (const mech of enc.mechanics) {
            const hay = `${mech.name} ${mech.tell ?? ''} ${mech.categories.join(' ')}`.toLowerCase();
            if (hay.includes(q) && !matchedMechanics.includes(mech.name)) {
              matchedMechanics.push(mech.name);
              score += 50;
            }
          }
        }
      }
    }

    if (score > 0) {
      matches.push({
        duty,
        coverage,
        matchedBosses,
        matchedMechanics: matchedMechanics.slice(0, 3),
        score,
      });
    }
  }

  return matches.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.duty.officialName.localeCompare(b.duty.officialName);
  });
}
