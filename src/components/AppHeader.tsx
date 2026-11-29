import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, CheckSquare, Minimize2, Maximize2, Moon, SlidersHorizontal, Sun } from 'lucide-react';
import { usePersonalState } from '../state/PersonalStateContext';
import { getMessages } from '../i18n';

interface AppHeaderProps {
  onOpenPreferences: () => void;
  onOpenUnlocks: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  onOpenPreferences,
  onOpenUnlocks,
}) => {
  const { state, resolvedTheme, setTheme, setDensity } = usePersonalState();
  const t = getMessages(state.locale);
  const location = useLocation();
  const isEncounterPage = location.pathname.startsWith('/duty/');

  const toggleQuickTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  const toggleQuickDensity = () => {
    setDensity(state.density === 'comfortable' ? 'compact' : 'comfortable');
  };

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div className="header-left">
          {isEncounterPage ? (
            <Link to="/" className="icon-pill-btn" aria-label="Back to duty catalog and search">
              <ArrowLeft size={15} />
              <span>{t.nav.backToCatalog}</span>
            </Link>
          ) : null}

          <Link to="/" className="brand-link">
            <svg className="brand-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <rect width="64" height="64" rx="14" fill="#0f1522" />
              <path
                d="M32 8L46 32L32 56L18 32L32 8Z"
                fill="#38bdf8"
                fillOpacity="0.2"
                stroke="#38bdf8"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path d="M32 17L40 32L32 47L24 32L32 17Z" fill="#5eead4" fillOpacity="0.55" />
              <path d="M32 8V56" stroke="#d4a853" strokeWidth="2" />
            </svg>
            <span className={isEncounterPage ? 'hide-narrow' : undefined}>{t.app.name}</span>
          </Link>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className={`icon-pill-btn ${state.density === 'compact' ? 'icon-pill-btn--active' : ''}`}
            onClick={toggleQuickDensity}
            title={
              state.density === 'compact'
                ? 'Switch to Comfortable density'
                : 'Switch to Compact density'
            }
            aria-label="Toggle density mode"
            aria-pressed={state.density === 'compact'}
          >
            {state.density === 'compact' ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            <span className="hide-narrow">
              {state.density === 'compact'
                ? t.preferences.densityCompact
                : t.preferences.densityComfortable}
            </span>
          </button>

          <button
            type="button"
            className="icon-pill-btn"
            onClick={toggleQuickTheme}
            title={`Switch to ${resolvedTheme === 'dark' ? 'Light' : 'Dark'} theme`}
            aria-label="Toggle dark or light theme"
          >
            {resolvedTheme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            <span className="hide-narrow">
              {resolvedTheme === 'dark' ? t.preferences.themeDark : t.preferences.themeLight}
            </span>
          </button>

          <button
            type="button"
            className="icon-pill-btn"
            onClick={onOpenUnlocks}
            aria-label={t.nav.manageUnlocks}
          >
            <CheckSquare size={14} />
            <span className="hide-narrow">{t.nav.manageUnlocks}</span>
          </button>

          <button
            type="button"
            className="icon-pill-btn"
            onClick={onOpenPreferences}
            aria-label={t.nav.settings}
          >
            <SlidersHorizontal size={14} />
            <span className="hide-narrow">{t.nav.settings}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
