import React, { useId } from 'react';
import type {
  DiagramArrow,
  DiagramEntity,
  DiagramMarker,
  DiagramStep,
  DiagramZone,
  RoleFilter,
  SceneDiagramDefinition,
  ZoneStyle,
} from '../../types/domain';

interface ArenaSceneSvgProps {
  arena: SceneDiagramDefinition['arena'];
  step: DiagramStep;
  altText: string;
  reducedMotion?: boolean;
  roleFocus?: RoleFilter;
}

const VB_W = 240;
const VB_H = 184;
const PAD_X = 36;
const PAD_Y = 14;
const MAP_W = 168;
const MAP_H = 156;

function sx(x: number): number {
  return PAD_X + (x / 100) * MAP_W;
}

function sy(y: number): number {
  return PAD_Y + (y / 100) * MAP_H;
}

function sr(r: number): number {
  return (r / 100) * Math.min(MAP_W, MAP_H);
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeSector(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number,
): string {
  const start = polarToCartesian(cx, cy, r, endDeg);
  const end = polarToCartesian(cx, cy, r, startDeg);
  const sweep = ((endDeg - startDeg) % 360 + 360) % 360;
  const largeArc = sweep > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
}

function describeDonut(cx: number, cy: number, innerR: number, outerR: number): string {
  return [
    `M ${cx - outerR} ${cy}`,
    `A ${outerR} ${outerR} 0 1 0 ${cx + outerR} ${cy}`,
    `A ${outerR} ${outerR} 0 1 0 ${cx - outerR} ${cy}`,
    `M ${cx - innerR} ${cy}`,
    `A ${innerR} ${innerR} 0 1 1 ${cx + innerR} ${cy}`,
    `A ${innerR} ${innerR} 0 1 1 ${cx - innerR} ${cy}`,
    'Z',
  ].join(' ');
}

function getZoneVisuals(style: ZoneStyle, patternIdPrefix: string) {
  switch (style) {
    case 'danger':
      return {
        fill: `url(#${patternIdPrefix}-danger)`,
        stroke: '#fb7185',
        strokeDash: undefined,
        textColor: '#fecdd3',
      };
    case 'safe':
      return {
        fill: `url(#${patternIdPrefix}-safe)`,
        stroke: '#34d399',
        strokeDash: '4 3',
        textColor: '#a7f3d0',
      };
    case 'stack':
      return {
        fill: 'rgba(245, 158, 11, 0.22)',
        stroke: '#fbbf24',
        strokeDash: '3 2',
        textColor: '#fef3c7',
      };
    case 'spread':
      return {
        fill: 'rgba(244, 63, 94, 0.2)',
        stroke: '#fda4af',
        strokeDash: '3 2',
        textColor: '#ffe4e6',
      };
    case 'tower':
      return {
        fill: 'rgba(250, 204, 21, 0.22)',
        stroke: '#facc15',
        strokeDash: undefined,
        textColor: '#fef9c3',
      };
    case 'water':
      return {
        fill: 'rgba(56, 189, 248, 0.28)',
        stroke: '#38bdf8',
        strokeDash: '4 2',
        textColor: '#e0f2fe',
      };
    case 'ice':
      return {
        fill: 'rgba(125, 211, 252, 0.30)',
        stroke: '#7dd3fc',
        strokeDash: undefined,
        textColor: '#e0f2fe',
      };
    case 'fire':
      return {
        fill: 'rgba(249, 115, 22, 0.28)',
        stroke: '#fb923c',
        strokeDash: undefined,
        textColor: '#ffedd5',
      };
    case 'void':
      return {
        fill: 'rgba(168, 85, 247, 0.26)',
        stroke: '#c084fc',
        strokeDash: '3 2',
        textColor: '#f3e8ff',
      };
    case 'gaze':
      return {
        fill: 'rgba(168, 85, 247, 0.18)',
        stroke: '#a855f7',
        strokeDash: '4 3',
        textColor: '#f3e8ff',
      };
  }
}

function renderZone(zone: DiagramZone, prefix: string) {
  if (zone.type === 'ring-safe') {
    const cx = sx(zone.cx);
    const cy = sy(zone.cy);
    const innerR = sr(zone.innerR);
    const outerR = sr(zone.outerR);
    return (
      <g key={zone.id}>
        <path
          d={describeDonut(cx, cy, innerR, outerR)}
          fill={`url(#${prefix}-safe)`}
          fillRule="evenodd"
          stroke="#34d399"
          strokeWidth={1.2}
          strokeDasharray="4 3"
          opacity={0.9}
        />
        {zone.label && (
          <text
            x={cx}
            y={cy - (innerR + outerR) / 2 + 3}
            textAnchor="middle"
            className="diag-zone-label"
            fill="#a7f3d0"
          >
            {zone.label}
          </text>
        )}
      </g>
    );
  }

  const vis = getZoneVisuals(zone.style, prefix);

  if (zone.type === 'circle') {
    const cx = sx(zone.cx);
    const cy = sy(zone.cy);
    const r = sr(zone.r);
    return (
      <g key={zone.id}>
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill={vis.fill}
          stroke={vis.stroke}
          strokeWidth={1.5}
          strokeDasharray={vis.strokeDash}
        />
        {zone.label && (
          <text x={cx} y={cy + 3} textAnchor="middle" className="diag-zone-label" fill={vis.textColor}>
            {zone.label}
          </text>
        )}
      </g>
    );
  }

  if (zone.type === 'donut') {
    const cx = sx(zone.cx);
    const cy = sy(zone.cy);
    const innerR = sr(zone.innerR);
    const outerR = sr(zone.outerR);
    return (
      <g key={zone.id}>
        <path
          d={describeDonut(cx, cy, innerR, outerR)}
          fill={vis.fill}
          fillRule="evenodd"
          stroke={vis.stroke}
          strokeWidth={1.4}
          strokeDasharray={vis.strokeDash}
        />
        {zone.label && (
          <text
            x={cx}
            y={cy - (innerR + outerR) / 2 + 3}
            textAnchor="middle"
            className="diag-zone-label"
            fill={vis.textColor}
          >
            {zone.label}
          </text>
        )}
      </g>
    );
  }

  if (zone.type === 'cone') {
    const cx = sx(zone.cx);
    const cy = sy(zone.cy);
    const r = sr(zone.r);
    const midAngle = (zone.startAngleDeg + zone.endAngleDeg) / 2;
    const labelPt = polarToCartesian(cx, cy, r * 0.62, midAngle);
    return (
      <g key={zone.id}>
        <path
          d={describeSector(cx, cy, r, zone.startAngleDeg, zone.endAngleDeg)}
          fill={vis.fill}
          stroke={vis.stroke}
          strokeWidth={1.4}
          strokeDasharray={vis.strokeDash}
        />
        {zone.label && (
          <text
            x={labelPt.x}
            y={labelPt.y + 3}
            textAnchor="middle"
            className="diag-zone-label"
            fill={vis.textColor}
          >
            {zone.label}
          </text>
        )}
      </g>
    );
  }

  const x = sx(zone.x);
  const y = sy(zone.y);
  const w = (zone.width / 100) * MAP_W;
  const h = (zone.height / 100) * MAP_H;
  const cx = x + w / 2;
  const cy = y + h / 2;
  const transform = zone.rotationDeg ? `rotate(${zone.rotationDeg} ${cx} ${cy})` : undefined;

  return (
    <g key={zone.id} transform={transform}>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={3}
        fill={vis.fill}
        stroke={vis.stroke}
        strokeWidth={1.4}
        strokeDasharray={vis.strokeDash}
      />
      {zone.label && (
        <text x={cx} y={cy + 3} textAnchor="middle" className="diag-zone-label" fill={vis.textColor}>
          {zone.label}
        </text>
      )}
    </g>
  );
}

function renderArrow(arrow: DiagramArrow, prefix: string) {
  const x1 = sx(arrow.fromX);
  const y1 = sy(arrow.fromY);
  const x2 = sx(arrow.toX);
  const y2 = sy(arrow.toY);

  let stroke = '#38bdf8';
  let markerEnd = `url(#${prefix}-arrow-cyan)`;
  let dash = arrow.dashed ? '4 3' : undefined;

  if (arrow.style === 'knockback') {
    stroke = '#fbbf24';
    markerEnd = `url(#${prefix}-arrow-amber)`;
  } else if (arrow.style === 'pull') {
    stroke = '#c084fc';
    markerEnd = `url(#${prefix}-arrow-purple)`;
    dash = '3 2';
  } else if (arrow.style === 'tether') {
    stroke = '#fb7185';
    markerEnd = '';
    dash = '5 3';
  } else if (arrow.style === 'tether-safe') {
    stroke = '#34d399';
    markerEnd = '';
    dash = '4 3';
  } else if (arrow.style === 'look-away' || arrow.style === 'look-at') {
    stroke = '#c084fc';
    markerEnd = `url(#${prefix}-arrow-purple)`;
  }

  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;

  return (
    <g key={arrow.id}>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={stroke}
        strokeWidth={arrow.style === 'tether' ? 2.1 : 1.8}
        strokeDasharray={dash}
        markerEnd={markerEnd || undefined}
        strokeLinecap="round"
      />
      {arrow.label && (
        <g transform={`translate(${mx}, ${my - 6})`}>
          <rect x={-22} y={-7} width={44} height={12} rx={3} fill="rgba(15, 23, 42, 0.9)" />
          <text x={0} y={2} textAnchor="middle" className="diag-micro-label" fill={stroke}>
            {arrow.label}
          </text>
        </g>
      )}
    </g>
  );
}

function renderMarker(marker: DiagramMarker) {
  const x = sx(marker.x);
  const y = sy(marker.y);

  switch (marker.type) {
    case 'stack':
      return (
        <g key={marker.id} transform={`translate(${x}, ${y})`}>
          <circle r={13} fill="none" stroke="#fbbf24" strokeWidth={1.6} strokeDasharray="3 2" />
          <path d="M0 -18 L-3 -12 L3 -12 Z" fill="#fbbf24" />
          <path d="M0 18 L-3 12 L3 12 Z" fill="#fbbf24" />
          <path d="M-18 0 L-12 -3 L-12 3 Z" fill="#fbbf24" />
          <path d="M18 0 L12 -3 L12 3 Z" fill="#fbbf24" />
          {marker.label && (
            <text y={26} textAnchor="middle" className="diag-micro-label" fill="#fde68a">
              {marker.label}
            </text>
          )}
        </g>
      );
    case 'gaze':
      return (
        <g key={marker.id} transform={`translate(${x}, ${y - 16})`}>
          <path
            d="M-11 0 Q0 -8 11 0 Q0 8 -11 0 Z"
            fill="#3b0764"
            stroke="#c084fc"
            strokeWidth={1.5}
          />
          <circle r={3.2} fill="#f43f5e" />
          <circle r={1.2} fill="#ffffff" />
          {marker.label && (
            <text y={-10} textAnchor="middle" className="diag-micro-label" fill="#e9d5ff">
              {marker.label}
            </text>
          )}
        </g>
      );
    case 'tankbuster':
      return (
        <g key={marker.id} transform={`translate(${x}, ${y})`}>
          <circle r={12} fill="none" stroke="#f43f5e" strokeWidth={1.8} strokeDasharray="4 2" />
          <circle r={16} fill="none" stroke="#fb7185" strokeWidth={1} opacity={0.75} />
          {marker.label && (
            <text y={-19} textAnchor="middle" className="diag-micro-label" fill="#fecdd3">
              {marker.label}
            </text>
          )}
        </g>
      );
    case 'knockback':
      return (
        <g key={marker.id} transform={`translate(${x}, ${y})`}>
          <circle r={12} fill="none" stroke="#38bdf8" strokeWidth={1.4} strokeDasharray="3 3" />
          <circle r={19} fill="none" stroke="#38bdf8" strokeWidth={1} opacity={0.6} />
          {marker.label && (
            <text y={-22} textAnchor="middle" className="diag-micro-label" fill="#bae6fd">
              {marker.label}
            </text>
          )}
        </g>
      );
    case 'fruit':
      return (
        <g key={marker.id} transform={`translate(${x}, ${y})`}>
          <circle r={6.5} fill="#10b981" stroke="#d1fae5" strokeWidth={1.4} />
          <path d="M-2 -6 Q0 -10 3 -7" fill="none" stroke="#a7f3d0" strokeWidth={1.3} />
          {marker.label && (
            <text y={14} textAnchor="middle" className="diag-micro-label" fill="#a7f3d0">
              {marker.label}
            </text>
          )}
        </g>
      );
    case 'ice-wall':
      return (
        <g key={marker.id} transform={`translate(${x}, ${y})`}>
          <polygon
            points="0,-10 9,-4 7,9 -7,9 -9,-4"
            fill="#0284c7"
            fillOpacity={0.85}
            stroke="#bae6fd"
            strokeWidth={1.5}
          />
          {marker.label && (
            <text y={17} textAnchor="middle" className="diag-micro-label" fill="#bae6fd">
              {marker.label}
            </text>
          )}
        </g>
      );
    case 'gaol':
      return (
        <g key={marker.id} transform={`translate(${x}, ${y})`}>
          <polygon
            points="0,-9 8,-4 8,5 0,9 -8,5 -8,-4"
            fill="#78716c"
            stroke="#fde047"
            strokeWidth={1.5}
          />
          {marker.label && (
            <text y={17} textAnchor="middle" className="diag-micro-label" fill="#fef08a">
              {marker.label}
            </text>
          )}
        </g>
      );
    case 'puddle':
      return (
        <g key={marker.id} transform={`translate(${x}, ${y})`}>
          <circle r={11} fill="rgba(56, 189, 248, 0.3)" stroke="#38bdf8" strokeWidth={1.4} />
          <circle r={6} fill="none" stroke="#bae6fd" strokeWidth={0.9} opacity={0.8} />
          {marker.label && (
            <text y={18} textAnchor="middle" className="diag-micro-label" fill="#bae6fd">
              {marker.label}
            </text>
          )}
        </g>
      );
    case 'doom':
      return (
        <g key={marker.id} transform={`translate(${x}, ${y - 14})`}>
          <rect x={-18} y={-7} width={36} height={13} rx={3} fill="#7f1d1d" stroke="#fca5a5" strokeWidth={1} />
          <text y={2.5} textAnchor="middle" className="diag-micro-label" fill="#fecaca">
            {marker.label ?? 'DOOM'}
          </text>
        </g>
      );
    case 'flare':
      return (
        <g key={marker.id} transform={`translate(${x}, ${y})`}>
          <circle r={13} fill="rgba(249,115,22,0.22)" stroke="#fb923c" strokeWidth={1.6} strokeDasharray="3 2" />
          {marker.label && (
            <text y={-16} textAnchor="middle" className="diag-micro-label" fill="#fed7aa">
              {marker.label}
            </text>
          )}
        </g>
      );
    default:
      return (
        <g key={marker.id} transform={`translate(${x}, ${y})`}>
          <circle r={11} fill="none" stroke="#fda4af" strokeWidth={1.4} strokeDasharray="3 2" />
          {marker.label && (
            <text y={17} textAnchor="middle" className="diag-micro-label" fill="#ffe4e6">
              {marker.label}
            </text>
          )}
        </g>
      );
  }
}

function isPlayerRoleKind(kind: DiagramEntity['kind']): kind is 'tank' | 'healer' | 'dps' {
  return kind === 'tank' || kind === 'healer' || kind === 'dps';
}

function getRoleFocusRingColor(role: 'tank' | 'healer' | 'dps'): string {
  if (role === 'tank') return '#60a5fa';
  if (role === 'healer') return '#4ade80';
  return '#f87171';
}

function renderEntity(
  entity: DiagramEntity,
  reducedMotion: boolean,
  roleFocus: RoleFilter,
) {
  const x = sx(entity.x);
  const y = sy(entity.y);
  const transitionStyle: React.CSSProperties = reducedMotion
    ? {}
    : { transition: 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease' };

  const highlightStroke =
    entity.highlight === 'safe'
      ? '#34d399'
      : entity.highlight === 'danger'
        ? '#f43f5e'
        : entity.highlight === 'stack'
          ? '#fbbf24'
          : entity.highlight === 'gaze'
            ? '#c084fc'
            : entity.highlight === 'tether'
              ? '#fb7185'
              : undefined;

  if (entity.kind === 'boss') {
    const r = entity.radius ? sr(entity.radius) : 13;
    return (
      <g
        key={entity.id}
        style={{ ...transitionStyle, transform: `translate(${x}px, ${y}px)` }}
        opacity={entity.opacity ?? 1}
      >
        {highlightStroke && (
          <circle r={r + 4} fill="none" stroke={highlightStroke} strokeWidth={1.8} strokeDasharray="3 2" />
        )}
        <circle r={r} fill="#1e293b" stroke="#d4a853" strokeWidth={2.2} />
        {typeof entity.facingDeg === 'number' && (
          <g transform={`rotate(${entity.facingDeg})`}>
            <polygon points={`0,${-r - 6} -4,${-r + 1} 4,${-r + 1}`} fill="#d4a853" />
          </g>
        )}
        <text y={3.2} textAnchor="middle" className="diag-boss-label" fill="#f8fafc">
          {entity.label}
        </text>
        {entity.badge && (
          <g transform={`translate(0, ${r + 10})`}>
            <rect x={-22} y={-6} width={44} height={11} rx={3} fill="#0f172a" stroke="#d4a853" strokeWidth={0.8} />
            <text y={2} textAnchor="middle" className="diag-micro-label" fill="#fde68a">
              {entity.badge}
            </text>
          </g>
        )}
      </g>
    );
  }

  // Standardized Player Role Selection Emphasis (docs/ux-guidelines.md)
  const playerRole: 'tank' | 'healer' | 'dps' | null = isPlayerRoleKind(entity.kind)
    ? entity.kind
    : null;
  const isRoleSelected = playerRole !== null && roleFocus !== 'all' && playerRole === roleFocus;
  const isRoleAttenuated = playerRole !== null && roleFocus !== 'all' && playerRole !== roleFocus;

  const baseOpacity = entity.opacity ?? 1;
  const effectiveOpacity = isRoleAttenuated ? baseOpacity * 0.36 : baseOpacity;
  const tokenScale = isRoleSelected ? 1.14 : 1;

  let shapeNode: React.ReactNode;

  if (entity.kind === 'tank') {
    // Required Standard: Tank = Blue Shield (T1, T2, ...)
    shapeNode = (
      <path
        d="M0,-10.5 L9,-7 L8,2.2 C7.2,7.2 3.5,10 0,11.4 C-3.5,10 -7.2,7.2 -8,2.2 L-9,-7 Z"
        fill="#1d4ed8"
        stroke={isRoleSelected ? '#ffffff' : '#93c5fd'}
        strokeWidth={isRoleSelected ? 1.9 : 1.5}
        strokeLinejoin="round"
      />
    );
  } else if (entity.kind === 'healer') {
    // Required Standard: Healer = Green Circle (H1, H2, ...)
    shapeNode = (
      <circle
        r={9.5}
        fill="#15803d"
        stroke={isRoleSelected ? '#ffffff' : '#86efac'}
        strokeWidth={isRoleSelected ? 1.9 : 1.5}
      />
    );
  } else if (entity.kind === 'dps') {
    // Required Standard: DPS = Red Diamond (D1, D2, ...)
    shapeNode = (
      <polygon
        points="0,-10.8 10.8,0 0,10.8 -10.8,0"
        fill="#b91c1c"
        stroke={isRoleSelected ? '#ffffff' : '#fca5a5'}
        strokeWidth={isRoleSelected ? 1.9 : 1.5}
        strokeLinejoin="round"
      />
    );
  } else if (entity.kind === 'alliance') {
    shapeNode = (
      <polygon
        points="-9,-5 0,-10 9,-5 9,5 0,10 -9,5"
        fill="#0f766e"
        stroke="#5eead4"
        strokeWidth={1.5}
      />
    );
  } else if (entity.kind === 'add') {
    shapeNode = (
      <polygon
        points="0,-10 9,6 -9,6"
        fill="#7c2d12"
        stroke="#fdba74"
        strokeWidth={1.5}
      />
    );
  } else if (entity.kind === 'object') {
    shapeNode = (
      <rect
        x={-11}
        y={-7}
        width={22}
        height={14}
        rx={5}
        fill="#1e3a5f"
        stroke="#7dd3fc"
        strokeWidth={1.4}
      />
    );
  } else {
    shapeNode = (
      <circle r={9.5} fill="#0e7490" stroke="#67e8f9" strokeWidth={1.6} />
    );
  }

  return (
    <g
      key={entity.id}
      data-role-kind={entity.kind}
      data-role-selected={isRoleSelected ? 'true' : 'false'}
      data-role-attenuated={isRoleAttenuated ? 'true' : 'false'}
      style={{
        ...transitionStyle,
        transform: `translate(${x}px, ${y}px) scale(${tokenScale})`,
      }}
      opacity={effectiveOpacity}
    >
      {/* Selected role glow halo */}
      {isRoleSelected && playerRole !== null && (
        <circle
          r={14.5}
          fill={getRoleFocusRingColor(playerRole)}
          fillOpacity={0.22}
          stroke={getRoleFocusRingColor(playerRole)}
          strokeWidth={1.8}
        />
      )}

      {/* Mechanic status ring */}
      {highlightStroke && !isRoleAttenuated && (
        <circle r={12.5} fill="none" stroke={highlightStroke} strokeWidth={1.6} />
      )}

      {shapeNode}
      <text y={3} textAnchor="middle" className="diag-token-label" fill="#ffffff">
        {entity.label}
      </text>
      {entity.badge && (
        <g transform="translate(0, -16)">
          <rect x={-19} y={-6} width={38} height={10.5} rx={2.5} fill="#0f172a" stroke="#64748b" strokeWidth={0.8} />
          <text y={1.8} textAnchor="middle" className="diag-micro-label" fill="#f8fafc">
            {entity.badge}
          </text>
        </g>
      )}
    </g>
  );
}

export const ArenaSceneSvg: React.FC<ArenaSceneSvgProps> = ({
  arena,
  step,
  altText,
  reducedMotion = false,
  roleFocus = 'all',
}) => {
  const rawId = useId();
  const prefix = rawId.replace(/:/g, '');

  const aw = ((arena.width ?? 86) / 100) * MAP_W;
  const ah = ((arena.height ?? 86) / 100) * MAP_H;
  const ax = PAD_X + (MAP_W - aw) / 2;
  const ay = PAD_Y + (MAP_H - ah) / 2;
  const cx = PAD_X + MAP_W / 2;
  const cy = PAD_Y + MAP_H / 2;
  const radius = Math.min(aw, ah) / 2;

  const wallStroke = arena.deathWall ? '#f43f5e' : 'var(--diag-arena-border)';

  const renderArenaFloor = () => {
    if (arena.shape === 'circle') {
      return (
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill="var(--diag-arena-bg)"
          stroke={wallStroke}
          strokeWidth={arena.deathWall ? 2.4 : 1.6}
        />
      );
    }
    if (arena.shape === 'octagon') {
      const pts: string[] = [];
      for (let i = 0; i < 8; i++) {
        const ang = ((i * 45 + 22.5) * Math.PI) / 180;
        pts.push(`${cx + radius * Math.cos(ang)},${cy + radius * Math.sin(ang)}`);
      }
      return (
        <polygon
          points={pts.join(' ')}
          fill="var(--diag-arena-bg)"
          stroke={wallStroke}
          strokeWidth={arena.deathWall ? 2.4 : 1.6}
        />
      );
    }
    return (
      <rect
        x={ax}
        y={ay}
        width={aw}
        height={ah}
        rx={arena.shape === 'rectangle' ? 4 : 6}
        fill="var(--diag-arena-bg)"
        stroke={wallStroke}
        strokeWidth={arena.deathWall ? 2.4 : 1.6}
      />
    );
  };

  // Render attenuated player tokens underneath highlighted role tokens so selected role always stays on top
  const sortedEntities = [...step.entities].sort((a, b) => {
    if (roleFocus === 'all') return 0;
    const aSel = a.kind === roleFocus ? 1 : 0;
    const bSel = b.kind === roleFocus ? 1 : 0;
    return aSel - bSel;
  });

  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      className="arena-svg"
      role="img"
      aria-label={altText}
    >
      <defs>
        <pattern
          id={`${prefix}-danger`}
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <rect width="8" height="8" fill="rgba(244, 63, 94, 0.24)" />
          <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(251, 113, 133, 0.45)" strokeWidth="2.4" />
        </pattern>
        <pattern id={`${prefix}-safe`} width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="rgba(16, 185, 129, 0.16)" />
          <circle cx="4" cy="4" r="1" fill="rgba(52, 211, 153, 0.45)" />
        </pattern>
        <marker id={`${prefix}-arrow-cyan`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
        </marker>
        <marker id={`${prefix}-arrow-amber`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24" />
        </marker>
        <marker id={`${prefix}-arrow-purple`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#c084fc" />
        </marker>
      </defs>

      {renderArenaFloor()}

      <line
        x1={cx - radius * 0.85}
        y1={cy}
        x2={cx + radius * 0.85}
        y2={cy}
        stroke="var(--diag-grid-line)"
        strokeWidth={0.75}
        strokeDasharray="2 3"
      />
      <line
        x1={cx}
        y1={cy - radius * 0.85}
        x2={cx}
        y2={cy + radius * 0.85}
        stroke="var(--diag-grid-line)"
        strokeWidth={0.75}
        strokeDasharray="2 3"
      />

      {arena.grid && (
        <g stroke="var(--diag-grid-line)" strokeWidth={1}>
          {Array.from({ length: arena.grid.cols - 1 }, (_, i) => {
            const gx = ax + ((i + 1) * aw) / arena.grid!.cols;
            return <line key={`vc-${i}`} x1={gx} y1={ay} x2={gx} y2={ay + ah} />;
          })}
          {Array.from({ length: arena.grid.rows - 1 }, (_, i) => {
            const gy = ay + ((i + 1) * ah) / arena.grid!.rows;
            return <line key={`hr-${i}`} x1={ax} y1={gy} x2={ax + aw} y2={gy} />;
          })}
        </g>
      )}

      {arena.showCardinals && (
        <g className="diag-cardinal-label">
          <text x={cx} y={10} textAnchor="middle">N</text>
          <text x={cx} y={VB_H - 3} textAnchor="middle">S</text>
          <text x={PAD_X - 10} y={cy + 3} textAnchor="middle">W</text>
          <text x={PAD_X + MAP_W + 10} y={cy + 3} textAnchor="middle">E</text>
        </g>
      )}

      {arena.deathWall && (
        <text x={VB_W - 6} y={11} textAnchor="end" className="diag-micro-label" fill="#fb7185">
          EDGE LETHAL
        </text>
      )}

      {arena.waymarks?.map((wm) => {
        const wx = sx(wm.x);
        const wy = sy(wm.y);
        const wmColor =
          wm.color === 'red'
            ? '#f87171'
            : wm.color === 'yellow'
              ? '#facc15'
              : wm.color === 'blue'
                ? '#60a5fa'
                : '#c084fc';
        return (
          <g key={wm.label} transform={`translate(${wx}, ${wy})`} opacity={0.8}>
            <circle r={7.5} fill="none" stroke={wmColor} strokeWidth={1} strokeDasharray="2 2" />
            <text y={2.5} textAnchor="middle" className="diag-micro-label" fill={wmColor}>
              {wm.label}
            </text>
          </g>
        );
      })}

      {step.zones?.map((z) => renderZone(z, prefix))}
      {step.arrows?.map((a) => renderArrow(a, prefix))}
      {step.markers?.map((m) => renderMarker(m))}
      {sortedEntities.map((e) => renderEntity(e, reducedMotion, roleFocus))}
    </svg>
  );
};
