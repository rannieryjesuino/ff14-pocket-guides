import type { Moveset } from '../moveset';

const wiki = "https://ffxiv.consolegameswiki.com/wiki/AAC_Light-heavyweight_M1";
const icy = "https://www.icy-veins.com/ffxiv/aac-light-heavyweight-m1-normal-raid-guide";
const researchedOn = '2026-12-07';

export const aacLightHeavyweightM1Moveset: Moveset = {
  dutyId: 'aac-light-heavyweight-m1',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: "Square Enix — AAC Light-heavyweight M1", url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/cc1de0a3c10/", supports: "Official duty metadata.", accessed: researchedOn },
    { title: "FFXIV Online Wiki — AAC Light-heavyweight M1", url: wiki, supports: "Normal encounter walkthrough and phases.", accessed: researchedOn },
    { title: "Icy Veins — AAC Light-heavyweight M1", url: icy, supports: "Independent Normal raid guide and mechanics.", accessed: researchedOn },
  ],
  audit: { on: researchedOn, by: "Codex GPT-6.1 Terra blind_audit subagent", method: "subagent", encounters: ["black-cat"], added: 0, notes: "Independent blind research before inventory comparison; clarified Impact and role-group targeting. Sources disagree on Bloody Scratch damage type." },
  sourceGap: "No live or raw combat-log verification. Bloody Scratch damage type differs between sources; Impact naming and specific throw targeting rely on the wiki. Exact hard enrage is not established.",
  encounters: [{ encounterId: 'black-cat', entries: [
    { kind: "arena", name: "Scratching Ring tiles and edge", effect: "The 4 by 4 arena has open edges; damaged tiles break on a second hit and cause a fatal fall.", sources: [wiki, icy], lethal: true, covers: "mouser" },
    { kind: "debuff", name: "Vulnerability Up and Sustained Damage", effect: "Avoidable attacks can apply vulnerability or damage-over-time effects.", sources: [wiki] },
    { kind: "cast", name: "Bloody Scratch", effect: "Unavoidable party-wide damage; sources disagree on its damage type.", sources: [wiki, icy] },
    { kind: "cast", name: "One-two Paw", effect: "Glowing claws indicate the order of two half-arena cleaves.", sources: [wiki, icy], covers: "one-two-paw" },
    { kind: "cast", name: "Black Cat Crossing", effect: "Two sets of lines indicate sequential conal attacks from the boss.", sources: [wiki, icy] },
    { kind: "cast", name: "Biscuit Maker", effect: "Single-target tankbuster.", sources: [wiki, icy], covers: "biscuit-maker" },
    { kind: "cast", name: "Clawful", effect: "A player receives a stack marker.", sources: [wiki, icy] },
    { kind: "cast", name: "Mouser", effect: "Sequential tile attacks damage tiles once and break them on a second hit; some tiles recover afterward.", sources: [wiki, icy], lethal: true, covers: "mouser" },
    { kind: "cast", name: "Elevate and Eviscerate", effect: "Four targets from one role group are selected in sequence; the later set uses the other group. Land along the arrow on an undamaged tile or it breaks.", sources: [wiki, icy], lethal: true, covers: "elevate" },
    { kind: "cast", name: "Impact", effect: "The physical hit knocks the target up; the subsequent landing damages the tile.", sources: [wiki], lethal: true, covers: "elevate" },
    { kind: "cast", name: "Shockwave", effect: "A central knockback threatens the broken or open edge; immunity works.", sources: [wiki, icy], lethal: true, covers: "shockwave" },
    { kind: "transition", name: "Arena regeneration", effect: "Tiles return after the broken-floor sequence.", sources: [wiki, icy] },
    { kind: "cast", name: "Predaceous Pounce", effect: "Paw tracks and circles telegraph successive dashes and area attacks.", sources: [wiki, icy] },
    { kind: "cast", name: "Grimalkin Gale", effect: "All players receive spread markers.", sources: [wiki, icy], covers: "grimalkin-gale" },
    { kind: "cast", name: "Leaping One-two Paw", effect: "The boss moves to the tethered position then performs the ordered cleaves without turning.", sources: [wiki, icy] },
    { kind: "cast", name: "Leaping Black Cat Crossing", effect: "The boss moves to the tethered position then performs the crossing cones without turning.", sources: [wiki, icy] },
    { kind: "cast", name: "Copycat", effect: "Summons a clone that repeats earlier mechanics, including throws or pounce.", sources: [wiki, icy] },
    { kind: "add", name: "Copy Cat", effect: "Untargetable clone performs mechanics while the boss acts separately.", sources: [wiki] },
    { kind: "cast", name: "Overshadow", effect: "A line stack overlaps the clone throw sequence four times.", sources: [wiki, icy] },
    { kind: "transition", name: "Later repeat", effect: "The fight repeats later mechanics including the Mouser cycle until victory.", sources: [wiki, icy] },
  ] }],
};
