import type {
  AnimationPlaybackPreference,
  DensityPreference,
  EncounterViewMode,
  GuideDepth,
  PersonalStateV1,
  RecentGuideEntry,
  RoleFilter,
  ThemePreference,
} from '../types/domain';

export const STORAGE_KEY = 'ff14-pocket-guides:state:v1';
export const MAX_RECENT_HISTORY = 12;

export const DEFAULT_PERSONAL_STATE: PersonalStateV1 = {
  version: 1,
  theme: 'dark',
  density: 'comfortable',
  depth: 'summary',
  role: 'all',
  animationPlayback: 'autoplay',
  viewMode: 'single-boss',
  locale: 'en',
  favorites: [],
  unlockedDuties: {},
  recentHistory: [],
  lastBossByVariant: {},
  strategyByEncounter: {},
};

const VALID_THEMES: ThemePreference[] = ['dark', 'light', 'system'];
const VALID_DENSITIES: DensityPreference[] = ['comfortable', 'compact'];
const VALID_DEPTHS: GuideDepth[] = ['summary', 'detailed'];
const VALID_ROLES: RoleFilter[] = ['all', 'tank', 'healer', 'dps'];
const VALID_PLAYBACK: AnimationPlaybackPreference[] = ['autoplay', 'manual'];
const VALID_VIEW_MODES: EncounterViewMode[] = ['single-boss', 'full-duty'];

function pickValid<T extends string>(value: unknown, valid: readonly T[], fallback: T): T {
  return typeof value === 'string' && (valid as readonly string[]).includes(value)
    ? (value as T)
    : fallback;
}

function sanitizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return Array.from(new Set(value.filter((item): item is string => typeof item === 'string' && item.length > 0)));
}

function sanitizeBooleanRecord(value: unknown): Record<string, boolean> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const result: Record<string, boolean> = {};
  for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
    if (typeof val === 'boolean') {
      result[key] = val;
    }
  }
  return result;
}

function sanitizeStringRecord(value: unknown): Record<string, string> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const result: Record<string, string> = {};
  for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
    if (typeof val === 'string' && val.length > 0) {
      result[key] = val;
    }
  }
  return result;
}

function sanitizeRecentHistory(value: unknown): RecentGuideEntry[] {
  if (!Array.isArray(value)) return [];
  const entries: RecentGuideEntry[] = [];
  for (const item of value) {
    if (
      item &&
      typeof item === 'object' &&
      typeof (item as RecentGuideEntry).dutyId === 'string' &&
      typeof (item as RecentGuideEntry).variantId === 'string' &&
      typeof (item as RecentGuideEntry).visitedAt === 'string'
    ) {
      const entry = item as RecentGuideEntry;
      entries.push({
        dutyId: entry.dutyId,
        variantId: entry.variantId,
        bossId: typeof entry.bossId === 'string' ? entry.bossId : undefined,
        visitedAt: entry.visitedAt,
      });
    }
  }
  return entries.slice(0, MAX_RECENT_HISTORY);
}

export function parsePersonalState(raw: string | null): PersonalStateV1 {
  if (!raw) return { ...DEFAULT_PERSONAL_STATE };
  try {
    const parsed = JSON.parse(raw) as Partial<PersonalStateV1>;
    if (!parsed || typeof parsed !== 'object') {
      return { ...DEFAULT_PERSONAL_STATE };
    }
    return {
      version: 1,
      theme: pickValid(parsed.theme, VALID_THEMES, DEFAULT_PERSONAL_STATE.theme),
      density: pickValid(parsed.density, VALID_DENSITIES, DEFAULT_PERSONAL_STATE.density),
      depth: pickValid(parsed.depth, VALID_DEPTHS, DEFAULT_PERSONAL_STATE.depth),
      role: pickValid(parsed.role, VALID_ROLES, DEFAULT_PERSONAL_STATE.role),
      animationPlayback: pickValid(
        parsed.animationPlayback,
        VALID_PLAYBACK,
        DEFAULT_PERSONAL_STATE.animationPlayback,
      ),
      viewMode: pickValid(parsed.viewMode, VALID_VIEW_MODES, DEFAULT_PERSONAL_STATE.viewMode),
      locale: 'en',
      favorites: sanitizeStringArray(parsed.favorites),
      unlockedDuties: sanitizeBooleanRecord(parsed.unlockedDuties),
      recentHistory: sanitizeRecentHistory(parsed.recentHistory),
      lastBossByVariant: sanitizeStringRecord(parsed.lastBossByVariant),
      strategyByEncounter: sanitizeStringRecord(parsed.strategyByEncounter),
    };
  } catch {
    return { ...DEFAULT_PERSONAL_STATE };
  }
}

export function loadPersonalState(): PersonalStateV1 {
  try {
    return parsePersonalState(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return { ...DEFAULT_PERSONAL_STATE };
  }
}

export function savePersonalState(state: PersonalStateV1): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Gracefully ignore storage quota / private-mode errors
  }
}

export function recordRecentVisit(
  history: RecentGuideEntry[],
  entry: Omit<RecentGuideEntry, 'visitedAt'>,
  visitedAt = new Date().toISOString(),
): RecentGuideEntry[] {
  const filtered = history.filter(
    (item) => !(item.dutyId === entry.dutyId && item.variantId === entry.variantId),
  );
  return [{ ...entry, visitedAt }, ...filtered].slice(0, MAX_RECENT_HISTORY);
}
