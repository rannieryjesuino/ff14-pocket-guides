import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/The_Final_Steps_of_Faith';
const log = 'https://ffxivguide.akurosia.org/hw/the-final-steps-of-faith.html';
const gamerEscape = 'https://ffxiv.gamerescape.com/wiki/The_Final_Steps_of_Faith';
const lodestone = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/2caf2e26f12/';
const thonky = 'https://www.thonky.com/final-fantasy-xiv/duties/the-final-steps-of-faith';

export const finalStepsOfFaithMoveset: Moveset = {
  dutyId: 'final-steps-of-faith',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: "The Lodestone: The Final Steps of Faith", url: lodestone, supports: 'Official duty name, level and party requirements.', accessed: researchedOn },
    { title: "Console Games Wiki: The Final Steps of Faith", url: wiki, supports: 'Phase progression, player-facing tells and responses in the roulette variant.', accessed: researchedOn },
    { title: "Akurosia: The Final Steps of Faith", url: log, supports: 'Named actions and enemy roster from the duty record.', accessed: researchedOn },
    { title: "Thonky: The Final Steps of Faith", url: thonky, supports: 'Independent walkthrough of the roulette variant.', accessed: researchedOn },
    { title: 'Gamer Escape: The Final Steps of Faith', url: gamerEscape, supports: 'Independent cross-check of player-facing attacks and phase behavior.', accessed: researchedOn },
  ],
  audit: {
    on: researchedOn, by: 'Codex heavensward_moveset_audit subagent', method: 'subagent',
    encounters: ['nidhogg'], added: 3,
    notes: "Ala Morn cleaves around the tank. Touchdown and Volley Fire remain log-only.",
  },
  encounters: [{
    encounterId: 'nidhogg',
    entries: [
      { kind: 'cast', name: "The Scarlet Whisper", effect: "Nidhogg cleaves toward the highest-enmity player.", sources: [wiki, log, thonky], covers: 'whisper' },
      { kind: 'cast', name: "Deafening Bellow", effect: "A raidwide that may repeat before the next mechanic.", sources: [wiki, log], covers: 'bellow' },
      { kind: 'cast', name: "Horrid Roar", effect: "A brief slash warns of circles under players; leave the marked area.", sources: [wiki, log], covers: 'roar' },
      { kind: 'cast', name: "Hot Wing", effect: "The sides of the platform are hit; the head-to-tail strip is safe.", sources: [wiki, log], covers: 'wings' },
      { kind: 'cast', name: "Hot Tail", effect: "The strip that was safe for Hot Wing becomes the danger lane.", sources: [wiki, log], covers: 'wings' },
      { kind: 'cast', name: "Cauterize", effect: "Nidhogg flies to the rim before crossing the arena along a broad lane.", sources: [wiki, log], covers: 'cauterize' },
      { kind: 'transition', name: "Add intermission", effect: "Nidhogg leaves and summons three shadows.", sources: [wiki, log], covers: 'adds' },
      { kind: 'add', name: "Shadow Falak", effect: "One tank holds it; Electric Predation is a cone.", sources: [wiki, log], covers: 'adds' },
      { kind: 'cast', name: "Electric Predation", effect: "Shadow Falak cleaves in front of itself.", sources: [wiki, log], covers: 'adds' },
      { kind: 'add', name: "Shadow Brobinyak", effect: "The second tank holds it away from the party.", sources: [wiki, log], covers: 'adds' },
      { kind: 'cast', name: "The Serpent's Apple", effect: "Shadow Brobinyak deals a frontal hit while the adds are active.", sources: [wiki, log], covers: 'adds' },
      { kind: 'add', name: "Shadow Dragon", effect: "It ignores enmity and attacks randomly; avoid its swipes.", sources: [wiki, log], covers: 'adds' },
      { kind: 'cast', name: "Ripper Claw", effect: "The untankable Shadow Dragon pulls back its arm then swipes, applying Damage Down on hit.", sources: [wiki, log], covers: 'adds' },
      { kind: 'cast', name: "Mortal Chorus", effect: "Nidhogg knocks the party back while changing to the humanoid form.", sources: [wiki, log], covers: 'chorus' },
      { kind: 'cast', name: "Final Chorus", effect: "A heavy raidwide follows the knockback; unfinished adds can cause a wipe.", sources: [wiki, log], lethal: true, covers: 'chorus' },
      { kind: 'cast', name: "Ala Morn", effect: "The humanoid form hits hard in front of the boss and can cleave other players.", sources: [log, gamerEscape], covers: 'ala' },
      { kind: 'cast', name: "Drachenlance", effect: "The humanoid form uses a frontal strike; keep the group out of the front.", sources: [wiki, log, thonky], covers: 'ala' },
      { kind: 'cast', name: "Geirskogul", effect: "A straight line targets a player; step out of its lane.", sources: [wiki, log], covers: 'geirskogul' },
      { kind: 'cast', name: "High Jump", effect: "Marked players drop damaging circles and leave lingering ground hazards.", sources: [wiki, log], covers: 'jump' },
      { kind: 'arena', name: "High Jump puddles", effect: "The landing areas persist and apply Bleeding on contact.", sources: [wiki, log], covers: 'jump' },
      { kind: 'cast', name: "Super Jump", effect: "A proximity hit follows alongside Geirskogul lanes.", sources: [wiki, log, thonky], covers: 'superjump' },
      { kind: 'cast', name: "Bloodrage", effect: "Raidwide damage marks the return to dragon form.", sources: [wiki, log, thonky], covers: 'bloodrage' },
      { kind: 'cast', name: "Akh Morn", effect: "Repeated stack hits on one player; stay stacked until the last hit.", sources: [wiki, log], lethal: true, covers: 'akh' },
      { kind: 'add', name: "The Scarlet Price", effect: "Final-phase fireballs explode in cardinal cross lanes.", sources: [wiki, log], covers: 'flame' },
      { kind: 'cast', name: "Flame Blast", effect: "The fireballs' north-south and east-west lanes detonate together.", sources: [wiki, log], covers: 'flame' },
      { kind: 'cast', name: "Touchdown", effect: "A named action in the duty log; the separate Normal-mode landing effect needs confirmation.", sources: [log] },
      { kind: 'cast', name: "Volley Fire", effect: "A named action without a confirmed source in the duty log.", sources: [log] },
      { kind: 'debuff', name: "Fear", effect: "Horrid Roar frightens players caught in its circles.", sources: [gamerEscape], covers: 'roar' },
      { kind: 'cast', name: "Shadow Dragon fireball", effect: "The untankable dragon can also spit fireballs at players.", sources: [gamerEscape], covers: 'adds' },
      { kind: 'add', name: "High Jump shadow clones", effect: "High Jump leaves copies that follow with Geirskogul lines.", sources: [gamerEscape], covers: 'superjump' },
    ],
  }],
};
