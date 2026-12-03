import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Containment_Bay_P1T6';
const log = 'https://ffxivguide.akurosia.org/hw/containment-bay-p1t6.html';
const auditSource = 'https://finalfantasy.fandom.com/wiki/Containment_Bay_P1T6';
const lodestone = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/83e0064270d/';

export const containmentBayP1T6Moveset: Moveset = {
  dutyId: 'containment-bay-p1t6',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: "The Lodestone: Containment Bay P1T6", url: lodestone, supports: 'Official duty name, level and party requirements.', accessed: researchedOn },
    { title: "Console Games Wiki: Containment Bay P1T6", url: wiki, supports: 'Phase progression, player-facing tells and responses in the roulette variant.', accessed: researchedOn },
    { title: "Akurosia: Containment Bay P1T6", url: log, supports: 'Named actions and enemy roster from the duty record.', accessed: researchedOn },
    { title: "Final Fantasy Wiki: Containment Bay P1T6", url: auditSource, supports: 'Independent cross-check of phase behavior and player-facing responses.', accessed: researchedOn },
  ],
  audit: {
    on: researchedOn, by: 'Codex heavensward_moveset_audit subagent', method: 'subagent',
    encounters: ['sophia'], added: 2,
    notes: "Normal sources confirm Cintamani, the transition raidwide, and the light-side and opposite-color responses. Gnostic Spear is confirmed by name only.",
  },
  encounters: [{
    encounterId: 'sophia',
    entries: [
      { kind: 'cast', name: "Thunder II", effect: "A wide cone extends in the direction Sophia faces.", sources: [wiki, log], covers: 'thunder' },
      { kind: 'cast', name: "Thunder III", effect: "A donut leaves a safe area near Sophia.", sources: [wiki, log], covers: 'donut' },
      { kind: 'cast', name: "Aero III", effect: "The point-blank knockback is dangerous once the rails fall.", sources: [wiki, log], lethal: true, covers: 'aero' },
      { kind: 'add', name: "Barbelo", effect: "Sophia's Daughter appears at an edge to line up Light Dew.", sources: [wiki, log], covers: 'light' },
      { kind: 'cast', name: "Light Dew", effect: "A large line comes from the Daughter at the edge.", sources: [wiki, log], covers: 'light' },
      { kind: 'cast', name: "Onrush", effect: "Sophia herself dashes in a broad lane from one side of the platform.", sources: [wiki, log], covers: 'rush' },
      { kind: 'cast', name: "Quasar", effect: "Sophia targets floor positions with proximity markers outside the scales pattern.", sources: [wiki, log], covers: 'proximity' },
      { kind: 'cast', name: "Cloudy Heavens", effect: "The boss becomes invulnerable and puts Eternal Doom on the party.", sources: [wiki, log], covers: 'demiurges' },
      { kind: 'debuff', name: "Eternal Doom", effect: "Players who die can become zombies until the adds are defeated.", sources: [wiki, log], covers: 'demiurges' },
      { kind: 'add', name: "The First Demiurge", effect: "A defender with directional parries; attack its unguarded face or leave it for last.", sources: [wiki, log], covers: 'parry' },
      { kind: 'cast', name: "Revengeance", effect: "Hitting a shielded face of the First Demiurge knocks the attacker away.", sources: [wiki, log], covers: 'parry' },
      { kind: 'cast', name: "Horizontal Kenoma", effect: "One directional parry pattern shields the First Demiurge's sides.", sources: [wiki, log], covers: 'parry' },
      { kind: 'cast', name: "Vertical Kenoma", effect: "The other pattern shields the front and rear.", sources: [wiki, log], covers: 'parry' },
      { kind: 'add', name: "The Second Demiurge", effect: "The healer add supports others and reappears late with a gaze.", sources: [wiki, log], covers: 'gaze' },
      { kind: 'cast', name: "Divine Spark", effect: "Looking toward the casting healer add causes Confusion.", sources: [wiki, log], covers: 'gaze' },
      { kind: 'cast', name: "Cure II", effect: "The early healer add restores other adds' health.", sources: [wiki, log], covers: 'demiurges' },
      { kind: 'add', name: "The Third Demiurge", effect: "Tank the lancer away from the group so its ice drops near the edge.", sources: [wiki, log], covers: 'ice' },
      { kind: 'cast', name: "Gnostic Spear", effect: "The lancer's named attack is recorded; its independent tell needs confirmation.", sources: [log] },
      { kind: 'cast', name: "Ring of Pain", effect: "Leaves a persistent ice patch that can obstruct the final phase.", sources: [wiki, log], covers: 'ice' },
      { kind: 'transition', name: "The Scales of Wisdom", effect: "Swaying and a raidwide close the add phase before the final open-edge phase.", sources: [log, auditSource], covers: 'scales' },
      { kind: 'arena', name: "Open edges", effect: "Sliding or being knocked off the platform is lethal.", sources: [wiki, log], lethal: true, covers: 'tilt' },
      { kind: 'cast', name: "Quasar (scales)", effect: "Tethers signal which side is heavier; the floor tilts and slides players toward it.", sources: [wiki, log], lethal: true, covers: 'tilt' },
      { kind: 'arena', name: "Scale meteors", effect: "Orange meteors weigh one; a blue meteor weighs three.", sources: [wiki, log], covers: 'tilt' },
      { kind: 'cast', name: "Dischordant Cleansing", effect: "Opposite light and dark circles need to pair; equal colors fail.", sources: [wiki, log], covers: 'pairs' },
      { kind: 'transition', name: "Late Second Demiurge", effect: "A second healer add can appear late; it still uses the gaze.", sources: [wiki, log], covers: 'gaze' },
      { kind: 'cast', name: "Cintamani", effect: "Sophia deals raidwide damage, sometimes in repeated hits.", sources: [log, auditSource], covers: 'cintamani' },
      { kind: 'debuff', name: "Frostbite", effect: "The Third Demiurge ice patch can apply Frostbite.", sources: [auditSource], covers: 'ice' },
      { kind: 'debuff', name: "Vulnerability Up", effect: "Being hit by Light Dew or Onrush can apply Vulnerability Up.", sources: [auditSource], covers: 'light' },
    ],
  }],
};
