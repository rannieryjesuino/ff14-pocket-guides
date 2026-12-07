import type { Moveset } from '../moveset';

const date = '2026-12-07';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Anabaseios:_The_Eleventh_Circle';
const video = 'https://www.youtube.com/watch?v=pxAWxNDxw2k';
const cactbot = 'https://raw.githubusercontent.com/quisquous/cactbot/main/ui/raidboss/data/06-ew/raid/p11n.txt';
const official = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/e142dd574bd';

const sourceUrls = [wiki, video, cactbot];

export const anabaseios11Moveset: Moveset = {
  dutyId: 'anabaseios-11',
  difficulty: 'normal',
  researchedOn: date,
  sources: [
    { title: 'FFXIV Wiki — Anabaseios: The Eleventh Circle', url: wiki, accessed: date, supports: 'Normal-mode encounter ability list and mechanic summaries.' },
    { title: 'MTQcapture — Anabaseios: The Eleventh Circle Raid Guide (FFXIV 6.4)', url: video, accessed: date, supports: 'Normal-mode walkthrough; transcript exported with timestamps 0:31–4:32. The gameplay segment was not watched end-to-end.' },
    { title: 'Cactbot — P11N Normal timeline', url: cactbot, accessed: date, supports: 'Normal cast names, action IDs, repeated sequence and timings for Divisive Ruling, Dark and Light, Dineis, Emissary’s Will, Dismissal, Dike, Upheld, Styx, Shadowed Messengers and Blinding Light. Offsets are timeline reference values, not player castbar timings.' },
    { title: 'The Lodestone — Anabaseios: The Eleventh Circle', url: official, accessed: date, supports: 'Official duty identity, level, party size, patch, and Normal Raids roulette classification; not mechanic details.' },
  ],
  sourceGap: 'The MTQ transcript is auto-generated and the gameplay was not watched end-to-end. The Cactbot Normal timeline documents the repeated loop but does not establish a separate enrage. Shadowed Messengers position/count is kept deliberately broad: cross-check the safe route in footage before adding exact clone counts or geometry.',
  audit: {
    on: '2026-12-07', by: 'Astri (independent, outside Codex)', method: 'fresh-session', encounters: ['themis'], added: 0,
    notes: 'Cross-checked against P11N timeline and Normal walkthrough. Corrected Blinding Light to spreads only; clone lines belong to Shadowed Messengers. Clarified Dismissal and Upheld aspect responses and two Dineis puddle waves.',
  },
  encounters: [
    {
      encounterId: 'themis',
      entries: [
        { name: 'Eunomia', kind: 'cast', effect: 'Party-wide damage with a 9-second bleed.', sources: sourceUrls, covers: 'eunomia' },
        { name: 'Divisive Ruling', kind: 'cast', effect: 'A long line AoE through the arena followed by a light/dark-aspected hit. Normal follow-ups are named Divine Ruination and Ripples of Gloom; read the visible aspect and clear the first line before moving to the aspect’s safe area. Direction and aspect vary.', sources: sourceUrls, covers: 'divisive-ruling' },
        { name: 'Dark and Light', kind: 'cast', effect: 'Places one light and one dark safe puddle on the arena for the following color mechanics.', sources: sourceUrls, covers: 'sigils' },
        { name: 'Sigils of Discord', kind: 'cast', effect: 'Applies light or dark Discord to role groups; players must enter the puddle opposite their debuff before the next damage resolves.', sources: sourceUrls, covers: 'sigils' },
        { name: 'Light Discord / Dark Discord', kind: 'debuff', effect: 'A color debuff from Sigils of Discord determines which of the two puddles is safe for its holder.', sources: sourceUrls, covers: 'sigils' },
        { name: 'Dineis', kind: 'cast', effect: 'Baits two successive waves of circle AoEs under players. Keep the baits grouped within the correct color safe area, then step clear of each wave without leaving that area.', sources: sourceUrls, covers: 'dineis' },
        { name: 'Emissary\'s Will', kind: 'cast', effect: 'A party-wide resolution that removes the light/dark puddles and Discord debuffs; players outside their matching safe puddle are killed.', sources: sourceUrls, lethal: true, covers: 'sigils' },
        { name: 'Dismissal Ruling', kind: 'cast', effect: 'Knocks players back, then resolves its aspect follow-up: dark Outer Dark is a donut, so move back into the safe center; light Inner Light is point-blank, so stay out. When Sigils are active, preserve the safe puddle opposite your Discord color through the knockback. Knockback immunity can negate the displacement.', sources: sourceUrls, covers: 'dismissal' },
        { name: 'Dike', kind: 'cast', effect: 'Targets both tanks with high-damage tankbusters; mitigate and heal through the hits.', sources: sourceUrls, covers: 'dike' },
        { name: 'Upheld Ruling — dark aspect', kind: 'cast', effect: 'Tethers to a tank for a large cleave; the tank isolates it. Dark Perimeter follows at the landing: use the safe donut hole near Themis, clear of the cleave.', sources: sourceUrls, covers: 'upheld-dark' },
        { name: 'Upheld Ruling — light aspect', kind: 'cast', effect: 'Marks a non-tank for a shared jump hit, then resolves Lightburst around Themis. Group for the stack, then leave the point-blank danger area.', sources: sourceUrls, covers: 'upheld-light' },
        { name: 'Styx', kind: 'cast', effect: 'A multi-hit party stack; group together and mitigate/heal through the repeated hits.', sources: sourceUrls, covers: 'styx' },
        { name: 'Shadowed Messengers', kind: 'cast', effect: 'Illusory Themis clone lines resolve as Divisive Ruling, followed by Divine Ruination or Ripples of Gloom. First stand off the line at an intercardinal, then rotate into the dark/purple clone’s line after the initial hit and stay far enough out of the widening light line. Exact clone count and safe geometry are intentionally not prescribed here.', sources: sourceUrls, covers: 'shadowed-messengers' },
        { name: 'Blinding Light', kind: 'cast', effect: 'Places a spread AoE on every player after the Shadowed Messengers line sequence. Separate so the circles do not overlap.', sources: sourceUrls, covers: 'blinding-light' },
      ],
    },
  ],
};
