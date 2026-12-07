import type { Moveset } from '../moveset';

const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Mount_Ordeals';
const thonky = 'https://www.thonky.com/final-fantasy-xiv/duties/mount-ordeals';
const official = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/524d9878b6b/';
const mp1st = 'https://mp1st.com/guides/final-fantasy-14-mount-ordeals-normal-trial-guide';
const date = '2026-12-06';

export const mountOrdealsMoveset: Moveset = {
  dutyId: 'mount-ordeals', difficulty: 'normal', researchedOn: date,
  sources: [
    { title: 'FFXIV Online Wiki — Mount Ordeals', url: wiki, accessed: date, supports: 'Normal abilities, statuses, adds and phases.' },
    { title: 'Thonky — Mount Ordeals', url: thonky, accessed: date, supports: 'Normal mechanics and responses.' },
    { title: 'The Lodestone — Mount Ordeals', url: official, accessed: date, supports: 'Official duty metadata.' },
    { title: 'MP1st — Mount Ordeals Normal', url: mp1st, accessed: date, supports: 'Normal walkthrough and transformed auto-attack report.' },
  ],
  sourceGap: 'Documentary research only; no fight footage, combat log or in-game observation. Sources differ on some add attack names and the stack variant of Sweeping Immolation. The transformed-phase area auto-attack is documented by one source.',
  audit: { on: date, by: '/root/audit_ordeals (GPT-6.1 Terra high)', method: 'subagent', encounters: ['rubicante'], added: 1, notes: 'Added transformed-phase auto-attack from one walkthrough; Ghastly Torch naming conflicts. No footage or combat log inspected.' },
  encounters: [{ encounterId: 'rubicante', entries: [
    { kind: 'arena', name: 'Open arena edge', effect: 'Players can fall off the platform and die.', sources: [wiki], lethal: true },
    { kind: 'cast', name: 'Inferno (raidwide)', effect: 'Unavoidable damage to the party in the first phase.', sources: [wiki] },
    { kind: 'cast', name: 'Ordeal of Purgation', effect: 'Trace the lit fuse to the outer panel; it fires a large cone through the arena. Later the middle ring rotates before the fuse resolves.', sources: [wiki, thonky], covers: 'purgation' },
    { kind: 'debuff', name: 'Penance', effect: 'A countdown precedes immobilization during the fuse mechanic.', sources: [wiki, thonky], covers: 'purgation' },
    { kind: 'debuff', name: "Penitent's Shackles", effect: 'Players are immobilized until the cone resolves; find safety first.', sources: [wiki, thonky], covers: 'purgation' },
    { kind: 'cast', name: 'Shattering Heat', effect: 'A high-damage tank attack occurs in the boss and add phases.', sources: [wiki, thonky] },
    { kind: 'cast', name: 'Arch Inferno', effect: 'A central hazard and rotating outer circles constrain movement; player-targeted circles can overlap.', sources: [wiki, thonky] },
    { kind: 'cast', name: 'Conflagration', effect: 'A line through the arena overlaps Arch Inferno.', sources: [wiki, thonky] },
    { kind: 'cast', name: 'Radial Flagration', effect: 'Multiple cones overlap Arch Inferno; use the safe gaps.', sources: [wiki, thonky] },
    { kind: 'transition', name: 'Add phase', effect: 'The boss becomes untargetable and summons three Flamesent and one Greater Flamesent.', sources: [wiki, thonky], covers: 'adds' },
    { kind: 'add', name: 'Flamesent', effect: 'Three adds attack the party and must be defeated before the gauge fills.', sources: [wiki, thonky], covers: 'adds' },
    { kind: 'add', name: 'Greater Flamesent', effect: 'A larger add deals repeated raid damage and Burns.', sources: [wiki], covers: 'adds' },
    { kind: 'cast', name: 'Ghastly Torch', effect: 'The wiki attributes repeated raid damage and Burns to the Greater Flamesent; Thonky uses this name for ground circles.', sources: [wiki, thonky] },
    { kind: 'cast', name: 'Ghastly Flame', effect: 'Flamesent create avoidable ground areas, according to the wiki.', sources: [wiki] },
    { kind: 'cast', name: 'Ghastly Wind', effect: 'Flamesent aim cone attacks at players.', sources: [wiki, thonky] },
    { kind: 'debuff', name: 'Burns', effect: 'Damage over time accompanies the add-phase raid damage and transition.', sources: [wiki], covers: 'adds' },
    { kind: 'enrage', name: "Rubicante's Power", effect: 'Defeat all adds before the gauge fills or the party wipes.', sources: [wiki], lethal: true, covers: 'adds' },
    { kind: 'cast', name: 'Blazing Rapture', effect: 'Party damage after the add phase depends on the filled gauge.', sources: [wiki, thonky], covers: 'adds' },
    { kind: 'transition', name: 'Transformed phase', effect: 'Rubicante changes form and uses a new set of attacks.', sources: [wiki, thonky] },
    { kind: 'cast', name: 'Inferno (spread)', effect: 'All players receive spread circles in the transformed phase.', sources: [wiki, thonky] },
    { kind: 'cast', name: 'Transformed-phase auto-attacks', effect: 'One walkthrough reports that auto-attacks strike a small area near the target.', sources: [mp1st] },
    { kind: 'debuff', name: 'Bleeding', effect: 'The transformed-phase Inferno spread inflicts damage over time.', sources: [wiki] },
    { kind: 'cast', name: 'Flamerake', effect: 'A line resolves first, then lines cascade outward; move into the first cleared lane.', sources: [wiki, thonky], covers: 'flamerake' },
    { kind: 'cast', name: 'Soulscald / Scalding Fleet', effect: 'Spread aimed lines, then avoid the returning full-arena lines in the same directions.', sources: [wiki, thonky], covers: 'soulscald' },
    { kind: 'cast', name: 'Dualfire', effect: 'Both tanks separate their large cone tankbusters from one another and the party.', sources: [wiki, thonky] },
    { kind: 'cast', name: 'Sweeping Immolation', effect: 'Avoid a half-arena cleave while resolving player spread markers; Thonky also reports a stack variant.', sources: [wiki, thonky], covers: 'sweeping' },
    { kind: 'transition', name: 'Phase loop', effect: 'The boss returns to his earlier form and alternates forms and mechanics.', sources: [wiki] },
  ] }],
};
