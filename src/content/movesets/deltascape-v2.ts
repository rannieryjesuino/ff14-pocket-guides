import type { Moveset } from '../moveset';

const researchedOn = '2026-12-04';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Deltascape_V2.0';
const escape = 'https://ffxiv.gamerescape.com/wiki/Deltascape_V2.0';
const guide = 'https://ffxiv.guide/sb/o2';
const comfy = 'https://www.thecomfywizard.com/posts/omega-deltascape-guide-normal';
const tavern = 'https://eorzeantavern.com/o2n-catastrophe/';
const cavendish = 'https://cavendishquests.wordpress.com/instances/raids/omega-normal/';

// Astri independently audited this inventory before any cards were written.
// Gamer Escape's indexed text was accessible through search, not the page itself.
export const deltascapeV2Moveset: Moveset = {
  dutyId: 'deltascape-v2', difficulty: 'normal', researchedOn,
  sources: [
    { title: 'Console Games Wiki — Deltascape V2.0', url: wiki, supports: 'Normal mechanics, gravity states and later combinations.', accessed: researchedOn },
    { title: 'Gamer Escape — Deltascape V2.0', url: escape, supports: 'Indexed Normal ability list, orb and tentacle effects.', accessed: researchedOn },
    { title: 'FFXIV Pocket Guide — Deltascape V2.0 Normal', url: guide, supports: 'Normal script, duty action and role responses.', accessed: researchedOn },
    { title: 'The Comfy Wizard — Omega Deltascape Normal', url: comfy, supports: 'Orb layouts and concise Normal responses.', accessed: researchedOn },
    { title: 'Eorzean Tavern — O2 Normal', url: tavern, supports: 'Conflicting duty-action description for audit.', accessed: researchedOn },
    { title: 'Cavendish Quests — Omega Normal', url: cavendish, supports: 'Independent audit comparison of Normal mechanics.', accessed: researchedOn },
  ],
  sourceGap: 'No footage or current-patch play verified. Gamer Escape was read from indexed search text. The Tavern calls the gimbal a toggle; wiki, Pocket Guide and Gamer Escape say voluntary descent is unavailable. Tankbuster is Evilsphere in wiki and Pocket Guide but Evil Eye in Gamer Escape; Demon Eye effects differ (Vulnerability Up vs petrification). Verify cast names, status effects, late repetition, enrage and precise orb/tentacle timings independently.',
  audit: { on: researchedOn, by: 'Astri (independent session)', method: 'fresh-session', encounters: ['catastrophe'], added: 3, notes: 'Compared the Normal Pocket Guide, Console Games Wiki and Cavendish notes. Added three explicit Antilight combinations. Footage and current patch not verified; use the unmarked tentacle tell, not a fixed layout.' },
  encounters: [{ encounterId: 'catastrophe', entries: [
    { kind: 'arena', name: 'Anti-gravity Gimbal / Levitate', effect: 'Duty action raises the player above ground hazards. Several sources say only boss mechanics return levitating players to ground; one calls it a toggle.', sources: [wiki, escape, guide, tavern], covers: 'orbs' },
    { kind: 'cast', name: 'Tremblor', effect: 'Unavoidable party-wide damage; heal the group.', sources: [escape, guide], covers: 'tremblor' },
    { kind: 'cast', name: 'Earthquake', effect: 'Ground-level damage and Vulnerability Up; levitate before it resolves.', sources: [wiki, escape, guide], covers: 'earthquake' },
    { kind: 'cast', name: '100 Gs', effect: 'Returns levitating players to the floor; also resolves the mixed-orb center pattern.', sources: [wiki, escape, guide], covers: 'center' },
    { kind: 'cast', name: 'Evilsphere / Evil Eye', effect: 'Tankbuster on the tank; mitigate and heal. Sources disagree on its name.', sources: [wiki, escape, guide], covers: 'buster' },
    { kind: 'cast', name: 'Paranormal Wave', effect: 'Wide frontal cone; tank faces the boss away from the party.', sources: [wiki, escape], covers: 'wave' },
    { kind: 'cast', name: 'Aetherial Rift', effect: 'Players sink into the floor; use the duty action to escape, after airborne orbs resolve if combined.', sources: [wiki, escape, guide], lethal: true, covers: 'rift' },
    { kind: 'debuff', name: '6 Fulms Under', effect: 'Sinking debuff from Aetherial Rift; Gamer Escape describes death when its timer expires.', sources: [escape], lethal: true, covers: 'rift' },
    { kind: 'cast', name: 'Gravitational Explosion', effect: 'Stack with the marked player at the same elevation; other elevations do not share damage.', sources: [wiki, escape, guide], covers: 'stack' },
    { kind: 'cast', name: 'Maniacal Probe', effect: 'Summons four Fleshy Members at cardinal edges, followed by Epicenter.', sources: [wiki, escape, guide], covers: 'probe' },
    { kind: 'add', name: 'Fleshy Members', effect: 'Untargetable tentacles receive eye markers; find one whose marker disappears and shelter behind it.', sources: [wiki, escape, guide], covers: 'probe' },
    { kind: 'cast', name: 'Epicenter', effect: 'Signals the tentacle sequence; eye markers identify the dangerous members after some markers disappear.', sources: [wiki, escape], covers: 'probe' },
    { kind: 'cast', name: 'Main Quake', effect: 'Marked tentacles emit large damaging circles with Vulnerability Up; stand against the wall behind an unmarked member.', sources: [escape, wiki], covers: 'probe' },
    { kind: 'transition', name: 'Later Maniacal Probe variation', effect: 'The wiki reports fewer safe tentacles on subsequent repetitions; exact late pattern requires verification.', sources: [wiki], covers: 'probe' },
    { kind: 'cast', name: 'Antilight', effect: 'Summons ground and/or airborne orb patterns; read the layout as well as elevation.', sources: [wiki, escape, comfy], covers: 'orbs' },
    { kind: 'cast', name: 'Antilight and gaze', effect: 'Dark ground orbs and gaze overlap; levitate and look away.', sources: [guide], covers: 'orbs' },
    { kind: 'cast', name: 'Antilight and Aetherial Rift', effect: 'Wait grounded for upper orbs to detonate, then levitate before sinking.', sources: [guide, escape], covers: 'orbs' },
    { kind: 'cast', name: 'Antilight and Earthquake', effect: 'Wait grounded for upper orbs to detonate, then levitate before Earthquake resolves.', sources: [guide, escape], covers: 'orbs' },
    { kind: 'add', name: 'Petrospheres', effect: 'Dark or purple ground-level orbs explode; levitate if no airborne orbs are present. Gamer Escape reports petrification and Vulnerability Up on hit.', sources: [wiki, escape], covers: 'orbs' },
    { kind: 'add', name: 'Potent Petrospheres', effect: 'Gold airborne orbs threaten levitating players; stay grounded until they explode, then levitate for a following ground hazard.', sources: [wiki, escape], covers: 'orbs' },
    { kind: 'arena', name: 'Antilight mixed spread pattern', effect: 'With both elevations covered in the spread layout, use the small ground-level center safe spot; 100 Gs brings levitating players down.', sources: [wiki, escape, guide], covers: 'center' },
    { kind: 'arena', name: 'Antilight mixed line pattern', effect: 'When paired orbs form a line across the arena, use safe areas away from the line; the -100 Gs sequence launches players.', sources: [wiki, escape, comfy], covers: 'line' },
    { kind: 'cast', name: 'Demon Eye / Demon’s Gaze', effect: 'Look away from the boss for the gaze, often during Antilight. Sources differ on whether it applies petrification or Vulnerability Up.', sources: [wiki, escape, guide], covers: 'gaze' },
    { kind: 'cast', name: '-100 Gs', effect: 'Launches the party during the mixed line-orb pattern; landing and follow-up damage require healing.', sources: [wiki, escape, comfy], covers: 'line' },
    { kind: 'cast', name: 'Gravitational Wave', effect: 'Party-wide damage after the launch sequence; heal the group.', sources: [escape, guide, comfy], covers: 'gravity-wave' },
    { kind: 'debuff', name: 'Vulnerability Up / petrification', effect: 'Avoidable attacks can increase damage taken; Gamer Escape also reports petrification from orbs and gaze. Exact applications need audit.', sources: [wiki, escape] },
  ] }],
};
