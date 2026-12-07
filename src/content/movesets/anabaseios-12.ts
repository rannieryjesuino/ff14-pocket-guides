import type { Moveset } from '../moveset';

const date = '2026-12-07';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Anabaseios:_The_Twelfth_Circle';
const guide = 'https://www.icy-veins.com/ffxiv/the-twelfth-circle-normal-raid-guide';
const video = 'https://www.youtube.com/watch?v=sfKIOn6aOTg';
const cactbot = 'https://raw.githubusercontent.com/quisquous/cactbot/main/ui/raidboss/data/06-ew/raid/p12n.txt';
const official = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/33b1d5ca8c6';
const fandom = 'https://finalfantasy.fandom.com/wiki/Anabaseios:_The_Twelfth_Circle';

const sourceUrls = [wiki, guide, video, cactbot];

export const anabaseios12Moveset: Moveset = {
  dutyId: 'anabaseios-12',
  difficulty: 'normal',
  researchedOn: date,
  sources: [
    { title: 'FFXIV Wiki — Anabaseios: The Twelfth Circle', url: wiki, accessed: date, supports: 'Normal-mode named abilities, add phase, arena destruction, and the conditional wipe.' },
    { title: 'Icy Veins — The Twelfth Circle Normal Raid Guide', url: guide, accessed: date, supports: 'Independent Normal-mode mechanic descriptions and player responses.' },
    { title: 'MTQcapture — Anabaseios: The Twelfth Circle Raid Guide (FFXIV 6.4)', url: video, accessed: date, supports: 'Normal-mode walkthrough; transcript exported with timestamps 0:30–4:21. The gameplay segment was not watched end-to-end.' },
    { title: 'Cactbot — P12N Normal timeline', url: cactbot, accessed: date, supports: 'Readable Normal timeline confirms cast names, action IDs, phase order, the Anthropos Ray of Light, the eight add-phase Palladion hits, and a distinct post-add Palladion action. Timeline offsets are reference values, not player castbar timings.' },
    { title: 'The Lodestone — Anabaseios: The Twelfth Circle', url: official, accessed: date, supports: 'Official duty identity, level, party size, and minimum item level; not mechanic details.' },
    { title: 'Final Fantasy Wiki — Anabaseios: The Twelfth Circle', url: fandom, accessed: date, supports: 'Normal actor action table only, used to flag the Anthropos Ray of Light action; surrounding prose mixes difficulties and was not used for mechanics.' },
  ],
  sourceGap: 'The MTQ video transcript is auto-generated and the gameplay was not watched end-to-end. The P12N timeline is readable; Icy Veins §3.3.1 identifies the add-phase Ray of Light as a tank-aimed line, while exact add placement remains schematic. Paradeigma uses fixed Ray of Light lines (82C8) and targeted/tethered White Flame lines (82C9); add-phase Ray of Light is a separate tank line (82D4). The timeline has a distinct post-add Palladion (82D1), but it does not establish that hit’s exact geometry; the card covers the eight add-phase hits (82CE) only. Arena-collapse layouts are shown as representative connected floor, not a promised exact panel pattern. No separate Normal enrage beyond Athena’s Power wipe is asserted. No Savage-only mechanics have been carried into this inventory.',
  audit: {
    on: '2026-12-07', by: 'Astri (independent, outside Codex)', method: 'fresh-session', encounters: ['athena'], added: 0,
    notes: 'Cross-checked against the readable P12N timeline and Normal guide. Resolved Anthropos Ray of Light and distinguished fixed Paradeigma lines from targeted White Flame lines; clarified the distinct post-add Palladion action and remaining safe floor. No new standalone cast entry was required.'
  },
  encounters: [
    {
      encounterId: 'athena',
      entries: [
        { name: 'On the Soul', kind: 'cast', effect: 'Heavy party-wide damage. Later uses also restore sections of the destroyed arena.', sources: sourceUrls, covers: 'on-soul' },
        { name: 'Trinity of Souls', kind: 'cast', effect: 'Three wing cues appear in an order; read and dodge the matching half-room attacks in that order. Follow the current sequence rather than assuming a left-right alternation.', sources: sourceUrls, covers: 'trinity-of-souls' },
        { name: 'Paradeigma', kind: 'cast', effect: 'Two Anthropos fire fixed Ray of Light lines (82C8); two White Flame adds target or tether players with line AoEs (82C9). Aim the targeted lines away from the party and one another.', sources: sourceUrls, covers: 'paradeigma' },
        { name: 'Glaukopis', kind: 'cast', effect: 'A heavy frontal line tankbuster through the main tank; keep the line clear of other players. Normal does not require a tank swap.', sources: sourceUrls, covers: 'glaukopis' },
        { name: 'Superchain Theory', kind: 'cast', effect: 'First, use the donut-tethered orb as the safe anchor among the circle explosions. In the next pattern, the short-tether donut resolves before the long-tether donut; move between those anchors in order. When Parthenos overlaps a later chain, dodge the line while staying within the donut ring’s safe hole.', sources: sourceUrls, covers: 'superchain-theory' },
        { name: 'Parthenos', kind: 'cast', effect: 'Athena faces a direction and fires a line through her hitbox; the brief late telegraph also knocks players back if hit.', sources: sourceUrls, covers: 'parthenos' },
        { name: 'Unnatural Enchainment', kind: 'cast', effect: 'Chains mark arena panels; the marked panels collapse when the cast resolves. Later casts can leave very little floor available.', sources: sourceUrls, lethal: true, covers: 'unnatural-enchainment' },
        { name: 'Collapsing panels and arena gaps', kind: 'arena', effect: 'Panels removed by Unnatural Enchainment become lethal gaps; players must leave a chained panel before it falls.', sources: sourceUrls, lethal: true, covers: 'unnatural-enchainment' },
        { name: 'Cannot jump', kind: 'debuff', effect: 'While panels are missing, all players receive a jump-prevention debuff; routes around gaps must stay on the floor.', sources: sourceUrls, covers: 'unnatural-enchainment' },
        { name: 'Ultima Blade', kind: 'cast', effect: 'Heavy party-wide damage as Athena becomes untargetable and creates a central octagonal safe area bordered by lethal ground. Four targetable Anthropos spawn and Athena’s Power gauge starts filling.', sources: sourceUrls, covers: 'ultima-blade-adds' },
        { name: 'Central safe area and lethal perimeter', kind: 'arena', effect: 'During Ultima Blade, the arena contracts to a central safe region surrounded by instant-death ground.', sources: sourceUrls, lethal: true, covers: 'ultima-blade-adds' },
        { name: 'Anthropos', kind: 'add', effect: 'Four targetable constructs spawn during Ultima Blade and must be defeated before Athena’s Power fills; Anthropos also appear as untargetable line-attack adds during Paradeigma.', sources: sourceUrls, lethal: true, covers: 'ultima-blade-adds' },
        { name: 'Palladion', kind: 'cast', effect: 'During the add phase, Athena resolves eight marked circle hits (82CE); leave room between targets and keep others clear of each marker. The timeline also lists a distinct post-add Palladion (82D1) before Theos’s Ultima; its exact geometry is not established here, and it is not a ninth add-phase dash.', sources: sourceUrls, covers: 'palladion' },
        { name: 'Clear Cut', kind: 'cast', effect: 'Anthropos use a 270-degree frontal cone; stand behind the add to avoid it.', sources: sourceUrls, covers: 'clear-cut' },
        { name: 'Ray of Light (Anthropos add phase)', kind: 'cast', effect: 'The add-phase Anthropos aims a line AoE at the tank (82D4). The tank points it away from the party. This differs from Paradeigma’s fixed Ray of Light lines (82C8).', sources: sourceUrls, covers: 'add-ray-of-light' },
        { name: 'Center-panel arena slash', kind: 'arena', effect: 'After the adds die, Athena destroys the central panels with a wide line. Move to remaining safe outer floor and stay on connected panels before Theos’s Ultima; this card shows a representative layout, not a guaranteed panel pattern.', sources: sourceUrls, lethal: true, covers: 'after-adds' },
        { name: 'Theos’s Ultima', kind: 'cast', effect: 'A powerful party-wide attack after the adds. It wipes the party if Athena’s Power gauge reached 100; otherwise it is a heavy raidwide.', sources: sourceUrls, covers: 'after-adds' },
        { name: 'Athena’s Power gauge reaches 100', kind: 'enrage', effect: 'If the four targetable Anthropos survive until the gauge reaches 100, Theos’s Ultima wipes the party.', sources: sourceUrls, lethal: true, covers: 'after-adds' },
        { name: 'Dialogos', kind: 'cast', effect: 'Places a stack marker on one player, then targets every player with a circle AoE; group for the stack and spread for the follow-up circles.', sources: sourceUrls, covers: 'dialogos' },
      ],
    },
  ],
};
