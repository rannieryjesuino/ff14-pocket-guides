import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Containment_Bay_S1T7';
const log = 'https://ffxivguide.akurosia.org/hw/containment-bay-s1t7.html';
const gamerEscape = 'https://ffxiv.gamerescape.com/wiki/Containment_Bay_S1T7';
const lodestone = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/08c9d224d28/';

export const containmentBayS1T7Moveset: Moveset = {
  dutyId: 'containment-bay-s1t7',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: "The Lodestone: Containment Bay S1T7", url: lodestone, supports: 'Official duty name, level and party requirements.', accessed: researchedOn },
    { title: "Console Games Wiki: Containment Bay S1T7", url: wiki, supports: 'Phase progression, player-facing tells and responses in the roulette variant.', accessed: researchedOn },
    { title: "Akurosia: Containment Bay S1T7", url: log, supports: 'Named actions and enemy roster from the duty record.', accessed: researchedOn },
    { title: 'Gamer Escape: Containment Bay S1T7', url: gamerEscape, supports: 'Independent cross-check of player-facing attacks and phase behavior.', accessed: researchedOn },
  ],
  audit: {
    on: researchedOn, by: 'Codex heavensward_moveset_audit subagent', method: 'subagent',
    encounters: ['sephirot'], added: 1,
    notes: "Normal Gamer Escape identifies Impact of Hod as the sweep. The distinct Pillar of Severity log name remains unresolved. The duty log spells Ein.",
  },
  encounters: [{
    encounterId: 'sephirot',
    entries: [
      { kind: 'cast', name: "Fiendish Rage", effect: "A single marked player needs the party to share the hit.", sources: [wiki, log], covers: 'rage' },
      { kind: 'cast', name: "Ratzon", effect: "Multiple players receive personal circles that must be separated.", sources: [wiki, log], covers: 'ratzon' },
      { kind: 'cast', name: "Ein", effect: "Sephirot turns and raises both arms before hitting the half in front of him.", sources: [wiki, log], covers: 'ein' },
      { kind: 'debuff', name: "Vulnerability Up", effect: "The opening half-arena strike applies vulnerability if it connects.", sources: [wiki, log], covers: 'ein' },
      { kind: 'cast', name: "Chesed", effect: "Sephirot winds up a heavy punch aimed at the main tank.", sources: [log, gamerEscape], covers: 'chesed' },
      { kind: 'add', name: "Binah", effect: "Small adds take priority over Cochma in the first intermission and recur later.", sources: [wiki, log], covers: 'adds' },
      { kind: 'add', name: "Cochma", effect: "Larger adds follow Binah in kill priority.", sources: [wiki, log], covers: 'adds' },
      { kind: 'cast', name: "Empty Hand", effect: "Cochma uses a frontal hit on its tank.", sources: [log, gamerEscape], covers: 'adds' },
      { kind: 'cast', name: "Ein Sof Ohr", effect: "A raidwide accompanies the change to the giant form.", sources: [wiki, log], covers: 'transition' },
      { kind: 'transition', name: "Giant form", effect: "Sephirot grows after the first add wave and the platform edge becomes lethal.", sources: [wiki, log], lethal: true, covers: 'transition' },
      { kind: 'arena', name: "Open platform", effect: "The final phase allows knockbacks and movement to send players off the platform.", sources: [wiki, log], lethal: true, covers: 'mercy' },
      { kind: 'cast', name: "Pillar of Mercy", effect: "Blue floor circles mark fist impacts that knock players away from their centers.", sources: [wiki, log], lethal: true, covers: 'mercy' },
      { kind: 'cast', name: "Earth Shaker", effect: "Two marked players bait separate broad attacks; keep the party out of both paths.", sources: [wiki, log], covers: 'earth' },
      { kind: 'add', name: "Storm of Words", effect: "Kill before Revelation so its air current can appear.", sources: [wiki, log], lethal: true, covers: 'storm' },
      { kind: 'enrage', name: "Revelation", effect: "A completed cast can wipe the party and denies the air current.", sources: [wiki, log], lethal: true, covers: 'storm' },
      { kind: 'add', name: "Coronal Wind", effect: "The current left by Storm of Words launches players when they stand on it.", sources: [wiki, log], lethal: true, covers: 'wind' },
      { kind: 'cast', name: "Ascension", effect: "The current throws players up above the sweep.", sources: [wiki, log], covers: 'wind' },
      { kind: 'cast', name: "Pillar of Severity", effect: "A named Normal-mode action. Its relationship to Impact of Hod still needs confirmation.", sources: [log] },
      { kind: 'cast', name: "Da'at", effect: "After the sweep, separate to keep the targeted beam damage from overlapping.", sources: [wiki, log], covers: 'daat' },
      { kind: 'cast', name: "Fiendish Wail", effect: "Two red towers require a player in each to prevent party damage.", sources: [wiki, log], lethal: true, covers: 'towers' },
      { kind: 'cast', name: "Malkuth", effect: "A wind knockback from Sephirot precedes the Storm of Words and Binah spawns.", sources: [log, gamerEscape], covers: 'malkuth' },
      { kind: 'cast', name: "Yesod", effect: "Ground circles target player positions near the knockback impacts.", sources: [log, gamerEscape], covers: 'yesod' },
      { kind: 'cast', name: "Tiferet", effect: "An early raidwide damages the entire party.", sources: [log, gamerEscape], covers: 'tiferet' },
      { kind: 'cast', name: "Gevurah Chesed", effect: "A named Normal-mode action; the response and damage pattern need confirmation.", sources: [log] },
      { kind: 'cast', name: "Chesed Gevurah", effect: "A named Normal-mode action; the response and damage pattern need confirmation.", sources: [log] },
      { kind: 'cast', name: "Life Force", effect: "A named Normal-mode action; the phase and tell need confirmation.", sources: [log] },
      { kind: 'cast', name: "Impact of Hod", effect: "A lethal sweep across the platform is avoided by riding the Coronal Wind.", sources: [log, gamerEscape], lethal: true, covers: 'wind' },
      { kind: 'cast', name: "Triple Trial", effect: "A frontal cone threatens anyone in front of Sephirot.", sources: [log, gamerEscape], covers: 'triple' },
      { kind: 'cast', name: "Spirit", effect: "Paired green and orange orbs signal a raidwide.", sources: [log, gamerEscape], covers: 'spirit' },
      { kind: 'transition', name: "Add-phase gauge", effect: "Clear both Binah and Cochma waves before the gauge strengthens Ein Sof Ohr.", sources: [gamerEscape], covers: 'transition' },
    ],
  }],
};
