import type { Moveset } from '../moveset';

const wiki = "https://ffxiv.consolegameswiki.com/wiki/Alphascape_V3.0";
const log = "https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/04-sb/raid/o11n.txt";
const triggers = "https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/04-sb/raid/o11n.ts";

// Independently audited before cards; see docs/o11-inventory-checkpoint.md.
export const alphascapeV3Moveset: Moveset = {
  dutyId: 'alphascape-v3',
  difficulty: 'normal',
  researchedOn: '2026-12-06',
  sources: [
    { title: 'Console Games Wiki — Alphascape V3.0 Normal', url: wiki, supports: 'Normal encounter mechanics and phase descriptions.', accessed: '2026-12-06' },
    { title: 'cactbot — O11N timeline', url: log, supports: 'Normal action names and observed phase structure; offsets are not fight timestamps.', accessed: '2026-12-06' },
    { title: 'cactbot — O11N triggers', url: triggers, supports: 'Normal trigger action IDs and responses where available.', accessed: '2026-12-06' },
  ],
  sourceGap: 'Independent audit complete; research limitations remain. Exact action mappings and unconfirmed effects are identified in entries; current-patch in-game verification and exact late-fight repetition have not been established. Timeline offsets are artificial and are not timestamps.',
  audit: { on: '2026-12-06', by: 'GPT 6.1 Terra high subagent 01a24a13-68f2-7fa3-8655-5212142c9190', method: 'subagent', encounters: ['omega'], added: 4, notes: 'Added fire puddles and three debuff entries; clarified Critical Storage Violation and tether. Blaster mapping, large fist targetability, tower occupancy and late enrage remain uncertain.' },
  encounters: [
    { encounterId: 'omega', entries: [
      { kind: "cast", name: "Atomic Ray", effect: "Unavoidable raidwide damage.", sources: [wiki], covers: "atomic" },
      { kind: "cast", name: "Mustard Bomb", effect: "Small-area tankbuster; later a tethered follow-up targets another player.", sources: [wiki], covers: "mustard" },
      { kind: "cast", name: "Blaster", effect: "A transferable tether precedes a damaging area attack; the off-tank takes it away from the party. Confirm the exact mapping to the wiki's Mustard Bomb follow-up.", sources: [wiki, log, triggers] },
      { kind: "cast", name: "Ballistic Missile / Ballistic Impact", effect: "Players spread marked circles that leave burning puddles; timeline identifies both action names.", sources: [log, triggers], covers: "ballistic" },
      { kind: "debuff", name: "Burns", effect: "Persistent fire puddles apply a non-dispellable damage-over-time effect.", sources: [wiki], covers: "ballistic" },
      { kind: "arena", name: "Fire puddles", effect: "Ballistic Impact leaves damaging fire on the arena floor.", sources: [wiki], covers: "ballistic" },
      { kind: "debuff", name: "Vulnerability Up", effect: "Wave Cannon and Rocket Punch collisions apply vulnerability.", sources: [wiki] },
      { kind: "debuff", name: "Damage Down", effect: "An unoccupied Executable circle inflicts Damage Down on the party.", sources: [wiki] },
      { kind: "debuff", name: "Paralysis", effect: "The tethered follow-up area attack applies Paralysis to players hit.", sources: [wiki] },
      { kind: "cast", name: "Flame Thrower", effect: "Alternating cones radiate from Omega and can overlap player circles.", sources: [wiki] },
      { kind: "cast", name: "Larboard / Starboard Wave Cannon", effect: "A side of the boss is hit; it turns and uses a second cannon.", sources: [wiki], covers: "cannon" },
      { kind: "cast", name: "Peripheral Synthesis", effect: "Rocket Punches spawn at the edge and cross the arena; later large versions charge lanes.", sources: [wiki], covers: "fists" },
      { kind: "add", name: "Rocket Punch / Rush", effect: "Moving small fists can be targeted with Omega Jammer; large fists charge across the arena. Their targetability needs confirmation.", sources: [wiki], covers: "fists" },
      { kind: "cast", name: "Omega Jammer", effect: "Duty action damages Rocket Punches and powers the allied Conductive Focus.", sources: [wiki], covers: "fists" },
      { kind: "transition", name: "Program Loop", effect: "Omega leaves for the Level Checker phase.", sources: [wiki] },
      { kind: "arena", name: "Electrified arena hazards", effect: "The center and outer edge become lethal during the Level Checker phase.", sources: [wiki] },
      { kind: "add", name: "Level Checker", effect: "An add casts Executable patterns followed by Force Quit.", sources: [wiki], covers: "checker" },
      { kind: "debuff", name: "Looper / Memory Loss", effect: "Executable applies Looper; failing to clear it causes involuntary movement as Memory Loss.", sources: [wiki], covers: "checker" },
      { kind: "cast", name: "Executable 1 / Storage Violation", effect: "Eight circles each require a player to clear Looper; missed circles cause Critical Storage Violation, party damage and Damage Down.", sources: [wiki], covers: "checker" },
      { kind: "cast", name: "Executable 2 / Reset / Reformat", effect: "Dodge an inner then outer blast and occupy the four circles to clear Looper; a full party can use pairs. Timeline identifies Reset and Reformat.", sources: [wiki, log], covers: "checker" },
      { kind: "enrage", name: "Force Quit", effect: "Level Checker wipes the raid if not defeated before its cast completes.", sources: [wiki], covers: "checker" },
      { kind: "add", name: "Conductive Focus", effect: "Use Omega Jammer on this allied object to fill the induction meter and form a shield.", sources: [wiki], covers: "delta" },
      { kind: "enrage", name: "Delta Attack", effect: "Without the charged shield, Delta Attack wipes the raid.", sources: [wiki], covers: "delta" },
      { kind: "cast", name: "Electric Slide", effect: "A marked player receives shared damage; the party stacks.", sources: [wiki], covers: "slide" },
    ] },
  ],
};
