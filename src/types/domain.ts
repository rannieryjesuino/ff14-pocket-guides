export type ExpansionId = 'arr' | 'hw' | 'sb' | 'shb' | 'ew' | 'dt';

export type ContentType =
  | 'dungeon'
  | 'trial'
  | 'normal-raid'
  | 'alliance-raid'
  | 'savage-raid'
  | 'ultimate-raid';

export type Difficulty = 'normal' | 'extreme' | 'savage' | 'ultimate';

export type RouletteId =
  | 'leveling'
  | 'high-level-dungeons'
  | 'main-scenario'
  | 'trials'
  | 'normal-raids'
  | 'alliance-raids';

export type RoleFilter = 'all' | 'tank' | 'healer' | 'dps';
export type GuideDepth = 'summary' | 'detailed';
export type ThemePreference = 'dark' | 'light' | 'system';
export type DensityPreference = 'comfortable' | 'compact';
export type AnimationPlaybackPreference = 'autoplay' | 'manual';
export type EncounterViewMode = 'single-boss' | 'full-duty';

export type CoverageStatus = 'complete' | 'partial' | 'unavailable';
export type ReviewStatus = 'approved' | 'pending_review' | 'draft';

export type MechanicPriority = 'wipe' | 'lethal' | 'high' | 'info';

export type MechanicCategory =
  | 'aoe'
  | 'raidwide'
  | 'stack'
  | 'spread'
  | 'tankbuster'
  | 'gaze'
  | 'knockback'
  | 'tower'
  | 'tether'
  | 'adds'
  | 'cleanse'
  | 'positioning'
  | 'debuff'
  | 'movement';

export type OrderType = 'fixed' | 'variable' | 'repeating';

export interface GuideSource {
  title: string;
  url: string;
  supports: string;
}

export interface RoleCue {
  role: 'tank' | 'healer' | 'dps' | 'all';
  short: string;
  detail?: string;
  critical?: boolean;
}

/* ============================================================
   Declarative Diagram Model (3-Tier Architecture)
   1. Template presets
   2. Composed arena primitives + animated step timelines
   3. Custom component escape hatch
   ============================================================ */

export type ArenaShape = 'circle' | 'square' | 'rectangle' | 'octagon';

export interface ArenaWaymark {
  label: string;
  x: number; // 0..100
  y: number; // 0..100
  color?: 'red' | 'yellow' | 'blue' | 'purple';
}

export type TokenKind =
  | 'boss'
  | 'tank'
  | 'healer'
  | 'dps'
  | 'party'
  | 'add'
  | 'object'
  | 'alliance';

export interface DiagramEntity {
  id: string;
  kind: TokenKind;
  label: string;
  x: number; // 0..100
  y: number; // 0..100
  facingDeg?: number; // 0 = North, 90 = East, 180 = South, 270 = West
  radius?: number;
  highlight?: 'danger' | 'safe' | 'stack' | 'tether' | 'gaze' | 'none';
  badge?: string; // e.g., "MT", "🔥", "❄", "!"
  opacity?: number;
}

export type ZoneStyle =
  | 'danger'
  | 'safe'
  | 'stack'
  | 'spread'
  | 'tower'
  | 'water'
  | 'ice'
  | 'fire'
  | 'void'
  | 'gaze';

export type DiagramZone =
  | {
      id: string;
      type: 'circle';
      cx: number;
      cy: number;
      r: number;
      style: ZoneStyle;
      label?: string;
    }
  | {
      id: string;
      type: 'donut';
      cx: number;
      cy: number;
      innerR: number;
      outerR: number;
      style: ZoneStyle;
      label?: string;
    }
  | {
      id: string;
      type: 'cone';
      cx: number;
      cy: number;
      r: number;
      startAngleDeg: number; // 0 = North, clockwise
      endAngleDeg: number;
      style: ZoneStyle;
      label?: string;
    }
  | {
      id: string;
      type: 'rect';
      x: number;
      y: number;
      width: number;
      height: number;
      rotationDeg?: number;
      style: ZoneStyle;
      label?: string;
    }
  | {
      id: string;
      type: 'ring-safe';
      cx: number;
      cy: number;
      innerR: number;
      outerR: number;
      label?: string;
    };

export interface DiagramArrow {
  id: string;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  style: 'move' | 'knockback' | 'pull' | 'tether' | 'tether-safe' | 'look-away' | 'look-at';
  label?: string;
  dashed?: boolean;
}

export interface DiagramMarker {
  id: string;
  type: 'stack' | 'spread' | 'gaze' | 'tankbuster' | 'knockback' | 'flare' | 'doom' | 'fruit' | 'ice-wall' | 'gaol' | 'puddle';
  x: number;
  y: number;
  label?: string;
}

export interface DiagramStep {
  label: string;
  durationMs?: number;
  entities: DiagramEntity[];
  zones?: DiagramZone[];
  arrows?: DiagramArrow[];
  markers?: DiagramMarker[];
}

export interface SceneDiagramDefinition {
  mode: 'scene';
  arena: {
    shape: ArenaShape;
    width?: number; // default 82
    height?: number; // default 82
    showCardinals?: boolean;
    deathWall?: boolean;
    grid?: { cols: number; rows: number };
    waymarks?: ArenaWaymark[];
  };
  animated: boolean;
  altText: string;
  legend?: string[];
  steps: DiagramStep[];
}

