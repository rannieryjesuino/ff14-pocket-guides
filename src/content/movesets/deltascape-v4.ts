import type { Moveset } from '../moveset';

const researchedOn = '2026-12-05';
const wiki = "https://ffxiv.consolegameswiki.com/wiki/Deltascape_V4.0";
const guide = "https://ffxiv.guide/sb/o4";

export const deltascapeV4Moveset: Moveset = {
  dutyId: 'deltascape-v4', difficulty: 'normal', researchedOn,
  sources: [
    { title: 'Console Games Wiki — Normal', url: wiki, supports: 'Normal encounter mechanics and phases.', accessed: researchedOn },
    { title: 'FFXIV Pocket Guide — Normal', url: guide, supports: 'Normal mechanics, responses and phase descriptions.', accessed: researchedOn },
  ],
  sourceGap: "No synchronized current-patch footage reviewed; exact sequence, rare mechanics, enrage and action names remain unverified. Sources disagree whether Thunder III requires a tank swap; verify synced Normal footage. White Hole and Neo Exdeath are not established in Normal sources and are excluded pending confirmation.",
  audit: { on: researchedOn, by: 'GPT 6.1 Terra high independent subagent audit_o4', method: 'subagent', encounters: ['exdeath'], added: 4, notes: 'Synchronized footage not inspected; Thunder III swap disputed; no Normal evidence for White Hole or Neo Exdeath; enrage unconfirmed.' },
  encounters: [{ encounterId: 'exdeath', entries: [
    { kind: 'arena', name: 'Void Portal', effect: 'Boss turns and channels the portal, changing Fire, Blizzard and Thunder effects.', sources: [wiki, guide] },
    { kind: 'debuff', name: 'Heavy and damage over time', effect: 'The central head hazard inflicts Heavy and damage over time.', sources: [wiki], covers: 'decisive' },
    { kind: 'debuff', name: 'Paralysis', effect: 'Void Thunder can inflict Paralysis on players caught in its area.', sources: [wiki, guide], covers: 'thunder-void' },
    { kind: 'debuff', name: 'Vulnerability Up', effect: 'Void Thunder and failing Void Blizzard apply increased damage vulnerability.', sources: [wiki, guide], covers: 'thunder-void' },
    { kind: "cast", name: "Doom", effect: "Two players receive a lethal debuff that healers can dispel.", sources: [wiki, guide], lethal: true, covers: 'doom' },
    { kind: "cast", name: "Blizzard III", effect: "Ground circles target players; dodge.", sources: [wiki, guide], covers: 'blizzard' },
    { kind: "cast", name: "Blizzard III \u2014 Void", effect: "Raid damage freezes stationary players; move through resolution.", sources: [wiki, guide], covers: 'blizzard-void' },
    { kind: "cast", name: "Thunder III", effect: "Tankbuster applies Lightning Resistance Down; sources disagree whether a tank swap is necessary.", sources: [wiki, guide], covers: 'thunder' },
    { kind: "cast", name: "Thunder III \u2014 Void", effect: "Large point-blank attack; move out.", sources: [wiki, guide], covers: 'thunder-void' },
    { kind: "cast", name: "Fire III", effect: "Marked players receive area attacks; spread.", sources: [wiki, guide], covers: 'fire' },
    { kind: "cast", name: "Fire III \u2014 Void", effect: "Pyretic punishes movement and actions after raidwide damage.", sources: [wiki, guide], covers: 'fire-void' },
    { kind: "cast", name: "Vacuum Wave", effect: "Knocks the party back; later arena edges are open.", sources: [wiki, guide], covers: 'vacuum' },
    { kind: "cast", name: "Holy", effect: "Share the stack marker.", sources: [wiki, guide], covers: 'holy' },
    { kind: "transition", name: "The Decisive Battle", effect: "Central proximity hit and head frontal; later occurrence adds vines.", sources: [wiki, guide], covers: 'decisive' },
    { kind: "arena", name: "Head hazard", effect: "Central hazard inflicts damage and Heavy; head frontal causes Zombification.", sources: [wiki, guide], covers: 'decisive' },
    { kind: "add", name: "Deadly Vine", effect: "Later transition adds vine cones; find a safe gap.", sources: [wiki, guide], covers: 'decisive' },
    { kind: "arena", name: "Open edge", effect: "After the first transition players can fall.", sources: [wiki, guide], covers: 'vacuum' },
    { kind: "cast", name: "Flare", effect: "Three marked players spread away from one another and the party.", sources: [wiki, guide], covers: 'flare' },
    { kind: "cast", name: "Meteor", effect: "Heavy raidwide damage.", sources: [guide], covers: 'meteor' },
    { kind: "cast", name: "Black Hole", effect: "Raidwide damage and persistent hazardous orbs.", sources: [wiki, guide], covers: 'black-hole' },
    { kind: "debuff", name: "Doom debuff", effect: "Dispel before expiry or the player dies.", sources: [wiki, guide], lethal: true, covers: 'doom' },
    { kind: "debuff", name: "Lightning Resistance Down", effect: "Thunder III applies resistance reduction; swap requirement disputed.", sources: [wiki, guide], covers: 'thunder' },
    { kind: "debuff", name: "Pyretic", effect: "Moving or using actions causes damage.", sources: [wiki, guide], covers: 'fire-void' },
    { kind: "debuff", name: "Deep Freeze", effect: "Void Blizzard freezes players who are stationary.", sources: [wiki, guide], covers: 'blizzard-void' },
    { kind: "debuff", name: "Zombification", effect: "Head frontal causes loss of control.", sources: [wiki, guide], covers: 'decisive' },
    { kind: "transition", name: "Late repetition", effect: "Sources describe repeating earlier mechanics; exact order and enrage unverified.", sources: [wiki, guide] },
  ] }],
};
