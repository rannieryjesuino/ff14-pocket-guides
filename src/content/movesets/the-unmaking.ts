import type { Moveset } from '../moveset';

const wiki = "https://ffxiv.consolegameswiki.com/wiki/The_Unmaking";
const icy = "https://www.icy-veins.com/ffxiv/the-unmaking-trial-guide";
const tavern = 'https://eorzeantavern.com/the-unmaking/';
const thonky = 'https://www.thonky.com/final-fantasy-xiv/duties/the-unmaking';
const researchedOn = '2026-12-07';

export const theUnmakingMoveset: Moveset = {
  dutyId: 'the-unmaking',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: "Square Enix — The Unmaking", url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/34eee313091/", supports: "Official duty metadata.", accessed: researchedOn },
    { title: "FFXIV Online Wiki — The Unmaking", url: wiki, supports: "Normal encounter walkthrough and phases.", accessed: researchedOn },
    { title: "Icy Veins — The Unmaking", url: icy, supports: "Independent Normal trial guide and mechanics.", accessed: researchedOn },
    { title: "Eorzean Tavern — The Unmaking", url: tavern, supports: "Independent account of the add phase and Lightless World.", accessed: researchedOn },
    { title: "Thonky — The Unmaking", url: thonky, supports: "Independent Normal phase guide, including orb direction.", accessed: researchedOn },
  ],
  audit: { on: researchedOn, by: "Codex GPT-6.1 Terra blind_audit subagent", method: "subagent", encounters: ["enuo"], added: 0, notes: "Independent blind research before comparison; corrected Vulnerability Up and Lightless World source; sources differ on orb rotation and tank marker wording." },
  sourceGap: "No live or raw combat-log verification. The precise names of add-phase objects and several sequence details rely on the wiki; exact target markers for Deep Freeze vary in wording between sources.",
  encounters: [{ encounterId: 'enuo', entries: [
    { kind: "arena", name: "Open arena edge", effect: "Players can fall from the main arena; the add-phase arena has no fall edge.", sources: [wiki, icy], lethal: true },
    { kind: "debuff", name: "Vulnerability Up", effect: "Many avoidable attacks apply a stacking vulnerability debuff; Endless Chase is an exception.", sources: [wiki] },
    { kind: "cast", name: "Meteorain", effect: "Party-wide magical damage.", sources: [wiki, icy] },
    { kind: "cast", name: "Naught Grows", effect: "Arrow tethers indicate where large circle attacks resolve: portal, boss, or multiple destinations in later combinations.", sources: [wiki, icy], covers: "naught-grows" },
    { kind: "cast", name: "Naught Wakes", effect: "Repositions the voidgates for later attacks.", sources: [wiki, icy], covers: "naught-grows" },
    { kind: "arena", name: "Voidgates", effect: "Portals move around the outside and provide origins or destinations for Naught Grows.", sources: [wiki, icy], covers: "naught-grows" },
    { kind: "cast", name: "Gaze of the Void", effect: "Orbs fire sequential cones in spawn order; the first two sectors are struck again. Sources differ on whether rotation can reverse.", sources: [wiki, icy] },
    { kind: "cast", name: "Deep Freeze", effect: "Both tanks receive proximity or flare markers.", sources: [wiki, icy], covers: "deep-freeze" },
    { kind: "cast", name: "Naught Hunts", effect: "Two tethered players are chased by circles from small portals.", sources: [wiki, icy] },
    { kind: "cast", name: "Naught Hunts Another", effect: "The chase transfers to two new tethered players.", sources: [wiki, icy] },
    { kind: "cast", name: "Endless Chase", effect: "The pursuing portals leave repeated untelegraphed circle attacks.", sources: [wiki] },
    { kind: "cast", name: "Shrouded Holy", effect: "A healer receives a stack marker.", sources: [wiki, icy], covers: "shrouded-holy" },
    { kind: "cast", name: "Meltdown", effect: "Baited circles beneath players are followed by personal spread markers.", sources: [wiki, icy] },
    { kind: "cast", name: "Vacuum", effect: "Curved line attacks leave orbs at their tips which explode in large circles.", sources: [wiki, icy] },
    { kind: "transition", name: "All for Naught", effect: "Boss becomes untargetable and starts the add phase.", sources: [wiki, icy], covers: "adds" },
    { kind: "debuff", name: "Unbecoming", effect: "The party takes damage over time during the add phase.", sources: [wiki] },
    { kind: "cast", name: "Looming Emptiness", effect: "A proximity attack heralds a large add, alongside smaller add spawn circles.", sources: [wiki] },
    { kind: "add", name: "Looming Shadow", effect: "A large add tethers the main tank and must be defeated.", sources: [wiki], lethal: true, covers: "adds" },
    { kind: "add", name: "Uncast Shadows", effect: "Adds use line attacks and must be defeated before the gauge fills.", sources: [wiki], lethal: true },
    { kind: "cast", name: "Nothingless", effect: "Uncast Shadows fire telegraphed line attacks.", sources: [wiki] },
    { kind: "add", name: "Beacon in the Dark", effect: "After the first adds, reach and defeat the beacon before the gauge fills.", sources: [wiki], lethal: true, covers: "adds" },
    { kind: "enrage", name: "Power of the Void", effect: "The party wipes if the add-phase gauge reaches 100.", sources: [wiki, icy], lethal: true, covers: "adds" },
    { kind: "cast", name: "Lightless World", effect: "Six heavy party-wide hits; shelter behind the allied protective effect.", sources: [wiki, tavern], lethal: true, covers: "lightless-world" },
    { kind: "add", name: "Zero and Golbez", effect: "Allied NPCs assist during the final phase; Zero supplies protective Passage of Arms.", sources: [wiki] },
    { kind: "cast", name: "Almagest", effect: "Party-wide magical damage in the final phase.", sources: [wiki, icy] },
    { kind: "cast", name: "Dimension Zero", effect: "A line stack resolves in three hits.", sources: [wiki, icy] },
    { kind: "transition", name: "Final phase repeats", effect: "First and second phase mechanics repeat until victory.", sources: [wiki] },
  ] }],
};
