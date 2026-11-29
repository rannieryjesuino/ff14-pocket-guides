import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type {
  AnimationPlaybackPreference,
  DensityPreference,
  EncounterViewMode,
  GuideDepth,
  PersonalStateV1,
  RoleFilter,
  ThemePreference,
} from '../types/domain';
import { loadPersonalState, recordRecentVisit, savePersonalState } from './storage';

interface PersonalStateContextValue {
  state: PersonalStateV1;
  resolvedTheme: 'dark' | 'light';
  prefersReducedMotion: boolean;
  setTheme: (theme: ThemePreference) => void;
  setDensity: (density: DensityPreference) => void;
  setDepth: (depth: GuideDepth) => void;
  setRole: (role: RoleFilter) => void;
  setAnimationPlayback: (playback: AnimationPlaybackPreference) => void;
  setViewMode: (viewMode: EncounterViewMode) => void;
  toggleFavorite: (dutyId: string) => void;
  isFavorite: (dutyId: string) => boolean;
  toggleUnlocked: (dutyId: string) => void;
  setUnlockedBatch: (dutyIds: string[], unlocked: boolean) => void;
  isUnlocked: (dutyId: string) => boolean;
  recordVisit: (dutyId: string, variantId: string, bossId?: string) => void;
  setLastBoss: (dutyId: string, variantId: string, bossId: string) => void;
  getLastBoss: (dutyId: string, variantId: string) => string | undefined;
  setStrategy: (dutyId: string, variantId: string, bossId: string, strategyId: string) => void;
  getStrategy: (dutyId: string, variantId: string, bossId: string) => string | undefined;
}

const PersonalStateContext = createContext<PersonalStateContextValue | null>(null);

