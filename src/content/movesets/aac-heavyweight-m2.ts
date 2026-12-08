import type { Moveset } from '../moveset';

const researchedOn = '2026-12-08';
const wiki = "https://ffxiv.consolegameswiki.com/wiki/AAC_Heavyweight_M2";
const icy = "https://www.icy-veins.com/ffxiv/aac-heavyweight-m2-normal-raid-guide";
export const aacHeavyweightM2Moveset: Moveset = {
  dutyId: 'aac-heavyweight-m2', difficulty: 'normal', researchedOn,
  sources: [
    { title: 'Square Enix — Patch 7.4 notes', url: 'https://na.finalfantasyxiv.com/lodestone/topics/detail/597d1b99656a1a0d3ba6501a48d43ec46c667068', supports: 'Normal tier requirements, release, and roulette.', accessed: researchedOn },
    { title: 'Eorzea Database — AAC Heavyweight M2', url: 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/34c67ccecb0/', supports: 'Official duty record (access unavailable during research).', accessed: researchedOn },
    { title: 'FFXIV Community Wiki — AAC Heavyweight M2', url: wiki, supports: 'Normal encounter mechanics.', accessed: researchedOn },
    { title: 'Icy Veins — AAC Heavyweight M2 Normal', url: icy, supports: 'Independent Normal walkthrough.', accessed: researchedOn },
  ],
  sourceGap: 'No live or combat-log verification; exact dimensions and a Normal enrage are unverified. Official duty page did not load during research.',
  audit: { on: '2026-12-08', by: 'Codex independent blind audit subagent', method: 'subagent', encounters: ['the-xtremes'], added: 0, notes: 'Official duty page, exact dimensions, enrage and Pyrorotation spelling unverified.' },
  encounters: [{ encounterId: 'the-xtremes', entries: [
    { kind: "arena", name: "Death wall and Burns", effect: "The square arena has a lethal wall; persistent fire causes burns.", sources: [wiki, icy], lethal: true },
    { kind: "debuff", name: "Vulnerability Up", effect: "Avoidable attacks apply vulnerability.", sources: [wiki] },
    { kind: "cast", name: "Hot Impact", effect: "Split damage tankbuster.", sources: [wiki, icy] },
    { kind: "cast", name: "Alley-oop Inferno", effect: "All players drop persistent fire puddles.", sources: [wiki, icy] },
    { kind: "cast", name: "Cutback Blaze", effect: "Two players place fire cones.", sources: [wiki, icy] },
    { kind: "cast", name: "Divers’ Dare", effect: "Raidwide damage removes fire.", sources: [wiki, icy] },
    { kind: "cast", name: "Sick Swell", effect: "A wave forms at an arena edge.", sources: [wiki, icy], covers: 'takeoff-center' },
    { kind: "cast", name: "Sickest Take-off", effect: "Wave knockback and central charge.", sources: [wiki, icy], covers: 'takeoff-center' },
    { kind: "cast", name: "Sickest Take-off: later side charge", effect: "Later waves can charge a side indicated by Deep Blue’s position.", sources: [wiki, icy], covers: 'takeoff-side' },
    { kind: "cast", name: "Deep Varial", effect: "Arrow indicates the destination of a wide cone.", sources: [wiki, icy], covers: 'varial' },
    { kind: "cast", name: "Deep Impact", effect: "A tankbuster targets a tank.", sources: [wiki, icy] },
    { kind: "cast", name: "Xtreme Spectacular", effect: "A line proximity attack precedes repeated raidwide hits.", sources: [wiki, icy] },
    { kind: "debuff", name: "Brotherly Love", effect: "The bosses equalize health.", sources: [wiki, icy] },
    { kind: "cast", name: "Hot Aerial", effect: "Four towers each need a player and leave fire.", sources: [wiki, icy], covers: 'aerial' },
    { kind: "arena", name: "Fire and water interaction", effect: "Water attacks trigger large explosions on fire puddles.", sources: [wiki, icy], covers: 'wave-fire' },
    { kind: "cast", name: "Pyrorotation", effect: "A stack marker leaves a fire puddle.", sources: [wiki, icy] },
    { kind: "cast", name: "Alley-oop Maelstrom", effect: "Alternating cones trigger fire puddles.", sources: [wiki, icy] },
    { kind: "debuff", name: "Firesnaking and Watersnaking", effect: "Players receive fire or water assignments.", sources: [wiki, icy] },
    { kind: "cast", name: "Insane Air", effect: "Board markers show boss destinations before targeted fire and water cones.", sources: [wiki, icy] },
    { kind: "transition", name: "Repeated combinations", effect: "Mechanics recur together until both bosses are defeated.", sources: [wiki, icy] },
  ] }],
};
