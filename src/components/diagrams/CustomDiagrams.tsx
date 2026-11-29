import React from 'react';
import type { RoleFilter } from '../../types/domain';

interface CustomDiagramRenderProps {
  stepIndex: number;
  config?: Record<string, string | number | boolean>;
  altText: string;
  roleFocus: RoleFilter;
}

export interface CustomDiagramSpec {
  stepLabels: string[];
  legend: string[];
  render: (props: CustomDiagramRenderProps) => React.ReactNode;
}

function renderStandardToken(
  role: 'tank' | 'healer' | 'dps',
  label: string,
  cx: number,
  cy: number,
  roleFocus: RoleFilter,
  accentStroke?: string,
) {
  const isSelected = roleFocus !== 'all' && roleFocus === role;
  const isAttenuated = roleFocus !== 'all' && roleFocus !== role;
  const opacity = isAttenuated ? 0.36 : 1;
  const scale = isSelected ? 1.15 : 1;
  const haloColor =
    role === 'tank' ? '#60a5fa' : role === 'healer' ? '#4ade80' : '#f87171';

  return (
    <g
      key={`${role}-${label}`}
      data-role-kind={role}
      data-role-selected={isSelected ? 'true' : 'false'}
      style={{
        transition: 'transform 450ms ease, opacity 240ms ease',
        transform: `translate(${cx}px, ${cy}px) scale(${scale})`,
      }}
      opacity={opacity}
    >
      {isSelected && (
        <circle r={13.5} fill={haloColor} fillOpacity={0.22} stroke={haloColor} strokeWidth={1.8} />
      )}
      {role === 'tank' ? (
        <path
          d="M0,-9.5 L8,-6.2 L7.2,2 C6.4,6.5 3.2,9 0,10.2 C-3.2,9 -6.4,6.5 -7.2,2 L-8,-6.2 Z"
          fill="#1d4ed8"
          stroke={isSelected ? '#ffffff' : accentStroke ?? '#93c5fd'}
          strokeWidth={isSelected ? 1.8 : 1.4}
          strokeLinejoin="round"
        />
      ) : role === 'healer' ? (
        <circle
          r={8.5}
          fill="#15803d"
          stroke={isSelected ? '#ffffff' : '#86efac'}
          strokeWidth={isSelected ? 1.8 : 1.4}
        />
      ) : (
        <polygon
          points="0,-9.5 9.5,0 0,9.5 -9.5,0"
          fill="#b91c1c"
          stroke={isSelected ? '#ffffff' : '#fca5a5'}
          strokeWidth={isSelected ? 1.8 : 1.4}
          strokeLinejoin="round"
        />
      )}
      <text y={3} textAnchor="middle" className="diag-token-label" fill="#fff">
        {label}
      </text>
    </g>
  );
}

/**
 * Custom Escape Hatch #1: P1S Intemperance (3x3 Elemental Crystal Grid)
 * Uses standardized Blue Shield (T1/T2), Green Circle (H1/H2), Red Diamond (D1/D2)
 * tokens with role-selection highlighting and strategy-aware movement.
 */
