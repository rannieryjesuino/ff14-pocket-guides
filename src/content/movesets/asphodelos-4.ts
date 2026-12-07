import type { Moveset } from '../moveset';

const date = '2026-12-06';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Asphodelos%3A_The_Fourth_Circle';
const timeline = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/06-ew/raid/p4n.txt';
const triggers = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/06-ew/raid/p4n.ts';
const official = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/8766feb6d35/';

export const asphodelos4Moveset: Moveset = {
  dutyId: 'asphodelos-4',
  difficulty: 'normal',
  researchedOn: date,
  sources: [
    { title: 'FFXIV Wiki — Asphodelos: The Fourth Circle', url: wiki, accessed: date, supports: 'Normal abilities, elemental well DoTs, Belone failure rules, and patch 6.01 metadata.' },
    { title: 'Cactbot Normal timeline — Asphodelos: The Fourth Circle', url: timeline, accessed: date, supports: 'Exact Normal cast names, action IDs, phase ordering, combinations, and loop point; timeline offsets are not player timings.' },
    { title: 'Cactbot Normal triggers — Asphodelos: The Fourth Circle', url: triggers, accessed: date, supports: 'Normal cast IDs, tank cleave/edge/knockback callouts, and Belone prompts.' },
    { title: 'Lodestone — Asphodelos: The Fourth Circle', url: official, accessed: date, supports: 'Official duty metadata: Lv. 90, avg. item level 565, 8 players (2T/2H/4D), 90m limit, The Sanguine Limbo, boss Hesperos.' },
  ],
  sourceGap:
    'No real gameplay, video footage, or current-patch combat log was inspected; only two independent hosts document mechanics (ConsoleGamesWiki and Cactbot; Lodestone provides duty metadata only). ' +
    'Naming discrepancies: Cactbot logs "Setting the Scene" (69CB) whereas ConsoleGamesWiki writes "Setting the Stage"; Cactbot logs "Pinax" (69CF) and elemental "* Pinax" casts (6A3C-6A3F) while filtering simultaneous player-hitting "* Mekhane" abilities (6A38-6A3B) that ConsoleGamesWiki names instead. ' +
    'Unverified single-source or incomplete details: Elegant Evisceration (6A50) is flagged as a tank cleave in Cactbot triggers but only "Tankbuster" on the wiki (cleave shape/angle unverified); spiked perimeter lethality, elemental well DoTs (Electrocution, Dropsy, Pollen, Burns), Vulnerability Up interactions, and Thrice-come Ruin (exact multi-stack penalty and matching-role orb failure) come only from the wiki; Cactbot ignores action IDs 6A41-6A43 without naming them and hardcodes Westerly Shift (6DB1) after the second Belone Bursts rather than all four cardinals (fixed vs. single-log artifact unverified); any Normal enrage and exact AoE geometry are unverified. Savage mechanics are excluded.',
  audit: { on: date, by: 'Astri — independent Normal inventory check', method: 'fresh-session', encounters: ['hesperos'], added: 0, notes: 'Independently checked Cactbot p4n and a separate Normal walkthrough: elemental activation determines proximity out, water knockback, poison spread or fire stack. Belone crossed-out symbol means that role is FORBIDDEN for both towers and orbs. Sword shift has a safe sliver at source edge (Cactbot); cloak pushes away from source. Preserve exact timings and overlaps as limited.' },
  encounters: [{
    encounterId: 'hesperos',
    entries: [
      { kind: 'arena', name: 'Spiked arena edge', effect: 'Being pushed into the spiked arena perimeter kills the player.', sources: [wiki], lethal: true, covers: 'directional-shift' },
      { kind: 'cast', name: 'Elegant Evisceration', effect: 'Tankbuster (6A50); Cactbot triggers classify it as a tank cleave while the wiki lists only "Tankbuster" (exact cleave shape unverified).', sources: [wiki, timeline, triggers] },
      { kind: 'cast', name: 'Decollation', effect: 'Heavy unavoidable raidwide damage (6A51).', sources: [wiki, timeline, triggers] },
      { kind: 'cast', name: 'Hell Skewer', effect: 'Straight line AoE in front of Hesperos (6A4F); also interleaved during Pinax sequences and after Belone Coils Burst.', sources: [wiki, timeline, triggers], covers: 'hell-skewer' },
      { kind: 'cast', name: 'Setting the Scene', effect: 'Drops curtains over 1, 3, or 4 arena quadrants that glow red and vanish to reveal elemental wells (69CB; no damage). Called "Setting the Stage" on ConsoleGamesWiki.', sources: [wiki, timeline], covers: 'levinstrike-pinax' },
      { kind: 'arena', name: 'Elemental floor panels (wells)', effect: 'Revealed lightning, water, poison, and lava quadrants power Pinax attacks; touching a well inflicts its elemental DoT.', sources: [wiki], covers: 'levinstrike-pinax' },
      { kind: 'debuff', name: 'Electrocution', effect: 'Damage-over-time status inflicted by touching the lightning well.', sources: [wiki] },
      { kind: 'debuff', name: 'Dropsy', effect: 'Damage-over-time status inflicted by touching the water well.', sources: [wiki] },
      { kind: 'debuff', name: 'Pollen', effect: 'Damage-over-time status inflicted by touching the poison well.', sources: [wiki] },
      { kind: 'debuff', name: 'Burns', effect: 'Damage-over-time status inflicted by touching the lava well.', sources: [wiki] },
      { kind: 'cast', name: 'Pinax', effect: 'Activates revealed elemental quadrants in sequence (69CF); each elemental Pinax (6A3C-6A3F) resolves with a simultaneous player-hitting Mekhane (6A38-6A3B).', sources: [wiki, timeline], covers: 'levinstrike-pinax' },
      { kind: 'cast', name: 'Levinstrike Pinax / Levinstrike Mekhane', effect: 'Lightning quadrant triggers center-focused proximity damage (6A3F; hit via Mekhane 6A38-6A3B); move to a corner. Always the first elemental Pinax introduced.', sources: [wiki, timeline, triggers], covers: 'levinstrike-pinax' },
      { kind: 'cast', name: 'Well Pinax / Well Mekhane', effect: 'Water quadrant triggers a center-origin knockback (6A3E; hit via Mekhane 6A38-6A3B); stay near center or use knockback immunity to avoid lethal spikes. Always the second introduced.', sources: [wiki, timeline, triggers], lethal: true, covers: 'well-pinax' },
      { kind: 'cast', name: 'Acid Pinax / Acid Mekhane', effect: 'Poison quadrant places spread markers on all players (6A3C; hit via Mekhane 6A38-6A3B); overlapping hits are lethal. Introduced as the third element.', sources: [wiki, timeline, triggers], lethal: true, covers: 'acid-pinax' },
      { kind: 'cast', name: 'Lava Pinax / Lava Mekhane', effect: 'Lava quadrant places a stack marker on a random player (6A3D; hit via Mekhane 6A38-6A3B); group to share damage. Appears only in the 4-panel sequence.', sources: [wiki, timeline, triggers], covers: 'lava-pinax' },
      { kind: 'cast', name: 'Bloodrake', effect: 'Drains party aether for moderate raidwide damage (6A40), priming Belone Coils or Belone Bursts.', sources: [wiki, timeline, triggers] },
      { kind: 'cast', name: 'Belone Coils', effect: 'Spawns four central towers marked with crossed-out forbidden-role icons (69DD); at least one non-forbidden player must soak each tower, while matching-role occupants are killed.', sources: [wiki, timeline, triggers], lethal: true, covers: 'belone-coils' },
      { kind: 'arena', name: 'Forbidden-role towers (Belone Coils)', effect: 'Four central meteor circles with crossed-out role icons; matching-role soak kills, and each missed tower inflicts Vulnerability Up.', sources: [wiki, triggers], lethal: true, covers: 'belone-coils' },
      { kind: 'cast', name: 'Burst', effect: 'Resolves Belone Coils towers (6A44-6A46); forbidden-role occupants die and unsoaked towers inflict Vulnerability Up.', sources: [wiki, timeline], lethal: true, covers: 'belone-coils' },
      { kind: 'cast', name: 'Belone Bursts', effect: 'Spawns outer green orbs tethered to players with crossed-out forbidden-role icons (69D9); pop orbs of other roles.', sources: [wiki, timeline, triggers] },
      { kind: 'add', name: 'Belone Bursts anti-role orbs', effect: 'Tethered perimeter green orbs bearing crossed-out role icons; non-matching roles intercept them (matching-role failure penalty unverified in sources).', sources: [wiki, triggers] },
      { kind: 'debuff', name: 'Thrice-come Ruin', effect: 'Inflicted one stack per popped Belone Bursts orb and wears off shortly after resolution (multi-stack failure threshold not detailed in sources).', sources: [wiki] },
      { kind: 'debuff', name: 'Vulnerability Up', effect: 'Applied per missed Belone Coils tower; makes a sword Directional Shift lethal.', sources: [wiki] },
      { kind: 'cast', name: 'Northerly / Southerly / Easterly / Westerly Shift (sword)', effect: 'Marks a cardinal edge with a sword icon (6A4A N, 6A4B S, 6A4C E, 6A4D W) before Shifting Strike (6A4E); move to that edge to avoid the arena-wide cone cleave, which deals extreme damage and one-shots players with Vulnerability Up.', sources: [wiki, timeline, triggers], lethal: true, covers: 'directional-shift' },
      { kind: 'cast', name: 'Northerly / Southerly / Easterly / Westerly Shift (cloak)', effect: 'Marks a cardinal edge with a cloak icon (6DAE N, 6DAF S, 6DB0 E, 6DB1 W) before Shifting Strike (6DB2); stand directly in front of the marker to avoid being knocked into the lethal spikes.', sources: [wiki, timeline, triggers], lethal: true, covers: 'directional-shift' },
      { kind: 'cast', name: 'Shifting Strike', effect: 'Executes the cardinal-edge attack ~1.5-1.7s after Directional Shift: wide cone cleave (6A4E) for sword or full-arena knockback (6DB2) for cloak.', sources: [timeline], lethal: true, covers: 'directional-shift' },
      { kind: 'transition', name: 'Single-panel and 3-panel Pinax escalation', effect: 'Setting the Scene 1 reveals Levinstrike only, Setting the Scene 2 reveals Well only, and Setting the Scene 3 reveals three panels (Well/Levinstrike, Acid, then the remaining Well/Levinstrike) interleaved with Hell Skewer.', sources: [wiki, timeline] },
      { kind: 'transition', name: 'Triple Directional Shift sequence', effect: 'Hesperos centers (69CE) between three consecutive cardinal Shifts: always sword cleave first, cloak knockback second, and random cleave or knockback third.', sources: [timeline] },
      { kind: 'transition', name: '4-panel Setting the Scene + Bloodrake + Pinax/Belone Coils combination', effect: 'Combines 4-panel Setting the Scene (introducing Lava Pinax) with Bloodrake so all four elemental Pinaxes resolve in random order while Hell Skewer and Belone Coils (Burst) overlap between Pinax 1-4, followed by a Directional Shift.', sources: [wiki, timeline], covers: 'belone-coils' },
      { kind: 'transition', name: 'Belone Bursts + Directional Shift combination', effect: 'After Bloodrake and Belone Bursts, Hesperos centers (69CE) and casts a knockback Shift (timeline lists Westerly Shift 6DB1 + Shifting Strike 6DB2; whether cardinal/variant is fixed is unverified).', sources: [timeline] },
      { kind: 'transition', name: 'Encounter loop', effect: 'After Decollation and Elegant Evisceration, the encounter loops back to the 4-panel Setting the Scene + Bloodrake cycle; no Normal enrage is documented.', sources: [timeline] },
    ],
  }],
};
