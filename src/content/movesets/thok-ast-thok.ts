import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Thok_ast_Thok_(Hard)';
const log = 'https://ffxivguide.akurosia.org/hw/thok-ast-thok-hard.html';
const gamerEscape = 'https://ffxiv.gamerescape.com/wiki/Thok_ast_Thok_(Hard)';
const lodestone = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/f55bdb9e34e/';
const thonky = 'https://www.thonky.com/final-fantasy-xiv/duties/thok-ast-thok-hard';

export const thokAstThokMoveset: Moveset = {
  dutyId: 'thok-ast-thok',
  difficulty: 'hard',
  researchedOn,
  sources: [
    { title: "The Lodestone: Thok ast Thok (Hard)", url: lodestone, supports: 'Official duty name, level and party requirements.', accessed: researchedOn },
    { title: "Console Games Wiki: Thok ast Thok (Hard)", url: wiki, supports: 'Phase progression, player-facing tells and responses in the roulette variant.', accessed: researchedOn },
    { title: "Akurosia: Thok ast Thok (Hard)", url: log, supports: 'Named actions and enemy roster from the duty record.', accessed: researchedOn },
    { title: "Thonky: Thok ast Thok (Hard)", url: thonky, supports: 'Independent walkthrough of the roulette variant.', accessed: researchedOn },
    { title: 'Gamer Escape: Thok ast Thok (Hard)', url: gamerEscape, supports: 'Independent cross-check of player-facing attacks and phase behavior.', accessed: researchedOn },
  ],
  audit: {
    on: researchedOn, by: 'Codex heavensward_moveset_audit subagent', method: 'subagent',
    encounters: ['ravana'], added: 2,
    notes: "Two Hard walkthroughs disagree on Seeing Wing and Seeing Tail orientation. Follow the visible shields. Avatar and named follow-up effects remain unconfirmed.",
  },
  encounters: [{
    encounterId: 'ravana',
    entries: [
      { kind: 'cast', name: "Frontal cleave", effect: "Ravana cleaves in front of himself.", sources: [wiki, log], covers: 'cleave' },
      { kind: 'cast', name: "Blinding Blade", effect: "A frontal attack on the main tank can also hit allies facing Ravana.", sources: [wiki, log], covers: 'cleave' },
      { kind: 'cast', name: "The Seeing Wing", effect: "Ravana shields a pair of directions and counters attacks that strike the shield.", sources: [log, gamerEscape, thonky], covers: 'seeing' },
      { kind: 'cast', name: "The Seeing Tail", effect: "Ravana shields the alternate pair of directions. Verify the active shields by sight.", sources: [log, gamerEscape, thonky], covers: 'seeing' },
      { kind: 'debuff', name: "Revenge", effect: "Hitting a shielded direction activates Ravana's counter.", sources: [wiki, log, thonky], covers: 'seeing' },
      { kind: 'cast', name: "Prelude to Slaughter", effect: "An opening blow gives way to fire lanes and then a center-safe donut.", sources: [wiki, log], covers: 'prelude' },
      { kind: 'cast', name: "Slaughter", effect: "A two-way knockback is followed by burning cross lanes and two large player circles.", sources: [wiki, log], lethal: true, covers: 'slaughter' },
      { kind: 'arena', name: "Burning cross", effect: "The fire remains on the floor and inflicts Burn on contact.", sources: [wiki, log], covers: 'slaughter' },
      { kind: 'debuff', name: "Slaughter circles", effect: "Two players carry personal circles into the gaps between the fire lanes.", sources: [wiki, log], covers: 'slaughter' },
      { kind: 'transition', name: "Bloodlust and stances", effect: "Bloodlust signals offensive sequences and the Gana intermission; the later stance changes change which attacks recur.", sources: [wiki, log], covers: 'stance' },
      { kind: 'add', name: "Spirit Gana", effect: "Casts Blizzard and eventually Falling Laughter.", sources: [wiki, log], covers: 'ganas' },
      { kind: 'cast', name: "Blizzard", effect: "A smaller Gana attacks while the add check is active.", sources: [wiki, log], covers: 'ganas' },
      { kind: 'add', name: "Moon Gana", effect: "Casts Fire and begins Falling Laughter sooner than Spirit Gana.", sources: [wiki, log], covers: 'ganas' },
      { kind: 'cast', name: "Fire", effect: "A Moon Gana attacks while the add check is active.", sources: [wiki, log], covers: 'ganas' },
      { kind: 'cast', name: "Falling Laughter", effect: "A Gana that finishes creates a sword for Ravana's ultimate.", sources: [wiki, log], covers: 'ganas' },
      { kind: 'cast', name: "Bloody Fuller", effect: "The party is lifted and unable to act before Chandrahas.", sources: [wiki, log], covers: 'chandrahas' },
      { kind: 'cast', name: "Laughing Moon", effect: "Each leftover sword adds a hit and Vulnerability Up before Chandrahas.", sources: [wiki, log], lethal: true, covers: 'chandrahas' },
      { kind: 'cast', name: "Chandrahas", effect: "A heavy raidwide ends the add check and opens gaps in the fence.", sources: [wiki, log], lethal: true, covers: 'chandrahas' },
      { kind: 'arena', name: "Broken fence", effect: "Later knockbacks can send players through gaps and off the platform.", sources: [wiki, log, thonky], lethal: true, covers: 'pillars' },
      { kind: 'cast', name: "Pillars of Heaven", effect: "A raidwide knocks players away from Ravana; distance reduces damage.", sources: [wiki, log, thonky], lethal: true, covers: 'pillars' },
      { kind: 'cast', name: "Surpanakha", effect: "Repeated directional hits follow a red-marked player.", sources: [wiki, log, thonky], covers: 'surpanakha' },
      { kind: 'cast', name: "The Rose of Hate", effect: "A line attack accompanies the appearance of tethered orbs.", sources: [wiki, log], covers: 'roses' },
      { kind: 'cast', name: "The Rose of Conquest", effect: "The tethered orbs explode on contact and apply Vulnerability Up.", sources: [wiki, log], covers: 'roses' },
      { kind: 'add', name: "Ravana's Will", effect: "The orbs chase their tethered players.", sources: [wiki, log], covers: 'roses' },
      { kind: 'cast', name: "Swift Slaughter", effect: "Numbered players bait successive charges, followed by a donut and a point-blank knockback.", sources: [wiki, log], lethal: true, covers: 'swift' },
      { kind: 'cast', name: "Atma-Linga", effect: "Unavoidable raidwide that can repeat.", sources: [wiki, log], covers: 'atma' },
      { kind: 'cast', name: "Tapasya", effect: "A series of three hits in front of Ravana with light knockback.", sources: [log, gamerEscape], covers: 'tapasya' },
      { kind: 'cast', name: "Blades of Carnage and Liberation", effect: "Named action in the duty record; its separate player-facing tell needs confirmation.", sources: [log] },
      { kind: 'transition', name: "Beetle Avatar", effect: "Named stance action in the duty record; its exact phase boundary needs confirmation.", sources: [log] },
      { kind: 'transition', name: "Dragonfly Avatar", effect: "Named stance action in the duty record; its exact phase boundary needs confirmation.", sources: [log] },
      { kind: 'transition', name: "Scorpion Avatar", effect: "Named stance action in the duty record; its exact phase boundary needs confirmation.", sources: [log] },
      { kind: 'debuff', name: "Damage Up", effect: "Ravana can build Damage Up as the Bloodlust and stance cycle progresses.", sources: [gamerEscape], covers: 'stance' },
      { kind: 'cast', name: "The Rose of Conviction", effect: "A named Ravana action in the Hard duty record. Its distinct Hard-mode effect needs confirmation.", sources: [log] },
    ],
  }],
};