const P1S_INTEMPERANCE_SPEC: CustomDiagramSpec = {
  stepLabels: [
    'Wave 1 (Bottom crystal): Take outer tile matching opposite element',
    'Wave 2 (Middle crystal): Center purple explodes — Flex or absorb in middle',
    'Wave 3 (Top crystal): Return to outer tile for final element swap',
  ],
  legend: [
    'Red cube: Hot (absorb with Cold debuff)',
    'Blue cube: Cold (absorb with Hot debuff)',
    'Purple cube: Explodes on outer tiles (dodge in center / flex)',
  ],
  render: ({ stepIndex, config, altText, roleFocus }) => {
    const isBraindead = config?.strategy === 'braindead';
    const gridCrystals: Array<Array<['R' | 'B' | 'P', 'R' | 'B' | 'P', 'R' | 'B' | 'P']>> = [
      [['R', 'P', 'B'], ['B', 'R', 'B'], ['R', 'P', 'B']],
      [['R', 'P', 'B'], ['B', 'B', 'R'], ['R', 'P', 'B']],
      [['R', 'P', 'B'], ['B', 'R', 'B'], ['R', 'P', 'B']],
    ];

    const tileSize = 44;
    const startX = 54;
    const startY = 24;

    const crystalColor = (c: 'R' | 'B' | 'P') =>
      c === 'R' ? '#ef4444' : c === 'B' ? '#38bdf8' : '#a855f7';

    const t1Pos =
      stepIndex === 1
        ? { cx: startX + tileSize * 1.5, cy: startY + tileSize * 1.5 }
        : { cx: startX + tileSize * 1.5, cy: startY + tileSize * 0.5 };

    const t2Pos =
      stepIndex === 0
        ? { cx: startX + tileSize * 1.5, cy: startY + tileSize * 2.5 }
        : stepIndex === 1
          ? isBraindead
            ? { cx: startX + tileSize * 1.5, cy: startY + tileSize * 2.5 }
            : { cx: startX + tileSize * 1.5, cy: startY + tileSize * 0.5 }
          : { cx: startX + tileSize * 1.5, cy: startY + tileSize * 2.5 };

    const h1Pos =
      stepIndex === 1
        ? { cx: startX + tileSize * 1.28, cy: startY + tileSize * 1.5 }
        : { cx: startX + tileSize * 0.5, cy: startY + tileSize * 1.5 };

    const h2Pos =
      stepIndex === 1
        ? { cx: startX + tileSize * 1.72, cy: startY + tileSize * 1.5 }
        : { cx: startX + tileSize * 2.5, cy: startY + tileSize * 1.5 };

    const d2Pos =
      stepIndex === 0
        ? { cx: startX + tileSize * 2.5, cy: startY + tileSize * 2.5 }
        : stepIndex === 1
          ? isBraindead
            ? { cx: startX + tileSize * 1.5, cy: startY + tileSize * 1.72 }
            : { cx: startX + tileSize * 1.5, cy: startY + tileSize * 2.5 }
          : { cx: startX + tileSize * 2.5, cy: startY + tileSize * 2.5 };

    return (
      <svg viewBox="0 0 240 184" className="arena-svg" role="img" aria-label={altText}>
        <text x="232" y="13" textAnchor="end" className="diag-micro-label" fill="#cbd5e1">
          {isBraindead
            ? 'BRAINDEAD · NO FLEX (1 DD)'
            : 'TANK / SE-DPS FLEX (0 DD)'}
        </text>

        {gridCrystals.map((row, rIdx) =>
          row.map((stack, cIdx) => {
            const x = startX + cIdx * tileSize;
            const y = startY + rIdx * tileSize;
            const activeCrystal = stack[stepIndex];
            const isCenter = rIdx === 1 && cIdx === 1;
            const isActivePurple = activeCrystal === 'P';

            return (
              <g key={`${rIdx}-${cIdx}`}>
                <rect
                  x={x + 1.5}
                  y={y + 1.5}
                  width={tileSize - 3}
                  height={tileSize - 3}
                  rx={4}
                  fill={
                    isActivePurple
                      ? 'rgba(168, 85, 247, 0.25)'
                      : activeCrystal === 'R'
                        ? 'rgba(239, 68, 68, 0.14)'
                        : 'rgba(56, 189, 248, 0.14)'
                  }
                  stroke={isCenter ? '#d4a853' : isActivePurple ? '#c084fc' : '#475569'}
                  strokeWidth={isCenter ? 1.6 : 1.1}
                />
                {[2, 1, 0].map((cubeLevel, visualIdx) => {
                  const isCurrent = cubeLevel === stepIndex;
                  const c = stack[cubeLevel];
                  return (
                    <rect
                      key={cubeLevel}
                      x={x + 6}
                      y={y + 6 + visualIdx * 10}
                      width={isCurrent ? 12 : 9}
                      height={7}
                      rx={1.5}
                      fill={crystalColor(c)}
                      opacity={isCurrent ? 1 : 0.35}
                      stroke={isCurrent ? '#ffffff' : 'none'}
                      strokeWidth={isCurrent ? 1 : 0}
                    />
                  );
                })}
                <text
                  x={x + tileSize - 8}
                  y={y + 13}
                  textAnchor="end"
                  className="diag-micro-label"
                  fill={crystalColor(activeCrystal)}
                >
                  {activeCrystal === 'R' ? 'HOT' : activeCrystal === 'B' ? 'COLD' : 'PURP'}
                </text>
              </g>
            );
          }),
        )}

        {stepIndex === 1 && !isBraindead && (
          <g>
            <line
              x1={startX + tileSize * 1.5}
              y1={startY + tileSize * 2.3}
              x2={startX + tileSize * 1.5}
              y2={startY + tileSize * 0.72}
              stroke="#38bdf8"
              strokeWidth={1.8}
              strokeDasharray="4 2"
            />
            <line
              x1={startX + tileSize * 2.4}
              y1={startY + tileSize * 2.5}
              x2={startX + tileSize * 1.75}
              y2={startY + tileSize * 2.5}
              stroke="#fca5a5"
              strokeWidth={1.8}
              strokeDasharray="4 2"
            />
          </g>
        )}

        {/* Standardized Role Tokens (Shield T1/T2, Circle H1/H2, Diamond D2) */}
        {renderStandardToken('healer', 'H1', h1Pos.cx, h1Pos.cy, roleFocus)}
        {renderStandardToken('healer', 'H2', h2Pos.cx, h2Pos.cy, roleFocus)}
        {renderStandardToken('tank', 'T1', t1Pos.cx, t1Pos.cy, roleFocus)}
        {renderStandardToken('tank', 'T2', t2Pos.cx, t2Pos.cy, roleFocus, '#fde047')}
        {renderStandardToken('dps', 'D2', d2Pos.cx, d2Pos.cy, roleFocus)}

        <g transform="translate(198, 42)">
          <text x="14" y="-8" textAnchor="middle" className="diag-micro-label" fill="#cbd5e1">WAVE</text>
          {[2, 1, 0].map((lvl, idx) => (
            <g key={lvl} transform={`translate(0, ${idx * 32})`}>
              <rect
                x={0}
                y={0}
                width={28}
                height={22}
                rx={4}
                fill={stepIndex === lvl ? 'rgba(56, 189, 248, 0.25)' : 'rgba(30, 41, 59, 0.8)'}
                stroke={stepIndex === lvl ? '#38bdf8' : '#475569'}
                strokeWidth={stepIndex === lvl ? 1.5 : 1}
              />
              <text x={14} y={14} textAnchor="middle" className="diag-micro-label" fill="#f8fafc">
                {lvl === 0 ? '1st' : lvl === 1 ? '2nd' : '3rd'}
              </text>
            </g>
          ))}
        </g>

        <text x="120" y="176" textAnchor="middle" className="diag-micro-label" fill="#94a3b8">
          N (Top) · S (Bottom) · Resolves Bottom → Mid → Top
        </text>
      </svg>
    );
  },
};

