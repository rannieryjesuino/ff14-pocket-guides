import type { Moveset } from '../moveset';

const researchedOn = '2026-12-07';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/AAC_Light-heavyweight_M2';
const icy = 'https://www.icy-veins.com/ffxiv/aac-light-heavyweight-m2-normal-raid-guide';
const prima = 'https://primagames.com/gaming/ffxiv-aac-light-heavyweight-m2-raid-guide-all-mechanics-and-rewards-explained';

// Inventory checkpoint only: no cards or audit have been authored yet.
export const aacLightHeavyweightM2Moveset: Moveset = {
  dutyId: 'aac-light-heavyweight-m2', difficulty: 'normal', researchedOn,
  sources: [
    { title: 'Eorzea Database — AAC Light-heavyweight M2', url: 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/6eb0b53fed5/', supports: 'Official duty level, party and item-level requirements, via indexed excerpt.', accessed: researchedOn },
    { title: 'FFXIV Community Wiki — AAC Light-heavyweight M2', url: wiki, supports: 'Normal encounter mechanics and variants.', accessed: researchedOn },
    { title: 'Icy Veins — AAC Light-heavyweight M2 Normal', url: icy, supports: 'Independent Normal mechanics and phase walkthrough.', accessed: researchedOn },
    { title: 'Prima Games — AAC Light-heavyweight M2', url: prima, supports: 'Independent tower, heart and bee mechanics.', accessed: researchedOn },
  ],
  audit: { on: researchedOn, by: 'Codex GPT-6.1 Terra independent blind_audit subagent', method: 'subagent', encounters: ['honey-b-lovely'], added: 0, notes: 'Independent source research preceded inventory comparison. Icy Veins names Heartsick; wiki and Prima document missed towers and undersized stacks, but these details were not independently confirmed by the auditor.' },
  sourceGap: 'No raw combat log or live verification; exact hard enrage and some later repeat variations are not established. Sources differ on Fatal Attraction duration and naming of the two-stack hit. Official metadata was verified from the indexed Lodestone excerpt; direct access was unavailable.',
  encounters: [{ encounterId: 'honey-b-lovely', entries: [
    { kind: 'arena', name: 'Electrified arena boundary', effect: 'The circular arena boundary inflicts lightning damage over time.', sources: [wiki, icy] },
    { kind: 'debuff', name: 'Vulnerability Up and Sustained Damage', effect: 'Avoidable attacks may apply vulnerability or damage over time.', sources: [wiki] },
    { kind: 'cast', name: 'Call Me Honey', effect: 'Magical raidwide damage.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Tempting Twist', effect: 'Rotating spears around the boss warn of a donut attack.', sources: [wiki, icy, prima], covers: 'twist' },
    { kind: 'cast', name: 'Honey Beeline', effect: 'Rotating spears indicate a line through the front and back; the flanks are safe.', sources: [wiki, icy, prima], covers: 'beeline' },
    { kind: 'cast', name: 'Honeyed Breeze', effect: 'Both tanks receive narrow physical conal tankbusters.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Honey B. Live', effect: 'Magical raidwide damage starts a heart gauge phase.', sources: [wiki, icy] },
    { kind: 'debuff', name: 'Heart gauge and Fatal Attraction', effect: 'Certain hits add hearts; three hearts charm and disable the player, accompanied by damage over time.', sources: [wiki, icy, prima], covers: 'towers' },
    { kind: 'cast', name: 'Love Me Tender — spreads', effect: 'Each player receives a spread attack which adds a heart per hit.', sources: [wiki, icy, prima], covers: 'spreads' },
    { kind: 'arena', name: 'Fracture towers', effect: 'Towers each require a soak; a soak adds a heart and a missed tower gives the whole party a heart.', sources: [wiki, icy, prima], covers: 'towers' },
    { kind: 'cast', name: 'Loveseeker', effect: 'A point-blank attack and heart projectiles increase the heart gauge on contact.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Love Me Tender — hearts and circles', effect: 'Moving hearts and sequential circle telegraphs fill hearts when hit; a later nine-circle sequence permits movement into the first resolved circle.', sources: [wiki, icy, prima] },
    { kind: 'cast', name: 'Blow Kiss', effect: 'Boss turns toward a player for a wide frontal cone that adds a heart on hit.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Honey B. Finale', effect: 'Magical raidwide damage ends the heart gauge phase and reverts the arena.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Splash of Venom', effect: 'Poison enhancement produces exploding globs after the next spear attack, then spreads with poison resistance down; overlapping spreads can kill.', sources: [wiki, icy], lethal: true },
    { kind: 'cast', name: 'Drop of Venom', effect: 'Poison enhancement produces exploding globs after the next spear attack, then a stack marker with poison resistance down.', sources: [wiki, icy] },
    { kind: 'arena', name: 'Poison globs', effect: 'Yellow globs explode as delayed circular area attacks.', sources: [wiki, icy, prima] },
    { kind: 'cast', name: 'Alarm Pheromones', effect: 'Summons Groupbees around the arena; later waves vary their line patterns and positions.', sources: [wiki, icy, prima] },
    { kind: 'add', name: 'Groupbees and Blinding Love', effect: 'Untargetable bees indicate line charges; being hit deals damage and knocks players back. A later pattern strikes opposite quadrants.', sources: [wiki, icy, prima] },
    { kind: 'cast', name: 'Love Me Tender / Heartsick — two stacks', effect: 'Two marked players split the party into four per stack; undersized stacks give extra hearts and overlapping stacks can kill.', sources: [wiki, icy, prima], lethal: true, covers: 'heartsick' },
    { kind: 'transition', name: 'Later repeat', effect: 'Later mechanics and bee waves repeat until the boss is defeated.', sources: [wiki] },
  ] }],
};

