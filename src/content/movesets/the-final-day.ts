import type { Moveset } from '../moveset';

const researchedOn = '2026-12-06';
const cactbotTimeline =
  'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/06-ew/trial/endsinger.txt';
const cactbotTriggers =
  'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/06-ew/trial/endsinger.ts';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/The_Final_Day';

export const theFinalDayMoveset: Moveset = {
  dutyId: 'the-final-day',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'Square Enix Lodestone — The Final Day',
      url: 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/7b4070f67f6/',
      supports: 'Official Normal duty title, level, and party-size requirements.',
      accessed: researchedOn,
    },
    {
      title: 'Cactbot — The Final Day (Normal) timeline',
      url: cactbotTimeline,
      supports:
        'Normal encounter action IDs, phase transitions, add phase sequence, BattleTalk2 countdown sync, and final-phase Telos/Telomania/Dead Star loop; timeline offsets are not treated as fixed game timings.',
      accessed: researchedOn,
    },
    {
      title: 'Cactbot — The Final Day (Normal) triggers',
      url: cactbotTriggers,
      supports:
        "Normal action/tether IDs, Doomed Stars safe-quadrant logic, Elenchos middle vs outsides IDs, Death's Embrace follow-up, Aporrhoia, Hubris, Epigonoi safe-edge logic, Interstellar safe sides, Nemesis, Planetes, Ultimate Fate Tank LB trigger, and Telomania bleed note.",
      accessed: researchedOn,
    },
    {
      title: 'FFXIV Online Wiki — The Final Day',
      url: wiki,
      supports:
        'Level 90 (Patch 6.0; i570 sync added in Patch 6.5) Normal trial arena fall-off, Limit Break 3 recharge note, Phase 1 mechanics (including Feather of Despair / Pharmakon), Add Phase (Kakodaimon, Despair gauge, Ultimate Fate and scripted second Ultimate Fate), and final phase (Prayers of Hope, Telos, Telomania, stacking Damage Up, and system/dialogue cues).',
      accessed: researchedOn,
    },
  ],
  audit: {
    on: researchedOn,
    by: 'Astri',
    method: 'fresh-session',
    encounters: ['the-endsinger'],
    added: 0,
    notes: 'Cross-checked caster actions, log phase transitions, and triggers with the independent Normal walkthrough; keep success window of the first Ultimate Fate separate from the scripted follow-up, and avoid confusing Normal planet rewind or late Telomania with Extreme. Verified slower planet indicates the upcoming collision side.',
  },
  sourceGap:
    'Documentary research from local Cactbot Normal files and Console Games Wiki only; no raw combat log, video, or live in-game verification. Exact cast durations, HP phase transition thresholds, and the exact Phase 1 repeat/loop boundary remain unverified (Cactbot notes uncertainty on how Phase 1 loops). Unmapped -ii ignored IDs in endsinger.txt (6281, 6C61, 6C6A, 664B, 6653, 6643, 67FA, 6648, 67FB, 6655) and the exact functional split between Doomed Stars IDs 662E and 6634 are unresolved. Single-source or discrepant details awaiting audit/corroboration: Feather of Despair / Pharmakon action ID (wiki names them; endsinger.ts only triggers move-away on 6649), Katastrophe (665B, Cactbot only), Telomania bleed status name/details (commented in endsinger.ts, absent on wiki), Nemesis 6654 exact target count (wiki states every player; endsinger.ts only triggers 664E), Epigonoi (6646) safe-edge discrepancy (Cactbot handles both cardinal and intercardinal safe edges; wiki mentions only cardinal), Aporrhoia (663D) vs wiki spelling "Aporrhos", and scripted transition naming (endsinger.txt 6B5B "Fatalism" vs wiki "second Ultimate Fate", with no separate action ID for the scripted wipe hit). No "Scorn" ability or status appears in any of the local Normal sources (endsinger.txt, endsinger.ts, The_Final_Day), so none is invented or included. Full Normal Vulnerability Up trigger list, auto-attacks, and whether any hard enrage exists beyond the Despair 100% wipe and final-phase Damage Up soft enrage remain unverified.',
  encounters: [
    {
      encounterId: 'the-endsinger',
      entries: [
        {
          kind: 'arena',
          name: 'Open arena edge',
          effect:
            'Falling off the platform edges kills players (especially during knockbacks such as Galaxias).',
          sources: [wiki],
          lethal: true,
          covers: 'galaxias',
        },
        {
          kind: 'cast',
          name: 'Elegeia (662C)',
          effect:
            'Unavoidable raidwide AoE that spawns two circling planets (Doomed Stars) around the arena.',
          sources: [cactbotTimeline, cactbotTriggers, wiki],
          covers: 'elegeia',
        },
        {
          kind: 'add',
          name: 'Doomed Stars (662E / 6634)',
          effect:
            'Circling planets spawned by Elegeia and Elegeia Unforgotten; track the slower-moving planet because their collision detonates a huge AoE covering that quadrant/side, leaving the opposite quadrant safe (exact distinction between 662E and 6634 unconfirmed).',
          sources: [cactbotTriggers, wiki],
          covers: 'elegeia',
        },
        {
          kind: 'cast',
          name: 'Galaxias (6C69)',
          effect:
            'Drops a meteor in the center creating an outward knockback; stand near the center so you are not knocked off the open platform edge, or use knockback immunity.',
          sources: [cactbotTimeline, cactbotTriggers, wiki],
          lethal: true,
          covers: 'galaxias',
        },
        {
          kind: 'cast',
          name: 'Elenchos (mouth / center beam, 6644)',
          effect:
            'Purple glowing mouth tell; fires a wide line AoE down the middle of the platform—move to the sides.',
          sources: [cactbotTimeline, cactbotTriggers, wiki],
          covers: 'elenchos-middle',
        },
        {
          kind: 'cast',
          name: 'Elenchos (eyes / side beams, 6642)',
          effect:
            'Purple streaking eye-tears tell; fires two line AoEs down the outer sides of the platform—move to the middle.',
          sources: [cactbotTimeline, cactbotTriggers, wiki],
          covers: 'elenchos-sides',
        },
        {
          kind: 'cast',
          name: "Death's Embrace (6649)",
          effect:
            'Preceded by sync 664A; targets players with tracking narrow cone AoEs that follow movement. Spread out without overlapping allies, then move away from the dropped feathers on resolution.',
          sources: [cactbotTimeline, cactbotTriggers, wiki],
          covers: 'deaths-embrace',
        },
        {
          kind: 'add',
          name: 'Feather of Despair',
          effect:
            'Untargetable feather hazards dropped where players stood after Death\'s Embrace (6649); move away before they detonate (entity name from wiki; endsinger.ts triggers move-away on 6649 resolution).',
          sources: [cactbotTriggers, wiki],
          covers: 'deaths-embrace',
        },
        {
          kind: 'cast',
          name: 'Pharmakon',
          effect:
            'Circle AoEs cast by Feather of Despair adds at their bases; move clear of the feathers (action ID not listed in Cactbot).',
          sources: [wiki],
          covers: 'deaths-embrace',
        },
        {
          kind: 'cast',
          name: 'Aporrhoia (663D)',
          effect:
            'Spawns four untargetable Endsinger faces/heads around the arena (spelled "Aporrhos" on the wiki) that prepare directional line AoEs (Elenchos 663E).',
          sources: [cactbotTimeline, cactbotTriggers, wiki],
          covers: 'aporrhoia',
        },
        {
          kind: 'cast',
          name: 'Elenchos (Aporrhoia head lasers, 663E)',
          effect:
            'Directional line AoEs fired by the four Aporrhoia faces in the direction they face; position between their lanes (later in Phase 1 this is immediately followed by boss Elenchos 6644).',
          sources: [cactbotTimeline, cactbotTriggers, wiki],
          covers: 'aporrhoia',
        },
        {
          kind: 'cast',
          name: 'Hubris (6652)',
          effect:
            'AoE tankbusters targeting both tanks; tanks spread apart from each other and the party and use strong mitigation while healers prepare recovery.',
          sources: [cactbotTimeline, cactbotTriggers, wiki],
          covers: 'hubris',
        },
        {
          kind: 'cast',
          name: 'Elegeia Unforgotten (6682)',
          effect:
            'Raidwide AoE that spawns circling Doomed Stars planets and records their collision ("The impact event has been recorded!"); watch the slower planet and remember collision side(s) and order for Fatalism. Later in Phase 1, two casts occur consecutively before rewinding in the same order.',
          sources: [cactbotTimeline, cactbotTriggers, wiki],
          covers: 'elegeia-unforgotten',
        },
        {
          kind: 'cast',
          name: 'Fatalism (Phase 1 rewind, 6632)',
          effect:
            'Rewinds a recorded Elegeia Unforgotten planet collision via tether 00A6 to Doomed Stars ("Tragedy is about to be repeated!" / "The Endsinger winds back the clock on the impact event!"), re-detonating that quadrant so players move to the opposite safe quadrant; later in Phase 1, two rewinds bracket Galaxias (6C69).',
          sources: [cactbotTimeline, cactbotTriggers, wiki],
          covers: 'elegeia-unforgotten',
        },
        {
          kind: 'cast',
          name: 'Ekstasis (6645)',
          effect:
            'Drops AoE puddles across the platform that turn into Despair heads preparing Epigonoi (6646).',
          sources: [cactbotTimeline, wiki],
          covers: 'ekstasis-epigonoi',
        },
        {
          kind: 'cast',
          name: 'Epigonoi (6646)',
          effect:
            'Followed by sync 6647; the Ekstasis heads drop growing AoE puddles. Cactbot safe-edge logic checks non-center heads: cardinal heads leave intercardinal edges safe, while intercardinal heads leave cardinal edges safe (wiki mentions only cardinal edge positions).',
          sources: [cactbotTimeline, cactbotTriggers, wiki],
          covers: 'ekstasis-epigonoi',
        },
        {
          kind: 'cast',
          name: 'Interstellar (664D)',
          effect:
            'Preceded by sync 6692, untargetable reposition (NameToggle 00), and voiceline "\'Tis so lonely between the stars"; The Endsinger moves to a cardinal or intercardinal edge and cleaves through the middle, requiring players to move to the two perpendicular sides while resolving Nemesis (664E).',
          sources: [cactbotTimeline, cactbotTriggers, wiki],
          covers: 'interstellar',
        },
        {
          kind: 'cast',
          name: 'Nemesis (during Interstellar, 664E)',
          effect:
            'Player-targeted spread circle AoEs resolving alongside Interstellar (664D); wiki reports four targets—spread along the safe sides without overlapping allies or trapping unmarked players.',
          sources: [cactbotTimeline, cactbotTriggers, wiki],
          covers: 'interstellar',
        },
        {
          kind: 'cast',
          name: 'Nemesis (standalone spread, 6654)',
          effect:
            'Standalone Phase 1 Nemesis cast; wiki reports targeted circle AoEs on every player requiring a full-party spread (endsinger.ts only triggers 664E, so exact target count of 6654 vs 664E is unconfirmed in Cactbot).',
          sources: [cactbotTimeline, wiki],
          covers: 'nemesis',
        },
        {
          kind: 'transition',
          name: 'Phase 1 late combinations and loop',
          effect:
            'After the first Interstellar, Phase 1 escalates with combined sequences (double Elegeia Unforgotten -> Fatalism/Galaxias/Fatalism, and Aporrhoia 663D + Elenchos 663E directly into Elenchos 6644) before repeating; exact loop boundary is unconfirmed in endsinger.txt.',
          sources: [cactbotTimeline],
        },
        {
          kind: 'transition',
          name: 'Planetes (6B58)',
          effect:
            'Renders The Endsinger untargetable, plays a cutscene, and begins the Add Phase (Kakodaimon).',
          sources: [cactbotTimeline, cactbotTriggers, wiki],
          covers: 'kakodaimon',
        },
        {
          kind: 'add',
          name: 'Kakodaimon',
          effect:
            'Targetable necklace add spawned during the Add Phase; defeat it before the Despair gauge reaches 100% while dodging its meteor attacks and healing through Katastrophe.',
          sources: [cactbotTimeline, wiki],
          lethal: true,
          covers: 'kakodaimon',
        },
        {
          kind: 'enrage',
          name: 'Despair gauge (Add Phase)',
          effect:
            'Duty gauge that charges while Kakodaimon is alive and scales Ultimate Fate (6B59) damage; reaching 100% makes Ultimate Fate wipe the party.',
          sources: [wiki],
          lethal: true,
          covers: 'kakodaimon',
        },
        {
          kind: 'cast',
          name: 'Meteor Radiant (6656)',
          effect:
            'Kakodaimon spawns outer planets with rainbow-colored arrows indicating landing zones on the arena; move away from each marked impact location before Crash (6657).',
          sources: [cactbotTimeline, wiki],
          covers: 'meteor-radiant',
        },
        {
          kind: 'cast',
          name: 'Crash (6657)',
          effect:
            'Four sequential planet impacts from Kakodaimon resolving the Meteor Radiant (6656) landing markers; stay clear of each landing spot.',
          sources: [cactbotTimeline, wiki],
          covers: 'meteor-radiant',
        },
        {
          kind: 'cast',
          name: 'Meteor Outburst (665C)',
          effect:
            'Kakodaimon targets every player with a personal circle AoE; spread out to avoid overlapping hits.',
          sources: [cactbotTimeline, wiki],
          covers: 'meteor-radiant',
        },
        {
          kind: 'cast',
          name: 'Katastrophe (665B)',
          effect:
            'Looping raidwide AoE cast by Kakodaimon after Meteor Outburst until defeated or enrage (present in endsinger.txt; not listed on wiki).',
          sources: [cactbotTimeline],
          covers: 'kakodaimon',
        },
        {
          kind: 'transition',
          name: 'Duty Limit Break 3 recharge and oblivion countdown (7552)',
          effect:
            'Limit Break 3 can be used before the Add Phase because the gauge recharges instantly before the Ultimate Fate countdown (BattleTalk2 7552: "10 seconds until oblivion is sealed..." / "Transcend your limits to survive!").',
          sources: [cactbotTimeline, wiki],
          covers: 'ultimate-fate',
        },
        {
          kind: 'cast',
          name: 'Ultimate Fate (Tank LB3 check, 6B59)',
          effect:
            'Massive raidwide scaled by the Despair gauge; requires Tank Limit Break 3 and mitigation before resolution (with Despair below 100%) or the party wipes.',
          sources: [cactbotTimeline, cactbotTriggers, wiki],
          lethal: true,
          covers: 'ultimate-fate',
        },
        {
          kind: 'transition',
          name: 'Fatalism / scripted second Ultimate Fate (6B5B)',
          effect:
            'After surviving the first Ultimate Fate (6B59), The Endsinger triggers a scripted follow-up (endsinger.txt records 6B5B "Fatalism" followed by an untargetable cutscene window; wiki describes a second Ultimate Fate with "Resist oblivion with all your being!" and no Limit Break available that seemingly wipes the party and triggers the comrades\' "Light the way!" cutscene into the final phase).',
          sources: [cactbotTimeline, wiki],
          covers: 'scripted-finale',
        },
        {
          kind: 'debuff',
          name: 'Prayers of Hope',
          effect:
            'Stacking party damage buff granted after the final-phase cutscene as comrades\' prayers arrive (seven named prayers in wiki dialogue), greatly increasing party damage.',
          sources: [wiki],
          covers: 'scripted-finale',
        },
        {
          kind: 'cast',
          name: 'Telos (665E)',
          effect:
            'Unavoidable raidwide AoE opening the final phase after The Endsinger returns targetable.',
          sources: [cactbotTimeline, wiki],
          covers: 'telos',
        },
        {
          kind: 'cast',
          name: 'Telomania (665F / 6660 / 6661)',
          effect:
            'Repeating multi-hit raidwide sequence (665F cast, 6660 x4 small arena-wide hits/cleaves, then 6661 large raidwide AoE; endsinger.ts comment also notes a bleed on the big hit, though its status name is unconfirmed and absent from the wiki). Mitigate and heal through all hits.',
          sources: [cactbotTimeline, cactbotTriggers, wiki],
          covers: 'telomania',
        },
        {
          kind: 'cast',
          name: 'Dead Star (5E4E)',
          effect:
            'Three consecutive sets of ground AoE puddles spawned beneath players immediately after each Telomania (6661) before the next Telomania loop; keep moving to dodge (named in endsinger.txt; described as the third part of Telomania on the wiki).',
          sources: [cactbotTimeline, wiki],
          covers: 'telomania',
        },
        {
          kind: 'enrage',
          name: 'Telomania soft enrage (stacking Damage Up)',
          effect:
            'Each Telomania / Dead Star loop applies a persistent stacking Damage Up buff to The Endsinger until defeated, acting as the final-phase soft enrage (no separate hard-enrage cast is documented in local sources).',
          sources: [cactbotTimeline, wiki],
          lethal: true,
          covers: 'telomania',
        },
      ],
    },
  ],
};
