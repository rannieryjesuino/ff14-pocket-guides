import type { Moveset } from '../moveset';

const official = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/7b8ecdbd6af/';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Recollection';
const wtf = 'https://ffxiv.wtf/trials/recollection/';
const icy = 'https://www.icy-veins.com/ffxiv/recollection-trial-guide';
const date = '2026-12-07';

export const recollectionMoveset: Moveset = {
  dutyId: 'recollection',
  difficulty: 'normal',
  researchedOn: date,
  sources: [
    {
      title: 'The Lodestone — Recollection',
      url: official,
      accessed: date,
      supports: 'Official Normal duty title, boss name (Zelenia), level 100, avg. item level 715, 1–8 player party requirements, 60m time limit, Echo on wipe, and Phoenix Down / Unrestricted restrictions.',
    },
    {
      title: 'FFXIV Online Wiki — Recollection',
      url: wiki,
      accessed: date,
      supports: 'Patch 7.2 Normal trial metadata, Phase 1 and Phase 2 ability names, visual tells, dialogue cues, Roseblood Bloom sector configurations, combinations, adds, debuffs, and phase transition.',
    },
    {
      title: 'FFXIV.wtf — Recollection',
      url: wtf,
      accessed: date,
      supports: 'Independent Normal summary corroborating Phase 1 mechanics, Vulnerability Up, dangerous arena edges, Roseblood Bloom/Rose Tiles, and Alexandrian Thunder III.',
    },
    { title: 'Icy Veins — Recollection Trial Guide', url: icy, accessed: date, supports: 'Independent Normal explanations of both phases, cast tells and combinations.' },
  ],
  audit: {
    on: date, by: 'Astri independent source audit', method: 'fresh-session', encounters: ['zelenia'], added: 1,
    notes: 'Cross-checked the wiki against Icy Veins Normal phase tables. Added Shock puddles as an arena hazard. Do not anchor to disputed Thunder III/Valorous Ascension counts or Stock Break target role. Only eligible hits propagate adjacent rose tiles.',
  },
  sourceGap:
    'Written walkthroughs and Lodestone metadata; no footage or in-game verification. The Cactbot Normal stub does not have mechanical evidence. Exact timings, late repeat boundaries, border lethality and cleanse rules remain unverified. Reports differ on the initial Alexandrian Thunder III circle count, Valorous Ascension hit count and Stock Break target role. Do not rely on those details; the Perfumed Quietus name is wiki-only.',
  encounters: [
    {
      encounterId: 'zelenia',
      entries: [
        {
          kind: 'arena',
          name: 'Dangerous arena edge',
          effect:
            'The arena is surrounded by a dangerous AoE border; stay inside the playable floor (whether edge contact is instant death or heavy damage/DoT is not specified in written sources).',
          sources: [wiki, wtf],
        },
        {
          kind: 'debuff',
          name: 'Vulnerability Up',
          effect:
            'Being hit by avoidable AoEs inflicts a 1-minute stacking Vulnerability Up debuff that increases damage taken.',
          sources: [wiki, wtf],
          omit: 'Standard 1-minute stacking penalty from avoidable AoEs with no separate tell or cleanse response.',
        },
        {
          kind: 'cast',
          name: 'Alexandrian Thunder IV',
          effect:
            'Spawns a purple electric point-blank circle telegraph and a purple electric outer donut telegraph in either in-then-out or out-then-in order; stand in the opposite safe zone for the first hit, then swap. Later overlaps Thunder Slash in Phase 1 and Roseblood Bloom (three alternating red sectors) with Roseblood Drop in Phase 2.',
          sources: [wiki, wtf],
          covers: 'thunder-slash',
        },
        {
          kind: 'cast',
          name: 'Shock',
          effect:
            'Blue spread markers with overhead countdown timers appear on all 8 players (first preceded by "The lightning energy begins to surge..." and Sphene saying "You must keep moving!"). Spread out and move out as soon as the timer expires because each marker drops a pulsating persistent magical ground AoE lasting several seconds. Later overlaps Valorous Ascension (Briar Thorns) and Power Break.',
          sources: [wiki, wtf],
          covers: 'shock',
        },
        {
          kind: 'arena',
          name: 'Lingering Shock puddles',
          effect: 'As each individual Shock timer finishes, the spread markers leave damaging puddles. Move out of your dropped puddle and avoid stepping through another player’s while they persist.',
          sources: [wiki, icy],
          covers: 'shock',
        },
        {
          kind: 'cast',
          name: 'Power Break',
          effect:
            'Zelenia’s sword glows and is brandished to one side, indicating a late-telegraphed half-room cleave toward that side; watch her sword side/facing and move to the opposite half. Later overlaps Roseblood Bloom + Alexandrian Thunder III and Valorous Ascension + Shock.',
          sources: [wiki, wtf],
          covers: 'power-break',
        },
        {
          kind: 'cast',
          name: 'Holy Hazard',
          effect:
            'Spawns two sequential opposite pairs of 120-degree cone telegraphs (the first pair disappears before the second appears) that resolve in sequence when the cast bar fills; stand between the first pair and move into a cleared wedge for the second. Later overlaps Phase 2 Roseblood Bloom (two opposite red sectors) with Roseblood Drop.',
          sources: [wiki, wtf],
        },
        {
          kind: 'cast',
          name: 'Specter of the Lost',
          effect:
            'Telegraphed conal physical tankbusters targeting both tanks; both tanks mitigate and aim the cones away from the party and each other while non-tanks stay clear.',
          sources: [wiki, wtf],
        },
        {
          kind: 'cast',
          name: 'Thunder Slash',
          effect:
            'Phase 1 combination: three sequential opposite pairs of 60-degree orange cone telegraphs cover the arena alongside Alexandrian Thunder IV in/out telegraphs. Start in the third orange cone while dodging the first Thunder IV hit, then step into the cleared first cone area while dodging the second Thunder IV hit.',
          sources: [wiki, wtf],
          covers: 'thunder-slash',
        },
        {
          kind: 'transition',
          name: 'Phase 2 transition (radial knockback and cutscene)',
          effect:
            'Unavoidable radial knockback from the arena center stuns the entire party (exact stun status name not documented in written sources) and triggers a short voiced cutscene leading into Perfumed Quietus and Phase 2.',
          sources: [wiki],
        },
        {
          kind: 'cast',
          name: 'Perfumed Quietus',
          effect:
            'Ultimate magical raidwide attack executed during the Phase 1-to-Phase 2 transition cutscene; recover and heal/mitigate once player control returns (wiki only; not in FFXIV.wtf).',
          sources: [wiki],
        },
        {
          kind: 'cast',
          name: 'Roseblood Bloom',
          effect:
            'Divides the arena into six sectors with selected sectors marked by red floral patterns (Sphene warns "Quickly, away from the sigils!") and spawns a persistent center circle hazard. An eligible attack hitting a red sector causes that sector and all adjacent/connected red sectors to explode. Documented across Phase 2 in four patterns: 2 red sectors; 4 red sectors (2 opposite normal); 3 alternating red sectors; and 2 opposite red sectors with Roseblood Drop.',
          sources: [wiki, wtf],
          covers: 'roseblood-bloom',
        },
        {
          kind: 'arena',
          name: 'Roseblood center circle AoE',
          effect:
            'Persistent circular hazard created in the center of the arena during Roseblood Bloom; avoid stepping inside it because it inflicts heavy Bleeding (wiki only; not in FFXIV.wtf).',
          sources: [wiki, icy],
          covers: 'roseblood-bloom',
        },
        {
          kind: 'debuff',
          name: 'Bleeding',
          effect:
            'Heavy damage-over-time debuff applied when stepping into the persistent center circle AoE during Roseblood Bloom (duration and whether Esuna can cleanse it are not stated in written sources).',
          sources: [wiki],
          covers: 'roseblood-bloom',
        },
        {
          kind: 'cast',
          name: 'Alexandrian Thunder III',
          effect:
            'Rose-marked circular AoE telegraphs hit arena sectors during Roseblood Bloom, detonating any struck red sector and connected red sectors; dodge on normal (brown) sectors. Wiki prose has a count discrepancy on the first use ("three" circles vs "two on red and two on normal"); on the 4-red-sector pattern, four sequential circles hit both red pairs with Power Break resolving after the first two; later sets of three overlap Roseblood Drop and Power Break.',
          sources: [wiki, wtf],
          covers: 'roseblood-bloom',
        },
        {
          kind: 'cast',
          name: 'Stock Break',
          effect:
            'Four-hit magical party stack on the marked player; group up with mitigation and sustained healing for all four hits. Sources differ on target role.',
          sources: [wiki, icy],
        },
        {
          kind: 'add',
          name: 'Roseblood Drop',
          effect:
            'Untargetable orb summoned in later Roseblood Bloom sequences (referred to once on the wiki as a moving Roseblood Bloom) that travels across the arena to a sector and turns it red, connecting it to adjacent red sectors. Overlaps: (1) 3 alternating red sectors + Alexandrian Thunder III + Power Break (stand on a normal sector not targeted by the orb), (2) 2 opposite red sectors + Holy Hazard (dodge first cleave in a normal sector opposite the orb’s destination), and (3) 3 alternating red sectors + Alexandrian Thunder IV (wiki only; not in FFXIV.wtf).',
          sources: [wiki, icy],
          covers: 'roseblood-drop',
        },
        {
          kind: 'cast',
          name: 'Valorous Ascension',
          effect:
            'Multiple hits of physical raidwide damage that summon four untargetable Briar Thorns (in two sets of two) at the arena edge; the raidwide hits themselves do not detonate red Roseblood Bloom sectors. First cast overlaps Shock spread markers (resolving after both Briar Thorn line sets) and a Power Break cast while puddles pulse; later repeats during 3-alternating-sector Roseblood Bloom (wiki only; not in FFXIV.wtf).',
          sources: [wiki, icy],
          covers: 'valorous-ascension',
        },
        {
          kind: 'add',
          name: 'Briar Thorns',
          effect:
            'Four untargetable edge adds spawned in two sequential pairs by Valorous Ascension; each fires a telegraphed line AoE straight ahead across the arena and causes any red Roseblood Bloom sectors contacted to explode. Dodge the line AoEs while standing on normal (brown) sectors (wiki only; not in FFXIV.wtf).',
          sources: [wiki, icy],
          covers: 'valorous-ascension',
        },
        {
          kind: 'cast',
          name: 'Thorned Catharsis',
          effect:
            'Magical raidwide damage cast after the first Valorous Ascension / Shock / Power Break sequence; mitigate and heal (wiki only; not in FFXIV.wtf).',
          sources: [wiki, icy],
        },
        {
          kind: 'transition',
          name: 'Phase 2 repeat loop',
          effect:
            'After Thorned Catharsis, Zelenia repeats the 3-alternating-sector Roseblood Bloom combined with Roseblood Drop and Alexandrian Thunder IV, followed by Valorous Ascension and Briar Thorns, then repeats mechanics until defeated (exact late loop order and any hard enrage are not documented in written sources).',
          sources: [wiki],
        },
      ],
    },
  ],
};
