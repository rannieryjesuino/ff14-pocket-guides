import type { Moveset } from '../moveset';

const researchedOn = '2026-12-06';
const timeline = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/05-shb/raid/e2n.txt';
const triggers = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/05-shb/raid/e2n.ts';
const jpGuide = 'https://ff14a.net/raids-edens-gate-2';
const wiki = "https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Gate:_Descent";
const gamerEscape = "https://ffxiv.gamerescape.com/wiki/Eden%27s_Gate:_Descent";
const lodestone = 'https://na.finalfantasyxiv.com/lodestone/topics/detail/80445702aebf22a9a5a32ff2fd1b69dcdaf6ac06';

// No fake timings; no in-game or current-patch verification performed.
export const edensGateDescentMoveset: Moveset = {
  dutyId: 'edens-gate-descent',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: 'Cactbot Normal combat-log timeline', url: timeline, supports: 'Action names and observed relative encounter order, not exact in-game timings.', accessed: researchedOn },
    { title: 'Cactbot Normal log triggers', url: triggers, supports: 'Normal action IDs, marker distinctions and player reactions.', accessed: researchedOn },
    { title: 'FF14 攻略:ark Normal guide', url: jpGuide, supports: 'Independent Normal visual cues, sequences and mechanics.', accessed: researchedOn },
    {
      title: "Console Games Wiki — Eden's Gate: Descent",
      url: wiki,
      supports: 'Normal encounter overview (Lv. 80, iLvl 425), Voidwalker abilities (Doomvoid Guillotine, Doomvoid Slicer, Shadowflame, Dark Fire III, Unholy Darkness, Spell-in-Waiting, Shadoweye, Entropy, Punishing Ray, Empty Hate), Nyx, The Hand of Erebos, and open fall-off arena hazard (accessed via search-grounded summaries).',
      accessed: researchedOn,
    },
    {
      title: "Gamer Escape — Eden's Gate: Descent",
      url: gamerEscape,
      supports: 'Independent Normal enemy list (Voidwalker, Nyx, The Hand of Erebos), Normal mechanics (7 Nyx row on Doomvoid Guillotine inflicting Infirmity, Doomvoid Slicer inward Nyx, dual-tank Shadowflame, 5 Punishing Ray puddles with Bleeding, Empty Hate knockback, Dark Fire III, Unholy Darkness, Shadoweye, Entropy, Spell-in-Waiting) (accessed via search-grounded summaries).',
      accessed: researchedOn,
    },
    {
      title: 'FINAL FANTASY XIV Official Lodestone — Patch 5.01 Notes',
      url: lodestone,
      supports: "Duty identification only: confirms Eden's Gate: Descent introduced in Patch 5.01 (2019-07-15).",
      accessed: researchedOn,
    },
  ],
  sourceGap: 'No synced current-patch gameplay or direct combat logs inspected. Confirm exact platform dimensions and localized status names for Nyx contact, gaze and missed soaks. Cactbot shows a late repeat rather than a documented distinct Normal hard enrage; no speculative enrage or Savage-only actions are included.',
  audit: { on: researchedOn, by: 'Astri', method: 'fresh-session', encounters: ['voidwalker'], added: 5, notes: 'Added five confirmed Normal overlap patterns; checked gaze and delay markers, Nyx and soak threats, and removed speculative Savage assumptions.' },
  encounters: [
    {
      encounterId: 'voidwalker',
      entries: [
        { kind: 'transition', name: 'Delayed Shadoweye with Doomvoid Slicer', effect: 'Move inside the donut while turning away from the marked player on the gaze countdown; avoid Nyx after resolution.', sources: [timeline, triggers, wiki], covers: 'delayed-shadoweye-slicer' },
        { kind: 'transition', name: 'Empty Hate then Punishing Ray', effect: 'Resolve the directional push, then take one of the five soaks and hold it until impact.', sources: [timeline, jpGuide], covers: 'empty-hate-punishing-ray' },
        { kind: 'transition', name: 'Empty Hate with Nyx waves', effect: 'Position near the hand or use immunity while accounting for the moving Nyx lanes; standing in a lane can cause a collision during the push.', sources: [timeline, jpGuide], covers: 'empty-hate-nyx' },
        { kind: 'transition', name: 'Delayed stack then spread', effect: 'In the later pairing after the soak tutorial, resolve Unholy Darkness first, then spread marked fires as their separate countdown expires.', sources: [timeline, triggers, jpGuide], covers: 'spell-in-waiting-sequential' },
        { kind: 'transition', name: 'Delayed fire and stack resolve together', effect: 'If fire and stack countdowns finish together, spread holders stay away from the stack; the other players share the stack.', sources: [timeline, triggers, jpGuide], covers: 'spell-in-waiting-simultaneous' },
        {
          kind: 'arena',
          name: 'Open platform edge (fall-off)',
          effect: 'Floating sky platform with no protective walls; walking or being knocked off the edge kills players immediately, though fallen players can be raised after a brief delay. Exact Normal arena shape (rectangular vs. circular/square) requires verification.',
          sources: [wiki, gamerEscape],
          lethal: true,
          covers: 'empty-hate',
        },
        {
          kind: 'cast',
          name: 'Doomvoid Guillotine',
          effect: 'Projects a wide straight-line AoE directly through the front and back of Voidwalker across the length of the arena, then spawns a row of untargetable Nyx along that line that travel outward to the sides in alternating directions.',
          sources: [wiki, gamerEscape],
          covers: 'doomvoid-guillotine',
        },
        {
          kind: 'cast',
          name: 'Doomvoid Slicer',
          effect: 'Covers the arena in a large donut AoE leaving only a safe circle directly beneath/around Voidwalker, while untargetable Nyx fly inward toward the boss from the cardinal sides.',
          sources: [wiki, gamerEscape],
          covers: 'doomvoid-slicer',
        },
        {
          kind: 'cast',
          name: 'Shadowflame',
          effect: 'Simultaneous tankbuster on both tanks; each should mitigate the hit.',
          sources: [wiki, gamerEscape],
          covers: 'shadowflame',
        },
        {
          kind: 'cast',
          name: 'Entropy',
          effect: 'Unavoidable arena-wide magical raidwide attack hitting all party members.',
          sources: [wiki, gamerEscape],
          covers: 'entropy',
        },
        {
          kind: 'cast',
          name: 'Dark Fire III',
          effect: 'Marks four players with travelling circular AoEs requiring them to spread apart so circles do not overlap; can also be delayed by Spell-in-Waiting.',
          sources: [wiki, gamerEscape],
          covers: 'dark-fire-unholy-darkness',
        },
        {
          kind: 'cast',
          name: 'Unholy Darkness',
          effect: 'Places a stack marker on a player requiring the party to group together to share damage; can also be delayed by Spell-in-Waiting.',
          sources: [wiki, gamerEscape],
          covers: 'dark-fire-unholy-darkness',
        },
        {
          kind: 'cast',
          name: 'Shadoweye',
          effect: 'Places a gaze eye marker on a targeted player; allies must turn away from that player when it resolves to avoid petrification. Can also be delayed by Spell-in-Waiting.',
          sources: [wiki, gamerEscape],
          covers: 'delayed-shadoweye-slicer',
        },
        {
          kind: 'cast',
          name: 'Spell-in-Waiting',
          effect: 'Signature modifier cast by Voidwalker that stores subsequent spells (Dark Fire III, Unholy Darkness, Shadoweye) onto delayed countdown timers instead of resolving immediately, causing them to resolve later alongside other mechanics.',
          sources: [wiki, gamerEscape],
          covers: 'spell-in-waiting-simultaneous',
        },
        {
          kind: 'cast',
          name: 'Punishing Ray',
          effect: 'Spawns five small meteor puddles/towers across the arena in Normal; at least one player must stand inside each puddle to soak it, while unsoaked puddles trigger raidwide damage and debuffs.',
          sources: [wiki, gamerEscape],
          covers: 'punishing-ray',
        },
        {
          kind: 'cast',
          name: 'Empty Hate',
          effect: 'Directional knockback cast by The Hand of Erebos (signaled by a purple tether from Voidwalker and directional floor arrows) pushing players away from the hand toward the opposite open edge; position close to the hand or use knockback immunity to avoid falling off.',
          sources: [wiki, gamerEscape],
          lethal: true,
          covers: 'empty-hate',
        },
        {
          kind: 'cast',
          name: 'Nyx linear charge / collision (unnamed action)',
          effect: 'Untargetable Nyx traverse across the arena after Doomvoid Guillotine and inward toward the boss during Doomvoid Slicer; touching a Nyx deals damage and applies a stacking contact penalty in Normal (exact localized status and action log names unverified).',
          sources: [wiki, gamerEscape],
          covers: 'doomvoid-guillotine',
        },
        {
          kind: 'cast',
          name: 'Punishing Ray soak / unsoaked explosion (sub-action name unverified)',
          effect: 'Soaking a Punishing Ray puddle deals damage and inflicts Bleeding to the soaker; leaving a puddle empty inflicts party-wide damage and a penalty debuff (exact sub-action log name unverified).',
          sources: [wiki, gamerEscape],
          covers: 'punishing-ray',
        },
        {
          kind: 'cast',
          name: 'Voidwalker auto-attack (unnamed)',
          effect: 'Standard continuous melee/boss auto-attacks against the primary enmity target between casts (exact action name/damage type unverified without action log).',
          sources: [gamerEscape],
          omit: 'Standard continuous boss auto-attacks on the primary target with no separate mechanic response beyond routine tank mitigation and healing.',
        },
        {
          kind: 'add',
          name: 'Nyx',
          effect: 'Untargetable shadow demons summoned by Doomvoid Guillotine (a row of 7 alternating-direction demons per Gamer Escape) and Doomvoid Slicer (converging inward from four directions); contact deals damage and applies debuffs.',
          sources: [wiki, gamerEscape],
          covers: 'doomvoid-guillotine',
        },
        {
          kind: 'add',
          name: 'The Hand of Erebos',
          effect: 'Untargetable giant hand that spawns at the eastern or western edge of the arena and performs the Empty Hate knockback. No other Hand cast is established in the audited Normal sources.',
          sources: [wiki, gamerEscape],
          covers: 'empty-hate',
        },
        {
          kind: 'arena',
          name: 'Punishing Ray puddles / towers',
          effect: 'Five glowing floor puddles/towers in Normal that require one player each to stand inside until impact.',
          sources: [wiki, gamerEscape],
          covers: 'punishing-ray',
        },
        {
          kind: 'debuff',
          name: 'Spell-in-Waiting (boss buff and delayed countdown markers)',
          effect: 'Boss buff and player-side lock/countdown timers for delayed Dark Fire III, Unholy Darkness, and Shadoweye; players must track when the delayed spell resolves rather than reacting on initial cast.',
          sources: [wiki, gamerEscape],
          covers: 'spell-in-waiting-simultaneous',
        },
        {
          kind: 'debuff',
          name: 'Infirmity',
          effect: 'A stacking contact penalty follows Nyx collision; the exact localized label and effect are not confirmed across sources.',
          sources: [wiki, gamerEscape],
        },
        {
          kind: 'debuff',
          name: 'Petrification',
          effect: 'Immobilizing status applied by Shadoweye to players facing the marked target when it resolves (sources differ on Petrification vs. Stone Curse; exact Normal status name requires verification).',
          sources: [wiki, gamerEscape],
        },
        {
          kind: 'debuff',
          name: 'Bleeding',
          effect: 'Periodic damage-over-time debuff applied to players who soak a Punishing Ray puddle.',
          sources: [wiki, gamerEscape],
          covers: 'punishing-ray',
        },
        {
          kind: 'debuff',
          name: 'Unsoaked Punishing Ray debuff (exact Normal status name unverified)',
          effect: 'Penalty debuff applied to the party when a Punishing Ray puddle is left unsoaked; mixed wiki summaries cite Vulnerability Up or Diabolic Curse and require Normal-only confirmation.',
          sources: [wiki, gamerEscape],
        },
        {
          kind: 'transition',
          name: 'Delayed-spell overlap progression and late-fight loop',
          effect: 'The fight introduces core mechanics before combining Spell-in-Waiting delayed spells with Doomvoid Guillotine/Slicer, The Hand of Erebos (Empty Hate), and Punishing Ray; the log-derived timeline repeats a late block; exact late timings and a distinct hard enrage are not established.',
          sources: [wiki, gamerEscape],
        },
      ],
    },
  ],
};
