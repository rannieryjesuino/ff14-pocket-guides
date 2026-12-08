import type { ComponentType } from 'react';

/**
 * Custom overlays: escape hatch for mechanics that generic primitives can't
 * represent accurately. Each overlay draws in arena space (-50..50) and
 * receives the current step. Promote patterns to shared primitives when a
 * second encounter needs them.
 */
export interface OverlayProps {
  step: number;
  progress: number;
  params: Record<string, unknown>;
}

type Element = 'fire' | 'ice' | 'poison';

/**
 * P1S Intemperate Torment: three crystals hang above each outer square of the
 * 3×3 grid. Crystals break one per step (first, second, third), top-down or
 * bottom-up depending on the tell.
 *
 * params.stacks: Record<"c,r", Element[]> listed top → bottom.
 * params.breakSteps: step indices at which crystal 1, 2, 3 break.
 * params.direction: 'top-down' | 'bottom-up'.
 */
function IntemperanceCrystals({ step, params }: OverlayProps) {
  const stacks = (params.stacks ?? {}) as Record<string, Element[]>;
  const breakSteps = (params.breakSteps ?? []) as number[];
  const direction = (params.direction ?? 'top-down') as 'top-down' | 'bottom-up';
  const s = 100 / 3;
  return (
    <g className="ov-crystals">
      {Object.entries(stacks).map(([key, els]) => {
        const [c, r] = key.split(',').map(Number) as [number, number];
        // Crystals hang to the side of the square so player tokens never hide them.
        const cx = -50 + s * c + s - 5;
        const cy = -50 + s * r + s / 2;
        return (
          <g key={key} transform={`translate(${cx} ${cy})`}>
            {els.map((el, i) => {
              const breakIndex = direction === 'top-down' ? i : els.length - 1 - i;
              const at = breakSteps[breakIndex];
              const isBroken = at !== undefined && at < step;
              const isBreaking = at === step;
              return (
                <path
                  key={i}
                  transform={`translate(0 ${(i - 1) * 8})`}
                  d="M 0 -3.2 L 2.6 0 L 0 3.2 L -2.6 0 Z"
                  className={`crystal crystal-${el}${isBroken ? ' is-broken' : ''}${isBreaking ? ' is-breaking' : ''}`}
                />
              );
            })}
          </g>
        );
      })}
    </g>
  );
}

/**
 * Ozma (Weeping City of Mhach): three radial rectangular platforms (A NW, B S,
 * C NE) connected by an outer circular ring around a deadly central pit.
 *
 * params.form?: 'sphere' | 'pyramid' | 'cube' draws Ozma's current geometric form
 * softly in the centre so the visual tell reinforces the caption.
 */
function OzmaArena({ params }: OverlayProps) {
  const form = params.form as 'sphere' | 'pyramid' | 'cube' | undefined;
  const angles = [180, 300, 60];
  return (
    <g className="ov-ozma">
      {/* connecting circular ring (r=25..35) */}
      <circle className="ov-ozma-ring-outer" cx={0} cy={0} r={35} />
      <circle className="ov-ozma-ring-inner" cx={0} cy={0} r={25} />
      {/* three radial rectangular platforms */}
      {angles.map((deg) => (
        <rect
          key={deg}
          className="ov-ozma-platform"
          x={-9}
          y={-47}
          width={18}
          height={34}
          rx={1.2}
          transform={`rotate(${deg})`}
        />
      ))}
      {/* deadly central void pit */}
      <circle className="ov-ozma-pit" cx={0} cy={0} r={13} />
      {/* optional geometric form indicator around centre */}
      {form === 'sphere' && <circle className="ov-ozma-form" cx={0} cy={0} r={9.5} />}
      {form === 'pyramid' && <polygon className="ov-ozma-form" points="0,-10 9.5,7 -9.5,7" />}
      {form === 'cube' && <rect className="ov-ozma-form" x={-8.5} y={-8.5} width={17} height={17} />}
      {/* subtle alliance platform markers */}
      <text className="ov-ozma-label" x={-41} y={-16} textAnchor="middle">
        A
      </text>
      <text className="ov-ozma-label" x={-11.5} y={43.5} textAnchor="middle">
        B
      </text>
      <text className="ov-ozma-label" x={41} y={-16} textAnchor="middle">
        C
      </text>
    </g>
  );
}

/**
 * The Cloud Deck (Diamond Weapon): two airship decks (West & East) separated
 * by an open-air gap with four teleporter pads, or a single intact deck in
 * Phase 2 / after Airship's Bane destroys one ship.
 *
 * params.mode?: 'dual' | 'single' (default 'dual')
 * params.destroyedSide?: 'west' | 'east'
 * params.destroyedAt?: number (step index when the targeted deck is destroyed)
 */
