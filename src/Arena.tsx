import { AlertTriangle, Binary, Crosshair, Goal, HeartPulse, MoveRight, Pause, Play, RotateCcw, Shield, SkipBack, SkipForward, Skull, Sparkles, Swords, UnlockKeyhole, UsersRound, Zap } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { playerRole, roles } from './content/model'
import type { ArenaDiagram, Diagram, FlowDiagram, Point, Token, Zone } from './content/model'
import { RoleGlyph, RoleMark, roleEmphasis } from './Roles'
import type { Preferences } from './state'

const flowSymbols = {
  alert: AlertTriangle, add: Swords, barrier: Binary, cleanse: Sparkles, doom: Skull,
  heal: HeartPulse, limit: Zap, party: UsersRound, portal: Goal, shield: Shield, shatter: UnlockKeyhole, target: Crosshair,
}

function polar([x, y]: Point, distance: number, angle: number): Point {
  const radians = Math.PI * angle / 180
  return [x + Math.cos(radians) * distance, y + Math.sin(radians) * distance]
}

function ArenaZone({ zone }: { zone: Zone }) {
  const className = `arena-zone zone-${zone.tone}`
  if (zone.shape === 'rect') return <rect className={className} x={zone.at[0]} y={zone.at[1]} width={zone.width} height={zone.height} rx="0.7" />
  if (zone.shape === 'line') return <line className={className} x1={zone.from[0]} y1={zone.from[1]} x2={zone.to[0]} y2={zone.to[1]} style={{ strokeWidth: zone.width }} />
  if (zone.shape === 'cone') {
    const a = polar(zone.at, zone.radius, zone.angle - zone.width / 2)
    const b = polar(zone.at, zone.radius, zone.angle + zone.width / 2)
    return <path className={className} d={`M${zone.at.join(' ')} L${a.join(' ')} A${zone.radius} ${zone.radius} 0 ${zone.width > 180 ? 1 : 0} 1 ${b.join(' ')} Z`} />
  }
  const [x, y] = zone.at
  if (zone.shape === 'ring') {
    const arc = (r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
    return <path className={className} fillRule="evenodd" d={arc(zone.radius) + arc(zone.inner ?? 0)} />
  }
  return <circle className={className} cx={x} cy={y} r={zone.radius} />
}

function ArenaToken({ token, selected }: { token: Token; selected: Preferences['role'] }) {
  const position = { transform: `translate(${token.at[0]}px, ${token.at[1]}px)` }
  if (token.kind === 'player') {
    const role = playerRole(token.id)
    return <g className={`arena-token token-player role-${role}`} style={position} data-player={token.id}
      data-role={role} data-emphasis={roleEmphasis(role, selected)}>
      {token.mark && <circle className={`player-marker marker-${token.mark}`} r="8.9" />}
      <RoleGlyph role={role} id={token.id} />
    </g>
  }
  return (
    <g className={`arena-token token-${token.kind}`} style={position}>
      {token.kind === 'boss' && <path d="M0-7 5-3 6 4 0 7-6 4-5-3Z" />}
      {token.kind === 'fruit' && <><path d="M0-2C-9-6-6 7 0 5C6 7 9-6 0-2Z" /><path d="M0-2Q1-6 5-6Q4-2 0-2" /></>}
      {token.kind === 'tower' && <path d="M-8-8H8V8H-8Z" />}
      {token.kind === 'add' && <path d="M0-6 6 5H-6Z" />}
      {token.kind === 'orb' && <circle r="4.6" />}
      {token.kind === 'portal' && <rect x="-6" y="-6" width="12" height="12" rx="3" />}
      {token.kind === 'crystal' && <path d="M0-6 5 0 0 6-5 0Z" />}
      {token.label && <text textAnchor="middle" dominantBaseline="central">{token.label}</text>}
    </g>
  )
}

function FlowVisual({ diagram, selected }: { diagram: FlowDiagram; selected: Preferences['role'] }) {
  return <figure className="arena arena-flow">
    <ol className="diagram-sequence" aria-label="Mechanic sequence">
      {diagram.nodes.map((node, index) => {
        const Symbol = flowSymbols[node.symbol]
        return <li className={`diagram-node node-${node.tone ?? 'neutral'}`} key={index}>
          <span className="diagram-node-icon"><Symbol size={19} aria-hidden="true" /></span>
          <span className="diagram-node-label">{node.label}</span>
          {node.players?.length ? <span className="diagram-node-roles">{node.players.map(id => {
            const role = playerRole(id)
            return <span key={id} data-player={id} data-role={role} data-emphasis={roleEmphasis(role, selected)}>
              <RoleMark role={role} id={id} emphasis={roleEmphasis(role, selected)} /><span className="sr-only">{id} {roles[role]}</span>
            </span>
          })}</span> : null}
          {index + 1 < diagram.nodes.length && <MoveRight className="diagram-node-arrow" size={15} aria-hidden="true" />}
        </li>
      })}
    </ol>
    <figcaption className="sr-only">{diagram.description}</figcaption>
  </figure>
}

const objectLegend = { boss: 'Boss', fruit: 'Fruit', tower: 'Tower', add: 'Add', orb: 'Orb', portal: 'Portal', crystal: 'Crystal' } as const
const zoneLegend = { danger: 'Danger', safe: 'Safe', ice: 'Ice', water: 'Water', fire: 'Fire', light: 'White', void: 'Dark hazard', tether: 'Tether' } as const

export function Arena({ diagram, role, playback }: { diagram: Diagram; role: Preferences['role']; playback: Preferences['playback'] }) {
  return diagram.arena === 'flow' ? <FlowVisual diagram={diagram} selected={role} /> : <SpatialVisual diagram={diagram} selected={role} playback={playback} />
}

function SpatialVisual({ diagram, selected, playback }: { diagram: ArenaDiagram; selected: Preferences['role']; playback: Preferences['playback'] }) {
  const id = useId()
  const ref = useRef<HTMLDivElement>(null)
  const steps = diagram.frames.length
  const interactive = steps > 1
  const dynamic = interactive && !diagram.alternatives
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(() => dynamic && playback === 'auto' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [visible, setVisible] = useState(false)
  const frame = diagram.frames[step]!

  useEffect(() => {
    const element = ref.current
    if (!element || !dynamic) return
    const observer = new IntersectionObserver(([entry]) => setVisible(Boolean(entry?.isIntersecting)), { threshold: 0.18 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [dynamic])
  useEffect(() => {
    if (!dynamic) return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotion = () => { if (media.matches) setPlaying(false) }
    media.addEventListener('change', updateMotion)
    return () => media.removeEventListener('change', updateMotion)
  }, [dynamic])
  useEffect(() => {
    if (!playing || !visible) return
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') setStep(previous => (previous + 1) % steps)
    }, 2400)
    return () => window.clearInterval(timer)
  }, [playing, steps, visible])

  function goTo(index: number) {
    setPlaying(false)
    setStep((index + steps) % steps)
  }

  const objects = new Set(diagram.frames.flatMap(item => item.tokens ?? []).filter(token => token.kind !== 'player').map(token => token.kind))
  const diagramRoles = new Set(diagram.frames.flatMap(item => item.tokens ?? []).filter(token => token.kind === 'player').map(token => playerRole(token.id)))
  const tones = new Set(diagram.frames.flatMap(item => item.zones ?? []).map(zone => zone.tone))
  const markedPlayer = diagram.frames.some(item => item.tokens?.some(token => token.kind === 'player' && token.mark))

  const outline = diagram.arena === 'circle' ? <circle cx="50" cy="50" r="44" /> :
    diagram.arena === 'deck' ? <rect x="6" y="22" width="88" height="56" rx="5" /> :
    <rect x="6" y="6" width="88" height="88" rx={diagram.arena === 'schematic' ? 10 : 2} />

  return (
    <figure className={`arena arena-spatial ${interactive ? 'arena-interactive' : 'arena-static'} arena-${diagram.arena}`}>
      <div className="arena-stage" ref={ref} onClick={() => dynamic && setPlaying(false)}>
        <svg className="arena-board" viewBox={diagram.arena === 'deck' ? '0 16 100 68' : '0 0 100 100'}
          role="img" aria-labelledby={id + '-title'} aria-describedby={id + '-description'}>
          <title id={id + '-title'}>{frame.label}</title>
          <defs>
            <pattern id={id + '-grid'} width="8.8" height="8.8" patternUnits="userSpaceOnUse" x="6" y="6">
              <path d="M 8.8 0 L 0 0 0 8.8" className="arena-grid-line" />
            </pattern>
            <pattern id={id + '-danger'} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="4" height="4" fill="var(--danger-fill)" />
              <line x1="0" x2="0" y1="0" y2="4" stroke="var(--danger-line)" strokeOpacity=".46" />
            </pattern>
            <marker id={id + '-arrow'} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0 0 10 5 0 10Z" className="arena-arrowhead" />
            </marker>
            <clipPath id={id + '-bounds'}>{outline}</clipPath>
          </defs>
          <g className="arena-outline" fill={`url(#${id}-grid)`}>{outline}</g>
          <g clipPath={`url(#${id}-bounds)`} style={{ '--danger-pattern': `url(#${id}-danger)` } as CSSProperties}>
            {frame.zones?.map((zone, index) => <ArenaZone key={index} zone={zone} />)}
            {frame.paths?.map(([from, to], index) => <line key={index} className="arena-path" x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} markerEnd={`url(#${id}-arrow)`} />)}
            {frame.tokens?.map(token => <ArenaToken key={token.id} token={token} selected={selected} />)}
          </g>
        </svg>
        <div className="arena-legend" aria-label="Diagram legend">
          {(['tank', 'healer', 'dps'] as const).filter(role => diagramRoles.has(role)).map(role =>
            <span key={role}><RoleMark role={role} emphasis={roleEmphasis(role, selected)} />{roles[role]}</span>,
          )}
          {[...objects].map(kind => <span key={kind}><i className={`legend-${kind}`} aria-hidden="true" />{objectLegend[kind]}</span>)}
          {[...tones].filter(tone => tone !== 'neutral').map(tone =>
            <span key={tone}><i className={`legend-${tone}`} aria-hidden="true" />{diagram.legend?.[tone] ?? zoneLegend[tone]}</span>,
          )}
          {markedPlayer && <span><i className="legend-marked" aria-hidden="true" />Marked</span>}
        </div>
      </div>
      <figcaption className="arena-caption">
        <strong aria-live={playing ? 'off' : 'polite'}>{frame.label}</strong>
        <span className="sr-only" id={id + '-description'}>{diagram.description}</span>
        {interactive && <div className="playback-controls" aria-label={diagram.alternatives ? 'Diagram alternatives' : 'Diagram playback'}>
          {dynamic && <>
            <button type="button" className="icon-button" aria-label={playing ? 'Pause animation' : 'Play animation'} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={15} /> : <Play size={15} />}</button>
            <button type="button" className="icon-button" aria-label="Restart animation" onClick={() => goTo(0)}><RotateCcw size={15} /></button>
          </>}
          <span className="step-counter" aria-label={`${diagram.alternatives ? 'Example' : 'Step'} ${step + 1} of ${steps}`}>{step + 1} / {steps}</span>
          <button type="button" className="icon-button" aria-label={diagram.alternatives ? 'Previous example' : 'Previous step'} onClick={() => goTo(step - 1)}><SkipBack size={15} /></button>
          <button type="button" className="icon-button" aria-label={diagram.alternatives ? 'Next example' : 'Next step'} onClick={() => goTo(step + 1)}><SkipForward size={15} /></button>
        </div>}
      </figcaption>
    </figure>
  )
}