export type DiagramTemplateId =
  | 'point-blank-out'
  | 'donut-in'
  | 'frontal-cleave'
  | 'half-room-cleave'
  | 'gaze-look-away'
  | 'stack-group'
  | 'spread-clock'
  | 'knockback-wall'
  | 'tankbuster-cone'
  | 'tank-swap-buster'
  | 'line-aoe'
  | 'puddle-dodge'
  | 'raidwide-mitigate'
  | 'adds-priority'
  | 'tower-soak'
  | 'tether-stretch'
  | 'freeze-stop'
  | 'flank-cleave'
  | 'cleanse-esuna'
  | 'expanding-rings';

export interface TemplateDiagramDefinition {
  mode: 'template';
  templateId: DiagramTemplateId;
  altText: string;
  params?: {
    arenaShape?: ArenaShape;
    deathWall?: boolean;
    bossLabel?: string;
    cleaveSide?: 'left' | 'right' | 'front';
    safeLabel?: string;
    dangerLabel?: string;
    animated?: boolean;
    partySize?: 4 | 8 | 24;
    addLabels?: string[];
    actionLabel?: string;
  };
}

export type CustomDiagramId = 'p1s-intemperance' | 'uwu-ultima-predation';

export interface CustomDiagramDefinition {
  mode: 'custom';
  customId: CustomDiagramId;
  altText: string;
  config?: Record<string, string | number | boolean>;
}

export type DiagramDefinition =
  | SceneDiagramDefinition
  | TemplateDiagramDefinition
  | CustomDiagramDefinition;

/* ============================================================
   Guide, Encounter & Mechanic Contracts
   ============================================================ */

export interface MechanicStrategyOverride {
  essentialAction?: string;
  consequence?: string;
  roleCues?: RoleCue[];
  execution?: string[];
  diagram?: DiagramDefinition;
}

export interface Mechanic {
  id: string;
  name: string;
  tell?: string;
  categories: MechanicCategory[];
  priority: MechanicPriority;
  /** 'summary' mechanics appear in both Summary and Detailed; 'detailed' appear in Detailed only */
  depth: 'summary' | 'detailed';
  phase?: string;
  sequenceOrder?: number;
  orderType: OrderType;
  essentialAction: string;
  consequence?: string;
  roleCues: RoleCue[];
  details?: {
    execution?: string[];
    recovery?: string[];
    notes?: string[];
  };
  strategyOverrides?: Record<string, MechanicStrategyOverride>;
  /** Required in V2: every documented mechanic must have a functional static or animated diagram */
  diagram: DiagramDefinition;
}

export interface EncounterStrategy {
  id: string;
  name: string;
  isDefault?: boolean;
  isConvention: boolean; // true = community/PF convention, false = game requirement
  summary: string;
  assignments?: string[];
}

export interface BossEncounter {
  id: string;
  name: string;
  subtitle?: string;
  order: number;
  summaryCoverage: CoverageStatus;
  detailedCoverage: CoverageStatus;
  overviewNote?: string;
  phases?: string[];
  strategies?: EncounterStrategy[];
  mechanics: Mechanic[];
}

export interface DutyGuide {
  id: string; // matches `${dutyId}:${variantId}`
  dutyId: string;
  variantId: string;
  reviewStatus: ReviewStatus;
  verifiedPatch: string;
  lastValidated: string;
  sources: GuideSource[];
  reviewNotes?: string[];
  encounters: BossEncounter[];
}

/* ============================================================
   Catalog Contracts (Independent of Guide Availability)
   ============================================================ */

export interface DutyVariant {
  id: string; // e.g., 'normal', 'extreme', 'savage', 'ultimate'
  difficulty: Difficulty;
  officialName: string;
  level: number;
  itemLevel?: number;
  patch: string;
  partySize: 4 | 8 | 24;
  roulettes: RouletteId[];
  guideId?: string;
  bossNames: string[];
}

export interface CatalogDuty {
  id: string;
  officialName: string;
  shortName?: string;
  contentType: ContentType;
  expansion: ExpansionId;
  summaryTagline: string;
  /** Optional relative path to thematic banner illustration under public/art/ */
  artPath?: string;
  /** Thematic accent tint for exploration cards & subtle encounter banner */
  artAccent?: string;
  variants: DutyVariant[];
}

export interface RouletteDefinition {
  id: RouletteId;
  officialName: string;
  shortName: string;
  description: string;
  partySizeLabel: string;
}

/* ============================================================
   Browser-Local Personal State
   ============================================================ */

export interface RecentGuideEntry {
  dutyId: string;
  variantId: string;
  bossId?: string;
  visitedAt: string;
}

export interface PersonalStateV1 {
  version: 1;
  theme: ThemePreference;
  density: DensityPreference;
  depth: GuideDepth;
  role: RoleFilter;
  animationPlayback: AnimationPlaybackPreference;
  viewMode: EncounterViewMode;
  locale: 'en';
  favorites: string[]; // duty IDs
  unlockedDuties: Record<string, boolean>; // keyed by duty ID
  recentHistory: RecentGuideEntry[];
  lastBossByVariant: Record<string, string>; // keyed by `${dutyId}:${variantId}`
  strategyByEncounter: Record<string, string>; // keyed by `${dutyId}:${variantId}:${bossId}`
}
