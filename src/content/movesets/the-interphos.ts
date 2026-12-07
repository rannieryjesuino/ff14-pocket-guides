import type { Moveset } from '../moveset';

const researchedOn = '2026-12-07';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/The_Interphos';
const icy = 'https://www.icy-veins.com/ffxiv/the-interphos-trial-guide';
const thonky = 'https://www.thonky.com/final-fantasy-xiv/duties/the-interphos';
const actionList = 'https://ffxivguide.akurosia.org/dt/the-interphos.html';

// Research checkpoint; no cards have been authored yet.
export const theInterphosMoveset: Moveset = {
  dutyId: 'the-interphos', difficulty: 'normal', researchedOn,
  sources: [
    { title: 'Lodestone — The Interphos', url: 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/ba0e236d90e/', supports: 'Official Normal duty name, level, item level and party requirements.', accessed: researchedOn },
    { title: 'FFXIV Online Wiki — The Interphos', url: wiki, supports: 'Normal encounter phases and late mechanics.', accessed: researchedOn },
    { title: 'Icy Veins — The Interphos', url: icy, supports: 'Normal mechanics, player tells and role-specific responses.', accessed: researchedOn },
    { title: 'Thonky — The Interphos', url: thonky, supports: 'Normal mechanics and late transition.', accessed: researchedOn },
    { title: 'Akurosia — The Interphos', url: actionList, supports: 'Normal action and status listing; some listed actions need effect verification.', accessed: researchedOn },
  ],
  sourceGap: 'Authority’s Hold role distribution differs between sources; verify Normal footage. Exact thresholds, enrage, and effects of Waltz of the Regalia, Lock and Key, Ruthless Regalia and Morning Stars remain unverified.',
  audit: { on: '2026-12-07', by: 'Codex subagent /root/interphos_audit (runtime model not independently verified)', method: 'subagent', encounters: ['queen-eternal'], added: 3, notes: 'Authority’s Hold role distribution conflicts between sources; Waltz of the Regalia, Lock and Key, Ruthless Regalia and Morning Stars need effect verification; enrage not confirmed. No omissions assessed.' },
  encounters: [{ encounterId: 'queen-eternal', entries: [
    { name: 'Arena edge', kind: 'arena', effect: 'Players can fall from the platform.', sources: [wiki, icy], lethal: true, covers: 'stay-platform' },
    { name: 'Vulnerability Up', kind: 'debuff', effect: 'Various attacks increase damage taken by affected players.', sources: [actionList] },
    { name: 'Legitimate Force', kind: 'cast', effect: 'Glowing hands indicate two sequential half-arena strikes, which may hit the same side twice.', sources: [wiki, icy] },
    { name: 'Aethertithe', kind: 'cast', effect: 'The party takes repeated damage while distorted grid sections signal three lethal suction cones.', sources: [wiki, icy], lethal: true, covers: 'aethertithe' },
    { name: 'Coronation — converging lines', kind: 'cast', effect: 'Moving target rings lock and draw short line attacks toward their centres.', sources: [wiki, icy] },
    { name: 'Prosecution of War', kind: 'cast', effect: 'Tankbuster on the main tank during Coronation.', sources: [wiki, icy] },
    { name: 'Virtual Shift', kind: 'transition', effect: 'Party damage changes the arena to an hourglass or separated platforms, and later restores it.', sources: [wiki, icy] },
    { name: 'Coronation — tethered line', kind: 'cast', effect: 'A horizontal line follows two tethered players and resolves after a delay.', sources: [wiki, icy] },
    { name: 'Downburst', kind: 'cast', effect: 'A corner-origin knockback threatens to push players off the hourglass arena.', sources: [wiki, icy], lethal: true, covers: 'knockbacks' },
    { name: 'Brutal Crown', kind: 'cast', effect: 'Converging appendages indicate a donut attack.', sources: [wiki, icy] },
    { name: 'Powerful Gust', kind: 'cast', effect: 'A side-origin knockback threatens to push players off the hourglass arena.', sources: [wiki, icy], lethal: true, covers: 'knockbacks' },
    { name: 'Royal Domain', kind: 'cast', effect: 'Party-wide magical damage.', sources: [wiki, icy] },
    { name: 'Gravitational Anomaly', kind: 'debuff', effect: 'Players float between separated platforms until gravity changes; the arena boundary remains deadly.', sources: [wiki, icy], lethal: true },
    { name: 'Castellation', kind: 'cast', effect: 'A wall with upper and lower gaps crosses the arena; choose a gap matching the current elevation.', sources: [wiki, icy], lethal: true, covers: 'castellation' },
    { name: 'Besiegement', kind: 'cast', effect: 'The advancing wall knocks off and kills players who fail to pass through an appropriate opening.', sources: [wiki, icy], lethal: true },
    { name: 'Gravity changes', kind: 'arena', effect: 'Players alternate between floating and landing and must land on a platform.', sources: [wiki, icy], lethal: true },
    { name: 'Absolute Authority', kind: 'cast', effect: 'Sustained party damage accompanies sequential flare, stack, ground AoE, movement-stop and gaze mechanics.', sources: [wiki, icy], covers: 'absolute-authority' },
    { name: 'Absolute Authority flare markers', kind: 'debuff', effect: 'DPS receive flare markers and move away from the party before the stack.', sources: [wiki, icy] },
    { name: 'Abandonment stack markers', kind: 'debuff', effect: 'Every player must share a stack marker with at least one other player.', sources: [wiki, icy] },
    { name: 'Absolute Authority ground circles', kind: 'arena', effect: 'Consecutive circle patterns leave changing safe areas for the stack and movement-stop.', sources: [wiki, icy] },
    { name: 'Authority’s Hold', kind: 'debuff', effect: 'Stop moving when the acceleration bomb expires; sources differ on role distribution.', sources: [wiki, icy] },
    { name: 'Authority’s Gaze', kind: 'debuff', effect: 'Look away from marked healers to avoid petrification.', sources: [wiki, icy, actionList] },
    { name: 'Petrification', kind: 'debuff', effect: 'Facing a healer gaze prevents actions.', sources: [wiki, actionList] },
    { name: 'Divide and Conquer', kind: 'cast', effect: 'Sequential targeted line attacks are followed by simultaneous lines on all players.', sources: [wiki, icy], covers: 'divide-conquer' },
    { name: 'Late Aethertithe overlap', kind: 'cast', effect: 'A donut overlaps a later suction-cone sequence.', sources: [wiki, icy], lethal: true },
    { name: 'Interrupted Absolute Authority', kind: 'transition', effect: 'A later Absolute Authority starts and resolves flares before a cutscene interrupts it.', sources: [icy, thonky] },
    { name: 'Final phase transition', kind: 'transition', effect: 'A cutscene leads to the final phase with Wuk Lamat helping the party.', sources: [wiki, icy] },
    { name: 'Dynastic Diadem', kind: 'cast', effect: 'A donut attack appears at the front of the arena.', sources: [wiki, icy] },
    { name: 'Royal Banishment', kind: 'cast', effect: 'Repeated party-wide damage occurs alongside conal attacks.', sources: [wiki, icy] },
    { name: 'Dawn’s Resolve', kind: 'debuff', effect: 'Players gain increased damage during the final phase.', sources: [wiki] },
    { name: 'Wuk Lamat', kind: 'add', effect: 'A friendly NPC joins the last phase and uses a personal limit break.', sources: [icy] },
  ] }],
};
