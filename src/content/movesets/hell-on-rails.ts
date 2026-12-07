import type { Moveset } from '../moveset';

const wiki = "https://ffxiv.consolegameswiki.com/wiki/Hell_on_Rails";
const icy = "https://www.icy-veins.com/ffxiv/hell-on-rails-trial-guide";
const gamer = 'https://gamerescape.com/2025/12/19/ffxiv-dawntrail-guide-hell-on-rails/';
const researchedOn = '2026-12-07';

export const hellOnRailsMoveset: Moveset = {
  dutyId: 'hell-on-rails',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: "Square Enix — Patch 7.4 notes", url: "https://na.finalfantasyxiv.com/lodestone/topics/detail/597d1b99656a1a0d3ba6501a48d43ec46c667068/", supports: "Official trial and roulette metadata.", accessed: researchedOn },
    { title: "FFXIV Online Wiki — Hell on Rails", url: wiki, supports: "Normal encounter walkthrough and phase mechanics.", accessed: researchedOn },
    { title: "Icy Veins — Hell on Rails", url: icy, supports: "Independent Normal trial guide and phase mechanics.", accessed: researchedOn },
    { title: "Gamer Escape — Hell on Rails", url: gamer, supports: "Independent Normal encounter guide, including turrets, add phase and final car.", accessed: researchedOn },
  ],
  audit: { on: researchedOn, by: "Codex GPT-6.1 Terra blind_audit subagent", method: "subagent", encounters: ["doomtrain"], added: 0, notes: "Independent blind research before inventory comparison; caster attribution for Aether Surge and final-car platform count differ between sources." },
  sourceGap: "No live or raw combat-log verification; Sources disagree on Aether Surge caster attribution and final-car platform count. Exact enrage timing and damage typing remain unverified.",
  encounters: [{ encounterId: 'doomtrain', entries: [
    { kind: "arena", name: "Train cars and raised platforms", effect: "Four-column cars have open sides; boxes block movement and sight, and transport panels reach raised platforms.", sources: [wiki, icy], lethal: true },
    { kind: "debuff", name: "Vulnerability Up", effect: "Avoidable attacks inflict a stacking vulnerability debuff.", sources: [wiki] },
    { kind: "cast", name: "Lightning Burst", effect: "Both tanks receive area tankbusters.", sources: [wiki, icy], covers: "lightning-burst" },
    { kind: "cast", name: "Lightning Express", effect: "Signals mark upper or lower lanes; avoid the affected elevation while handling the knockback.", sources: [wiki, icy], lethal: true },
    { kind: "add", name: "Levin Signal", effect: "Upper and lower portals indicate the lanes struck by Lightning Express.", sources: [wiki] },
    { kind: "cast", name: "Windpipe", effect: "A pull towards the front precedes an area attack on the front rows.", sources: [wiki, icy], lethal: true, covers: "windpipe" },
    { kind: "cast", name: "Unlimited Express", effect: "Party-wide damage and knockback carries the party to the next car.", sources: [wiki, icy] },
    { kind: "cast", name: "Turret Crossing", effect: "Summons turrets along both sides of the car.", sources: [wiki, icy] },
    { kind: "add", name: "Kinematic Turrets", effect: "Glowing turrets fire across their rows; use boxes or the other elevation as appropriate.", sources: [wiki, icy] },
    { kind: "cast", name: "Electray", effect: "Turret line attacks can be blocked by boxes or avoided by elevation.", sources: [wiki, gamer] },
    { kind: "cast", name: "Head-on Emission", effect: "Jaw energy hits the lower level; glowing headlamp hits the upper level. Switch elevations.", sources: [wiki, icy] },
    { kind: "transition", name: "Runaway Train", effect: "Transports the party to the add phase.", sources: [wiki, icy] },
    { kind: "add", name: "Aether", effect: "Defeat the stationary add before the duty gauge fills; it also emits cones.", sources: [wiki, icy], lethal: true },
    { kind: "enrage", name: "Doom-engine Power", effect: "If the gauge fills during the add phase the party wipes.", sources: [wiki, icy], lethal: true },
    { kind: "add", name: "Ghost Train", effect: "Circles the add arena and aims tank-targeted cones.", sources: [wiki] },
    { kind: "cast", name: "Aether Surge", effect: "Central cones resolve alongside alternating tank-targeted train cones; sources disagree which caster uses the name Aether Surge.", sources: [wiki, icy, gamer] },
    { kind: "transition", name: "Add phase end", effect: "Heavy party-wide damage resolves and the party returns to the train.", sources: [wiki, icy] },
    { kind: "cast", name: "Shockwave", effect: "The summoned arms deal immediate party-wide damage.", sources: [wiki] },
    { kind: "cast", name: "Arcane Revelation", effect: "A large circle detonates when the hands close; it rotates and detonates again. Later two explosions occur in sequence.", sources: [wiki, icy] },
    { kind: "cast", name: "Derailment Siege", effect: "A shared tower takes three hits before the car is destroyed.", sources: [wiki, icy], covers: "derailment-siege" },
    { kind: "cast", name: "Derail", effect: "Destroys the car; use the rear transport panel to leave.", sources: [wiki, icy], lethal: true },
    { kind: "cast", name: "Battering Arms", effect: "A three-hit shared tower appears on the final car.", sources: [wiki, gamer] },
    { kind: "transition", name: "Final car repeat", effect: "Final-car mechanics repeat until the boss is defeated.", sources: [wiki] },
  ] }],
};
