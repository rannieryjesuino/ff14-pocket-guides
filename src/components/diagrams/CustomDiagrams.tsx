import React from 'react';

interface CustomDiagramRenderProps {
  stepIndex: number;
  config?: Record<string, string | number | boolean>;
  altText: string;
}

export interface CustomDiagramSpec {
  stepLabels: string[];
  legend: string[];
  render: (props: CustomDiagramRenderProps) => React.ReactNode;
}

/**
 * Custom Escape Hatch #1: P1S Intemperance (3x3 Elemental Crystal Grid)
 * Demonstrates complex stateful grid choreography + strategy-aware flex visualization
 * (Tank/DPS Flex vs Braindead/Damage Down).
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
    'Purple cube: Explodes on all tiles except center safe/flex',
  ],
  render: ({ stepIndex, config, altText }) => {
    const isBraindead = config?.strategy === 'braindead';
    // 3x3 tiles: (col 0..2, row 0..2)
    // Each cell has 3 stacked crystals [bottom, mid, top]: 'R' | 'B' | 'P'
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

    // Positions of key roles across the 3 steps
    const otPos =
      stepIndex === 0
        ? { cx: startX + tileSize * 1.5, cy: startY + tileSize * 2.5, note: 'S tile' }
        : stepIndex === 1
          ? isBraindead
            ? { cx: startX + tileSize * 1.5, cy: startY + tileSize * 2.5, note: 'DD soak' }
            : { cx: startX + tileSize * 1.5, cy: startY + tileSize * 0.5, note: 'FLEX N' }
          : { cx: startX + tileSize * 1.5, cy: startY + tileSize * 2.5, note: 'S tile' };

    const d2Pos =
      stepIndex === 0
        ? { cx: startX + tileSize * 2.5, cy: startY + tileSize * 2.5 }
        : stepIndex === 1
          ? isBraindead
            ? { cx: startX + tileSize * 1.5, cy: startY + tileSize * 1.5 }
            : { cx: startX + tileSize * 1.5, cy: startY + tileSize * 2.5 }
          : { cx: startX + tileSize * 2.5, cy: startY + tileSize * 2.5 };

    const mtPos =
      stepIndex === 1
        ? { cx: startX + tileSize * 1.5, cy: startY + tileSize * 1.5 }
        : { cx: startX + tileSize * 1.5, cy: startY + tileSize * 0.5 };

    return (
      <svg viewBox="0 0 240 184" className="arena-svg" role="img" aria-label={altText}>
        <text x="120" y="13" textAnchor="middle" className="diag-micro-label" fill="#94a3b8">
          {isBraindead
            ? 'STRATEGY: BRAINDEAD / DAMAGE DOWN (NO FLEX)'
            : 'STRATEGY: STANDARD TANK / SE-DPS FLEX (0 DAMAGE DOWN)'}
        </text>

        {/* 3x3 Grid */}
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
                {/* 3-cube tower indicator (top to bottom visually: index 2, 1, 0) */}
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
                {/* Current wave badge */}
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

        {/* Flex trajectory arrows on Wave 2 */}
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

        {/* Role tokens */}
        <g style={{ transition: 'transform 450ms ease', transform: `translate(${mtPos.cx}px, ${mtPos.cy}px)` }}>
          <rect x={-9} y={-8} width={18} height={16} rx={3} fill="#1d4ed8" stroke="#93c5fd" strokeWidth={1.4} />
          <text y={3} textAnchor="middle" className="diag-token-label" fill="#fff">MT</text>
        </g>

        <g style={{ transition: 'transform 450ms ease', transform: `translate(${otPos.cx}px, ${otPos.cy}px)` }}>
          <rect x={-9} y={-8} width={18} height={16} rx={3} fill="#2563eb" stroke="#fde047" strokeWidth={1.6} />
          <text y={3} textAnchor="middle" className="diag-token-label" fill="#fff">OT</text>
        </g>

        <g style={{ transition: 'transform 450ms ease', transform: `translate(${d2Pos.cx}px, ${d2Pos.cy}px)` }}>
          <polygon points="0,-9 9,0 0,9 -9,0" fill="#b91c1c" stroke="#fca5a5" strokeWidth={1.4} />
          <text y={3} textAnchor="middle" className="diag-token-label" fill="#fff">D2</text>
        </g>

        {/* Wave indicator bar on right */}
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
          N (Top) · S (Bottom) — Cubes resolve sequentially Bottom → Mid → Top
        </text>
      </svg>
    );
  },
};

