import { ArrowDownToLine, BookOpen, ChevronLeft, ChevronRight, CircleAlert, Compass, Crosshair, Eye, Layers3, LockKeyhole, Search, Shield, Star, Swords, Target, UnlockKeyhole, UsersRound, Zap } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Arena } from './Arena'
import { RoleMark, RolePicker } from './Roles'
import { guides } from './content'
import { catalog } from './content/catalog'
import { categories, coverageLabels, depthLabels, difficulties, expansions, guideCoverage, roles, summaryMechanics, types } from './content/model'
import type { Depth, Duty, Encounter, Mechanic, Role } from './content/model'
import { matchesSearch } from './search'
import type { PersonalState, Preferences } from './state'
import { asset, CoverageBadge, DutyTypeLabel, entries, guideHref, SelectField } from './ui'

const mechanicIcons = {
  avoid: CircleAlert, debuff: Zap, gaze: Eye, stack: UsersRound, spread: Crosshair,
  tankbuster: Shield, raidwide: Layers3, knockback: ArrowDownToLine, adds: Swords,
  towers: Target, tether: Zap, movement: Compass, assignment: Target,
}
const riskText = { wipe: 'Wipe risk', lethal: 'Lethal', high: 'High damage', routine: 'Routine' } as const

export function GuideView({ duty, bossId, linkedMechanic, state, favorite, unlock, updatePrefs, onVisit }: {
  duty: Duty
  bossId?: string
  linkedMechanic?: string
  state: PersonalState
  favorite: () => void
  unlock: (value: boolean) => void
  updatePrefs: (preferences: Partial<Preferences>) => void
  onVisit: (dutyId: string, bossId?: string) => void
}) {
  const guide = guides[duty.id]
  const coverage = guideCoverage(duty, guide)
  const variants = catalog.filter(candidate => candidate.family === duty.family)
  const [view, setView] = useState<'boss' | 'full'>('boss')
  const [mechanicQuery, setMechanicQuery] = useState('')
  const [category, setCategory] = useState<keyof typeof categories | ''>('')
  const [strategy, setStrategy] = useState<Record<string, string>>({})
  const bossHeading = useRef<HTMLDivElement>(null)
  const bossIndex = Math.max(0, duty.bosses.findIndex(boss => boss.id === (bossId ?? state.lastBoss[duty.id])))
  const current = duty.bosses[bossIndex]
  const previous = duty.bosses[bossIndex - 1]
  const next = duty.bosses[bossIndex + 1]
  const starred = state.favorites.includes(duty.id)
  const singleBoss = duty.bosses.length === 1
  const isUnlocked = state.unlocked[duty.id] ?? false
  const UnlockIcon = isUnlocked ? UnlockKeyhole : LockKeyhole
  const depth = state.preferences.depth
  const [showFinder, setShowFinder] = useState(false)
  const firstBossRender = useRef(true)

  useEffect(() => { onVisit(duty.id, current?.id) }, [current?.id, duty.id, onVisit])

  useEffect(() => {
    if (linkedMechanic) {
      const target = document.getElementById(`mechanic-${linkedMechanic}`)
      target?.scrollIntoView({ block: 'start' })
      target?.focus({ preventScroll: true })
    } else if (bossId && !firstBossRender.current) {
      bossHeading.current?.scrollIntoView({ block: 'start' })
      bossHeading.current?.focus({ preventScroll: true })
    }
    firstBossRender.current = false
  }, [bossId, linkedMechanic, depth])

  const selectedBosses = view === 'full' ? duty.bosses : current ? [current] : []
  const visibleCategoryKeys = new Set(selectedBosses.flatMap(boss => guide?.encounters.find(candidate => candidate.id === boss.id)
    ?.phases.flatMap(phase => phase.mechanics.map(mechanic => mechanic.category)) ?? []))
  const categoryOptions = entries(categories).filter(([key]) => visibleCategoryKeys.has(key))

  function chooseBoss(id: string) {
    setView('boss')
    setMechanicQuery('')
    setCategory('')
    const href = guideHref(duty.id, id)
    if (window.location.hash === href) {
      bossHeading.current?.scrollIntoView({ block: 'start' })
      bossHeading.current?.focus({ preventScroll: true })
    } else window.location.hash = href
  }

  return (
    <div className="guide-page shell">
      <section className={`guide-hero art-${duty.art}`} aria-labelledby="duty-title">
        <img className="guide-hero-art" src={asset(duty.art)} alt="" />
        <div className="guide-hero-content">
          <div className="guide-meta guide-identity"><DutyTypeLabel type={duty.type} difficulty={duty.difficulty}>{duty.difficulty === 'extreme' ? 'Extreme Trial' : types[duty.type]}</DutyTypeLabel><span>{expansions[duty.expansion]}</span></div>
          <h1 id="duty-title">{duty.name}</h1>
          <div className="guide-meta">
            <span>Lv. {duty.level}</span><span><UsersRound size={16} aria-hidden="true" /> {duty.party} players</span>
            <CoverageBadge coverage={coverage}>{coverage === 'unavailable' ? 'Guide unavailable' : `${coverageLabels[coverage]} summary`}</CoverageBadge>
            {guide?.review === 'pending' && <span className="review-label" title="Pending maintainer review">Draft<span className="sr-only"> pending maintainer review</span></span>}
          </div>
        </div>
        <div className="duty-tools">
          <button type="button" aria-label="Favorite duty" aria-pressed={starred} className="icon-button favorite-button" onClick={favorite}><Star size={20} /></button>
          <button type="button" aria-label="Duty unlocked" aria-pressed={isUnlocked} className="icon-button" onClick={() => unlock(!isUnlocked)}><UnlockIcon size={19} /></button>
        </div>
      </section>

      {!guide ? <section className="empty-state guide-empty">
        <BookOpen aria-hidden="true" /><h2>Guide unavailable</h2><p>This duty is in the catalog and still needs an encounter guide.</p>
      </section> : <>
        <div className="guide-options">
          <div className="segmented" aria-label="Guide depth">
            {entries(depthLabels).map(([key, name]) => <button type="button" key={key} aria-pressed={depth === key}
              onClick={() => updatePrefs({ depth: key })}>{name}</button>)}
          </div>
          <RolePicker role={state.preferences.role} select={role => updatePrefs({ role })} />
        </div>
        <div className="boss-toolbar">
          {singleBoss ? <div className="current-boss"><Target size={17} aria-hidden="true" />{current?.name}</div> : <div className="boss-controls">
            <button type="button" className="icon-button" aria-label="Previous boss" disabled={view === 'full' || !previous} onClick={() => previous && chooseBoss(previous.id)}><ChevronLeft size={21} /></button>
            <label className="boss-select">
              <span className="sr-only">Boss</span>
              <select value={view === 'full' ? 'full' : current?.id} onChange={event => {
                if (event.target.value === 'full') {
                  setMechanicQuery('')
                  setCategory('')
                  setView('full')
                  requestAnimationFrame(() => bossHeading.current?.scrollIntoView({ block: 'start' }))
                } else chooseBoss(event.target.value)
              }}>
                {duty.bosses.map((boss, index) => <option key={boss.id} value={boss.id}>{duty.bosses.length > 1 ? `${index + 1}. ` : ''}{boss.name}</option>)}
                {duty.bosses.length > 1 && <option value="full">Full duty overview</option>}
              </select>
            </label>
            <button type="button" className="icon-button" aria-label="Next boss" disabled={view === 'full' || !next} onClick={() => next && chooseBoss(next.id)}><ChevronRight size={21} /></button>
          </div>}
          <div className="boss-toolbar-actions">
            {!singleBoss && <span className="boss-position">{view === 'full' ? `${duty.bosses.length} encounters` : `Boss ${bossIndex + 1} of ${duty.bosses.length}`}</span>}
            {variants.length > 1 && <SelectField label="Difficulty" className="difficulty-field" value={duty.difficulty}
              options={variants.map(variant => [variant.difficulty, difficulties[variant.difficulty]])}
              onChange={newDifficulty => {
                const variant = variants.find(candidate => candidate.difficulty === newDifficulty)
                if (variant) window.location.hash = guideHref(variant.id, state.lastBoss[variant.id])
              }} />}
            <button type="button" className="button secondary mechanic-finder-button" aria-label="Find mechanic"
              aria-expanded={showFinder} aria-controls="mechanic-finder" onClick={() => {
                if (showFinder) {
                  setMechanicQuery('')
                  setCategory('')
                }
                setShowFinder(!showFinder)
              }}>
              <Search size={17} aria-hidden="true" /><span>Find mechanic</span>
            </button>
          </div>
        </div>

        {showFinder && <div className="mechanic-finder" id="mechanic-finder">
          <label className="mechanic-search"><span>Mechanic name</span><input autoFocus value={mechanicQuery} placeholder="Search this view…" onChange={event => setMechanicQuery(event.target.value)} /></label>
          <SelectField label="Category" value={category} options={categoryOptions} placeholder="All categories" onChange={setCategory} />
        </div>}
        <div className="encounters" ref={bossHeading} tabIndex={-1}>
          {selectedBosses.map(boss => {
            const encounter = guide.encounters.find(candidate => candidate.id === boss.id)
            const chosenStrategy = strategy[boss.id] ?? encounter?.strategies?.[0]?.id
            const strategyOptions = encounter?.strategies ?? []
            const activeStrategy = strategyOptions.find(option => option.id === chosenStrategy)
            return <section className="encounter" key={boss.id} aria-labelledby={`boss-${boss.id}`}>
              <div className="encounter-heading">
                <h2 className={singleBoss ? 'sr-only' : undefined} id={`boss-${boss.id}`}>{boss.name}</h2>
                <p>
                  <CoverageBadge coverage={encounter?.coverage.summary ?? 'unavailable'}>Summary {coverageLabels[encounter?.coverage.summary ?? 'unavailable'].toLowerCase()}</CoverageBadge>
                  <CoverageBadge coverage={encounter?.coverage.detailed ?? 'unavailable'}>Details {coverageLabels[encounter?.coverage.detailed ?? 'unavailable'].toLowerCase()}</CoverageBadge>
                </p>
              </div>
              {encounter?.note && <p className="encounter-note">{encounter.note}</p>}
              {activeStrategy && <div className="strategy-row">
                {strategyOptions.length > 1 && <SelectField label="Strategy" value={chosenStrategy ?? ''}
                  options={strategyOptions.map(option => [option.id, option.name])}
                  onChange={id => setStrategy(previous => ({ ...previous, [boss.id]: id }))} />}
                <details className="strategy-note">
                  <summary>{strategyOptions.length === 1 ? activeStrategy.name : 'Assignments'}</summary>
                  <p>{activeStrategy.note}</p>
                </details>
              </div>}
              {encounter && encounter.coverage[depth] !== 'unavailable' ?
                <EncounterMechanics encounter={encounter} depth={depth} query={mechanicQuery} category={category} strategy={chosenStrategy}
                  playback={state.preferences.playback} role={state.preferences.role} linkedMechanic={linkedMechanic} full={view === 'full'} /> :
                <div className="empty-state guide-empty"><BookOpen aria-hidden="true" /><h3>{depthLabels[depth]} unavailable</h3>
                  {depth === 'detailed' && encounter?.coverage.summary !== undefined && encounter.coverage.summary !== 'unavailable' &&
                    <button type="button" className="button secondary" onClick={() => updatePrefs({ depth: 'summary' })}>Switch to Summary</button>}
                </div>}
            </section>
          })}
        </div>
        <details className="sources">
          <summary>Sources and review status</summary>
          <p>{guide.review === 'pending' ? 'Draft pending maintainer review.' : 'Maintainer approved.'} Source check {guide.sourceChecked}. {guide.verifiedPatch ? `Source footage patch ${guide.verifiedPatch}.` : 'Exact source patch unconfirmed.'}</p>
          <ul>{guide.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.title}</a> <span>{source.supports}</span></li>)}</ul>
        </details>
      </>}
    </div>
  )
}

