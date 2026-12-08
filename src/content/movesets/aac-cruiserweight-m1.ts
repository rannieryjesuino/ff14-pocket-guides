import type { Moveset } from '../moveset';

const wiki = 'https://ffxiv.consolegameswiki.com/wiki/AAC_Cruiserweight_M1';
const icy = 'https://www.icy-veins.com/ffxiv/aac-cruiserweight-m1-normal-raid-guide';
const researchedOn = '2026-12-08';

export const aacCruiserweightM1Moveset: Moveset = {
  dutyId: 'aac-cruiserweight-m1', difficulty: 'normal', researchedOn,
  sources: [
    { title: 'Square Enix — Patch 7.2 notes', url: 'https://na.finalfantasyxiv.com/lodestone/topics/detail/3c4910f373e497acd3428c37f6358e341e4cc06d', supports: 'Normal Cruiserweight tier level, item level, party size and release.', accessed: researchedOn },
    { title: 'Square Enix — AAC Cruiserweight M1', url: 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/ab1b1344b17/', supports: 'Official duty metadata (linked by wiki; automated access unavailable).', accessed: researchedOn },
    { title: 'FFXIV Online Wiki — AAC Cruiserweight M1', url: wiki, supports: 'Normal encounter walkthrough and mechanics.', accessed: researchedOn },
    { title: 'Icy Veins — AAC Cruiserweight M1 Normal', url: icy, supports: 'Independent Normal mechanics and strategy.', accessed: researchedOn },
  ],
  sourceGap: 'No live or raw combat-log verification; exact enrage is not established. Sources differ on Full Beat target and whether Eighth Beats markers are stacks or spreads; do not assume either without another witness.',
  audit: { on: '2026-12-08', by: 'Codex independent m2 subagent', method: 'subagent', encounters: ['dancing-green'], added: 3, notes: 'Blind Normal-source research preceded comparison. Eighth Beats stack versus spread remains disputed; no raw combat log or footage checked.' },
  encounters: [{ encounterId: 'dancing-green', entries: [
    { kind: 'arena', name: 'Disco floor and edge', effect: 'An eight-by-eight tiled floor is surrounded by a damaging boundary; touching it can kill.', sources: [wiki, icy], lethal: true },
    { kind: 'debuff', name: 'Vulnerability Up', effect: 'Avoidable attacks can inflict vulnerability stacks.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Do the Hustle', effect: 'The indicated side of the boss is cleaved across half the arena.', sources: [wiki, icy] },
    { kind: 'cast', name: '2-snap Twist', effect: 'Two cleaves strike the indicated half, then one strikes the opposite half.', sources: [wiki, icy], covers: 'twist' },
    { kind: 'cast', name: '4-snap Twist', effect: 'Four cleaves strike the indicated half, followed by one on the opposite half.', sources: [wiki, icy], covers: 'twist' },
    { kind: 'cast', name: 'Deep Cut', effect: 'Telegraphed conal tankbusters target both tanks.', sources: [wiki, icy], covers: 'deep-cut' },
    { kind: 'cast', name: 'Funky Floor', effect: 'Alternating checkerboard tiles detonate in successive sets; later overlaps a Twist.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Full Beat', effect: 'A marked player shares damage with the party during the checkerboard sequence; sources differ on target selection.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Disco Infernal', effect: 'Raidwide damage applies two timed debuffs and summons moving spotlights; stand in a spotlight at each expiry.', sources: [wiki, icy], covers: 'spotlight' },
    { kind: 'debuff', name: 'Burn Baby Burn', effect: 'Timed debuffs require the player to be in a spotlight on expiry or suffer heavy damage and a stun.', sources: [wiki, icy], covers: 'spotlight' },
    { kind: 'arena', name: 'Moving spotlights', effect: 'Spotlights move across the floor; safe spotlights must be found again for the second expiry.', sources: [wiki, icy], covers: 'spotlight' },
    { kind: 'debuff', name: 'Spotlightless', effect: 'Missing a spotlight at debuff expiry briefly stuns the player.', sources: [wiki], covers: 'spotlight' },
    { kind: 'debuff', name: 'In the Spotlight', effect: 'Successfully standing in a spotlight briefly incapacitates the player.', sources: [wiki], covers: 'spotlight' },
    { kind: 'debuff', name: 'Grooviness gauge', effect: 'Successful dancer-sequence dodges raise the gauge, missed dodges lower it; performance affects the finale and flawless party play grants limit gauge.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Celebrate Good Times', effect: 'Party-wide magical damage.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Ride the Waves', effect: 'Rows of moving line attacks travel south; different columns are safe in successive sets and a Twist overlaps.', sources: [wiki, icy] },
    { kind: 'transition', name: 'Directional Disregard', effect: 'The boss moves north and becomes omnidirectional before the dancer sequence.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Ensemble Assemble', effect: 'Summons eight untargetable backup dancers at the north edge.', sources: [wiki, icy] },
    { kind: 'add', name: 'Frogtourage backup dancers', effect: 'Eight dancers pose in sequence to telegraph the later half-room cleave directions.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Arcady Night Fever', effect: 'Dancers raise one hand each in sequence; remember the directions for the following cleaves.', sources: [wiki, icy] },
    { kind: 'cast', name: "Let's Dance!", effect: 'Eight successive half-room cleaves follow the dancers’ indicated directions in order.', sources: [wiki, icy] },
    { kind: 'cast', name: "Let's Pose!", effect: 'Party-wide damage depends on the Grooviness gauge; perfect individual dodges grant a damage buff.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Frogtourage', effect: 'Two dancers trace sections of the floor that later become dangerous.', sources: [wiki, icy] },
    { kind: 'cast', name: 'Moonburn', effect: 'The floor sections traced by Frogtourage dancers explode.', sources: [wiki] },
    { kind: 'cast', name: 'Eighth Beats', effect: 'All players receive markers; sources disagree whether these are stack or spread markers.', sources: [wiki, icy] },
    { kind: 'transition', name: 'Later combinations and repeat', effect: 'Checkerboard, Twists, spotlights and dancer floor attacks combine; mechanics then repeat.', sources: [wiki, icy] },
  ] }],
};
