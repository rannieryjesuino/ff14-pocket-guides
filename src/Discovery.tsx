import { BookOpen, ChevronRight, Clock3, Compass, ListFilter, LockKeyhole, Search, Star, UnlockKeyhole, UsersRound, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import { guides } from './content'
import { catalog, dutyById } from './content/catalog'
import { difficulties, expansions, guideCoverage, roulettes, types } from './content/model'
import type { Duty, Roulette } from './content/model'
import { defaultFilters, searchCatalog } from './search'
import type { Filters, SearchResult } from './search'
import type { PersonalState } from './state'
import { asset, CoverageBadge, DutyTypeLabel, entries, guideHref, rouletteIcons, SelectField } from './ui'

const featureIds = ['aurum-vale', 'dun-scaith', 'first-circle']
const rouletteKeys = ['leveling', 'highLevel', 'trials', 'normalRaids', 'allianceRaids', 'mentor'] as const
const levels = [...new Set(catalog.map(duty => duty.level))].sort((a, b) => a - b)
  .map(level => [String(level), `Level ${level}`] as const)
const getBoss = (duty: Duty, boss?: string) => duty.bosses.find(candidate => candidate.id === boss)

export function Discovery({ view, state, filters, setFilters, favorite, unlock, navigationKey }: {
  view: 'home' | 'catalog' | 'favorites'
  state: PersonalState
  filters: Filters
  setFilters: Dispatch<SetStateAction<Filters>>
  favorite: (id: string) => void
  unlock: (ids: string[], value: boolean) => void
  navigationKey: number
}) {
  const searchRef = useRef<HTMLInputElement>(null)
  const catalogRef = useRef<HTMLElement>(null)
  const [showFilters, setShowFilters] = useState(false)
  const [showUnlocks, setShowUnlocks] = useState(false)
  const [notice, setNotice] = useState('')
  const results = searchCatalog(filters, state.unlocked, view === 'favorites' ? state.favorites : undefined)
  const hasFilters = Object.entries(filters).some(([, value]) => Boolean(value))
  const featured = view === 'home' && !hasFilters
  const shown = featured ? featureIds.flatMap(id => {
    const duty = dutyById.get(id)
    return duty ? [{ duty }] : []
  }) : results
  const unlockedCount = results.filter(({ duty }) => state.unlocked[duty.id]).length
  const activeFilterCount = [filters.type, filters.expansion, filters.level, filters.difficulty, filters.unlockedOnly].filter(Boolean).length

  useEffect(() => {
    const focus = (event: KeyboardEvent) => {
      if (event.key === '/' && !event.altKey && !event.ctrlKey && !event.metaKey &&
        !(event.target instanceof HTMLElement && event.target.closest('input,select,textarea,[contenteditable]'))) {
        event.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener('keydown', focus)
    return () => window.removeEventListener('keydown', focus)
  }, [])
  useEffect(() => {
    if (navigationKey > 0) {
      searchRef.current?.focus()
      searchRef.current?.select()
    }
  }, [navigationKey])

  function update<K extends keyof Filters>(key: K, value: Filters[K]) {
    setFilters(previous => ({ ...previous, [key]: value }))
  }

  function scrollToCatalog() {
    catalogRef.current?.scrollIntoView({ block: 'start' })
  }

  function pickRoulette(roulette: Roulette) {
    setFilters(previous => ({ ...defaultFilters, roulette: previous.roulette === roulette ? '' : roulette }))
    requestAnimationFrame(scrollToCatalog)
  }

  function bulkUnlock(value: boolean) {
    unlock(results.map(({ duty }) => duty.id), value)
    setNotice(`${results.length} ${results.length === 1 ? 'duty' : 'duties'} marked ${value ? 'unlocked' : 'locked'}.`)
  }

  return (
    <div className={`discovery shell view-${view}`}>
      <section className={view === 'home' ? 'hero' : 'catalog-intro'} aria-labelledby="discovery-title">
        {view === 'home' && <img className="hero-art" src={asset('citadel')} alt="" fetchPriority="high" />}
        <div className="hero-content">
          {view === 'home' && <p className="eyebrow"><Compass size={15} aria-hidden="true" /> Unofficial FFXIV companion</p>}
          <h1 id="discovery-title">{view === 'home' ? <>Find your<br /><em>next duty.</em></> : view === 'favorites' ? 'Favorite duties' : 'Duty catalog'}</h1>
          {view === 'home' && <p className="hero-description">Quick visual guides for FFXIV dungeons, trials, and raids.</p>}
          <form className="search-box" role="search" onSubmit={event => { event.preventDefault(); scrollToCatalog() }}>
            <Search size={21} aria-hidden="true" />
            <input ref={searchRef} aria-label="Search duties, bosses, or mechanics" placeholder="Search duties, bosses, or mechanics…" value={filters.query}
              onChange={event => update('query', event.target.value)} />
            {filters.query ? <button type="button" className="icon-button search-clear" aria-label="Clear search" onClick={() => {
              update('query', '')
              searchRef.current?.focus()
            }}><X size={17} /></button> : <kbd aria-hidden="true">/</kbd>}
          </form>
          {view === 'home' && <div className="quick-searches">
            <span>Quick search</span>
            {['Aurum Vale', 'Titania', 'P1S'].map(term =>
              <button key={term} type="button" onClick={() => { setFilters({ ...defaultFilters, query: term }); requestAnimationFrame(scrollToCatalog) }}>{term}</button>,
            )}
          </div>}
        </div>
      </section>

      {view === 'home' && !filters.query.trim() && (
        <section className="roulette-section" aria-labelledby="roulette-heading">
          <div className="section-heading"><h2 id="roulette-heading">Duty Roulette</h2></div>
          <div className="roulette-grid">
            {rouletteKeys.map(key => {
              const Icon = rouletteIcons[key]
              const count = catalog.filter(duty => duty.roulettes.includes(key)).length
              return <button type="button" key={key} className={`roulette-tile roulette-${key}`} aria-pressed={filters.roulette === key} onClick={() => pickRoulette(key)}>
                <span className="roulette-icon"><Icon size={20} aria-hidden="true" /></span>
                <span><strong>{roulettes[key]}</strong><small>{count} {count === 1 ? 'duty' : 'duties'}</small></span>
              </button>
            })}
          </div>
        </section>
      )}

      {view === 'home' && !hasFilters && state.recent.length > 0 && (
        <section className="resume-section" aria-labelledby="resume-heading">
          <div className="section-heading"><h2 id="resume-heading">Continue where you left off</h2></div>
          <div className="resume-grid">{state.recent.slice(0, 3).map(id => {
            const duty = dutyById.get(id)
            if (!duty) return null
            return <a className="resume-link" key={id} href={guideHref(id, state.lastBoss[id])}>
              <Clock3 size={17} aria-hidden="true" /><span><strong>{duty.name}</strong><small>{getBoss(duty, state.lastBoss[id])?.name ?? 'Open guide'}</small></span><ChevronRight size={16} aria-hidden="true" />
            </a>
          })}</div>
        </section>
      )}

      <section className="catalog-section" ref={catalogRef} aria-labelledby="catalog-heading">
        <div className="section-heading catalog-heading">
          <div><h2 id="catalog-heading">{featured ? 'Featured guides' : filters.roulette ? roulettes[filters.roulette] : view === 'favorites' ? 'Saved duties' : 'Browse duties'}</h2>
          {!featured && <span role="status">{results.length} {results.length === 1 ? 'duty' : 'duties'}</span>}</div>
          <div className="catalog-actions">
            {featured && <a className="text-link" href="#/catalog">View catalog <ChevronRight size={16} aria-hidden="true" /></a>}
            <button type="button" className="button secondary" aria-expanded={showFilters} aria-controls="catalog-filters" onClick={() => setShowFilters(!showFilters)}>
              <ListFilter size={17} aria-hidden="true" /> Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
            </button>
          </div>
        </div>
        {showFilters && <div className="filters" id="catalog-filters">
          <SelectField label="Type" value={filters.type} options={entries(types)} placeholder="All types" onChange={value => update('type', value)} />
          <SelectField label="Expansion" value={filters.expansion} options={entries(expansions)} placeholder="All expansions" onChange={value => update('expansion', value)} />
          <SelectField label="Level" value={filters.level} options={levels} placeholder="All levels" onChange={value => update('level', value)} />
          <SelectField label="Difficulty" value={filters.difficulty} options={entries(difficulties)} placeholder="All difficulties" onChange={value => update('difficulty', value)} />
          <div className="filter-tools">
            <label className="check-label"><input type="checkbox" checked={filters.unlockedOnly} onChange={event => update('unlockedOnly', event.target.checked)} /> Unlocked only</label>
            {hasFilters && <button type="button" className="text-link" onClick={() => setFilters(defaultFilters)}>Clear filters</button>}
            <button type="button" className="text-link" onClick={() => setShowUnlocks(!showUnlocks)} aria-expanded={showUnlocks}>
              <UnlockKeyhole size={15} aria-hidden="true" /> Manage unlocks
            </button>
          </div>
        </div>}
        {showFilters && showUnlocks && <div className="bulk-bar">
          <span>{unlockedCount} of {results.length} matching duties unlocked</span>
          <button type="button" className="button secondary" disabled={!results.length} onClick={() => bulkUnlock(true)}>Unlock all shown</button>
          <button type="button" className="button secondary" disabled={!results.length} onClick={() => bulkUnlock(false)}>Lock all shown</button>
        </div>}
        <p className="sr-only" role="status">{notice}</p>
        {shown.length > 0 ? <div className="duty-grid">
          {shown.map(result => <DutyCard key={result.duty.id} result={result} state={state} favorite={favorite} unlock={unlock} />)}
        </div> : <div className="empty-state">
          {view === 'favorites' ? <Star size={24} aria-hidden="true" /> : <Search size={24} aria-hidden="true" />}
          <h3>{view === 'favorites' && state.favorites.length === 0 ? 'No favorite duties yet' : 'No duties in this view'}</h3>
          <p>{view === 'favorites' && state.favorites.length === 0 ? 'Star a duty to keep it here for your next run.' :
            filters.roulette && !catalog.some(duty => duty.roulettes.includes(filters.roulette as Roulette)) ?
              'The representative MVP catalog has no duties in this roulette yet.' : 'Try a different search or clear your filters.'}</p>
          {hasFilters ? <button type="button" className="button secondary" onClick={() => setFilters(defaultFilters)}>Clear filters</button> :
            <a className="button secondary" href="#/catalog">Browse catalog</a>}
        </div>}
      </section>
    </div>
  )
}

function DutyCard({ result, state, favorite, unlock }: {
  result: SearchResult; state: PersonalState; favorite: (id: string) => void; unlock: (ids: string[], value: boolean) => void
}) {
  const { duty, match } = result
  const guide = guides[duty.id]
  const coverage = guideCoverage(duty, guide)
  const starred = state.favorites.includes(duty.id)
  const isUnlocked = state.unlocked[duty.id] ?? false
  const UnlockIcon = isUnlocked ? UnlockKeyhole : LockKeyhole
  return <article className={`duty-card art-${duty.art}`}>
    <div className="card-image">
      <img src={asset(duty.art)} alt="" loading="lazy" />
      <DutyTypeLabel type={duty.type} difficulty={duty.difficulty}>{duty.difficulty === 'extreme' ? 'Extreme Trial' : types[duty.type]}</DutyTypeLabel>
      <button type="button" className="icon-button favorite-button" aria-pressed={starred} aria-label={`Favorite ${duty.name}`} onClick={() => favorite(duty.id)}><Star size={19} /></button>
    </div>
    <div className="card-body">
      <div className="card-meta"><span>{expansions[duty.expansion]}</span><span aria-hidden="true">·</span><span>Lv. {duty.level}</span></div>
      <h3><a href={guideHref(duty.id, match?.bossId ?? state.lastBoss[duty.id], match?.mechanic.id)}>{duty.name}</a></h3>
      {match && <p className="matched-mechanic"><Search size={13} aria-hidden="true" /> {match.mechanic.name}</p>}
      <div className="card-status">
        <CoverageBadge coverage={coverage}>{coverage === 'unavailable' ? 'Guide unavailable' : `${coverage === 'complete' ? 'Complete' : 'Partial'} summary`}</CoverageBadge>
        <button className="unlock-button" type="button" aria-label={`Unlocked: ${duty.name}`} aria-pressed={isUnlocked} onClick={() => unlock([duty.id], !isUnlocked)}><UnlockIcon size={14} aria-hidden="true" /><span>{isUnlocked ? 'Unlocked' : 'Locked'}</span></button>
      </div>
      <div className="card-foot"><span><UsersRound size={15} aria-hidden="true" /> {duty.party} players</span>
        <a href={guideHref(duty.id, match?.bossId ?? state.lastBoss[duty.id], match?.mechanic.id)} aria-label={`${guide ? 'Open guide for' : 'View duty'} ${duty.name}`}>
          {guide ? <BookOpen size={16} aria-hidden="true" /> : null}
          {guide ? 'Open guide' : 'View duty'} <ChevronRight size={15} aria-hidden="true" />
        </a>
      </div>
    </div>
  </article>
}
