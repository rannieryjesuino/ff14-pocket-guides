import { raidwide, ring, spreadOut } from '../../diagram/templates';
import type { Guide } from '../types';
import { anabaseios11Moveset as inventory } from '../movesets/anabaseios-11';
import { trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena = { shape: 'circle', edge: 'wall' } as const;
const guide: Guide = {
  dutyId: inventory.dutyId,
  difficulty: 'normal',
  sources: inventory.sources,
  validation: {
    status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: inventory.researchedOn,
    notes: 'P11 Normal partial Summary draft; Detailed chronology is not authored. The moveset was independently audited by Astri before cards. Shadowed Messengers has a schematic diagram; exact clone count and safe geometry remain unverified.',
  },
  encounters: [{
    id: 'themis', name: 'Themis', coverage: { summary: 'partial', detailed: 'none' },
    overview: 'Read Themis’s light or dark tell after every line and knockback. During Sigils of Discord, enter the puddle opposite your color and stay there through both Dineis waves and Emissary’s Will.',
    mechanics: [
      {
        id: 'eunomia', name: 'Eunomia', categories: ['raidwide', 'debuff'], severity: 'high', summary: true,
        tell: 'Themis casts Eunomia.', action: 'Mitigate the raidwide and heal through the short bleed.',
        consequence: 'The hit and bleed damage the full party.',
        roles: { healer: 'Prepare group mitigation and healing for the hit and bleed.' },
      },
      {
        id: 'divisive-ruling', name: 'Divisive Ruling', categories: ['line', 'aoe'], severity: 'high', summary: true,
        tell: 'Themis jumps to center and casts a long line; the light or dark aspect predicts its follow-up.',
        action: 'Clear the first line, then read the follow-up. Dark/purple: move into the original line to avoid the outside bands. Light/gold: move farther away from the widening line.',
        consequence: 'The line and its follow-up deal heavy damage.',
        details: ['Normal follow-ups are named Divine Ruination and Ripples of Gloom. Direction and aspect vary; read the current cast instead of reusing a fixed lane.'],
        roles: { tank: 'Keep Themis facing predictable while the cast begins.' },
      },
      {
        id: 'sigils', name: 'Dark and Light / Sigils of Discord', categories: ['debuff', 'arena'], severity: 'lethal', summary: true,
        tell: 'Two color puddles appear; Sigils of Discord assigns Light Discord or Dark Discord.',
        action: 'Enter the puddle opposite your Discord color and remain inside it until Emissary’s Will resolves.',
        consequence: 'Standing in the wrong puddle or outside both at the resolution kills you.',
        details: ['The colored circles are reused with other attacks. Dismissal Ruling can knock you back during this sequence; preserve the opposite-color safe area after the knockback.'],
      },
      {
        id: 'dineis', name: 'Dineis', categories: ['aoe', 'arena'], severity: 'high', summary: true,
        tell: 'Dineis targets players with two successive puddle waves while the color zones remain active.',
        action: 'Bait each of the two waves, then dodge its circles without leaving the puddle opposite your Discord color. Reposition within that same safe zone for the next wave and Emissary’s Will.',
        consequence: 'Either circle wave can hit you or force you out of the safe color zone.',
        details: ['Bait and dodge both waves within the opposite-color safe area; move within that area rather than through another marked hit. Exact counts and spacing are illustrative.'],
      },
      {
        id: 'dismissal', name: 'Dismissal Ruling', categories: ['knockback', 'donut', 'aoe'], severity: 'high', summary: true,
        tell: 'Dismissal Ruling knocks everyone back; Themis’s light or dark aspect signals the follow-up.',
        action: 'Dark: move back into the safe center for Outer Dark. Light: stay outside the point-blank Inner Light. If Sigils are active, keep your opposite-color puddle.',
        consequence: 'The knockback can carry you out of your safe puddle or into the follow-up.',
        details: ['Knockback immunity can negate the displacement. The diagram shows the dark donut example; the light point-blank variant reverses the safe area.'],
      },
      {
        id: 'dike', name: 'Dike', categories: ['tankbuster'], severity: 'high', summary: true,
        tell: 'Dike targets both tanks.', action: 'Both tanks mitigate their hits; keep the rest of the party clear of the tank targets.',
        consequence: 'Each tank takes a heavy hit.',
        roles: { tank: 'Both tanks use mitigation for their own hit.', healer: 'Heal both tanks after the dual hit.' },
      },
      {
        id: 'upheld-dark', name: 'Upheld Ruling: dark', categories: ['tankbuster', 'donut', 'tether'], severity: 'high', summary: true,
        tell: 'A dark-aspected Upheld Ruling tethers a tank for a cleave, then Themis lands with Dark Perimeter.',
        action: 'The tethered tank isolates the cleave. After it hits, regroup in the safe donut hole near Themis.',
        consequence: 'The cleave hits nearby players and Dark Perimeter damages players outside its inner safe area.',
        roles: { tank: 'Take the tethered cleave away from the party, then return to the safe center.' },
      },
      {
        id: 'upheld-light', name: 'Upheld Ruling: light', categories: ['stack', 'aoe'], severity: 'high', summary: true,
        tell: 'A light-aspected Upheld Ruling marks a non-tank for the jump stack, followed by Lightburst.',
        action: 'Share the marked player’s hit, then move out of Themis’s point-blank Lightburst.',
        consequence: 'The jump damages the marked player; Lightburst catches players who stay close.',
      },
      {
        id: 'styx', name: 'Styx', categories: ['stack', 'raidwide'], severity: 'high', summary: true,
        tell: 'Styx marks a player for a multi-hit stack.', action: 'Group on the marked player and mitigate the repeated hits.',
        consequence: 'The stack deals repeated party damage.',
        roles: { tank: 'Add group mitigation.', healer: 'Prepare to heal several consecutive hits.' },
      },
      {
        id: 'shadowed-messengers', name: 'Shadowed Messengers', categories: ['adds', 'line', 'aoe'], severity: 'high', summary: true,
        tell: 'Illusory Themis clones begin Divisive Ruling from the arena edge.',
        action: 'Start off the first line at an intercardinal. After it hits, rotate into the dark/purple clone’s line and stay outside the widening light line.',
        consequence: 'The clone lines and their aspect follow-ups deal heavy damage.',
        uncertain: 'Exact clone count and safe geometry are not asserted; confirm the route from the live cues.',
      },
      {
        id: 'blinding-light', name: 'Blinding Light', categories: ['spread', 'aoe'], severity: 'high', summary: true,
        tell: 'After the Shadowed Messengers lines, every player receives a spread AoE.',
        action: 'Separate after the clone sequence so the personal circles do not overlap.',
        consequence: 'Overlapping circles damage nearby players.',
      },
    ],
  }],
};

const firstPuddleWave = wholeParty([[-18, -3], [-18, 3], [-23, -3], [-23, 3], [18, -3], [18, 3], [23, -3], [23, 3]]);
const afterPuddleWave1 = wholeParty([[-12, 8], [-16, 10], [-12, 12], [-16, 14], [12, 8], [16, 10], [12, 12], [16, 14]]);
const afterPuddleWave2 = wholeParty([[-12, -8], [-16, -10], [-12, -12], [-16, -14], [12, -8], [16, -10], [12, -12], [16, -14]]);

export const anabaseios11 = withVisuals(guide, {
  'themis/eunomia': raidwide({ arena, caption: 'Eunomia: mitigate the hit and bleed', alt: 'Eunomia damages the whole party and applies a brief bleed. Mitigate the raidwide and heal the group through the bleed.' }),
  'themis/divisive-ruling': trialSequence({
    arena,
    captions: ['Clear the first line', 'Dark/purple: enter its original line; avoid outside bands', 'Light/gold: move farther from the widening line'],
    frames: [
      wholeParty([[-20, -26], [-20, -17], [-20, -8], [-20, 1], [20, -26], [20, -17], [20, -8], [20, 1]]),
      wholeParty([[-5, -26], [-5, -17], [-5, -8], [-5, 1], [5, -26], [5, -17], [5, -8], [5, 1]]),
      wholeParty([[-20, -26], [-20, -17], [-20, -8], [-20, 1], [20, -26], [20, -17], [20, -8], [20, 1]]),
    ],
    effects: [
      { kind: 'line', from: [0, -50], dir: 180, width: 14, length: 100, tone: 'danger', resolve: 0, steps: [0, 0] },
      { kind: 'line', from: [-13, -50], dir: 180, width: 10, length: 100, tone: 'danger', resolve: 1, steps: [1, 1] },
      { kind: 'line', from: [13, -50], dir: 180, width: 10, length: 100, tone: 'danger', resolve: 1, steps: [1, 1] },
      { kind: 'line', from: [0, -50], dir: 180, width: 28, length: 100, tone: 'danger', resolve: 2, steps: [2, 2] },
    ],
    note: 'Dark/purple and light/gold frames are alternative follow-ups after the first line. They show the Normal safe-area actions, not exact band geometry; Divine Ruination and Ripples of Gloom vary by cue.',
    alt: 'After clearing the first line, read the aspect. For dark or purple, stand in the original line to avoid the outside bands. For light or gold, move farther away from the widening line. The follow-up frames are alternatives.',
  }),
  'themis/sigils': trialSequence({
    arena, captions: ['Sigils assign opposite-color safe puddles', 'Stay in the puddle opposite your Discord color'],
    frames: [firstPuddleWave, firstPuddleWave],
    effects: [
      { kind: 'puddle', at: [-20, 0], r: 17, tone: 'safe', steps: [0, 1] },
      { kind: 'puddle', at: [20, 0], r: 17, tone: 'safe', steps: [0, 1] },
    ],
    note: 'Four players per puddle are illustrative; the diagram does not assign Discord colors by role.',
    alt: 'Two safe puddles appear and each player receives a light or dark Discord. Enter the opposite-color puddle and remain there for the resolution.',
  }),
  'themis/dineis': trialSequence({
    arena, captions: ['Bait wave one inside your opposite-color puddle', 'Dodge wave one within that puddle; wave two is marked', 'Dodge wave two and stay inside the same safe puddle'],
    frames: [firstPuddleWave, afterPuddleWave1, afterPuddleWave2],
    effects: [
      { kind: 'puddle', at: [-20, 0], r: 17, tone: 'safe', steps: [0, 2] },
      { kind: 'puddle', at: [20, 0], r: 17, tone: 'safe', steps: [0, 2] },
      { kind: 'circle', at: [-28, 0], r: 6, tone: 'danger', resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [28, 0], r: 6, tone: 'danger', resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [-28, -3], r: 6, tone: 'danger', resolve: 2, steps: [1, 2] },
      { kind: 'circle', at: [28, -3], r: 6, tone: 'danger', resolve: 2, steps: [1, 2] },
    ],
    note: 'Both successive waves are shown. Example targets move within the opposite-color puddle and clear the other marked hit; exact counts, sizes, and spacing are schematic.',
    alt: 'Dineis resolves two successive circle waves. Bait each wave, dodge its circles within the puddle opposite your Discord color, and reposition within that safe area for the next wave.',
  }),
  'themis/dismissal': trialSequence({
    arena, captions: ['Dismissal Ruling knocks the party outward', 'Knockback ends; read the light/dark aspect', 'Dark Outer Dark: return to the center safe hole'],
    frames: [wholeParty(ring(8, 21, 0)), wholeParty(ring(8, 38, 0)), wholeParty(ring(8, 9, 0))],
    effects: [
      { kind: 'knockback', at: 'boss', r: 22, tone: 'warn', resolve: 0, steps: [0, 0] },
      { kind: 'donut', at: 'boss', inner: 17, outer: 60, tone: 'danger', resolve: 2, steps: [1, 2] },
    ],
    note: 'Dark donut example shown. Light Inner Light is point-blank, so stay outside; during Sigils preserve the opposite-color puddle.',
    alt: 'The knockback resolves before the aspect follow-up. For dark Outer Dark, move back into the center hole; for light Inner Light, stay outside the point-blank area.',
  }),
  'themis/dike': trialSequence({
    arena, captions: ['Dike targets both tanks', 'Tanks mitigate their hits away from the party'],
    frames: [
      wholeParty([[-28, -5], [28, -5], [-8, 22], [8, 22], [-12, 30], [-4, 31], [4, 31], [12, 30]]),
      wholeParty([[-28, -5], [28, -5], [-8, 22], [8, 22], [-12, 30], [-4, 31], [4, 31], [12, 30]]),
    ],
    effects: [
      { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 1, r: 8, steps: [0, 1] },
      { kind: 'marker', marker: 'tankbuster', on: 't2', resolve: 1, r: 8, steps: [0, 1] },
    ],
    note: 'Both tank markers are shown; no tank swap is implied.',
    alt: 'Dike marks both tanks for heavy hits. Each tank mitigates their hit while the party stays clear.',
  }),
  'themis/upheld-dark': trialSequence({
    arena, captions: ['Dark Upheld Ruling tethers a tank for a cleave', 'Tank isolates the tethered hit', 'Regroup in the Dark Perimeter donut hole'],
    frames: [
      wholeParty([[0, -31], [16, 5], [20, 9], [23, 13], [13, 17], [17, 21], [21, 25], [25, 29]]),
      wholeParty([[0, -31], [16, 5], [20, 9], [23, 13], [13, 17], [17, 21], [21, 25], [25, 29]]),
      wholeParty(ring(8, 8, 0)),
    ],
    effects: [
      { kind: 'tether', from: 'boss', to: 't1', steps: [0, 1] },
      { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 1, steps: [0, 1] },
      { kind: 'donut', at: 'boss', inner: 13, outer: 60, tone: 'danger', resolve: 2, steps: [1, 2] },
    ],
    note: 'The cleave is shown with its target marker rather than a danger sector; the tethered tank is meant to take that hit.',
    alt: 'A tank isolates the dark Upheld Ruling cleave. After the hit, the party regroups in the safe inner hole of Dark Perimeter.',
  }),
  'themis/upheld-light': trialSequence({
    arena, captions: ['Light Upheld Ruling marks a player for a shared hit', 'Group on the jump target', 'Move out for Lightburst'],
    frames: [wholeParty(ring(8, 22, 0)), wholeParty(ring(8, 5, 0, [0, 16])), wholeParty(ring(8, 30, 0))],
    effects: [
      { kind: 'marker', marker: 'stack', on: 'd1', r: 7, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: 'boss', r: 17, tone: 'danger', resolve: 2, steps: [1, 2] },
    ],
    note: 'D1 is a representative non-tank target; follow the actual stack marker.',
    alt: 'Share the light Upheld Ruling jump hit on its marked non-tank, then move out of the point-blank Lightburst.',
  }),
  'themis/styx': trialSequence({
    arena, captions: ['Styx marks one player for repeated shared hits', 'Regroup and mitigate all five hits'],
    frames: [wholeParty(ring(8, 21, 0)), wholeParty(ring(8, 5, 0, [0, 15]))],
    effects: [{ kind: 'marker', marker: 'stack', on: 'h1', r: 7, resolve: 1, steps: [0, 1] }],
    note: 'H1 represents the stack target; follow the actual marker. Five hits are shown from the Normal timeline.',
    alt: 'Styx resolves five shared hits. Group on its marked player and mitigate through the sequence.',
  }),
  'themis/shadowed-messengers': trialSequence({
    arena,
    captions: ['Shadowed Messengers: first clone line appears', 'Start off the line at an intercardinal', 'After it hits, adjust to the dark/purple clone cue'],
    frames: [
      wholeParty([[-24, -24], [-24, -14], [-24, -4], [-24, 6], [24, -24], [24, -14], [24, -4], [24, 6]]),
      wholeParty([[-24, -24], [-24, -14], [-24, -4], [-24, 6], [24, -24], [24, -14], [24, -4], [24, 6]]),
      wholeParty([[-34, -18], [-34, -8], [-34, 2], [-34, 12], [34, -18], [34, -8], [34, 2], [34, 12]]),
    ],
    effects: [
      { kind: 'line', from: [0, -50], dir: 180, width: 12, length: 100, tone: 'danger', resolve: 1, steps: [0, 1] },
      { kind: 'arrow', from: [-24, -14], to: [-34, -8], steps: [1, 2] },
      { kind: 'arrow', from: [24, -14], to: [34, -8], steps: [1, 2] },
    ],
    note: 'One line and movement example only; clone count, angle, and exact safe geometry are intentionally not prescribed. Follow the live dark/light clone cues and stay clear of the widening light line.',
    alt: 'Begin off the first clone line at an intercardinal. After it hits, read the dark/purple clone and adjust to its line while remaining outside the widening light line.',
  }),
  'themis/blinding-light': spreadOut({
    arena, captions: ['Blinding Light marks every player', 'Spread so personal circles do not overlap'],
    alt: 'Blinding Light places a personal spread AoE on every player. Separate so the circles do not overlap.',
  }),
});
