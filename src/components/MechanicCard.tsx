import React, { useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Eye,
  Heart,
  Shield,
  Swords,
  Users,
} from 'lucide-react';
import type { GuideDepth, Mechanic, RoleCue, RoleFilter } from '../types/domain';
import { getMessages } from '../i18n';
import { usePersonalState } from '../state/PersonalStateContext';
import { MechanicDiagram } from './diagrams/MechanicDiagram';

interface MechanicCardProps {
  mechanic: Mechanic;
  roleFocus: RoleFilter;
  depth: GuideDepth;
  sequenceNumber?: number;
}

function getRoleIcon(role: RoleCue['role']) {
  switch (role) {
    case 'tank':
      return <Shield size={11} />;
    case 'healer':
      return <Heart size={11} />;
    case 'dps':
      return <Swords size={11} />;
    default:
      return <Users size={11} />;
  }
}

export const MechanicCard: React.FC<MechanicCardProps> = ({
  mechanic,
  roleFocus,
  depth,
  sequenceNumber,
}) => {
  const { state } = usePersonalState();
  const t = getMessages(state.locale);
  const [expanded, setExpanded] = useState(false);

  const hasDetails = Boolean(
    mechanic.details &&
      ((mechanic.details.execution && mechanic.details.execution.length > 0) ||
        (mechanic.details.recovery && mechanic.details.recovery.length > 0) ||
        (mechanic.details.notes && mechanic.details.notes.length > 0)),
  );

  // Role emphasis: bring focused role cues to the top and highlight them, WITHOUT hiding other roles
  const orderedRoleCues = [...mechanic.roleCues].sort((a, b) => {
    if (roleFocus === 'all') return 0;
    const aMatch = a.role === roleFocus ? 0 : a.role === 'all' ? 1 : 2;
    const bMatch = b.role === roleFocus ? 0 : b.role === 'all' ? 1 : 2;
    return aMatch - bMatch;
  });

  const priorityBadgeClass =
    mechanic.priority === 'wipe'
      ? 'badge--danger'
      : mechanic.priority === 'lethal'
        ? 'badge--warning'
        : mechanic.priority === 'high'
          ? 'badge--accent'
          : 'badge--neutral';

  const isCompact = state.density === 'compact';

  return (
    <article
      className={`mechanic-card mechanic-card--${mechanic.priority}`}
      aria-labelledby={`mech-${mechanic.id}`}
    >
      {/* 1. Official Cast / Mechanic Name & Visual Tell */}
      <div className="mechanic-card__header">
        <div className="mechanic-card__title-wrap">
          <h3 id={`mech-${mechanic.id}`} className="mechanic-card__title">
            {depth === 'detailed' && typeof sequenceNumber === 'number' && (
              <span className="badge badge--neutral">#{sequenceNumber}</span>
            )}
            <span>{mechanic.name}</span>
          </h3>
          {mechanic.tell && (
            <div className="mechanic-card__tell">
              <Eye size={13} aria-hidden="true" />
              <span>{mechanic.tell}</span>
            </div>
          )}
        </div>

        <div className="mechanic-card__badges">
          <span className={`badge ${priorityBadgeClass}`}>
            {t.priority[mechanic.priority]}
          </span>
          {mechanic.orderType === 'variable' && (
            <span className="badge badge--violet">{t.encounter.variableOrder}</span>
          )}
          {mechanic.orderType === 'repeating' && depth === 'detailed' && (
            <span className="badge badge--neutral">{t.encounter.repeatingOrder}</span>
          )}
          {mechanic.categories.slice(0, isCompact ? 2 : 3).map((cat) => (
            <span key={cat} className="badge badge--neutral">
              {t.categories[cat]}
            </span>
          ))}
        </div>
      </div>

      {/* 2 & 3. Action + Role Cues alongside Diagram */}
      <div
        className={`mechanic-card__body ${
          mechanic.diagram ? 'mechanic-card__body--with-diagram' : ''
        }`}
      >
        <div className="mechanic-card__main">
          {/* Always-visible imperative essential action */}
          <div className="action-callout">
            <p className="action-callout__text">{mechanic.essentialAction}</p>
            {mechanic.consequence && (
              <p className="action-callout__consequence">
                <AlertTriangle size={13} aria-hidden="true" style={{ flexShrink: 0 }} />
                <span>{mechanic.consequence}</span>
              </p>
            )}
          </div>

          {/* 4. At-a-glance Role Cues (emphasis without hiding other roles) */}
          {orderedRoleCues.length > 0 && (
            <div className="role-cues" aria-label={t.encounter.roleGuidance}>
              {orderedRoleCues.map((cue, idx) => {
                const isFocused = roleFocus !== 'all' && cue.role === roleFocus;
                const isDimmed =
                  roleFocus !== 'all' && cue.role !== roleFocus && cue.role !== 'all';
                return (
                  <div
                    key={`${cue.role}-${idx}`}
                    className={`role-cue role-cue--${cue.role} ${
                      isFocused ? 'role-cue--focused' : ''
                    } ${isDimmed ? 'role-cue--dimmed' : ''}`}
                  >
                    <span className={`role-tag role-tag--${cue.role}`}>
                      {getRoleIcon(cue.role)}
                      <span>
                        {cue.role === 'all'
                          ? t.encounter.allRoles
                          : cue.role === 'tank'
                            ? t.encounter.tank
                            : cue.role === 'healer'
                              ? t.encounter.healer
                              : t.encounter.dps}
                      </span>
                    </span>
                    <span>{cue.short}</span>
                  </div>
                );
              })}
            </div>
          )}

          {/* 5. Progressive Disclosure Drawer */}
          {hasDetails && (
            <>
              <button
                type="button"
                className="details-toggle-btn"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
              >
                {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                <span>{expanded ? t.encounter.hideDetails : t.encounter.detailsToggle}</span>
              </button>

              {expanded && mechanic.details && (
                <div className="details-drawer">
                  {mechanic.details.execution && mechanic.details.execution.length > 0 && (
                    <div>
                      <h4 className="details-drawer__heading">{t.encounter.executionHeading}</h4>
                      <ul>
                        {mechanic.details.execution.map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {mechanic.details.recovery && mechanic.details.recovery.length > 0 && (
                    <div>
                      <h4 className="details-drawer__heading">{t.encounter.recoveryHeading}</h4>
                      <ul>
                        {mechanic.details.recovery.map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {mechanic.details.notes && mechanic.details.notes.length > 0 && (
                    <div>
                      <h4 className="details-drawer__heading">{t.encounter.notesHeading}</h4>
                      <ul>
                        {mechanic.details.notes.map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>

        {/* Diagram */}
        {mechanic.diagram && (
          <MechanicDiagram diagram={mechanic.diagram} compact={isCompact} />
        )}
      </div>
    </article>
  );
};