/**
 * Custom Escape Hatch #2: UWU — Ultimate Predation Trio
 * Simultaneously depicts Ultima Weapon, Garuda (Woken Wicked Wheel + Mistral),
 * Ifrit (Crimson Cyclone dash lanes), and Titan (Landslide cones) with the 3-step safe dodge.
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
  render: ({ stepIndex, altText }) => {
    const cx = 120;
    const cy = 92;
    const r = 74;

    // Example canonical orientation: Garuda NE (150, 62), Ifrit E/S lane, Titan NW, Ultima SW -> Safe NW/SE? Let's make SE safe!
    // Garuda at NW (88, 62), Ultima at NE (152, 62), Ifrit at N-S West lane (92) & E-W North lane (64), Titan at W (52, 92) -> Safe corner = SE!
    const partyPos =
      stepIndex === 0
        ? { x: cx, y: cy }
        : stepIndex === 1
          ? { x: 162, y: 132 }
          : { x: 138, y: 112 };

    return (
      <svg viewBox="0 0 240 184" className="arena-svg" role="img" aria-label={altText}>
        {/* Circular Arena with Death Wall */}
        <circle cx={cx} cy={cy} r={r} fill="var(--diag-arena-bg)" stroke="#f43f5e" strokeWidth={2.2} />
        <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke="var(--diag-grid-line)" strokeDasharray="2 3" />
        <line x1={cx} y1={cy - r} x2={cx} y2={cy + r} stroke="var(--diag-grid-line)" strokeDasharray="2 3" />

        {/* Cardinals */}
        <g className="diag-cardinal-label">
          <text x={cx} y={12} textAnchor="middle">N</text>
          <text x={cx} y={180} textAnchor="middle">S</text>
          <text x={35} y={cy + 3} textAnchor="middle">W</text>
          <text x={205} y={cy + 3} textAnchor="middle">E</text>
        </g>

        {/* Ifrit Dash Lane (North-to-South through West/Center-West) */}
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

        {/* Titan Landslide Fan from West toward E/NE */}
        <polygon
          points="56,92 178,48 188,82"
          fill="rgba(234, 179, 8, 0.2)"
          stroke="#facc15"
          strokeWidth={1.2}
          opacity={stepIndex <= 1 ? 0.95 : 0.25}
        />

        {/* Garuda Woken Wicked Wheel (Step 0/1 inner danger; Step 2 outer donut!) */}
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

        {/* Ultima Weapon Cleave / Proximity at NE */}
        <circle
          cx={152}
          cy={58}
          r={24}
          fill="rgba(168, 85, 247, 0.22)"
          stroke="#c084fc"
          strokeWidth={1.3}
          opacity={stepIndex <= 1 ? 0.9 : 0.35}
        />

        {/* Safe Zone Highlight */}
        <circle
          cx={stepIndex === 2 ? 138 : 162}
          cy={stepIndex === 2 ? 112 : 132}
          r={17}
          fill="rgba(16, 185, 129, 0.22)"
          stroke="#34d399"
          strokeWidth={1.6}
          strokeDasharray="4 2"
        />
        <text
          x={stepIndex === 2 ? 138 : 162}
          y={stepIndex === 2 ? 136 : 156}
          textAnchor="middle"
          className="diag-micro-label"
          fill="#6ee7b7"
        >
          {stepIndex === 2 ? 'STEP IN + BAIT' : 'SAFE CORNER'}
        </text>

        {/* Primal Phantoms */}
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

        {/* Party movement path */}
        {stepIndex === 0 && (
          <line
            x1={cx}
            y1={cy}
            x2={156}
            y2={126}
            stroke="#38bdf8"
            strokeWidth={2}
            strokeDasharray="4 2"
          />
        )}
        {stepIndex === 1 && (
          <line
            x1={162}
            y1={132}
            x2={142}
            y2={116}
            stroke="#34d399"
            strokeWidth={1.8}
            strokeDasharray="3 2"
          />
        )}

        {/* Party Token */}
        <g
          style={{
            transition: 'transform 480ms cubic-bezier(0.22, 1, 0.36, 1)',
            transform: `translate(${partyPos.x}px, ${partyPos.y}px)`,
          }}
        >
          <circle r={10} fill="#0e7490" stroke="#67e8f9" strokeWidth={1.8} />
          <text y={3} textAnchor="middle" className="diag-token-label" fill="#fff">8P</text>
        </g>
      </svg>
    );
  },
};

export const CUSTOM_DIAGRAM_REGISTRY: Record<string, CustomDiagramSpec> = {
  'p1s-intemperance': P1S_INTEMPERANCE_SPEC,
  'uwu-ultima-predation': UWU_PREDATION_SPEC,
};
