import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Containment_Bay_Z1T9';
const log = 'https://ffxivguide.akurosia.org/hw/containment-bay-z1t9.html';
const auditSource = 'https://ffxiv.gamerescape.com/wiki/Containment_Bay_Z1T9';
const lodestone = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/8ff3c52798c/';

export const containmentBayZ1T9Moveset: Moveset = {
  dutyId: 'containment-bay-z1t9',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: "The Lodestone: Containment Bay Z1T9", url: lodestone, supports: 'Official duty name, level and party requirements.', accessed: researchedOn },
    { title: "Console Games Wiki: Containment Bay Z1T9", url: wiki, supports: 'Phase progression, player-facing tells and responses in the roulette variant.', accessed: researchedOn },
    { title: "Akurosia: Containment Bay Z1T9", url: log, supports: 'Named actions and enemy roster from the duty record.', accessed: researchedOn },
    { title: "Gamer Escape: Containment Bay Z1T9", url: auditSource, supports: 'Independent cross-check of phase behavior and player-facing responses.', accessed: researchedOn },
  ],
  audit: {
    on: researchedOn, by: 'Codex heavensward_moveset_audit subagent', method: 'subagent',
    encounters: ['zurvan'], added: 2,
    notes: "Normal sources confirm the fire rim, The Purge, and Fire III after Tyrfing. Meracydian Meteor raises the gauge and deals heavy damage. Meteor count varies across sources, so the diagram is illustrative.",
  },
  encounters: [{
    encounterId: 'zurvan',
    entries: [
      { kind: 'arena', name: "Collapsing platform", effect: "Quarters fall starting at the east and progressing counterclockwise; leave each before it drops.", sources: [wiki, log], lethal: true, covers: 'floor' },
      { kind: 'transition', name: "Lower arena", effect: "The last section drops the party to the lower platform.", sources: [wiki, log], covers: 'floor' },
      { kind: 'cast', name: "Metal Cutter", effect: "A frontal cleave on the main tank occurs on both platforms.", sources: [log, auditSource], covers: 'cutter' },
      { kind: 'cast', name: "Flare Star", effect: "Circular attacks appear on the floor while the platform is collapsing.", sources: [wiki, log], covers: 'flare' },
      { kind: 'cast', name: "Soar", effect: "Zurvan leaps, then passes across the arena with copies along straight lanes.", sources: [wiki, log], covers: 'soar' },
      { kind: 'cast', name: "Flaming Halberd", effect: "Targeted players move their circles away from the party; fire persists on the floor.", sources: [wiki, log], covers: 'halberd' },
      { kind: 'cast', name: "Demonic Dive", effect: "The party shares an impact on one stack target after the spreads.", sources: [wiki, log], covers: 'dive' },
      { kind: 'cast', name: "Wave Cannon", effect: "Zurvan faces a target and fires down a line; sidestep the lane.", sources: [wiki, log], covers: 'wave' },
      { kind: 'arena', name: "Ice puddle", effect: "Standing in the ice under Zurvan slows and damages players.", sources: [wiki, log], covers: 'biting' },
      { kind: 'cast', name: "Biting Halberd", effect: "A very wide cone leaves an opening behind Zurvan.", sources: [wiki, log], covers: 'biting' },
      { kind: 'cast', name: "Southern Cross", effect: "Player positions bait ice circles; leave the area once the circles are placed.", sources: [wiki, log], covers: 'cross' },
      { kind: 'cast', name: "Ciclicle", effect: "An outer donut leaves the area close to Zurvan safe.", sources: [wiki, log], covers: 'ciclicle' },
      { kind: 'cast', name: "Tail End", effect: "A large point-blank circle forces players away from Zurvan.", sources: [wiki, log], covers: 'tail' },
      { kind: 'add', name: "Execrated Thew", effect: "Small adds spawn during the intermission; tank and group them.", sources: [wiki, log], covers: 'adds' },
      { kind: 'add', name: "Execrated Will", effect: "Heavier melee adds appear in the later waves.", sources: [wiki, log], covers: 'adds' },
      { kind: 'cast', name: "Hard Thrust", effect: "A Will's hard tank hit is logged during the add waves.", sources: [wiki, log], covers: 'adds' },
      { kind: 'cast', name: "Berserk", effect: "A Will buffs itself while alive.", sources: [wiki, log], covers: 'adds' },
      { kind: 'add', name: "Execrated Wit", effect: "Caster add that should be focused as soon as it appears.", sources: [wiki, log, auditSource], covers: 'meteor' },
      { kind: 'cast', name: "Comet", effect: "The Wit drops marked ground circles while it is alive.", sources: [wiki, log], covers: 'meteor' },
      { kind: 'cast', name: "Meracydian Meteor", effect: "A completed cast does heavy raid damage and contributes to the intermission gauge.", sources: [log, auditSource], covers: 'meteor' },
      { kind: 'cast', name: "Ahura Mazda", effect: "A raidwide closes the add intermission. The longer the phase runs, the stronger the hit.", sources: [log, auditSource], covers: 'ahura' },
      { kind: 'cast', name: "Broken Seal", effect: "Colored player statuses must be matched to meteor towers.", sources: [wiki, log], covers: 'seal' },
      { kind: 'debuff', name: "Infinite Fire", effect: "Players with fire soak orange/red meteor markers.", sources: [wiki, log], covers: 'seal' },
      { kind: 'debuff', name: "Infinite Ice", effect: "Players with ice soak white/blue meteor markers.", sources: [wiki, log], covers: 'seal' },
      { kind: 'arena', name: "Fire and ice meteors", effect: "Each meteor needs a matching soak; a missed or mismatched one debuffs the party.", sources: [wiki, log], covers: 'seal' },
      { kind: 'cast', name: "Tyrfing", effect: "The tankbuster hits several times and gains additional strikes on later uses.", sources: [wiki, log], covers: 'tyrfing' },
      { kind: 'cast', name: "Ice and Fire", effect: "A named Zurvan action; its distinct tell needs confirmation.", sources: [log] },
      { kind: 'cast', name: "Fire III", effect: "A follow-up hit after the Tyrfing series.", sources: [log, auditSource], covers: 'tyrfing' },
      { kind: 'cast', name: "The Purge", effect: "The opening platform gives way to the lower arena after the collapsing sections.", sources: [log, auditSource], covers: 'floor' },
      { kind: 'cast', name: "Sarva", effect: "A named Zurvan action; its relationship to the ice field needs confirmation.", sources: [log] },
      { kind: 'cast', name: "The North Star", effect: "A named Zurvan action; its individual link to a tower color needs confirmation.", sources: [log] },
      { kind: 'cast', name: "The South Star", effect: "A named Zurvan action; its individual link to a tower color needs confirmation.", sources: [log] },
      { kind: 'cast', name: "Twin Spirit", effect: "A named Infinity action in the duty record; its Normal-mode effect needs confirmation.", sources: [log] },
      { kind: 'arena', name: "Lower arena fire rim", effect: "Touching the ring of fire around the lower arena is lethal.", sources: [auditSource], lethal: true, covers: 'edge' },
      { kind: 'arena', name: "Southern Cross ice puddles", effect: "Temporary ice circles appear at baited positions and must be left before impact.", sources: [auditSource], covers: 'cross' },
    ],
  }],
};
