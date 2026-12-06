import type { Moveset } from '../moveset';

const researchedOn = '2026-12-05';
const wiki = "https://ffxiv.consolegameswiki.com/wiki/Sigmascape_V2.0";
const escape = 'https://ffxiv.gamerescape.com/wiki/Sigmascape_V2.0';
const seagm = 'https://news.seagm.com/ffxiv-sigmascape-v2-0-normal-text-guide/';
const guide = "https://ffxiv.guide/sb/o6";

export const sigmascapeV2Moveset: Moveset = {
  dutyId: 'sigmascape-v2', difficulty: 'normal', researchedOn,
  sources: [
    { title: 'Console Games Wiki — Normal', url: wiki, supports: 'Normal encounter mechanics and phases.', accessed: researchedOn },
    { title: 'FFXIV Pocket Guide — Normal', url: guide, supports: 'Normal mechanics, responses and phase descriptions.', accessed: researchedOn },
    { title: 'Gamer Escape — Sigmascape V2.0', url: escape, supports: 'Indexed Normal action descriptions; direct page inaccessible.', accessed: researchedOn },
    { title: 'SEAGM — Sigmascape V2.0 Normal', url: seagm, supports: 'Named elemental actions; independently researched during audit.', accessed: researchedOn },
  ],
  sourceGap: "No synchronized current-patch footage reviewed; exact sequence, rare mechanics, enrage and action names remain unverified.",
  audit: { on: researchedOn, by: 'GPT 6.1 Terra high independent subagent audit_o6', method: 'subagent', encounters: ['chadarnook'], added: 4, notes: 'Named elemental actions added from SEAGM; Demonic Stone may resolve Prey. Haunt and clone single-source; timings and enrage unverified.' },
  encounters: [{ encounterId: 'chadarnook', entries: [
    { kind: 'cast', name: 'Flash Fire', effect: 'Fire attack resisted with the fire painting counter.', sources: [seagm], covers: 'fire' },
    { kind: 'cast', name: 'Demonic Wave', effect: 'Water wave blocked by the painted boulder.', sources: [seagm], covers: 'water' },
    { kind: 'cast', name: 'Earthquake', effect: 'Ground attack avoided by the painted airship.', sources: [seagm], covers: 'earth' },
    { kind: 'cast', name: 'Demonic Stone', effect: 'Circles pursue marked players; its relationship to Prey needs confirmation.', sources: [seagm] },
    { kind: "add", name: "Goddess Chadarnook", effect: "Untargetable portrait attacks the off-tank.", sources: [wiki, guide] },
    { kind: "cast", name: "Demonic Howl", effect: "Raidwide damage.", sources: [wiki, guide], covers: 'howl' },
    { kind: "cast", name: "Demonic Shear", effect: "Tankbuster on primary target.", sources: [wiki, guide], covers: 'shear' },
    { kind: "cast", name: "Possession", effect: "Boss tethers to one or later two paintings; use the corresponding floor canvas.", sources: [wiki, guide] },
    { kind: "arena", name: "Paint / Chocobo Brush", effect: "Duty action on a floor sketch creates the counter to its nearby painting.", sources: [wiki, guide] },
    { kind: "cast", name: "Fire painting", effect: "Use the corresponding canvas to gain fire resistance before raidwide fire.", sources: [wiki, guide], covers: 'fire' },
    { kind: "cast", name: "Earth painting", effect: "Use the airship canvas to float above the earthquake.", sources: [wiki, guide], covers: 'earth' },
    { kind: "cast", name: "Water painting", effect: "Create a boulder and hide behind it from the wave; it is temporary.", sources: [wiki, guide], covers: 'water' },
    { kind: "arena", name: "Water Spouts", effect: "Avoid circles that appear after the water attack.", sources: [guide], covers: 'water' },
    { kind: "cast", name: "Wind painting", effect: "Use the mount ability to push cyclone orbs away from the party.", sources: [wiki, guide], covers: 'wind' },
    { kind: "add", name: "Easterly orbs", effect: "Cyclonic orbs explode in large circles; move them using the mount.", sources: [wiki, guide], covers: 'wind' },
    { kind: "cast", name: "Prey", effect: "Targeted players move away while repeated circles follow them.", sources: [wiki, guide], covers: 'prey' },
    { kind: "cast", name: "Demonic Pain", effect: "Tethered players move away until the tether changes colour to reduce damage.", sources: [wiki, guide], covers: 'pain' },
    { kind: "cast", name: "Flash Gale", effect: "Share a stack marker.", sources: [wiki, guide], covers: 'gale' },
    { kind: "transition", name: "Double Possession", effect: "Two paintings activate together; apply fire or boulder before mounting because Paint is unavailable while mounted.", sources: [wiki, guide], covers: 'double' },
    { kind: "cast", name: "Haunt", effect: "An untargetable clone overlaps non-painting mechanics.", sources: [wiki] },
    { kind: "add", name: "Chadarnook clone", effect: "Clone persists and overlaps attacks.", sources: [wiki] },
    { kind: "cast", name: "Release", effect: "Ends the possession and precedes another painting.", sources: [escape] },
    { kind: "transition", name: "Late repetition", effect: "Painting combinations and overlap continue; exact order and enrage unverified.", sources: [wiki, guide] },
  ] }],
};
