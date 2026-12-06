import type { Moveset } from '../moveset';

const wiki = "https://ffxiv.consolegameswiki.com/wiki/Alphascape_V4.0";
const log = "https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/04-sb/raid/o12n.txt";
const triggers = "https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/04-sb/raid/o12n.ts";

// Independently audited before cards; see docs/o12-inventory-checkpoint.md.
export const alphascapeV4Moveset: Moveset = {
  dutyId: 'alphascape-v4',
  difficulty: 'normal',
  researchedOn: '2026-12-06',
  sources: [
    { title: 'Console Games Wiki — Alphascape V4.0 Normal', url: wiki, supports: 'Normal encounter mechanics and phase descriptions.', accessed: '2026-12-06' },
    { title: 'cactbot — O12N timeline', url: log, supports: 'Normal action names and observed phase structure; offsets are not fight timestamps.', accessed: '2026-12-06' },
    { title: 'cactbot — O12N triggers', url: triggers, supports: 'Normal trigger action IDs and responses where available.', accessed: '2026-12-06' },
  ],
  sourceGap: 'Independent audit complete; research limitations remain. Exact action mappings and unconfirmed effects are identified in entries; current-patch in-game verification and exact late-fight repetition have not been established. Timeline offsets are artificial and are not timestamps.',
  audit: { on: '2026-12-06', by: 'GPT 6.1 Terra high subagent 01a24a13-7c7c-7ab2-b5a8-b9f3993b39ce', method: 'subagent', encounters: ['omega-m-and-omega-f'], added: 2, notes: 'Added Packet Filter F and M. Floodlight/Spotlight and Electric Slide mappings, Suppression/Optical Laser effects and Optical Unit targetability remain uncertain.' },
  encounters: [
    { encounterId: 'omega-m-and-omega-f', entries: [
      { kind: "arena", name: "Circular platform edge", effect: "Players can be knocked off the platform.", sources: [wiki], covers: 'simulation' },
      { kind: "cast", name: "Solar Ray", effect: "A tankbuster damages the primary target and nearby players.", sources: [wiki], covers: "solar" },
      { kind: "cast", name: "Program Alpha", effect: "Omega-M creates repeated player-targeted circles and a stack marker, combined with other attacks.", sources: [wiki], covers: "alpha" },
      { kind: "cast", name: "Floodlight", effect: "Normal timeline names a Program Alpha action; the precise mapping to circles needs independent confirmation.", sources: [log, triggers] },
      { kind: "cast", name: "Spotlight", effect: "Normal timeline names a Program Alpha action; the precise mapping to the stack needs independent confirmation.", sources: [log, triggers] },
      { kind: "cast", name: "Efficient Bladework", effect: "A point-blank attack at Omega-M; after the change to M it is untelegraphed.", sources: [wiki], covers: "blade" },
      { kind: "transition", name: "Subject Simulation", effect: "Omega switches between M and F forms, followed respectively by point-blank damage or knockback.", sources: [wiki], covers: 'simulation' },
      { kind: "cast", name: "Discharger", effect: "Omega-F knocks players away; avoid falling and other hazards.", sources: [wiki], covers: 'simulation' },
      { kind: "cast", name: "Optimized Fire III", effect: "Four players receive area markers, often alongside other hazards.", sources: [wiki], covers: "fire" },
      { kind: "cast", name: "Optimized Blizzard III", effect: "Cross-shaped lines leave diagonal safe areas.", sources: [wiki] },
      { kind: "cast", name: "Laser Shower", effect: "Raidwide damage; a long cast during the shield check wipes if not stopped, and repeats after one form dies.", sources: [wiki], covers: "laser" },
      { kind: "cast", name: "Synthetic Blades / Superliminal Steel", effect: "Blade form attacks the sides of the arena, leaving a narrow central lane; the timeline names Superliminal Steel.", sources: [log, triggers] },
      { kind: "cast", name: "Synthetic Shield", effect: "Omega-M equips a shield and uses a modified Program Alpha.", sources: [wiki] },
      { kind: "cast", name: "Beyond Strength", effect: "A donut attack combines with Program Alpha; a point-blank attack follows.", sources: [wiki], covers: 'beyond' },
      { kind: "transition", name: "Formless split / reformation", effect: "A separated circle target and stack target are struck, then M and F form at their locations, with point-blank and knockback.", sources: [wiki] },
      { kind: "cast", name: "Ground Zero", effect: "Normal timeline names an action during the split; cactbot marks a player to move away.", sources: [log, triggers] },
      { kind: "cast", name: "Electric Slide", effect: "Normal timeline names an action during the split; exact mapping to the stack requires confirmation.", sources: [log, triggers] },
      { kind: "cast", name: "Optimized Passage of Arms", effect: "Omega-M protects Omega-F while F channels a fatal Laser Shower; defeat M then F in time.", sources: [wiki], covers: "shield" },
      { kind: "enrage", name: "Shield phase Laser Shower", effect: "Failure to defeat both forms during the long cast wipes the raid.", sources: [wiki], covers: "shield" },
      { kind: "debuff", name: "Firewall", effect: "Players can damage only one form; both forms still damage everyone.", sources: [wiki], covers: 'firewall' },
      { kind: "debuff", name: "Packet Filter F", effect: "Players with this filter attack Omega-M; confirm the debuff name in game.", sources: [triggers], covers: 'firewall' },
      { kind: "debuff", name: "Packet Filter M", effect: "Players with this filter attack Omega-F; confirm the debuff name in game.", sources: [triggers], covers: 'firewall' },
      { kind: "cast", name: "Cosmo Memory", effect: "Heavy raidwide damage during the combined phase.", sources: [wiki], covers: 'cosmo' },
      { kind: "debuff", name: "Resonance", effect: "Nearby forms gain a damage buff; tanks separate them.", sources: [wiki], covers: 'firewall' },
      { kind: "cast", name: "Optimized Meteor", effect: "Proximity markers target tanks; distance reduces damage.", sources: [wiki], covers: "meteor" },
      { kind: "cast", name: "Optimized Sagittarius Arrow", effect: "A large line attack crosses the arena.", sources: [wiki] },
      { kind: "cast", name: "Optimized Blade Dance", effect: "A severe tankbuster in the combined phase.", sources: [wiki], covers: "dance" },
      { kind: "cast", name: "Suppression / Optical Laser", effect: "Normal timeline lists Suppression and an Optical Unit laser; exact effects need independent confirmation.", sources: [log, triggers] },
      { kind: "add", name: "Optical Unit", effect: "Normal timeline names this source for Optical Laser; its behavior and targetability need confirmation.", sources: [log, triggers] },
      { kind: "enrage", name: "Surviving form repeated Laser Shower", effect: "After one form falls, the other repeatedly casts raidwide damage until defeated.", sources: [wiki], covers: "laser" },
    ] },
  ],
};