function getSystemTheme(): 'dark' | 'light' {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'dark';
  }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function getSystemReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function PersonalStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersonalStateV1>(() => loadPersonalState());
  const [systemTheme, setSystemTheme] = useState<'dark' | 'light'>(getSystemTheme);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(getSystemReducedMotion);

  useEffect(() => {
    savePersonalState(state);
  }, [state]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const themeQuery = window.matchMedia('(prefers-color-scheme: light)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onThemeChange = () => setSystemTheme(themeQuery.matches ? 'light' : 'dark');
    const onMotionChange = () => setPrefersReducedMotion(motionQuery.matches);
    themeQuery.addEventListener('change', onThemeChange);
    motionQuery.addEventListener('change', onMotionChange);
    return () => {
      themeQuery.removeEventListener('change', onThemeChange);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  const resolvedTheme: 'dark' | 'light' =
    state.theme === 'system' ? systemTheme : state.theme;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', resolvedTheme);
    document.documentElement.setAttribute('data-density', state.density);
  }, [resolvedTheme, state.density]);

  const setTheme = useCallback((theme: ThemePreference) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const setDensity = useCallback((density: DensityPreference) => {
    setState((prev) => ({ ...prev, density }));
  }, []);

  const setDepth = useCallback((depth: GuideDepth) => {
    setState((prev) => ({ ...prev, depth }));
  }, []);

  const setRole = useCallback((role: RoleFilter) => {
    setState((prev) => ({ ...prev, role }));
  }, []);

  const setAnimationPlayback = useCallback((animationPlayback: AnimationPlaybackPreference) => {
    setState((prev) => ({ ...prev, animationPlayback }));
  }, []);

  const setViewMode = useCallback((viewMode: EncounterViewMode) => {
    setState((prev) => ({ ...prev, viewMode }));
  }, []);

  const toggleFavorite = useCallback((dutyId: string) => {
    setState((prev) => {
      const exists = prev.favorites.includes(dutyId);
      return {
        ...prev,
        favorites: exists
          ? prev.favorites.filter((id) => id !== dutyId)
          : [dutyId, ...prev.favorites],
      };
    });
  }, []);

  const isFavorite = useCallback(
    (dutyId: string) => state.favorites.includes(dutyId),
    [state.favorites],
  );

  const toggleUnlocked = useCallback((dutyId: string) => {
    setState((prev) => ({
      ...prev,
      unlockedDuties: {
        ...prev.unlockedDuties,
        [dutyId]: !prev.unlockedDuties[dutyId],
      },
    }));
  }, []);

  const setUnlockedBatch = useCallback((dutyIds: string[], unlocked: boolean) => {
    setState((prev) => {
      const next = { ...prev.unlockedDuties };
      for (const id of dutyIds) {
        next[id] = unlocked;
      }
      return { ...prev, unlockedDuties: next };
    });
  }, []);

  const isUnlocked = useCallback(
    (dutyId: string) => Boolean(state.unlockedDuties[dutyId]),
    [state.unlockedDuties],
  );

  const recordVisit = useCallback((dutyId: string, variantId: string, bossId?: string) => {
    setState((prev) => {
      const key = `${dutyId}:${variantId}`;
      const resolvedBossId = bossId ?? prev.lastBossByVariant[key];
      return {
        ...prev,
        recentHistory: recordRecentVisit(prev.recentHistory, {
          dutyId,
          variantId,
          bossId: resolvedBossId,
        }),
        lastBossByVariant: resolvedBossId
          ? { ...prev.lastBossByVariant, [key]: resolvedBossId }
          : prev.lastBossByVariant,
      };
    });
  }, []);

  const setLastBoss = useCallback((dutyId: string, variantId: string, bossId: string) => {
    setState((prev) => {
      const key = `${dutyId}:${variantId}`;
      return {
        ...prev,
        lastBossByVariant: { ...prev.lastBossByVariant, [key]: bossId },
        recentHistory: recordRecentVisit(prev.recentHistory, {
          dutyId,
          variantId,
          bossId,
        }),
      };
    });
  }, []);

  const getLastBoss = useCallback(
    (dutyId: string, variantId: string) => state.lastBossByVariant[`${dutyId}:${variantId}`],
    [state.lastBossByVariant],
  );

  const setStrategy = useCallback(
    (dutyId: string, variantId: string, bossId: string, strategyId: string) => {
      setState((prev) => ({
        ...prev,
        strategyByEncounter: {
          ...prev.strategyByEncounter,
          [`${dutyId}:${variantId}:${bossId}`]: strategyId,
        },
      }));
    },
    [],
  );

  const getStrategy = useCallback(
    (dutyId: string, variantId: string, bossId: string) =>
      state.strategyByEncounter[`${dutyId}:${variantId}:${bossId}`],
    [state.strategyByEncounter],
  );

  const value = useMemo<PersonalStateContextValue>(
    () => ({
      state,
      resolvedTheme,
      prefersReducedMotion,
      setTheme,
      setDensity,
      setDepth,
      setRole,
      setAnimationPlayback,
      setViewMode,
      toggleFavorite,
      isFavorite,
      toggleUnlocked,
      setUnlockedBatch,
      isUnlocked,
      recordVisit,
      setLastBoss,
      getLastBoss,
      setStrategy,
      getStrategy,
    }),
    [
      state,
      resolvedTheme,
      prefersReducedMotion,
      setTheme,
      setDensity,
      setDepth,
      setRole,
      setAnimationPlayback,
      setViewMode,
      toggleFavorite,
      isFavorite,
      toggleUnlocked,
      setUnlockedBatch,
      isUnlocked,
      recordVisit,
      setLastBoss,
      getLastBoss,
      setStrategy,
      getStrategy,
    ],
  );

  return (
    <PersonalStateContext.Provider value={value}>
      {children}
    </PersonalStateContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePersonalState(): PersonalStateContextValue {
  const ctx = useContext(PersonalStateContext);
  if (!ctx) {
    throw new Error('usePersonalState must be used inside PersonalStateProvider');
  }
  return ctx;
}
