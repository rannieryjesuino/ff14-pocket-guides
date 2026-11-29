import React, { useEffect, useMemo, useRef } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Info,
  Layers,
  Lock,
  Search,
  Star,
  Unlock,
} from 'lucide-react';
import { CATALOG_DUTIES, ROULETTES } from '../data/catalog';
import { GUIDES_BY_ID } from '../data/guides';
import {
  getDefaultStrategyId,
  getOrderedMechanics,
  getVariantCoverage,
} from '../domain/coverage';
import { usePersonalState } from '../state/PersonalStateContext';
import { getMessages } from '../i18n';
import { MechanicCard } from '../components/MechanicCard';
import { ContentTypeIcon } from '../components/icons/ContentTypeIcon';
import { RoleTokenIcon } from '../components/icons/RoleTokenIcon';
import type { BossEncounter, GuideDepth, RoleFilter } from '../types/domain';

export const EncounterPage: React.FC = () => {
  const { dutyId, variantId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const {
    state,
    setDepth,
    setRole,
    setViewMode,
    isFavorite,
    toggleFavorite,
    isUnlocked,
    toggleUnlocked,
    recordVisit,
    setLastBoss,
    getLastBoss,
    setStrategy,
    getStrategy,
  } = usePersonalState();

  const t = getMessages(state.locale);

  const duty = useMemo(
    () => CATALOG_DUTIES.find((d) => d.id === dutyId),
    [dutyId],
  );

  const variant = useMemo(() => {
    if (!duty) return undefined;
    return duty.variants.find((v) => v.id === variantId) ?? duty.variants[0];
  }, [duty, variantId]);

  const guide = variant?.guideId ? GUIDES_BY_ID[variant.guideId] : undefined;
  const coverage = variant ? getVariantCoverage(variant, GUIDES_BY_ID) : undefined;

  const bossParam = searchParams.get('boss');

  const activeBossIndex = useMemo(() => {
    if (!guide || guide.encounters.length === 0) return 0;
    if (bossParam) {
      const idx = guide.encounters.findIndex((e) => e.id === bossParam);
      if (idx !== -1) return idx;
    }
    if (duty && variant) {
      const savedBoss = getLastBoss(duty.id, variant.id);
      if (savedBoss) {
        const idx = guide.encounters.findIndex((e) => e.id === savedBoss);
        if (idx !== -1) return idx;
      }
    }
    return 0;
  }, [guide, bossParam, duty, variant, getLastBoss]);

  const activeBoss = guide?.encounters[activeBossIndex];
  const activeBossPillRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!duty || !variant) return;
    recordVisit(duty.id, variant.id, activeBoss?.id);
  }, [duty, variant, activeBoss?.id, recordVisit]);

  useEffect(() => {
    if (activeBossPillRef.current && typeof activeBossPillRef.current.scrollIntoView === 'function') {
      activeBossPillRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [activeBossIndex, variant?.id]);

  if (!duty || !variant) {
    return (
      <div className="empty-state">
        <h3>Duty not found</h3>
        <p>The requested duty does not exist in the catalog.</p>
        <Link to="/" className="icon-pill-btn icon-pill-btn--active">
          Return to Catalog
        </Link>
      </div>
    );
  }

  const fav = isFavorite(duty.id);
  const unlocked = isUnlocked(duty.id);
  const rouletteNames = variant.roulettes
    .map((id) => ROULETTES.find((r) => r.id === id)?.shortName)
    .filter((n): n is string => Boolean(n));

  const selectBoss = (boss: BossEncounter) => {
    setLastBoss(duty.id, variant.id, boss.id);
    setSearchParams({ boss: boss.id }, { replace: true });
    if (state.viewMode === 'full-duty') {
      const el = document.getElementById(`boss-section-${boss.id}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevBoss = () => {
    if (!guide || activeBossIndex <= 0) return;
    selectBoss(guide.encounters[activeBossIndex - 1]);
  };

  const handleNextBoss = () => {
    if (!guide || activeBossIndex >= guide.encounters.length - 1) return;
    selectBoss(guide.encounters[activeBossIndex + 1]);
  };

  const renderBossSection = (encounter: BossEncounter) => {
    const strategies = encounter.strategies ?? [];
    const selectedStrategyId =
      strategies.length > 0
        ? getStrategy(duty.id, variant.id, encounter.id) ??
          getDefaultStrategyId(encounter)
        : undefined;
    const activeStrategy = strategies.find((s) => s.id === selectedStrategyId);

    const effectiveDepth: GuideDepth =
      state.depth === 'detailed' && encounter.detailedCoverage === 'unavailable'
        ? 'summary'
        : state.depth;

    const mechanics = getOrderedMechanics(encounter, effectiveDepth, selectedStrategyId);

    const groupedByPhase: Array<{ phase: string | null; items: typeof mechanics }> = [];
    if (effectiveDepth === 'detailed' && encounter.phases && encounter.phases.length > 0) {
      const seen = new Map<string, typeof mechanics>();
      for (const m of mechanics) {
        const key = m.phase ?? 'General';
        const list = seen.get(key) ?? [];
        list.push(m);
        seen.set(key, list);
      }
      for (const [phase, items] of seen.entries()) {
        groupedByPhase.push({ phase, items });
      }
    } else {
      groupedByPhase.push({ phase: null, items: mechanics });
    }

    let runningSeq = 0;

    return (
      <section
        key={encounter.id}
        id={`boss-section-${encounter.id}`}
        className="boss-section"
        aria-labelledby={`boss-title-${encounter.id}`}
      >
        <div className="boss-section__header">
          <div>
            <h2 id={`boss-title-${encounter.id}`} className="boss-section__title">
              {guide && guide.encounters.length > 1 ? `${encounter.order}. ` : ''}
              {encounter.name}
            </h2>
            {encounter.overviewNote && (
              <p className="boss-section__overview">{encounter.overviewNote}</p>
            )}
          </div>

          <div className="mechanic-card__badges">
            <span
              className={`badge ${
                encounter.summaryCoverage === 'complete'
                  ? 'badge--safe'
                  : encounter.summaryCoverage === 'partial'
                    ? 'badge--warning'
                    : 'badge--neutral'
              }`}
            >
              {encounter.summaryCoverage === 'complete'
                ? t.coverage.summaryComplete
                : encounter.summaryCoverage === 'partial'
                  ? t.coverage.summaryPartial
                  : t.coverage.summaryUnavailable}
            </span>
            <span
              className={`badge ${
                encounter.detailedCoverage === 'complete'
                  ? 'badge--safe'
                  : encounter.detailedCoverage === 'partial'
                    ? 'badge--warning'
                    : 'badge--neutral'
              }`}
            >
              {encounter.detailedCoverage === 'complete'
                ? t.coverage.detailedComplete
                : encounter.detailedCoverage === 'partial'
                  ? t.coverage.detailedPartial
                  : t.coverage.detailedUnavailable}
            </span>
          </div>
        </div>

        {/* Strategy Selector (only when encounter has selectable strategies) */}
        {strategies.length > 1 && activeStrategy && (
          <div className="strategy-box">
            <div className="strategy-box__header">
              <div className="control-group">
                <span className="control-group__label">{t.encounter.strategy}</span>
                <div className="segmented" role="group" aria-label="Encounter strategy">
                  {strategies.map((strat) => (
                    <button
                      key={strat.id}
                      type="button"
                      className={`segmented__btn ${
                        strat.id === activeStrategy.id ? 'segmented__btn--active' : ''
                      }`}
                      onClick={() =>
                        setStrategy(duty.id, variant.id, encounter.id, strat.id)
                      }
                      aria-pressed={strat.id === activeStrategy.id}
                    >
                      {strat.name}
                    </button>
                  ))}
                </div>
              </div>
              <span className="badge badge--gold">
                {activeStrategy.isConvention
                  ? t.encounter.conventionBadge
                  : t.encounter.requirementBadge}
              </span>
            </div>

            <p className="strategy-box__summary">{activeStrategy.summary}</p>

            {activeStrategy.assignments &&
              activeStrategy.assignments.length > 0 &&
              (state.depth === 'detailed' || state.density === 'comfortable') && (
                <ul className="strategy-assignments">
                  {activeStrategy.assignments.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              )}
          </div>
        )}

        {state.depth === 'detailed' && encounter.detailedCoverage === 'unavailable' && (
          <div className="notice-bar notice-bar--warning" role="status">
            <Info size={15} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>{t.encounter.noDetailedYet}</span>
          </div>
        )}

        {mechanics.length === 0 ? (
          <div className="empty-state">
            <h3>{t.encounter.bossUnavailableTitle}</h3>
            <p>{t.encounter.bossUnavailableBody}</p>
          </div>
        ) : (
          <div className="mechanic-list">
            {groupedByPhase.map((group) => (
              <React.Fragment key={group.phase ?? 'all'}>
                {group.phase && <div className="phase-divider">{group.phase}</div>}
                {group.items.map((mechanic) => {
                  runningSeq += 1;
                  return (
                    <MechanicCard
                      key={mechanic.id}
                      mechanic={mechanic}
                      roleFocus={state.role}
                      depth={effectiveDepth}
                      sequenceNumber={runningSeq}
                    />
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        )}
      </section>
    );
  };

  const roleButtons: Array<{ value: RoleFilter; label: string }> = [
    { value: 'all', label: t.encounter.allRoles },
    { value: 'tank', label: t.encounter.tank },
    { value: 'healer', label: t.encounter.healer },
    { value: 'dps', label: t.encounter.dps },
  ];

  return (
    <div className="encounter-page">
      {/* Compact Combat Duty Banner with Subtle Atmospheric Tint */}
      <section
        className={`duty-banner ${duty.artPath ? 'duty-banner--themed' : ''}`}
        style={
          duty.artPath
            ? { ['--duty-art-url' as string]: `url("${duty.artPath}")` }
            : undefined
        }
      >
        <div className="duty-banner__content">
          <div className="duty-banner__top">
            <div style={{ minWidth: 0 }}>
              <h1 className="duty-banner__title">{variant.officialName}</h1>
              <div className="duty-banner__meta">
                <span className="badge badge--neutral">
                  <ContentTypeIcon type={duty.contentType} size={11} />
                  <span>{t.contentTypes[duty.contentType]}</span>
                </span>
                <span className="badge badge--neutral">
                  {t.expansionShort[duty.expansion]}
                </span>
                <span className="badge badge--accent">Lv. {variant.level}</span>
                <span className="badge badge--neutral">{variant.partySize}p</span>
                {rouletteNames.map((name) => (
                  <span key={name} className="badge badge--neutral hide-narrow">
                    Roulette: {name}
                  </span>
                ))}
                {coverage && (
                  <span
                    className={`badge ${
                      coverage.overall === 'complete'
                        ? 'badge--safe'
                        : coverage.overall === 'partial'
                          ? 'badge--warning'
                          : 'badge--neutral'
                    }`}
                  >
                    {coverage.label}
                  </span>
                )}
                {guide && (
                  <span className="badge badge--gold">
                    {guide.reviewStatus === 'approved'
                      ? t.coverage.approved
                      : guide.reviewStatus === 'pending_review'
                        ? t.coverage.pendingReview
                        : t.coverage.draft}
                  </span>
                )}
              </div>
            </div>

            <div className="duty-card__actions">
              <button
                type="button"
                className={`mini-icon-btn ${unlocked ? 'mini-icon-btn--safe' : ''}`}
                onClick={() => toggleUnlocked(duty.id)}
                title={unlocked ? 'Marked as unlocked' : 'Mark as unlocked'}
                aria-label="Toggle personal unlock status"
                aria-pressed={unlocked}
              >
                {unlocked ? <Unlock size={15} /> : <Lock size={15} />}
              </button>
              <button
                type="button"
                className={`mini-icon-btn ${fav ? 'mini-icon-btn--gold' : ''}`}
                onClick={() => toggleFavorite(duty.id)}
                title={fav ? 'Remove from favorites' : 'Pin to favorites'}
                aria-label="Toggle favorite"
                aria-pressed={fav}
              >
                <Star size={15} fill={fav ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>

          {coverage?.overall === 'unavailable' && (
            <div className="notice-bar notice-bar--warning" role="status">
              <AlertCircle size={15} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>{t.coverage.unavailableNotice}</span>
            </div>
          )}
          {coverage?.overall === 'partial' && (
            <div className="notice-bar notice-bar--info" role="status">
              <Info size={14} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>{t.coverage.partialNotice}</span>
            </div>
          )}
        </div>
      </section>

      {/* Compact Independent Controls Ribbon (Difficulty, Depth, Role Focus) */}
      <section className="controls-ribbon" aria-label="Encounter display controls">
        {duty.variants.length > 1 && (
          <div className="control-group">
            <span className="control-group__label">{t.encounter.difficulty}</span>
            <div className="segmented" role="group" aria-label={t.encounter.difficulty}>
              {duty.variants.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  className={`segmented__btn ${v.id === variant.id ? 'segmented__btn--active' : ''}`}
                  onClick={() => navigate(`/duty/${duty.id}/${v.id}`)}
                  aria-pressed={v.id === variant.id}
                >
                  {t.difficulties[v.difficulty]}
                </button>
              ))}
            </div>
          </div>
        )}

        {guide && (
          <div className="control-group">
            <span className="control-group__label">{t.encounter.depth}</span>
            <div className="segmented" role="group" aria-label={t.encounter.depth}>
              <button
                type="button"
                className={`segmented__btn ${state.depth === 'summary' ? 'segmented__btn--active' : ''}`}
                onClick={() => setDepth('summary')}
                aria-pressed={state.depth === 'summary'}
              >
                <Layers size={13} />
                <span>{t.encounter.summary}</span>
              </button>
              <button
                type="button"
                className={`segmented__btn ${state.depth === 'detailed' ? 'segmented__btn--active' : ''}`}
                onClick={() => setDepth('detailed')}
                aria-pressed={state.depth === 'detailed'}
              >
                <BookOpen size={13} />
                <span>{t.encounter.detailed}</span>
              </button>
            </div>
          </div>
        )}

        {guide && (
          <div className="control-group">
            <span className="control-group__label">{t.encounter.role}</span>
            <div className="segmented" role="group" aria-label={t.encounter.role}>
              {roleButtons.map((rb) => (
                <button
                  key={rb.value}
                  type="button"
                  className={`segmented__btn segmented__btn--${rb.value} ${
                    state.role === rb.value ? 'segmented__btn--active' : ''
                  }`}
                  onClick={() => setRole(rb.value)}
                  aria-pressed={state.role === rb.value}
                >
                  <RoleTokenIcon role={rb.value} size={14} />
                  <span>{rb.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {!guide ? (
        <section className="duty-banner">
          <h2 className="boss-section__title">Encounter Roster</h2>
          <p className="boss-section__overview">
            Known bosses in {variant.officialName} (catalog metadata only — guide pending explicit authoring & review):
          </p>
          <div className="duty-card__meta">
            {variant.bossNames.map((boss, i) => (
              <span key={boss} className="badge badge--neutral">
                {i + 1}. {boss}
              </span>
            ))}
          </div>
        </section>
      ) : (
        <>
          {guide.encounters.length > 1 && (
            <nav className="boss-nav-sticky" aria-label="Boss navigation">
              <div className="boss-nav-track">
                {state.viewMode === 'single-boss' && (
                  <button
                    type="button"
                    className="boss-pill boss-pill--nav"
                    onClick={handlePrevBoss}
                    disabled={activeBossIndex <= 0}
                    aria-label="Previous boss"
                  >
                    <ChevronLeft size={14} />
                    <span className="hide-narrow">{t.encounter.prevBoss}</span>
                  </button>
                )}

                <div className="boss-nav-pills">
                  {guide.encounters.map((enc, idx) => (
                    <button
                      key={enc.id}
                      ref={idx === activeBossIndex ? activeBossPillRef : null}
                      type="button"
                      className={`boss-pill ${
                        idx === activeBossIndex ? 'boss-pill--active' : ''
                      }`}
                      onClick={() => selectBoss(enc)}
                      aria-current={idx === activeBossIndex ? 'step' : undefined}
                    >
                      <span>
                        {enc.order}. {enc.name}
                      </span>
                    </button>
                  ))}
                </div>

                {state.viewMode === 'single-boss' && (
                  <button
                    type="button"
                    className="boss-pill boss-pill--nav"
                    onClick={handleNextBoss}
                    disabled={activeBossIndex >= guide.encounters.length - 1}
                    aria-label="Next boss"
                  >
                    <span className="hide-narrow">{t.encounter.nextBoss}</span>
                    <ChevronRight size={14} />
                  </button>
                )}
              </div>

              <div className="boss-nav-right">
                <div className="segmented" role="group" aria-label="Boss view mode">
                  <button
                    type="button"
                    className={`segmented__btn ${
                      state.viewMode === 'single-boss' ? 'segmented__btn--active' : ''
                    }`}
                    onClick={() => setViewMode('single-boss')}
                    aria-pressed={state.viewMode === 'single-boss'}
                  >
                    {t.encounter.viewSingle}
                  </button>
                  <button
                    type="button"
                    className={`segmented__btn ${
                      state.viewMode === 'full-duty' ? 'segmented__btn--active' : ''
                    }`}
                    onClick={() => setViewMode('full-duty')}
                    aria-pressed={state.viewMode === 'full-duty'}
                  >
                    {t.encounter.viewFull}
                  </button>
                </div>

                <Link
                  to="/"
                  className="mini-icon-btn"
                  title="Return to search"
                  aria-label="Return to catalog search"
                >
                  <Search size={14} />
                </Link>
              </div>
            </nav>
          )}

          {state.viewMode === 'single-boss' && activeBoss ? (
            <>
              {renderBossSection(activeBoss)}
              {guide.encounters.length > 1 && (
                <div className="filter-primary-row" style={{ marginTop: 4 }}>
                  <button
                    type="button"
                    className="icon-pill-btn"
                    onClick={handlePrevBoss}
                    disabled={activeBossIndex <= 0}
                  >
                    <ChevronLeft size={14} />
                    <span>
                      {activeBossIndex > 0
                        ? guide.encounters[activeBossIndex - 1].name
                        : t.encounter.prevBoss}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="icon-pill-btn icon-pill-btn--active"
                    onClick={handleNextBoss}
                    disabled={activeBossIndex >= guide.encounters.length - 1}
                  >
                    <span>
                      {activeBossIndex < guide.encounters.length - 1
                        ? `Next: ${guide.encounters[activeBossIndex + 1].name}`
                        : 'Final boss'}
                    </span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              )}
            </>
          ) : (
            guide.encounters.map((enc) => renderBossSection(enc))
          )}

          <details className="sources-panel">
            <summary>
              <span>{t.encounter.sourcesHeading}</span>
              <span className="badge badge--gold">
                {guide.reviewStatus === 'approved'
                  ? t.coverage.approved
                  : t.coverage.pendingReview}
              </span>
            </summary>

            <div className="sources-grid">
              <div className="sources-meta-row">
                <span>
                  <strong>{t.encounter.verifiedPatch}:</strong> {guide.verifiedPatch}
                </span>
                <span>
                  <strong>{t.encounter.lastValidated}:</strong> {guide.lastValidated}
                </span>
              </div>

              {guide.reviewNotes && guide.reviewNotes.length > 0 && (
                <ul className="sources-list">
                  {guide.reviewNotes.map((note, idx) => (
                    <li key={idx}>{note}</li>
                  ))}
                </ul>
              )}

              <ul className="sources-list">
                {guide.sources.map((src) => (
                  <li key={src.url}>
                    <a href={src.url} target="_blank" rel="noreferrer">
                      {src.title} <ExternalLink size={11} style={{ verticalAlign: 'middle' }} />
                    </a>{' '}
                    — <span style={{ color: 'var(--text-secondary)' }}>{src.supports}</span>
                  </li>
                ))}
              </ul>
            </div>
          </details>
        </>
      )}
    </div>
  );
};