function CloudDeckArena({ step, params }: OverlayProps) {
  const mode = (params.mode ?? 'dual') as 'dual' | 'single';
  const destroyedSide = params.destroyedSide as 'west' | 'east' | undefined;
  const destroyedAt = params.destroyedAt as number | undefined;
  const isDestroyed = destroyedSide !== undefined && destroyedAt !== undefined && step >= destroyedAt;

  if (mode === 'single') {
    return (
      <g className="ov-cloud-deck">
        <rect className="ov-cd-drop" x={-50} y={-50} width={16} height={100} />
        <rect className="ov-cd-drop" x={34} y={-50} width={16} height={100} />
        <rect className="ov-cd-deck" x={-34} y={-44} width={68} height={88} rx={1.5} />
        <line className="ov-cd-cliff" x1={-34} y1={-44} x2={-34} y2={44} />
        <line className="ov-cd-cliff" x1={34} y1={-44} x2={34} y2={44} />
      </g>
    );
  }

  const westGone = isDestroyed && destroyedSide === 'west';
  const eastGone = isDestroyed && destroyedSide === 'east';
  const pads: [number, number][] = [
    [-17, -18],
    [-17, 18],
    [17, -18],
    [17, 18],
  ];

  return (
    <g className="ov-cloud-deck">
      <rect className="ov-cd-gap" x={-14} y={-50} width={28} height={100} />
      <rect className={westGone ? 'ov-cd-destroyed' : 'ov-cd-deck'} x={-46} y={-42} width={32} height={84} rx={1.5} />
      <rect className={eastGone ? 'ov-cd-destroyed' : 'ov-cd-deck'} x={14} y={-42} width={32} height={84} rx={1.5} />
      <line className="ov-cd-cliff" x1={-14} y1={-42} x2={-14} y2={42} />
      <line className="ov-cd-cliff" x1={14} y1={-42} x2={14} y2={42} />
      {!isDestroyed && (
        <g>
          <line className="ov-cd-link" x1={-14.5} y1={-18} x2={14.5} y2={-18} />
          <line className="ov-cd-link" x1={-14.5} y1={18} x2={14.5} y2={18} />
          {pads.map(([cx, cy]) => (
            <circle key={`${cx},${cy}`} className="ov-cd-pad" cx={cx} cy={cy} r={2.5} />
          ))}
        </g>
      )}
      <text className="ov-cd-label" x={-30} y={-44.5} textAnchor="middle">
        W
      </text>
      <text className="ov-cd-label" x={30} y={-44.5} textAnchor="middle">
        E
      </text>
    </g>
  );
}

/** Everkeep Normal: one schematic source-to-center match across two 4×4 grids. */
function EverkeepSync({ step }: OverlayProps) {
  const grid = (x: number, active: boolean, label: string) => (
    <g>
      <rect x={x} y={-18} width={44} height={44} fill="none" stroke="currentColor" strokeOpacity={0.5} />
      {active && <rect x={x + 11} y={-7} width={11} height={11} fill="#fb923c" fillOpacity={step ? 0.8 : 0.55} />}
      {[1, 2, 3].map((i) => (
        <g key={i} stroke="currentColor" strokeOpacity={0.35} strokeWidth={0.45}>
          <path d={`M${x + i * 11},-18v44`} />
          <path d={`M${x},${-18 + i * 11}h44`} />
        </g>
      ))}
      <text x={x + 22} y={-24} fill="currentColor" textAnchor="middle" fontSize={5}>{label}</text>
    </g>
  );
  return <g aria-hidden="true">
    {grid(-47, true, 'Outside')}
    {grid(3, step === 1, 'Your platform')}
  </g>;
}

/** M1's 4×4 floor. Per-step coordinates are [column, row], from the northwest. */
function LightHeavyTiles({ step, params }: OverlayProps) {
  const cracked = ((params.cracked ?? []) as number[][][])[step] ?? [];
  const broken = ((params.broken ?? []) as number[][][])[step] ?? [];
  const has = (list: number[][], c: number, r: number) => list.some(([x, y]) => x === c && y === r);
  return <g aria-hidden="true">
    {Array.from({ length: 16 }, (_, i) => {
      const c = i % 4; const r = Math.floor(i / 4); const x = -50 + c * 25; const y = -50 + r * 25;
      return <g key={i}>
        {has(broken, c, r) && <rect x={x} y={y} width={25} height={25} fill="var(--bg)" opacity={0.98} />}
        {has(broken, c, r) && <path d={`M ${x + 3} ${y + 3} l 19 19 m 0 -19 l -19 19`} stroke="var(--fx-danger)" strokeWidth={1.4} strokeDasharray="2 2" />}
        {has(cracked, c, r) && !has(broken, c, r) && <path d={`M ${x + 5} ${y + 5} l 6 5 -3 4 9 6`} fill="none" stroke="var(--fx-warn)" strokeWidth={1.5} />}
        <rect x={x} y={y} width={25} height={25} fill="none" stroke="var(--arena-rim)" strokeWidth={0.65} />
      </g>;
    })}
    {params.clawOrder === true && step === 0 && <g fill="var(--fx-warn)" textAnchor="middle" fontSize={5} fontWeight="bold">
      <circle cx={13} cy={0} r={3.5} fill="var(--fx-warn)" /><text x={13} y={1.8} fill="var(--bg)">1</text>
      <circle cx={-13} cy={0} r={3.5} fill="var(--fx-warn)" /><text x={-13} y={1.8} fill="var(--bg)">2</text>
    </g>}
  </g>;
}

/** Normal M4 Cruel Coil: one rotating opening in an impassable body. */
function LindwurmCoil({ step }: OverlayProps) {
  // Example: the opening rotates counterclockwise from NE to NW.
  const gap = step === 0 ? 45 : 315;
  const point = (degrees: number) => {
    const radians = degrees * Math.PI / 180;
    return [23 * Math.sin(radians), -23 * Math.cos(radians)];
  };
  const [x1, y1] = point(gap + 28);
  const [x2, y2] = point(gap - 28);
  return <g aria-hidden="true">
    <path d={`M ${x1} ${y1} A 23 23 0 1 1 ${x2} ${y2}`} fill="none" stroke="var(--arena-rim)" strokeWidth={3} strokeLinecap="round" />
  </g>;
}

export const customOverlays: Record<string, ComponentType<OverlayProps>> = {
  'lindwurm-coil': LindwurmCoil,
  'm1-tiles': LightHeavyTiles,
  'p1s-intemperance': IntemperanceCrystals,
  'ozma-arena': OzmaArena,
  'cloud-deck-platforms': CloudDeckArena,
  'everkeep-sync': EverkeepSync,
};