/**
 * Custom Escape Hatch #2: UWU — Ultimate Predation Trio
 * Shows representative standardized role cluster (T1, H1, D1) dodging Garuda, Ifrit, Titan & Ultima.
 */
const UWU_PREDATION_SPEC: CustomDiagramSpec = {
  stepLabels: [
    '1. Identify spawns: Locate Garuda intercardinal, Ifrit dash lane, and Ultima',
    '2. First safe spot: Stand at the open intercardinal outside Garuda’s Wicked Wheel',
    '3. Second dodge: Step inward after Wicked Wheel resolves & bait Feather Rain',
  ],
  legend: [
    'Orange lane: Ifrit Crimson Cyclone',
    'Teal circle: Garuda Woken Wicked Wheel',
    'Amber cone: Titan Landslide',
    'Green zone: Safe intercardinal path',
  ],
  render: ({ stepIndex, altText, roleFocus }) => {
    const cx = 120;
    const cy = 92;
    const r = 74;

    const basePos =
      stepIndex === 0
        ? { x: cx, y: cy }
        : stepIndex === 1
          ? { x: 160, y: 130 }
          : { x: 136, y: 112 };

    return (
      <svg viewBox="0 0 240 184" className="arena-svg" role="img" aria-label={altText}>
        <circle cx={cx} cy={cy} r={r} fill="var(--diag-arena-bg)" stroke="#f43f5e" strokeWidth={2.2} />
        <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke="var(--diag-grid-line)" strokeDasharray="2 3" />
        <line x1={cx} y1={cy - r} x2={cx} y2={cy + r} stroke="var(--diag-grid-line)" strokeDasharray="2 3" />

        <g className="diag-cardinal-label">
          <text x={cx} y={12} textAnchor="middle">N</text>
          <text x={cx} y={180} textAnchor="middle">S</text>
          <text x={35} y={cy + 3} textAnchor="middle">W</text>
          <text x={205} y={cy + 3} textAnchor="middle">E</text>
        </g>

        <rect
          x={74}
          y={22}
          width={30}
          height={140}
          rx={3}
          fill="rgba(249, 115, 22, 0.22)"
          stroke="#fb923c"
          strokeWidth={1.3}
          opacity={stepIndex <= 1 ? 0.95 : 0.25}
        />

        <polygon
          points="56,92 178,48 188,82"
          fill="rgba(234, 179, 8, 0.2)"
          stroke="#facc15"
          strokeWidth={1.2}
          opacity={stepIndex <= 1 ? 0.95 : 0.25}
        />

        {stepIndex <= 1 ? (
          <circle
            cx={94}
            cy={66}
            r={34}
            fill="rgba(244, 63, 94, 0.24)"
            stroke="#fb7185"
            strokeWidth={1.4}
          />
        ) : (
          <circle
            cx={94}
            cy={66}
            r={34}
            fill="rgba(16, 185, 129, 0.16)"
            stroke="#34d399"
            strokeWidth={1.4}
            strokeDasharray="4 2"
          />
        )}

        <circle
          cx={152}
          cy={58}
          r={24}
          fill="rgba(168, 85, 247, 0.22)"
          stroke="#c084fc"
          strokeWidth={1.3}
          opacity={stepIndex <= 1 ? 0.9 : 0.35}
        />

        <circle
          cx={stepIndex === 2 ? 136 : 160}
          cy={stepIndex === 2 ? 112 : 130}
          r={19}
          fill="rgba(16, 185, 129, 0.22)"
          stroke="#34d399"
          strokeWidth={1.6}
          strokeDasharray="4 2"
        />
        <text
          x={stepIndex === 2 ? 136 : 160}
          y={stepIndex === 2 ? 138 : 156}
          textAnchor="middle"
          className="diag-micro-label"
          fill="#6ee7b7"
        >
          {stepIndex === 2 ? 'STEP IN + BAIT' : 'SAFE CORNER'}
        </text>

        <g transform="translate(94, 66)">
          <circle r={11} fill="#064e3b" stroke="#34d399" strokeWidth={1.6} />
          <text y={3} textAnchor="middle" className="diag-micro-label" fill="#fff">GAR</text>
        </g>
        <g transform="translate(89, 28)">
          <circle r={11} fill="#7c2d12" stroke="#fb923c" strokeWidth={1.6} />
          <text y={3} textAnchor="middle" className="diag-micro-label" fill="#fff">IFR</text>
        </g>
        <g transform="translate(56, 92)">
          <circle r={11} fill="#713f12" stroke="#facc15" strokeWidth={1.6} />
          <text y={3} textAnchor="middle" className="diag-micro-label" fill="#fff">TIT</text>
        </g>
        <g transform="translate(152, 58)">
          <circle r={12} fill="#1e1b4b" stroke="#c084fc" strokeWidth={1.8} />
          <text y={3} textAnchor="middle" className="diag-micro-label" fill="#fff">ULT</text>
        </g>

        {stepIndex === 0 && (
          <line x1={cx} y1={cy} x2={154} y2={124} stroke="#38bdf8" strokeWidth={2} strokeDasharray="4 2" />
        )}
        {stepIndex === 1 && (
          <line x1={160} y1={130} x2={140} y2={115} stroke="#34d399" strokeWidth={1.8} strokeDasharray="3 2" />
        )}

        {/* Representative standardized role group moving together */}
        {renderStandardToken('tank', 'T1', basePos.x - 9, basePos.y - 4, roleFocus)}
        {renderStandardToken('healer', 'H1', basePos.x + 9, basePos.y - 4, roleFocus)}
        {renderStandardToken('dps', 'D1', basePos.x, basePos.y + 8, roleFocus)}
      </svg>
    );
  },
};

export const CUSTOM_DIAGRAM_REGISTRY: Record<string, CustomDiagramSpec> = {
  'p1s-intemperance': P1S_INTEMPERANCE_SPEC,
  'uwu-ultima-predation': UWU_PREDATION_SPEC,
};
