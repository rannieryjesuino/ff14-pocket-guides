import type { Moveset } from '../moveset';

const researchedOn = '2026-12-06';
const timeline = "https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/05-shb/raid/e5n.txt";
const triggers = "https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/05-shb/raid/e5n.ts";
const wiki = "https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Verse:_Fulmination";

export const edensVerseFulminationMoveset: Moveset = {
  dutyId: "edens-verse-fulmination",
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: "Cactbot Normal timeline — Eden's Verse: Fulmination", url: timeline, supports: "Normal action names and phase order; timeline offsets are not player timings.", accessed: researchedOn },
    { title: "Cactbot Normal triggers — Eden's Verse: Fulmination", url: triggers, supports: "Normal markers and action responses.", accessed: researchedOn },
    { title: "FFXIV Community Wiki — Eden's Verse: Fulmination", url: wiki, supports: "Independent Normal encounter description and responses.", accessed: researchedOn },
  ],
  sourceGap: 'No current-patch combat log or gameplay was inspected; exact timing, undocumented geometry, and uncertain action-to-visual mappings remain unverified.',
  audit: { on: researchedOn, by: 'GPT 6.1 Terra high /root/audit_e5 (session 01a24b93-5f8c-7881-a6d5-34c8bd2ed2b4)', method: 'subagent', encounters: ['ramuh'], added: 2, notes: 'Impact landing, Volt Strike visual mapping and Parting Clouds cast status unconfirmed; no Normal enrage established.' },
  encounters: [
    {
      encounterId: "ramuh",
      entries: [
        { kind: 'arena', name: 'Stormcloud hazards', effect: 'Placed clouds persist and repeatedly strike their area; stay clear and place them apart.', sources: [wiki], covers: 'clouds' },
        { kind: 'arena', name: 'Open arena edge', effect: 'Falls are possible, including during Tribunal knockback; fallen players can be raised after a delay.', sources: [wiki], lethal: true, covers: 'tribunal' },
        { kind: "cast", name: "Crippling Blow", effect: "Tankbuster: mitigate and heal.", sources: [timeline, wiki], covers: 'crippling' },
        { kind: "cast", name: "Stratospear Summons", effect: "Spears land; identify the shorter spear before Judgment Jolt.", sources: [timeline, wiki], covers: 'spears' },
        { kind: "cast", name: "Impact", effect: "Spear landing action; exact visible mapping remains unverified.", sources: [timeline, wiki] },
        { kind: "cast", name: "Judgment Jolt", effect: "Spear explosions create lightning orbs; avoid the blast.", sources: [timeline, wiki], covers: 'spears' },
        { kind: "arena", name: "Lightning orbs", effect: "Collect orbs to gain Surge Protection before the empowered raidwide.", sources: [timeline, wiki], covers: 'divine' },
        { kind: "debuff", name: "Surge Protection", effect: "Collect one or two stacks; a fourth orb causes a healing-received penalty.", sources: [timeline, wiki], covers: 'divine' },
        { kind: "cast", name: "Stormcloud Summons", effect: "Marked players place clouds apart near the edge; do not merge them.", sources: [timeline, wiki], covers: 'clouds' },
        { kind: "cast", name: "Parting Clouds", effect: "Merged clouds cause raidwide damage and Damage Down.", sources: [wiki], covers: 'clouds' },
        { kind: "cast", name: "Judgment Volts", effect: "Raidwide damage; heal and mitigate.", sources: [timeline, wiki], covers: 'volts' },
        { kind: "cast", name: "Fury's Bolt", effect: "Empowers the following attack.", sources: [timeline, wiki], covers: 'divine' },
        { kind: "cast", name: "Divine Judgment Volts", effect: "Empowered raidwide: obtain at least one Surge Protection stack first.", sources: [timeline, wiki], covers: 'divine' },
        { kind: "cast", name: "Tribunal Summons", effect: "Summons Will of Ramuh or Ixion charges.", sources: [timeline, wiki] },
        { kind: "add", name: "Will of Ramuh", effect: "Center charge and knockback; stand beside the lane and prepare for the push.", sources: [timeline, wiki], covers: 'tribunal' },
        { kind: "cast", name: "Deadly Discharge", effect: "Will of Ramuh charge and knockback; avoid the lane.", sources: [timeline, wiki], covers: 'tribunal' },
        { kind: "add", name: "Will of Ixion", effect: "Multiple charging figures leave a safe lane.", sources: [timeline, wiki] },
        { kind: "cast", name: "Gallop", effect: "Ixion charges across lanes; find the safe lane.", sources: [timeline, wiki] },
        { kind: "cast", name: "Thunderstorm", effect: "Dodge ground-targeted circular attacks.", sources: [timeline, wiki] },
        { kind: "cast", name: "Volt Strike", effect: "Repeated attack in timeline; exact association with visible circles is unverified.", sources: [timeline, wiki] },
        { kind: "transition", name: "Later combinations", effect: "Clouds, spears, charges, knockback and ground circles overlap later.", sources: [timeline, wiki] },
      ],
    },
  ],
};
