import type { Moveset } from '../moveset';

const researchedOn = '2026-12-07';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Everkeep';
const icy = 'https://www.icy-veins.com/ffxiv/everkeep-trial-guide';

// Research checkpoint; no cards have been authored yet.
export const everkeepMoveset: Moveset = {
  dutyId: 'everkeep', difficulty: 'normal', researchedOn,
  sources: [
    { title: 'Lodestone — Everkeep', url: 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/72c4bd9bafa/', supports: 'Official Normal duty name, level and party requirements.', accessed: researchedOn },
    { title: 'FFXIV Online Wiki — Everkeep', url: wiki, supports: 'Normal encounter phases and later combinations.', accessed: researchedOn },
    { title: 'Icy Veins — Everkeep', url: icy, supports: 'Normal mechanics, tells and platform interactions.', accessed: researchedOn },
  ],
  sourceGap: 'Exact damage thresholds, late-cycle ordering, gateway blade cast naming, and any independent enrage remain unverified; examine Normal footage before diagrams.',
  audit: { on: '2026-12-07', by: 'Codex independent subagent /root/everkeep_audit', method: 'subagent', encounters: ['zoraal-ja'], added: 3, notes: 'No independent enrage confirmed; Willful and Will to Live are Duty Support-only; no omissions or covers existed at audit time.' },
  encounters: [{ encounterId: 'zoraal-ja', entries: [
    { name: 'Bleeding arena border', kind: 'arena', effect: 'The initial border applies damage over time on contact.', sources: [wiki, icy] },
    { name: 'Soul Overflow', kind: 'cast', effect: 'Party-wide damage; later uses summon untargetable supporters and precede the transformation.', sources: [wiki, icy] },
    { name: 'Soul Overflow damage increase', kind: 'debuff', effect: 'Soul Overflow grants the boss a damage-up stack.', sources: [icy] },
    { name: 'Willful', kind: 'debuff', effect: 'Duty Support grants a stack consumed to prevent a knockout.', sources: [wiki] },
    { name: 'Will to Live', kind: 'debuff', effect: 'Duty Support survival briefly immobilizes and protects the player.', sources: [wiki] },
    { name: 'Supporter shades', kind: 'add', effect: 'Untargetable glowing supporters appear before Calamity’s Edge.', sources: [wiki] },
    { name: 'Double-edged Swords', kind: 'cast', effect: 'Sequential opposing half-arena cleaves; may overlap with other attacks.', sources: [wiki, icy] },
    { name: 'Patricidal Pique', kind: 'cast', effect: 'Tankbuster against the current tank.', sources: [wiki, icy] },
    { name: 'Calamity’s Edge', kind: 'cast', effect: 'Party damage followed by explosions at the glowing ground locations.', sources: [wiki, icy] },
    { name: 'Burst', kind: 'cast', effect: 'The summoned energy geysers detonate in circles.', sources: [wiki] },
    { name: 'Vorpal Trail', kind: 'cast', effect: 'Line attacks move from the arena edges inward and back out, overlapping a half-room cleave.', sources: [wiki, icy], covers: 'vorpal-trail' },
    { name: 'Transformation', kind: 'transition', effect: 'At approximately 30% health the boss transforms, restores its health and starts phase two with a checkpoint.', sources: [wiki, icy] },
    { name: 'Smiting Circuit', kind: 'cast', effect: 'Blade positions indicate either point-blank or donut damage.', sources: [wiki, icy], covers: 'smiting-circuit' },
    { name: 'Dawn of an Age', kind: 'transition', effect: 'Party-wide damage changes the arena into a central 4-by-4 platform with four surrounding platforms.', sources: [wiki, icy] },
    { name: 'Distorted arena edge', kind: 'arena', effect: 'Players can fall off the central platform in the distorted phase.', sources: [wiki, icy], lethal: true, covers: 'stay-platform' },
    { name: 'Vollok', kind: 'cast', effect: 'Blades mark tile explosions on the central or surrounding platforms.', sources: [wiki, icy] },
    { name: 'Bitter Reaping', kind: 'cast', effect: 'Tankbuster targets both tanks.', sources: [wiki, icy], covers: 'platform-sync' },
    { name: 'Sync', kind: 'cast', effect: 'Outside platform blade patterns resolve on matching tiles of the central platform.', sources: [wiki, icy], covers: 'platform-sync' },
    { name: 'Gateway', kind: 'cast', effect: 'Blue links connect outside platform lanes to different central rows and columns.', sources: [wiki, icy], covers: 'gateway' },
    { name: 'Blade Warp', kind: 'cast', effect: 'Blades appear on outside platforms to launch along connected lanes.', sources: [wiki] },
    { name: 'Blade Sync', kind: 'cast', effect: 'Blades interact with gateway links to change the central lanes they attack.', sources: [icy] },
    { name: 'Forged Track', kind: 'cast', effect: 'Blades launch across the linked lanes; later sets combine blades from multiple platforms.', sources: [wiki, icy] },
    { name: 'Actualize', kind: 'transition', effect: 'Party-wide damage restores the original arena.', sources: [wiki, icy] },
    { name: 'Half Full', kind: 'cast', effect: 'The glowing blade indicates a half-room cleave; later overlaps Sync.', sources: [wiki, icy] },
    { name: 'Half Circuit', kind: 'cast', effect: 'Combines the in-or-out blade tell with the side cleave.', sources: [wiki, icy] },
    { name: 'Fire III', kind: 'cast', effect: 'Individual spread circles can follow Half Circuit.', sources: [wiki, icy] },
    { name: 'Duty’s Edge', kind: 'cast', effect: 'Four-hit line stack requires the party to share damage.', sources: [wiki, icy], covers: 'duty-edge' },
    { name: 'Repeated platform combinations', kind: 'transition', effect: 'Multiple gateway lanes and synced blade patterns recur, including a cleave overlap.', sources: [wiki, icy] },
  ] }],
};