function EncounterMechanics({ encounter, depth, query, category, role, playback, strategy, linkedMechanic, full }: {
  encounter: Encounter
  depth: Depth
  query: string
  category: keyof typeof categories | ''
  role: Preferences['role']
  playback: Preferences['playback']
  strategy?: string
  linkedMechanic?: string
  full: boolean
}) {
  const matching = (mechanic: Mechanic) => (!category || category === mechanic.category) && matchesSearch(query, `${mechanic.name} ${categories[mechanic.category]} ${mechanic.tell}`)
  const render = (mechanic: Mechanic) => <MechanicCard key={mechanic.id} mechanic={mechanic} role={role} playback={playback} strategy={strategy}
    linked={mechanic.id === linkedMechanic} full={full} bossId={encounter.id} detailed={depth === 'detailed'} />
  const allMechanics = encounter.phases.flatMap(phase => phase.mechanics)
  const groups = depth === 'summary' ?
    [{ name: '', mechanics: query || category || linkedMechanic ?
      [...summaryMechanics(encounter), ...allMechanics.filter(mechanic => mechanic.summary === false)].filter(mechanic =>
        matching(mechanic) && (query || category || mechanic.summary !== false || mechanic.id === linkedMechanic)) : summaryMechanics(encounter) }] :
    encounter.phases
  const filtered = groups.map(phase => ({ ...phase, mechanics: phase.mechanics.filter(matching) })).filter(phase => phase.mechanics.length)
  if (!filtered.length) return <p className="empty-state guide-empty" role="status">No mechanics match in this view.</p>
  return <div className="mechanics">{filtered.map(phase => <div key={phase.name} className="mechanic-group">
    {depth === 'detailed' && <div className="phase-heading"><h3>{phase.name}</h3>{phase.sequence === 'ordered' && <span>Selected mechanics in cast order</span>}</div>}
    {phase.mechanics.map(render)}
  </div>)}</div>
}

