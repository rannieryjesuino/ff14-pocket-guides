import React, { useEffect } from 'react';
import { Check, Lock, Unlock, X } from 'lucide-react';
import { CATALOG_DUTIES, ROULETTES } from '../data/catalog';
import { GUIDES_BY_ID } from '../data/guides';
import { getDutyCoverage } from '../domain/coverage';
import { usePersonalState } from '../state/PersonalStateContext';
import { formatMessage, getMessages } from '../i18n';
import type { ExpansionId } from '../types/domain';

interface UnlockTrackerModalProps {
  open: boolean;
  onClose: () => void;
}

const EXPANSION_ORDER: ExpansionId[] = ['arr', 'hw', 'sb', 'shb', 'ew', 'dt'];

export const UnlockTrackerModal: React.FC<UnlockTrackerModalProps> = ({ open, onClose }) => {
  const { state, isUnlocked, toggleUnlocked, setUnlockedBatch } = usePersonalState();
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

  const unlockedCount = CATALOG_DUTIES.filter((d) => isUnlocked(d.id)).length;
  const allIds = CATALOG_DUTIES.map((d) => d.id);

  const toggleExpansionBatch = (exp: ExpansionId) => {
    const ids = CATALOG_DUTIES.filter((d) => d.expansion === exp).map((d) => d.id);
    if (ids.length === 0) return;
    const allAlreadyUnlocked = ids.every((id) => isUnlocked(id));
    setUnlockedBatch(ids, !allAlreadyUnlocked);
  };

  const toggleRouletteBatch = (rouletteId: string) => {
    const ids = CATALOG_DUTIES.filter((d) =>
      d.variants.some((v) => v.roulettes.includes(rouletteId as never)),
    ).map((d) => d.id);
    if (ids.length === 0) return;
    const allAlreadyUnlocked = ids.every((id) => isUnlocked(id));
    setUnlockedBatch(ids, !allAlreadyUnlocked);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="unlock-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <h2 id="unlock-modal-title" className="modal-title">
              {t.unlocks.title}
            </h2>
            <p className="modal-subtitle">{t.unlocks.subtitle}</p>
          </div>
          <button
            type="button"
            className="mini-icon-btn"
            onClick={onClose}
            aria-label="Close unlock tracker"
          >
            <X size={16} />
          </button>
        </div>

        <div className="filter-primary-row">
          <span className="badge badge--accent">
            {formatMessage(t.unlocks.unlockedCount, {
              count: unlockedCount,
              total: CATALOG_DUTIES.length,
            })}
          </span>
          <div className="unlock-bulk-grid">
            <button
              type="button"
              className="icon-pill-btn"
              onClick={() => setUnlockedBatch(allIds, true)}
            >
              <Unlock size={13} />
              <span>{t.unlocks.markAll}</span>
            </button>
            <button
              type="button"
              className="icon-pill-btn"
              onClick={() => setUnlockedBatch(allIds, false)}
            >
              <Lock size={13} />
              <span>{t.unlocks.clearAll}</span>
            </button>
          </div>
        </div>

        <div className="control-group">
          <span className="control-group__label">{t.unlocks.byExpansion}</span>
          <div className="unlock-bulk-grid">
            {EXPANSION_ORDER.map((exp) => {
              const ids = CATALOG_DUTIES.filter((d) => d.expansion === exp).map((d) => d.id);
              if (ids.length === 0) return null;
              const allMarked = ids.every((id) => isUnlocked(id));
              return (
                <button
                  key={exp}
                  type="button"
                  className={`filter-toggle-btn ${allMarked ? 'filter-toggle-btn--active' : ''}`}
                  onClick={() => toggleExpansionBatch(exp)}
                >
                  {allMarked && <Check size={13} />}
                  <span>
                    {t.expansionShort[exp]} ({ids.length})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="control-group">
          <span className="control-group__label">{t.unlocks.byRoulette}</span>
          <div className="unlock-bulk-grid">
            {ROULETTES.map((r) => {
              const ids = CATALOG_DUTIES.filter((d) =>
                d.variants.some((v) => v.roulettes.includes(r.id)),
              ).map((d) => d.id);
              if (ids.length === 0) return null;
              const allMarked = ids.every((id) => isUnlocked(id));
              return (
                <button
                  key={r.id}
                  type="button"
                  className={`filter-toggle-btn ${allMarked ? 'filter-toggle-btn--active' : ''}`}
                  onClick={() => toggleRouletteBatch(r.id)}
                >
                  {allMarked && <Check size={13} />}
                  <span>{r.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="unlock-list">
          {CATALOG_DUTIES.map((duty) => {
            const unlocked = isUnlocked(duty.id);
            const coverage = getDutyCoverage(duty, GUIDES_BY_ID);
            return (
              <div key={duty.id} className="unlock-item">
                <div className="unlock-item__info">
                  <span className="unlock-item__name">{duty.officialName}</span>
                  <span className="unlock-item__sub">
                    <span>{t.expansionShort[duty.expansion]}</span>
                    <span>•</span>
                    <span>Lv. {duty.variants[0].level}</span>
                    <span>•</span>
                    <span>
                      {coverage === 'complete'
                        ? t.coverage.complete
                        : coverage === 'partial'
                          ? t.coverage.partial
                          : t.coverage.unavailable}
                    </span>
                  </span>
                </div>
                <button
                  type="button"
                  className={`filter-toggle-btn ${unlocked ? 'filter-toggle-btn--active' : ''}`}
                  onClick={() => toggleUnlocked(duty.id)}
                  aria-pressed={unlocked}
                >
                  {unlocked ? <Unlock size={13} /> : <Lock size={13} />}
                  <span>{unlocked ? t.unlocks.unlocked : t.unlocks.locked}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
