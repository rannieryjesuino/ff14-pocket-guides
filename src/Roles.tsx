import { roles } from './content/model'
import type { PlayerId, Role } from './content/model'
import type { Preferences } from './state'

export function roleEmphasis(role: Role, selected: Preferences['role']) {
  if (selected === 'all') return undefined
  return role === selected ? 'selected' : 'context'
}

export function RoleGlyph({ role, id }: { role: Role; id?: PlayerId }) {
  return <>
    {role === 'tank' && <path className="role-shape" d="M-6.2-5.8H6.2V.5C6.2 3.8 2.7 6 0 7.2-2.7 6-6.2 3.8-6.2.5Z" />}
    {role === 'healer' && <circle className="role-shape" r="6.5" />}
    {role === 'dps' && <path className="role-shape" d="M0-7.7 7.7 0 0 7.7-7.7 0Z" />}
    {id && <text className="role-id" textAnchor="middle" dominantBaseline="central">{id}</text>}
  </>
}

export function RoleMark({ role, id, emphasis }: { role: Role; id?: PlayerId; emphasis?: ReturnType<typeof roleEmphasis> }) {
  return <svg className={`role-mark role-${role}`} data-emphasis={emphasis} viewBox="-9 -9 18 18" aria-hidden="true">
    <RoleGlyph role={role} id={id} />
  </svg>
}

export function RolePicker({ role, select }: { role: Preferences['role']; select: (role: Preferences['role']) => void }) {
  return <div className="role-picker" role="group" aria-label="Role">
    <button type="button" aria-label={roles.all} aria-pressed={role === 'all'} onClick={() => select('all')}>All</button>
    {(['tank', 'healer', 'dps'] as const).map(key => <button type="button" key={key}
      aria-label={roles[key]} title={roles[key]} aria-pressed={role === key} onClick={() => select(key)}>
      <RoleMark role={key} /><span className="role-picker-label">{roles[key]}</span><span className="role-picker-short" aria-hidden="true">{roles[key][0]}</span>
    </button>)}
  </div>
}
