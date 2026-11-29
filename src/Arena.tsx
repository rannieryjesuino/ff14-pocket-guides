import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import type { Diagram, Point, Token, Zone } from './content/model'

function polar([x, y]: Point, distance: number, angle: number): Point {
  const radians = Math.PI * angle / 180
  return [x + Math.cos(radians) * distance, y + Math.sin(radians) * distance]
}

function ArenaZone({ zone }: { zone: Zone }) {
  const className = `arena-zone zone-${zone.tone}`
  if (zone.shape === 'rect') return <rect className={className} x={zone.at[0]} y={zone.at[1]} width={zone.width} height={zone.height} rx="1" />
  if (zone.shape === 'line') return <line className={className} x1={zone.from[0]} y1={zone.from[1]} x2={zone.to[0]} y2={zone.to[1]} style={{ strokeWidth: zone.width, strokeDasharray: '2 1.5' }} />
  if (zone.shape === 'cone') {
    const [a, b] = [polar(zone.at, zone.radius, zone.angle - zone.width / 2), polar(zone.at, zone.radius, zone.angle + zone.width / 2)]
    return <path className={className} d={`M${zone.at.join(' ')} L${a.join(' ')} A${zone.radius} ${zone.radius} 0 ${zone.width > 180 ? 1 : 0} 1 ${b.join(' ')} Z`} />
  }
  const [x, y] = zone.at
  if (zone.shape === 'ring') {
    const inner = zone.inner ?? 0
    const arc = (r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
    return <path className={className} fillRule="evenodd" d={arc(zone.radius) + arc(inner)} />
  }
  return <circle className={className} cx={x} cy={y} r={zone.radius} />
}

function ArenaToken({ token }: { token: Token }) {
  return (
    <g className={`arena-token token-${token.kind}`} style={{ transform: `translate(${token.at[0]}px, ${token.at[1]}px)` }}>
      {token.kind === 'boss' && <path d="M 0 -5.2 L 5 0 L 0 5.2 L -5 0 Z" />}
      {token.kind === 'player' && <circle r="3.3" />}
      {token.kind === 'fruit' && <><path d="M0 -2C-9 -6 -6 7 0 5C6 7 9 -6 0 -2Z" /><path d="M0 -2Q1 -6 5 -6Q4 -2 0 -2" /></>}
      {token.kind === 'tower' && <path d="M-4 -4H4V4H-4Z" />}
      {token.kind === 'add' && <path d="M0 -5L5 4H-5Z" />}
      {token.label && <text textAnchor="middle" dominantBaseline="central">{token.label}</text>}
    </g>
  )
}

export function Arena({ diagram, playback }: { diagram: Diagram; playback: 'auto' | 'manual' }) {
  const id = useId()
  const ref = useRef<HTMLDivElement>(null)
  const steps = diagram.frames.length
  const dynamic = steps > 1
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(() => dynamic && playback === 'auto' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [visible, setVisible] = useState(false)
  const frame = diagram.frames[step]!

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setVisible(Boolean(entry?.isIntersecting)), { threshold: 0.15 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotion = () => { if (media.matches) setPlaying(false) }
    media.addEventListener('change', updateMotion)
    return () => media.removeEventListener('change', updateMotion)
  }, [])
  useEffect(() => {
    if (!playing || !visible || !dynamic) return
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') setStep(previous => (previous + 1) % steps)
    }, 2400)
    return () => window.clearInterval(timer)
  }, [dynamic, playing, steps, visible])

  function goTo(index: number) {
    setPlaying(false)
    setStep((index + steps) % steps)
  }

  const legend = [
    ...(diagram.frames.some(item => item.tokens?.some(token => token.kind === 'boss')) ? [['boss', 'Boss']] : []),
    ...(diagram.frames.some(item => item.tokens?.some(token => token.kind === 'player')) ? [['player', 'Player']] : []),
    ...(diagram.frames.some(item => item.tokens?.some(token => token.kind === 'fruit')) ? [['fruit', 'Fruit']] : []),
    ...(diagram.frames.some(item => item.zones?.some(zone => zone.tone === 'danger')) ? [['danger', 'Danger']] : []),
    ...(diagram.frames.some(item => item.zones?.some(zone => zone.tone === 'safe')) ? [['safe', 'Safe']] : []),
    ...(diagram.frames.some(item => item.zones?.some(zone => zone.tone === 'water' || zone.tone === 'ice')) ? [['water', diagram.arena === 'deck' ? 'Ice' : 'Water']] : []),
  ]

  const outline = diagram.arena === 'circle' ? <circle cx="50" cy="50" r="44" /> :
    diagram.arena === 'deck' ? <rect x="6" y="22" width="88" height="56" rx="6" /> :
    <rect x="6" y="6" width="88" height="88" rx={diagram.arena === 'schematic' ? 16 : 3} />

  return (
    <figure className="arena">
      <div className="arena-stage" ref={ref} onClick={() => dynamic && setPlaying(false)}>
        <svg viewBox="0 0 100 100" role="img" aria-labelledby={id + '-title'} aria-describedby={id + '-description'}>
          <title id={id + '-title'}>{frame.label}</title>
          <defs>
            <pattern id={id + '-grid'} width="8.8" height="8.8" patternUnits="userSpaceOnUse" x="6" y="6">
              <path d="M 8.8 0 L 0 0 0 8.8" className="arena-grid-line" />
            </pattern>
            <pattern id={id + '-danger'} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="4" height="4" fill="var(--danger-fill)" />
              <line x1="0" x2="0" y1="0" y2="4" stroke="var(--danger-line)" strokeOpacity=".32" />
            </pattern>
            <marker id={id + '-arrow'} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 Z" className="arena-arrowhead" />
            </marker>
            <clipPath id={id + '-bounds'}>{outline}</clipPath>
          </defs>
          <g className="arena-outline" fill={`url(#${id}-grid)`}>{outline}</g>
          <g clipPath={`url(#${id}-bounds)`} style={{ '--danger-pattern': `url(#${id}-danger)` } as React.CSSProperties}>
            {frame.zones?.map((zone, index) => <ArenaZone key={index} zone={zone} />)}
            {frame.path && <line className="arena-path" x1={frame.path[0][0]} y1={frame.path[0][1]} x2={frame.path[1][0]} y2={frame.path[1][1]} markerEnd={`url(#${id}-arrow)`} />}
            {frame.tokens?.map(token => <ArenaToken key={token.id} token={token} />)}
          </g>
        </svg>
        <div className="arena-legend" aria-label="Diagram legend">{legend.map(([tag, name]) => <span key={tag}><i className={`legend-${tag}`} aria-hidden="true" />{name}</span>)}</div>
      </div>
      <figcaption className="arena-caption">
        <strong aria-live={playing ? 'off' : 'polite'}>{frame.label}</strong>
        <span className="sr-only" id={id + '-description'}>{diagram.description}</span>
        {dynamic && <div className="playback-controls" aria-label="Diagram playback">
          <button type="button" className="icon-button" aria-label={playing ? 'Pause animation' : 'Play animation'} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>
          <button type="button" className="icon-button" aria-label="Restart animation" onClick={() => goTo(0)}><RotateCcw size={15} /></button>
          <span className="step-counter" aria-label={`Step ${step + 1} of ${steps}`}>{step + 1} / {steps}</span>
          <button type="button" className="icon-button" aria-label="Previous step" onClick={() => goTo(step - 1)}><SkipBack size={16} /></button>
          <button type="button" className="icon-button" aria-label="Next step" onClick={() => goTo(step + 1)}><SkipForward size={16} /></button>
        </div>}
      </figcaption>
    </figure>
  )
}