function MechanicCard({ mechanic, role, playback, strategy, linked, full, bossId, detailed }: {
  mechanic: Mechanic; role: Preferences['role']; playback: Preferences['playback']; strategy?: string
  linked: boolean; full: boolean; bossId: string; detailed: boolean
}) {
  const override = strategy ? mechanic.strategies?.[strategy] : undefined
  const Icon = mechanicIcons[mechanic.category]
  const diagram = override?.diagram ?? mechanic.diagram
  const detail = override?.details ?? mechanic.details
  const instructions = { ...mechanic.roles, ...override?.roles }
  const cues = Object.entries(instructions ?? {}) as [Role, string][]
  if (role !== 'all') cues.sort(([a], [b]) => Number(b === role) - Number(a === role))

  return <article className={`mechanic-card ${diagram.arena === 'flow' ? 'has-flow' : 'has-arena'} ${linked ? 'mechanic-linked' : ''}`}
    id={`mechanic-${full ? bossId + '-' : ''}${mechanic.id}`} tabIndex={-1}>
    <div className="mechanic-copy">
      <div className="mechanic-labels">
        <span className="mechanic-category"><Icon size={15} aria-hidden="true" />{categories[mechanic.category]}</span>
        {mechanic.risk !== 'routine' && <span className={`risk risk-${mechanic.risk}`}>{riskText[mechanic.risk]}</span>}
      </div>
      {detailed ? <h4>{mechanic.name}</h4> : <h3>{mechanic.name}</h3>}
      <p className="mechanic-action">{override?.action ?? mechanic.action}</p>
      <p className="mechanic-tell"><strong>Watch for</strong> {mechanic.tell}</p>
    </div>
    <Arena key={`${strategy ?? 'default'}-${playback}`} diagram={diagram} role={role} playback={playback} />
    {cues.length > 0 && <ul className="role-cues" aria-label="Role guidance">{cues.map(([key, instruction]) =>
      <li key={key} className={`role-${key} ${role === key ? 'role-highlight' : ''}`}>
        <strong><RoleMark role={key} />{roles[key]}</strong><span>{instruction}</span>
      </li>)}</ul>}
    <details className="mechanic-details" open={linked || undefined}>
      <summary>Execution details</summary>
      {detail && <p>{detail}</p>}
      <p>{diagram.description}</p>
    </details>
  </article>
}
