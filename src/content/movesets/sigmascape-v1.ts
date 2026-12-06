import type { Moveset } from '../moveset';

const researchedOn = '2026-12-05';
const wiki = "https://ffxiv.consolegameswiki.com/wiki/Sigmascape_V1.0";
const guide = "https://ffxiv.guide/sb/o5";

export const sigmascapeV1Moveset: Moveset = {
  dutyId: 'sigmascape-v1', difficulty: 'normal', researchedOn,
  sources: [
    { title: 'Console Games Wiki — Normal', url: wiki, supports: 'Normal encounter mechanics and phases.', accessed: researchedOn },
    { title: 'FFXIV Pocket Guide — Normal', url: guide, supports: 'Normal mechanics, responses and phase descriptions.', accessed: researchedOn },
  ],
  sourceGap: "No synchronized current-patch footage reviewed; exact sequence, rare mechanics, enrage and action names remain unverified.",
  audit: { on: researchedOn, by: 'GPT 6.1 Terra high independent subagent audit_o5', method: 'subagent', encounters: ['phantom-train'], added: 0, notes: 'No omissions identified. Static spotlights and Siegfried are confirmed by the wiki alone; enrage and exact timeline unconfirmed.' },
  encounters: [{ encounterId: 'phantom-train', entries: [
    { kind: "arena", name: "Ghost Blocks", effect: "Four central squares become barriers; players inside when formed die.", sources: [wiki, guide], lethal: true, covers: 'blocks' },
    { kind: "cast", name: "Head On", effect: "Proximity impact and knockback from the front.", sources: [wiki, guide], covers: 'head-on' },
    { kind: "arena", name: "Static spotlights", effect: "Lights destroy ghosts but deal high damage to players caught.", sources: [wiki] },
    { kind: "arena", name: "Tracking spotlights", effect: "Marked players bait moving lights to destroy ghosts and avoid the blast.", sources: [wiki, guide], covers: 'spotlight' },
    { kind: "cast", name: "Diabolical Headlamp / Headlight", effect: "Line stack aimed at a player; share damage between boss and target.", sources: [wiki, guide], covers: 'headlamp' },
    { kind: "cast", name: "Diabolical Whistle \u2014 tethered ghosts", effect: "Ghosts pursue tethered players; spotlights can destroy them.", sources: [wiki, guide], covers: 'spotlight' },
    { kind: "add", name: "Tethered ghosts", effect: "Contact sends the victim to a passenger car.", sources: [wiki, guide], covers: 'spotlight' },
    { kind: "arena", name: "Passenger Car", effect: "Defeat the enemy inside to return to the battle.", sources: [wiki, guide], covers: 'throttle' },
    { kind: "add", name: "Passenger Car ghosts", effect: "Ghost enemies can appear in the separate car; defeat to return.", sources: [wiki, guide], covers: 'throttle' },
    { kind: "add", name: "Siegfried", effect: "Ghostly swordsman can appear in the separate car; defeat to return.", sources: [wiki], covers: 'throttle' },
    { kind: "cast", name: "Doom Strike", effect: "Tankbuster on primary target.", sources: [wiki, guide], covers: 'buster' },
    { kind: "cast", name: "Diabolical Wind", effect: "Marked players spread circular attacks.", sources: [wiki, guide], covers: 'wind' },
    { kind: "cast", name: "Diabolical Whistle \u2014 marching ghosts", effect: "Weave between ghosts crossing the arena to avoid transport.", sources: [wiki, guide], covers: 'march' },
    { kind: "cast", name: "Diabolical Light", effect: "Two players place proximity attacks away from the group.", sources: [wiki, guide], covers: 'light' },
    { kind: "cast", name: "Acid Rain", effect: "Raidwide damage.", sources: [wiki, guide], covers: 'rain' },
    { kind: "transition", name: "Passenger phase", effect: "Train moves alongside and passengers invade; defeat them to board.", sources: [wiki, guide], covers: 'passengers' },
    { kind: "add", name: "Putrid Passengers", effect: "Adds invade the platform; tanks collect and party defeats them.", sources: [wiki, guide], covers: 'passengers' },
    { kind: "arena", name: "Boarding interaction", effect: "After adds die interact to board the train roof.", sources: [wiki, guide], covers: 'passengers' },
    { kind: "add", name: "Doom Chimney", effect: "Destroy the target on the roof to return to the platform.", sources: [wiki, guide], covers: 'passengers' },
    { kind: "debuff", name: "Throttle", effect: "Smog suffocates players; deliberately touch a ghost to escape into a car.", sources: [wiki, guide], lethal: true, covers: 'throttle' },
    { kind: "add", name: "Escape ghosts", effect: "Eight ghosts appear after the chimney; players use them to escape smog.", sources: [wiki, guide], covers: 'throttle' },
    { kind: "transition", name: "Return and repetition", effect: "Defeat the passenger-car enemy and return; mechanics repeat with overlaps.", sources: [wiki, guide] },
  ] }],
};
