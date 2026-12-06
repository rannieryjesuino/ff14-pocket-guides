import type { Moveset } from '../moveset';

const wiki = "https://ffxiv.consolegameswiki.com/wiki/Alphascape_V2.0";
const log = "https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/04-sb/raid/o10n.txt";
const triggers = "https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/04-sb/raid/o10n.ts";

// Independently audited before cards; see docs/o10-inventory-checkpoint.md.
export const alphascapeV2Moveset: Moveset = {
  dutyId: 'alphascape-v2',
  difficulty: 'normal',
  researchedOn: '2026-12-06',
  sources: [
    { title: 'Console Games Wiki — Alphascape V2.0 Normal', url: wiki, supports: 'Normal encounter mechanics and phase descriptions.', accessed: '2026-12-06' },
    { title: 'cactbot — O10N timeline', url: log, supports: 'Normal action names and observed phase structure; offsets are not fight timestamps.', accessed: '2026-12-06' },
    { title: 'cactbot — O10N triggers', url: triggers, supports: 'Normal trigger action IDs and responses where available.', accessed: '2026-12-06' },
  ],
  sourceGap: 'Independent audit complete; research limitations remain. Exact action mappings and unconfirmed effects are identified in entries; current-patch in-game verification and exact late-fight repetition have not been established. Timeline offsets are artificial and are not timestamps.',
  audit: { on: '2026-12-06', by: 'GPT 6.1 Terra high subagent 01a24a13-552b-7711-9b71-dc1cdda2a72e', method: 'subagent', encounters: ['midgardsormr'], added: 2, notes: 'Added debuff entry and final-phase transition; corrected dragon pickup. Key count, Rime Wreath area, Protostar hit count, Ice-Storm/Dry Ice and Horrid Roar remain uncertain.' },
  encounters: [
    { encounterId: 'midgardsormr', entries: [
      { kind: "arena", name: "Square arena", effect: "Square platform; the source reports no death wall or passive hazards.", sources: [wiki] },
      { kind: "cast", name: "Ambient Aether", effect: "Two spins signal point-blank, donut, or cross-shaped attacks depending on the combination.", sources: [wiki], covers: "spin" },
      { kind: "debuff", name: "Damage Down and Vulnerability Up", effect: "Ambient Aether hits apply stackable Damage Down and Vulnerability Up.", sources: [wiki] },
      { kind: "cast", name: "Earth Shaker", effect: "Four marked players receive line attacks from the boss, overlapping with Ambient Aether.", sources: [wiki] },
      { kind: "cast", name: "Akh Morn", effect: "A marked player receives repeated shared hits.", sources: [wiki], covers: "akh-morn" },
      { kind: "cast", name: "Thunderstorm", effect: "Four marked players receive area attacks that leave delayed lightning circles.", sources: [wiki], covers: "thunder" },
      { kind: "cast", name: "Horrid Roar", effect: "Normal timeline identifies this action; its distinct effect needs confirmation.", sources: [log, triggers] },
      { kind: "cast", name: "Ice-Storm / Dry Ice", effect: "Two players place growing ice hazards; the timeline names Dry Ice. Relationship of names requires verification.", sources: [log, triggers], covers: "ice" },
      { kind: "debuff", name: "Frostbite", effect: "Standing in ice applies damage over time.", sources: [wiki] },
      { kind: "cast", name: "Cauterize", effect: "The boss dives across part of the arena from an edge.", sources: [wiki] },
      { kind: "cast", name: "Scarlet Thread", effect: "Fireballs launch intersecting lines while the boss dives.", sources: [wiki] },
      { kind: "debuff", name: "Suppuration", effect: "Being hit by Scarlet Thread applies a stackable debuff.", sources: [wiki] },
      { kind: "transition", name: "Add phase and aether gauge", effect: "Midgardsormr leaves and gathers aether while adds appear.", sources: [wiki], covers: "keys" },
      { kind: "add", name: "Immortal Keys", effect: "Keys tether to the dragon and make it invulnerable until destroyed; sources disagree on the number.", sources: [wiki], covers: "keys" },
      { kind: "add", name: "Ancient Dragon", effect: "A tank picks up and faces the dragon away while keys remain; it becomes vulnerable when the keys are destroyed.", sources: [wiki], covers: "keys" },
      { kind: "cast", name: "Frost Breath", effect: "Ancient Dragon aims a cone at its primary target.", sources: [wiki] },
      { kind: "cast", name: "Rime Wreath", effect: "Ancient Dragon deals raidwide damage.", sources: [wiki] },
      { kind: "enrage", name: "Protostar and full aether", effect: "Repeated raidwide hits follow the add phase; full aether causes a wipe. Sources differ on hit count.", sources: [wiki], covers: 'protostar' },
      { kind: "transition", name: "Final phase return", effect: "Midgardsormr returns after Protostar for the final phase.", sources: [wiki] },
      { kind: "cast", name: "Tail End", effect: "A tankbuster hits the primary target.", sources: [wiki], covers: "tail" },
      { kind: "cast", name: "Exaflare", effect: "Explosions travel across the arena; may overlap Cauterize.", sources: [wiki] },
      { kind: "cast", name: "Northern Cross / Thin Ice", effect: "Raidwide damage applies slippery movement before another Ambient Aether.", sources: [wiki] },
      { kind: "cast", name: "Akh Rhai", effect: "Repeated ground eruptions target two players.", sources: [wiki] },
    ] },
  ],
};
