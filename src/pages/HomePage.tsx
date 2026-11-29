import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Compass,
  Filter,
  Lock,
  Search,
  Star,
  Unlock,
  X,
} from 'lucide-react';
import { CATALOG_DUTIES, ROULETTES } from '../data/catalog';
import { GUIDES_BY_ID } from '../data/guides';
import { getDutyCoverage, getVariantCoverage } from '../domain/coverage';
import {
  type CatalogFilterState,
  INITIAL_CATALOG_FILTERS,
  filterAndSearchCatalog,
} from '../domain/search';
import { usePersonalState } from '../state/PersonalStateContext';
import { getMessages } from '../i18n';
import { ContentTypeIcon, RouletteIcon } from '../components/icons/ContentTypeIcon';
import type {
  ContentType,
  CoverageStatus,
  Difficulty,
  ExpansionId,
} from '../types/domain';

interface HomePageProps {
  onOpenUnlocks: () => void;
}

function renderCoverageBadge(status: CoverageStatus, label: string) {
  const cls =
    status === 'complete'
      ? 'badge--safe'
      : status === 'partial'
        ? 'badge--warning'
        : 'badge--neutral';
  return <span className={`badge ${cls}`}>{label}</span>;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenUnlocks }) => {
  const {
    state,
    isFavorite,
    toggleFavorite,
    isUnlocked,
    toggleUnlocked,
    getLastBoss,
  } = usePersonalState();
  const t = getMessages(state.locale);
  const [filters, setFilters] = useState<CatalogFilterState>(INITIAL_CATALOG_FILTERS);
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const searchRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'SELECT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const dutyById = useMemo(
    () => Object.fromEntries(CATALOG_DUTIES.map((d) => [d.id, d])),
    [],
  );

  const searchResults = useMemo(
    () =>
      filterAndSearchCatalog(
        CATALOG_DUTIES,
        GUIDES_BY_ID,
        filters,
        state.unlockedDuties,
      ),
    [filters, state.unlockedDuties],
  );

  const activeFilterCount = [
    filters.contentType !== 'all',
    filters.expansion !== 'all',
    filters.difficulty !== 'all',
    filters.availability !== 'all',
    filters.levelRange !== 'all',
    filters.roulette !== 'all',
    filters.unlockedOnly,
  ].filter(Boolean).length;

  const recentEntries = useMemo(() => {
    return state.recentHistory
      .map((entry) => {
        const duty = dutyById[entry.dutyId];
        if (!duty) return null;
        const variant =
          duty.variants.find((v) => v.id === entry.variantId) ?? duty.variants[0];
        const guide = variant.guideId ? GUIDES_BY_ID[variant.guideId] : undefined;
        const bossName =
          guide?.encounters.find((e) => e.id === entry.bossId)?.name ??
          variant.bossNames[0];
        return { entry, duty, variant, bossName };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null)
      .slice(0, 4);
  }, [state.recentHistory, dutyById]);

  const favoriteDuties = useMemo(() => {
    return state.favorites
      .map((id) => dutyById[id])
      .filter((d): d is NonNullable<typeof d> => Boolean(d));
  }, [state.favorites, dutyById]);

  const hasActiveSearchOrFilters =
    filters.query.trim().length > 0 || activeFilterCount > 0;

  return (
    <div className="home-stack">
      {/* Themed Atmospheric Search Hero */}
      <section
        className="hero-search-panel hero-search-panel--themed"
        style={{
          ['--hero-art-url' as string]: 'url("./art/hero-aetheryte.jpg")',
        }}
        aria-label="Search duties"
      >
        <div className="hero-search-panel__content">
          <div className="hero-top">
            <h1 className="hero-title">{t.home.heroTitle}</h1>
            <p className="hero-subtitle">{t.home.heroSubtitle}</p>
          </div>

          <div className="search-box">
            <Search size={17} className="search-box__icon" aria-hidden="true" />
            <input
              ref={searchRef}
              type="search"
              value={filters.query}
              onChange={(e) => setFilters((f) => ({ ...f, query: e.target.value }))}
              placeholder={t.nav.searchPlaceholder}
              aria-label="Search duties, bosses, or mechanics"
              className="search-box__input"
            />
            {filters.query ? (
              <button
                type="button"
                className="search-box__clear"
                onClick={() => setFilters((f) => ({ ...f, query: '' }))}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            ) : (
              <span className="search-box__kbd hide-narrow" aria-hidden="true">
                /
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Continue where you left off */}
      {!hasActiveSearchOrFilters && recentEntries.length > 0 && (
        <section aria-labelledby="continue-heading">
          <div className="section-header">
            <h2 id="continue-heading" className="section-title">
              <Clock size={16} aria-hidden="true" />
              <span>{t.home.continueTitle}</span>
            </h2>
          </div>
          <div className="quick-strip">
            {recentEntries.map(({ entry, duty, variant, bossName }) => {
              const bossParam = entry.bossId ? `?boss=${encodeURIComponent(entry.bossId)}` : '';
              return (
                <Link
                  key={`${entry.dutyId}:${entry.variantId}`}
                  to={`/duty/${duty.id}/${variant.id}${bossParam}`}
                  className="resume-card"
                >
                  <div className="resume-card__top">
                    <span className="resume-card__title">
                      <ContentTypeIcon type={duty.contentType} size={14} />
                      <span>{variant.officialName}</span>
                    </span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </div>
                  <div className="resume-card__meta">
                    <span className="badge badge--accent">Lv. {variant.level}</span>
                    {bossName && <span>Last: {bossName}</span>}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Pinned Favorites */}
      {!hasActiveSearchOrFilters && favoriteDuties.length > 0 && (
        <section aria-labelledby="favorites-heading">
          <div className="section-header">
            <h2 id="favorites-heading" className="section-title">
              <Star size={16} aria-hidden="true" />
              <span>{t.home.favoritesTitle}</span>
            </h2>
          </div>
          <div className="quick-strip">
            {favoriteDuties.map((duty) => {
              const primaryVariant = duty.variants[0];
              const lastBoss = getLastBoss(duty.id, primaryVariant.id);
              const bossParam = lastBoss ? `?boss=${encodeURIComponent(lastBoss)}` : '';
              return (
                <Link
                  key={duty.id}
                  to={`/duty/${duty.id}/${primaryVariant.id}${bossParam}`}
                  className="resume-card"
                >
                  <div className="resume-card__top">
                    <span className="resume-card__title">
                      <ContentTypeIcon type={duty.contentType} size={14} />
                      <span>{duty.officialName}</span>
                    </span>
                    <Star size={14} fill="currentColor" style={{ color: 'var(--gold)' }} />
                  </div>
                  <div className="resume-card__meta">
                    <span>{t.expansionShort[duty.expansion]}</span>
                    <span>•</span>
                    <span>{t.contentTypes[duty.contentType]}</span>
                    <span>•</span>
                    <span>Lv. {primaryVariant.level}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Duty Roulettes */}
      <section aria-labelledby="roulettes-heading">
        <div className="section-header">
          <div>
            <h2 id="roulettes-heading" className="section-title">
              <Compass size={16} aria-hidden="true" />
              <span>{t.home.roulettesTitle}</span>
            </h2>
            <p className="section-subtitle">{t.home.roulettesSubtitle}</p>
          </div>
          {filters.roulette !== 'all' && (
            <button
              type="button"
              className="icon-pill-btn"
              onClick={() => setFilters((f) => ({ ...f, roulette: 'all' }))}
            >
              <X size={13} />
              <span>Clear roulette</span>
            </button>
          )}
        </div>

        <div className="roulette-grid">
          {ROULETTES.map((roulette) => {
            const matchingDuties = CATALOG_DUTIES.filter((d) =>
              d.variants.some((v) => v.roulettes.includes(roulette.id)),
            );
            const guidesCount = matchingDuties.filter(
              (d) => getDutyCoverage(d, GUIDES_BY_ID) !== 'unavailable',
            ).length;
            const isActive = filters.roulette === roulette.id;
            return (
              <button
                key={roulette.id}
                type="button"
                className={`roulette-card ${isActive ? 'roulette-card--active' : ''}`}
                onClick={() =>
                  setFilters((f) => ({
                    ...f,
                    roulette: f.roulette === roulette.id ? 'all' : roulette.id,
                  }))
                }
                aria-pressed={isActive}
              >
                <span className="roulette-card__name">
                  <span className="roulette-card__label">
                    <span className="roulette-icon-chip">
                      <RouletteIcon rouletteId={roulette.id} size={14} />
                    </span>
                    <span>{roulette.shortName}</span>
                  </span>
                  <span className="badge badge--neutral">{matchingDuties.length}</span>
                </span>
                <span className="roulette-card__meta">
                  {roulette.partySizeLabel} · {guidesCount} {guidesCount === 1 ? 'guide' : 'guides'}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* General Catalog + Filters */}
      <section aria-labelledby="catalog-heading">
        <div className="section-header">
          <div>
            <h2 id="catalog-heading" className="section-title">
              <span>{t.home.catalogTitle}</span>
              <span className="badge badge--neutral">{searchResults.length}</span>
            </h2>
          </div>

          <div className="filter-select-row">
            <button
              type="button"
              className={`filter-toggle-btn ${filters.unlockedOnly ? 'filter-toggle-btn--active' : ''}`}
              onClick={() => setFilters((f) => ({ ...f, unlockedOnly: !f.unlockedOnly }))}
              aria-pressed={filters.unlockedOnly}
            >
              {filters.unlockedOnly ? <Unlock size={13} /> : <Lock size={13} />}
              <span>{t.home.unlockedOnly}</span>
            </button>

            <button
              type="button"
              className="filter-toggle-btn"
              onClick={onOpenUnlocks}
            >
              <span>{t.nav.manageUnlocks}</span>
            </button>

            <button
              type="button"
              className={`filter-toggle-btn ${showMoreFilters || activeFilterCount > 0 ? 'icon-pill-btn--active' : ''}`}
              onClick={() => setShowMoreFilters((v) => !v)}
              aria-expanded={showMoreFilters}
            >
              <Filter size={13} />
              <span>
                Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
              </span>
            </button>

            {hasActiveSearchOrFilters && (
              <button
                type="button"
                className="icon-pill-btn"
                onClick={() => setFilters(INITIAL_CATALOG_FILTERS)}
              >
                <X size={13} />
                <span>{t.home.clearFilters}</span>
              </button>
            )}
          </div>
        </div>

        {showMoreFilters && (
          <div className="filter-bar">
            <div className="filter-select-row">
              <select
                aria-label="Filter by content type"
                className="filter-select"
                value={filters.contentType}
                onChange={(e) =>
                  setFilters((f) => ({
                    ...f,
                    contentType: e.target.value as ContentType | 'all',
                  }))
                }
              >
                <option value="all">{t.filters.allTypes}</option>
                <option value="dungeon">{t.contentTypes.dungeon}</option>
                <option value="trial">{t.contentTypes.trial}</option>
                <option value="normal-raid">{t.contentTypes['normal-raid']}</option>
                <option value="alliance-raid">{t.contentTypes['alliance-raid']}</option>
                <option value="savage-raid">{t.contentTypes['savage-raid']}</option>
                <option value="ultimate-raid">{t.contentTypes['ultimate-raid']}</option>
              </select>

              <select
                aria-label="Filter by expansion"
                className="filter-select"
                value={filters.expansion}
                onChange={(e) =>
                  setFilters((f) => ({
                    ...f,
                    expansion: e.target.value as ExpansionId | 'all',
                  }))
                }
              >
                <option value="all">{t.filters.allExpansions}</option>
                <option value="arr">{t.expansions.arr}</option>
                <option value="hw">{t.expansions.hw}</option>
                <option value="sb">{t.expansions.sb}</option>
                <option value="shb">{t.expansions.shb}</option>
                <option value="ew">{t.expansions.ew}</option>
                <option value="dt">{t.expansions.dt}</option>
              </select>

              <select
                aria-label="Filter by difficulty"
                className="filter-select"
                value={filters.difficulty}
                onChange={(e) =>
                  setFilters((f) => ({
                    ...f,
                    difficulty: e.target.value as Difficulty | 'all',
                  }))
                }
              >
                <option value="all">{t.filters.allDifficulties}</option>
                <option value="normal">{t.difficulties.normal}</option>
                <option value="extreme">{t.difficulties.extreme}</option>
                <option value="savage">{t.difficulties.savage}</option>
                <option value="ultimate">{t.difficulties.ultimate}</option>
              </select>

              <select
                aria-label="Filter by level range"
                className="filter-select"
                value={filters.levelRange}
                onChange={(e) =>
                  setFilters((f) => ({
                    ...f,
                    levelRange: e.target.value as CatalogFilterState['levelRange'],
                  }))
                }
              >
                <option value="all">{t.filters.allLevels}</option>
                <option value="1-50">Lv. 1–50</option>
                <option value="51-70">Lv. 51–70</option>
                <option value="71-90">Lv. 71–90</option>
                <option value="91-100">Lv. 91–100</option>
              </select>

              <select
                aria-label="Filter by guide availability"
                className="filter-select"
                value={filters.availability}
                onChange={(e) =>
                  setFilters((f) => ({
                    ...f,
                    availability: e.target.value as CatalogFilterState['availability'],
                  }))
                }
              >
                <option value="all">{t.filters.allAvailability}</option>
                <option value="available">{t.filters.availableOnly}</option>
                <option value="unavailable">{t.filters.unavailableOnly}</option>
              </select>
            </div>
          </div>
        )}

        {searchResults.length === 0 ? (
          <div className="empty-state">
            <h3>{t.home.noMatchesTitle}</h3>
            <p>{t.home.noMatchesBody}</p>
            <button
              type="button"
              className="icon-pill-btn icon-pill-btn--active"
              onClick={() => setFilters(INITIAL_CATALOG_FILTERS)}
            >
              {t.home.clearFilters}
            </button>
          </div>
        ) : (
          <div className="duty-grid">
            {searchResults.map(({ duty, coverage, matchedBosses, matchedMechanics }) => {
              const fav = isFavorite(duty.id);
              const unlocked = isUnlocked(duty.id);
              const primaryVariant = duty.variants[0];
              const coverageLabel =
                coverage === 'complete'
                  ? t.coverage.complete
                  : coverage === 'partial'
                    ? t.coverage.partial
                    : t.coverage.unavailable;

              return (
                <article
                  key={duty.id}
                  className={`duty-card ${duty.artPath ? 'duty-card--illustrated' : ''} ${
                    coverage === 'unavailable' ? 'duty-card--unavailable' : ''
                  }`}
                >
                  {/* Thematic Artwork Header for Featured Duties */}
                  {duty.artPath && (
                    <Link
                      to={`/duty/${duty.id}/${primaryVariant.id}`}
                      className="duty-card__art"
                      tabIndex={-1}
                      aria-hidden="true"
                    >
                      <img
                        src={duty.artPath}
                        alt=""
                        loading="lazy"
                        className="duty-card__art-img"
                      />
                      <div className="duty-card__art-scrim" />
                      <span className="duty-card__type-float">
                        <ContentTypeIcon type={duty.contentType} size={13} />
                        <span>{t.contentTypes[duty.contentType]}</span>
                      </span>
                      <span className="duty-card__exp-float">
                        {t.expansionShort[duty.expansion]} · Lv. {primaryVariant.level}
                      </span>
                    </Link>
                  )}

                  <div className="duty-card__inner">
                    <div className="duty-card__header">
                      <div className="duty-card__title-group">
                        <h3 className="duty-card__title">
                          <Link to={`/duty/${duty.id}/${primaryVariant.id}`}>
                            {duty.officialName}
                          </Link>
                        </h3>
                        <p className="duty-card__tagline">{duty.summaryTagline}</p>
                      </div>

                      <div className="duty-card__actions">
                        <button
                          type="button"
                          className={`mini-icon-btn ${unlocked ? 'mini-icon-btn--safe' : ''}`}
                          onClick={() => toggleUnlocked(duty.id)}
                          title={unlocked ? 'Marked as unlocked' : 'Mark as unlocked'}
                          aria-label={
                            unlocked
                              ? `Unmark ${duty.officialName} as unlocked`
                              : `Mark ${duty.officialName} as unlocked`
                          }
                          aria-pressed={unlocked}
                        >
                          {unlocked ? <Unlock size={14} /> : <Lock size={14} />}
                        </button>
                        <button
                          type="button"
                          className={`mini-icon-btn ${fav ? 'mini-icon-btn--gold' : ''}`}
                          onClick={() => toggleFavorite(duty.id)}
                          title={fav ? 'Remove from favorites' : 'Pin to favorites'}
                          aria-label={
                            fav
                              ? `Remove ${duty.officialName} from favorites`
                              : `Add ${duty.officialName} to favorites`
                          }
                          aria-pressed={fav}
                        >
                          <Star size={14} fill={fav ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                    </div>

                    <div className="duty-card__meta" style={{ marginTop: 8 }}>
                      {!duty.artPath && (
                        <>
                          <span className="badge badge--neutral">
                            <ContentTypeIcon type={duty.contentType} size={11} />
                            <span>{t.contentTypes[duty.contentType]}</span>
                          </span>
                          <span className="badge badge--neutral">
                            {t.expansionShort[duty.expansion]}
                          </span>
                          <span className="badge badge--neutral">
                            Lv. {primaryVariant.level}
                          </span>
                        </>
                      )}
                      <span className="badge badge--neutral">
                        {primaryVariant.partySize}p
                      </span>
                      {renderCoverageBadge(coverage, coverageLabel)}
                    </div>

                    {(matchedBosses.length > 0 || matchedMechanics.length > 0) && (
                      <div className="duty-card__matches" style={{ marginTop: 8 }}>
                        {matchedBosses.length > 0 && (
                          <span>Boss: {matchedBosses.join(', ')}</span>
                        )}
                        {matchedBosses.length > 0 && matchedMechanics.length > 0 && ' · '}
                        {matchedMechanics.length > 0 && (
                          <span>Mechanics: {matchedMechanics.join(', ')}</span>
                        )}
                      </div>
                    )}

                    <div className="duty-card__footer">
                      <div className="variant-links">
                        {duty.variants.map((variant) => {
                          const vCov = getVariantCoverage(variant, GUIDES_BY_ID);
                          const isAdvanced = variant.difficulty !== 'normal';
                          const linkCls =
                            vCov.overall === 'unavailable'
                              ? 'variant-pill-link variant-pill-link--muted'
                              : isAdvanced
                                ? 'variant-pill-link variant-pill-link--advanced'
                                : 'variant-pill-link';
                          return (
                            <Link
                              key={variant.id}
                              to={`/duty/${duty.id}/${variant.id}`}
                              className={linkCls}
                            >
                              <span>
                                {duty.variants.length > 1
                                  ? t.difficulties[variant.difficulty]
                                  : vCov.overall === 'unavailable'
                                    ? 'View catalog info'
                                    : 'Open guide'}
                              </span>
                              <ArrowRight size={13} />
                            </Link>
                          );
                        })}
                      </div>

                      <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                        {primaryVariant.bossNames.length}{' '}
                        {primaryVariant.bossNames.length === 1 ? 'boss' : 'bosses'}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
