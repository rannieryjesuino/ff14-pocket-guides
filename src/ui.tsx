import { BookOpen, Castle, Compass, Crown, Flame, Gem, Skull, Swords, UsersRound } from 'lucide-react'
import type { ReactNode } from 'react'
import { coverageLabels } from './content/model'
import type { Art, Coverage, Difficulty, DutyType } from './content/model'

export const asset = (art: Art | 'citadel') => `${import.meta.env.BASE_URL}art/${art}.webp`

export const dutyIcons = {
  dungeon: Castle, alliance: UsersRound, raid: Swords, trial: Gem, savage: Skull, ultimate: Crown,
}
export const rouletteIcons = {
  leveling: Compass, highLevel: Castle, trials: Gem, normalRaids: Swords, allianceRaids: UsersRound, mentor: BookOpen,
}

export function CoverageBadge({ coverage, children }: { coverage: Coverage; children?: ReactNode }) {
  return <span className={`coverage coverage-${coverage}`}><span aria-hidden="true" />{children ?? coverageLabels[coverage]}</span>
}

export function DutyTypeLabel({ type, difficulty, children }: { type: DutyType; difficulty: Difficulty; children: ReactNode }) {
  const Icon = difficulty === 'extreme' ? Flame : dutyIcons[type]
  return <span className={`type-label type-${difficulty === 'extreme' ? 'extreme' : type}`}><Icon size={15} aria-hidden="true" />{children}</span>
}

export function SelectField<T extends string>({
  label, value, options, onChange, placeholder, className,
}: {
  label: string
  value: T | ''
  options: readonly (readonly [T, string])[]
  onChange: (value: T | '') => void
  placeholder?: string
  className?: string
}) {
  return (
    <label className={`select-field ${className ?? ''}`}>
      <span>{label}</span>
      <select value={value} onChange={event => onChange(event.target.value as T | '')}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map(([key, name]) => <option key={key} value={key}>{name}</option>)}
      </select>
    </label>
  )
}

export function entries<T extends Record<string, string>>(record: T) {
  return Object.entries(record) as [keyof T & string, string][]
}

export function guideHref(dutyId: string, bossId?: string, mechanicId?: string) {
  const segments = [dutyId, bossId, mechanicId].filter(Boolean)
  return '#/duty/' + segments.map(segment => encodeURIComponent(segment!)).join('/')
}
