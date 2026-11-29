import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { usePersonalState } from '../state/PersonalStateContext';
import { getMessages } from '../i18n';
import type {
  AnimationPlaybackPreference,
  DensityPreference,
  GuideDepth,
  RoleFilter,
  ThemePreference,
} from '../types/domain';

interface PreferencesModalProps {
  open: boolean;
  onClose: () => void;
}

export const PreferencesModal: React.FC<PreferencesModalProps> = ({ open, onClose }) => {
  const {
    state,
    setTheme,
    setDensity,
    setAnimationPlayback,
    setDepth,
    setRole,
  } = usePersonalState();
  const t = getMessages(state.locale);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const themeOptions: { value: ThemePreference; label: string }[] = [
    { value: 'dark', label: t.preferences.themeDark },
    { value: 'light', label: t.preferences.themeLight },
    { value: 'system', label: t.preferences.themeSystem },
  ];

  const densityOptions: { value: DensityPreference; label: string }[] = [
    { value: 'comfortable', label: t.preferences.densityComfortable },
    { value: 'compact', label: t.preferences.densityCompact },
  ];

  const playbackOptions: { value: AnimationPlaybackPreference; label: string }[] = [
    { value: 'autoplay', label: t.preferences.playbackAutoplay },
    { value: 'manual', label: t.preferences.playbackManual },
  ];

  const depthOptions: { value: GuideDepth; label: string }[] = [
    { value: 'summary', label: t.encounter.summary },
    { value: 'detailed', label: t.encounter.detailed },
  ];

  const roleOptions: { value: RoleFilter; label: string }[] = [
    { value: 'all', label: t.encounter.allRoles },
    { value: 'tank', label: t.encounter.tank },
    { value: 'healer', label: t.encounter.healer },
    { value: 'dps', label: t.encounter.dps },
  ];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pref-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <h2 id="pref-modal-title" className="modal-title">
              {t.preferences.title}
            </h2>
            <p className="modal-subtitle">{t.preferences.subtitle}</p>
          </div>
          <button
            type="button"
            className="mini-icon-btn"
            onClick={onClose}
            aria-label="Close preferences"
          >
            <X size={16} />
          </button>
        </div>

        <div>
          <div className="pref-row">
            <span className="pref-label">{t.preferences.theme}</span>
            <div className="segmented" role="group" aria-label={t.preferences.theme}>
              {themeOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`segmented__btn ${state.theme === opt.value ? 'segmented__btn--active' : ''}`}
                  onClick={() => setTheme(opt.value)}
                  aria-pressed={state.theme === opt.value}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pref-row">
            <span className="pref-label">{t.preferences.density}</span>
            <div className="segmented" role="group" aria-label={t.preferences.density}>
              {densityOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`segmented__btn ${state.density === opt.value ? 'segmented__btn--active' : ''}`}
                  onClick={() => setDensity(opt.value)}
                  aria-pressed={state.density === opt.value}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pref-row">
            <span className="pref-label">{t.preferences.playback}</span>
            <div className="segmented" role="group" aria-label={t.preferences.playback}>
              {playbackOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`segmented__btn ${state.animationPlayback === opt.value ? 'segmented__btn--active' : ''}`}
                  onClick={() => setAnimationPlayback(opt.value)}
                  aria-pressed={state.animationPlayback === opt.value}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pref-row">
            <span className="pref-label">{t.preferences.defaultDepth}</span>
            <div className="segmented" role="group" aria-label={t.preferences.defaultDepth}>
              {depthOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`segmented__btn ${state.depth === opt.value ? 'segmented__btn--active' : ''}`}
                  onClick={() => setDepth(opt.value)}
                  aria-pressed={state.depth === opt.value}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pref-row">
            <span className="pref-label">{t.preferences.defaultRole}</span>
            <div className="segmented" role="group" aria-label={t.preferences.defaultRole}>
              {roleOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`segmented__btn segmented__btn--${opt.value} ${state.role === opt.value ? 'segmented__btn--active' : ''}`}
                  onClick={() => setRole(opt.value)}
                  aria-pressed={state.role === opt.value}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pref-row">
            <span className="pref-label">{t.preferences.language}</span>
            <span className="badge badge--neutral">{t.preferences.languageNote}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
