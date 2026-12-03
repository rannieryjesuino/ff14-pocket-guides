import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/The_Limitless_Blue_(Hard)';
const log = 'https://ffxivguide.akurosia.org/hw/the-limitless-blue-hard.html';
const auditSource = 'https://ffxiv.gamerescape.com/wiki/The_Limitless_Blue_(Hard)';
const lodestone = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/26fe48f4631/';
const thonky = 'https://www.thonky.com/final-fantasy-xiv/duties/the-limitless-blue-hard';

export const limitlessBlueMoveset: Moveset = {
  dutyId: 'limitless-blue',
  difficulty: 'hard',
  researchedOn,
  sources: [
    { title: "The Lodestone: The Limitless Blue (Hard)", url: lodestone, supports: 'Official duty name, level and party requirements.', accessed: researchedOn },
    { title: "Console Games Wiki: The Limitless Blue (Hard)", url: wiki, supports: 'Phase progression, player-facing tells and responses in the roulette variant.', accessed: researchedOn },
    { title: "Akurosia: The Limitless Blue (Hard)", url: log, supports: 'Named actions and enemy roster from the duty record.', accessed: researchedOn },
    { title: "Thonky: The Limitless Blue (Hard)", url: thonky, supports: 'Independent walkthrough of the roulette variant.', accessed: researchedOn },
    { title: "Gamer Escape: The Limitless Blue (Hard)", url: auditSource, supports: 'Independent cross-check of phase behavior and player-facing responses.', accessed: researchedOn },
  ],
  audit: {
    on: researchedOn, by: 'Codex heavensward_moveset_audit subagent', method: 'subagent',
    encounters: ['bismarck'], added: 2,
    notes: "Gamer Escape and Thonky confirm the boarding, weather and add checks. Sources differ on details of falling recovery and late Vundu counts. Some named wind, bubble and weather actions remain unconfirmed.",
  },
  encounters: [{
    encounterId: 'bismarck',
    entries: [
      { kind: 'arena', name: "Island edge", effect: "The island has no railing and falling is lethal.", sources: [wiki, log, thonky], lethal: true, covers: 'island' },
      { kind: 'enrage', name: "Island integrity", effect: "Repeated rams can destroy the platform and wipe the party.", sources: [wiki, log, thonky], lethal: true, covers: 'island' },
      { kind: 'cast', name: "Opening ram", effect: "The pull begins with an island hit that stuns the group.", sources: [wiki, log, thonky], covers: 'island' },
      { kind: 'cast', name: "Cetacean Rage", effect: "Bismarck dives and rams the island unless the field absorbs part of the damage.", sources: [wiki, log, thonky], covers: 'island' },
      { kind: 'arena', name: "Magitek Field Generator", effect: "Activating the generator during the dive shields the island until Breach Blast breaks it.", sources: [wiki, log, thonky], covers: 'island' },
      { kind: 'add', name: "Lan'maii Vundu", effect: "A Vundu add on the island; take aggro and defeat it before boarding.", sources: [wiki, log], covers: 'vundu' },
      { kind: 'add', name: "Vuk'maii Vundu", effect: "A Vundu add whose wind attacks can knock players off the floor.", sources: [wiki, log], lethal: true, covers: 'vundu' },
      { kind: 'cast', name: "Howling Wing", effect: "A named wing attack in the Vundu roster; the tell needs confirmation.", sources: [log] },
      { kind: 'cast', name: "Powerful Gust", effect: "Vundu wind attack listed in the log; the exact tell needs confirmation.", sources: [log] },
      { kind: 'cast', name: "Extreme Wind", effect: "Vundu wind attack listed in the log; the exact tell needs confirmation.", sources: [log] },
      { kind: 'cast', name: "Morrowmotes", effect: "A named Vundu action whose effect needs confirmation.", sources: [log] },
      { kind: 'arena', name: "Dragonkillers", effect: "Two prompts enable the chain launchers; both are needed to pull Bismarck alongside.", sources: [wiki, log, thonky], covers: 'boarding' },
      { kind: 'cast', name: "Hardsilver Chain", effect: "Both Dragonkillers' chains secure Bismarck for a boarding window.", sources: [wiki, log, thonky], covers: 'boarding' },
      { kind: 'add', name: "Chitin Carapace", effect: "Damage only counts while standing on Bismarck's back.", sources: [wiki, log, thonky], covers: 'boarding' },
      { kind: 'cast', name: "Writhe", effect: "Bismarck ends a boarding window by throwing riders back onto the island.", sources: [wiki, log, thonky], covers: 'boarding' },
      { kind: 'debuff', name: "Boarding damage", effect: "Standing on Bismarck inflicts periodic damage on boarders.", sources: [wiki, log, thonky], covers: 'boarding' },
      { kind: 'add', name: "Ul'sanuwa", effect: "The tanks split Ul'sanuwa from So'sanuwa; it has a frontal attack.", sources: [wiki, log, thonky], covers: 'sanuwa' },
      { kind: 'add', name: "So'sanuwa", effect: "The tanks split So'sanuwa from Ul'sanuwa; it has a frontal attack.", sources: [wiki, log, thonky], covers: 'sanuwa' },
      { kind: 'cast', name: "Wet Fin", effect: "The Ul'sanuwa action is listed in the logs; keep the add faced away.", sources: [wiki, log, thonky], covers: 'sanuwa' },
      { kind: 'cast', name: "Dry Fin", effect: "The So'sanuwa action is listed in the logs; keep the add faced away.", sources: [wiki, log, thonky], covers: 'sanuwa' },
      { kind: 'debuff', name: "Sanuwa proximity tether", effect: "Adjacent Sanuwa gain damage resistance.", sources: [wiki, log, thonky], covers: 'sanuwa' },
      { kind: 'arena', name: "Roaming tornadoes", effect: "Moving wind hazards launch players who touch them.", sources: [wiki, log], covers: 'tornado' },
      { kind: 'arena', name: "Exploding bubbles", effect: "Bubbles form hazards on the island during the Sanuwa section.", sources: [wiki, log], covers: 'tornado' },
      { kind: 'cast', name: "Breach Blast", effect: "Surviving Sanuwa increase the raidwide's damage; the blast destroys the generator.", sources: [wiki, log, thonky], lethal: true, covers: 'breach' },
      { kind: 'add', name: "Corona", effect: "The exposed boss target can be hit only while boarded after Breach Blast.", sources: [wiki, log, thonky], covers: 'boarding' },
      { kind: 'transition', name: "Weather change", effect: "The weather tells the party whether to destroy the Vapor Bubbles or leave them standing.", sources: [wiki, log, thonky], covers: 'weather' },
      { kind: 'add', name: "Vapor Bubble", effect: "Bubbles absorb strikes in thunder; in rain, destroy them to prevent extra damage.", sources: [wiki, log, thonky], covers: 'weather' },
      { kind: 'cast', name: "Water Cannon", effect: "Vapor Bubbles threaten players with water attacks if left up in rain.", sources: [wiki, log, thonky], covers: 'weather' },
      { kind: 'cast', name: "Lightning Bolt", effect: "Thunder can hit players when bubbles are destroyed instead of absorbing it.", sources: [wiki, log, thonky], lethal: true, covers: 'weather' },
      { kind: 'cast', name: "Baleen Bomb", effect: "Named Bismarck action; its Hard-mode target and tell need confirmation.", sources: [log] },
      { kind: 'cast', name: "Thunderhead", effect: "Named Bismarck action; its role in Hard weather checks needs confirmation.", sources: [log] },
      { kind: 'cast', name: "Deep Draught", effect: "Named Bismarck action; its Hard-mode effect needs confirmation.", sources: [log] },
      { kind: 'cast', name: "Primal Tears", effect: "Named Bismarck action; its Hard-mode effect needs confirmation.", sources: [log] },
      { kind: 'cast', name: "Vacuum Wave", effect: "Named Bismarck action; its Hard-mode effect needs confirmation.", sources: [log] },
      { kind: 'cast', name: "Magicked Bubble", effect: "Named Bismarck action; the exact link to the visible bubbles needs confirmation.", sources: [log] },
      { kind: 'cast', name: "Whale Song", effect: "Named Bismarck action; its Hard-mode effect needs confirmation.", sources: [log] },
      { kind: 'cast', name: "Windcaller", effect: "Named Bismarck action; the exact link to the tornadoes needs confirmation.", sources: [log] },
      { kind: 'cast', name: "Atmospheric Disruption", effect: "Named Bismarck action; its specific Hard-mode weather tell needs confirmation.", sources: [log] },
      { kind: 'cast', name: "Shrug", effect: "Named Bismarck action; its relation to the boarding exit needs confirmation.", sources: [log] },
      { kind: 'debuff', name: "Whaleback", effect: "The boarding status allows damage to the Carapace or Corona while aboard.", sources: [auditSource], covers: 'boarding' },
      { kind: 'arena', name: "Sanuwa-phase water circles", effect: "Blue ground circles are a separate hazard from the moving tornadoes.", sources: [auditSource], covers: 'tornado' },
    ],
  }],
};
