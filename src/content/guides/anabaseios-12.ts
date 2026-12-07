import { raidwide } from '../../diagram/templates';
import type { Effect, Vec } from '../../diagram/types';
import type { Guide } from '../types';
import { anabaseios12Moveset as inventory } from '../movesets/anabaseios-12';
import { trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const arena = { shape: 'square', edge: 'deadly' } as const;
const panelArena = { shape: 'square', edge: 'deadly', grid: true } as const;

const guide: Guide = {
  dutyId: inventory.dutyId,
  difficulty: 'normal',
  sources: inventory.sources,
  validation: {
    status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: inventory.researchedOn,
    notes: 'P12 Normal partial Summary draft; Detailed chronology is not authored. The moveset was independently audited by Astri before cards. Arena and player placements are schematic where the Normal sources do not establish exact geometry.',
  },
  encounters: [{
    id: 'athena', name: 'Athena', coverage: { summary: 'partial', detailed: 'none' },
    overview: 'Follow Athena’s three wing cues in order, aim Paradeigma’s tethered lines away from the party, and read each Superchain safe anchor. When adds die, leave the old octagon for connected outer floor before Theos’s Ultima.',
    mechanics: [
      {
        id: 'on-soul', name: 'On the Soul', categories: ['raidwide'], severity: 'high', summary: true,
        tell: 'Athena casts On the Soul.', action: 'Mitigate the party-wide hit and heal the group.', consequence: 'The whole party takes heavy magic damage.',
      },
      {
        id: 'trinity-of-souls', name: 'Trinity of Souls', categories: ['aoe'], severity: 'high', summary: true,
        tell: 'Three wing cues light in sequence; Athena keeps the same facing through the example.', action: 'Read all three cues in order. For each attack, move to the safe wing half; there are only two opposing sides, and the same side can be safe more than once.',
        consequence: 'Each wing attack covers one half of the arena.', details: ['The diagram shows one left/right/left example from a fixed facing. Repeats are legal; do not assume left-right alternation.'],
      },
      {
        id: 'paradeigma', name: 'Paradeigma', categories: ['line', 'tether'], severity: 'high', summary: true,
        tell: 'Four Anthropos appear: two make fixed lines and two target players with White Flame line attacks.',
        action: 'Avoid the fixed lanes. Tethered players aim their lines away from the party and from one another.',
        consequence: 'The line AoEs damage players in their paths.',
        details: ['The fixed Ray of Light lines and targeted White Flame lines can overlap; follow the current adds and tethers. The diagram separates them to explain the two cues.'],
      },
      {
        id: 'glaukopis', name: 'Glaukopis', categories: ['tankbuster', 'line'], severity: 'high', summary: true,
        tell: 'Athena faces the main tank for a frontal line tankbuster.', action: 'The main tank mitigates; everyone else stays out of the line.',
        consequence: 'The line deals heavy damage to the tank and anyone behind them.',
      },
      {
        id: 'superchain-theory', name: 'Superchain Theory', categories: ['donut', 'aoe', 'line'], severity: 'high', summary: true,
        tell: 'Orbs tether to circle or donut anchors and travel toward them.',
        action: 'For the first pattern, use the donut-tethered anchor’s hole between the circle blasts. In the next pattern, use the short tether first, then move to the long tether. If Parthenos overlaps, dodge its line while staying in the donut ring’s safe hole.',
        consequence: 'The small orbs explode as circles; the donut anchor explodes as a ring.',
        details: ['One representative anchor layout is shown. Read tether length and the current safe floor rather than memorizing exact coordinates.'],
      },
      {
        id: 'parthenos', name: 'Parthenos', categories: ['line', 'knockback'], severity: 'high', summary: true,
        tell: 'Athena turns and draws a line through her hitbox.', action: 'Step to either side of the line. Avoid being hit near the edge, where its knockback can push you off.',
        consequence: 'The line deals damage and knocks back players it hits.',
      },
      {
        id: 'unnatural-enchainment', name: 'Unnatural Enchainment', categories: ['arena', 'debuff'], severity: 'high', summary: true,
        tell: 'Chains mark floor panels before they fall.', action: 'Move off marked panels while they are still connected to the safe floor. Walk around gaps; you cannot jump while the panels are missing.',
        consequence: 'Players on falling panels drop into the arena gap.',
        details: ['The grid shows an example connected route, not an exact eight-panel layout or a promised collapse pattern.'],
      },
      {
        id: 'ultima-blade-adds', name: 'Ultima Blade / Anthropos', categories: ['raidwide', 'adds', 'arena'], severity: 'high', summary: true,
        tell: 'Athena casts Ultima Blade, contracts the arena to a central safe area, and summons four targetable Anthropos.',
        action: 'Mitigate the raidwide, stay on the central safe floor, and defeat the four adds before Athena’s Power fills.',
        consequence: 'If Athena’s Power reaches 100, Theos’s Ultima wipes the party.',
        details: ['The diagram shows the central safe area schematically; its round outline is not an exact octagon.'],
      },
      {
        id: 'add-ray-of-light', name: 'Ray of Light (add phase)', categories: ['line', 'aoe'], severity: 'high', summary: true,
        tell: 'An Anthropos aims a line AoE at the tank.', action: 'The targeted tank points the line away from the party; everyone else stays out of its path.',
        consequence: 'The line damages the tank and any players in the lane.',
        details: ['This add-phase tank line is action 82D4. Paradeigma’s fixed Ray of Light lines are a different action (82C8).'],
      },
      {
        id: 'clear-cut', name: 'Clear Cut', categories: ['cone', 'adds'], severity: 'high', summary: true,
        tell: 'An Anthropos prepares a broad frontal cone.', action: 'Move behind the add to avoid its 270-degree frontal attack.',
        consequence: 'Players in front of the add are hit.',
      },
      {
        id: 'palladion', name: 'Palladion (add phase)', categories: ['spread', 'aoe'], severity: 'high', summary: true,
        tell: 'During add-phase Palladion, Athena marks players with circles and dashes toward each marked player.', action: 'Marked players move their circles toward the edge. Everyone else stays clear of both the circles and the lane between Athena and each marked player.',
        consequence: 'The circles and Athena’s dash lane hit players in their paths.',
        details: ['Add-phase action 82CE includes the marked-player dash. The diagram shows one representative target at a time; exact target count, order, and geometry are not prescribed. This is distinct from the separate post-add Palladion action 82D1.'],
      },
      {
        id: 'after-adds', name: 'After the adds: safe floor and Theos’s Ultima', categories: ['arena', 'raidwide', 'enrage'], severity: 'lethal', summary: true,
        tell: 'After the adds die, Athena destroys central floor panels before Theos’s Ultima.',
        action: 'Leave the old central octagon and move onto the remaining connected outer floor before the raidwide. Heal and mitigate; defeat the adds before Athena’s Power reaches 100.',
        consequence: 'Theos’s Ultima is heavy party damage and wipes if Athena’s Power filled; standing on a falling panel can also drop you into the gap.',
        details: ['The timeline lists a distinct post-add Palladion action (82D1) before Theos’s Ultima. Its exact Normal geometry is not established here, so no extra dash pattern is prescribed. The floor diagram is representative.'],
      },
      {
        id: 'dialogos', name: 'Dialogos', categories: ['stack', 'spread'], severity: 'high', summary: true,
        tell: 'A stack marker appears, followed by circle AoEs on every player.', action: 'Group to share the stack, then spread for the personal circles.',
        consequence: 'Players who miss the stack or overlap circles take damage.',
      },
    ],
  }],
};

const southGroup = wholeParty([[-22, 23], [-16, 27], [-10, 23], [-4, 27], [4, 23], [10, 27], [16, 23], [22, 27]]);
const westGroup = wholeParty([[-24, -12], [-19, -8], [-24, -4], [-19, 0], [-24, 4], [-19, 8], [-24, 12], [-19, 16]]);
const leftWingGroup = wholeParty([[-31, -12], [-26, -8], [-31, -4], [-26, 0], [-31, 4], [-26, 8], [-31, 12], [-26, 16]]);
const rightWingGroup = wholeParty([[31, -12], [26, -8], [31, -4], [26, 0], [31, 4], [26, 8], [31, 12], [26, 16]]);
const chainOrb = (id: string, pos: Vec, label: string, steps: [number, number]) => ({ kind: 'add' as const, id, pos, label, size: 3.5, steps });

export const anabaseios12 = withVisuals(guide, {
  'athena/on-soul': raidwide({ arena, caption: 'On the Soul: mitigate and heal the party', alt: 'On the Soul deals heavy party-wide damage. Mitigate the hit and heal the group.' }),
  'athena/trinity-of-souls': trialSequence({
    arena,
    captions: ['Cue one: left half is safe', 'Cue two: right half is safe', 'Cue three: left half repeats'],
    frames: [leftWingGroup, rightWingGroup, leftWingGroup],
    entities: [{ kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 }],
    effects: [
      { kind: 'half', at: [0, 0], dir: 90, tone: 'danger', steps: [0, 0], resolve: 0 },
      { kind: 'half', at: [0, 0], dir: 270, tone: 'danger', steps: [1, 1], resolve: 1 },
      { kind: 'half', at: [0, 0], dir: 90, tone: 'danger', steps: [2, 2], resolve: 2 },
    ],
    note: 'Athena faces north in this example. The three cues resolve right-side danger, left-side danger, then right-side danger, leaving the left, right, and left halves safe. The first side repeats; positions are schematic.',
    alt: 'With Athena facing the same way, read all three wing cues in order. This left/right/left example uses only two opposing safe halves, with the first side repeating.',
  }),
  'athena/paradeigma': trialSequence({
    arena,
    captions: ['Avoid the fixed Ray of Light lanes', 'Aim the targeted White Flame lines away and apart'],
    frames: [southGroup, wholeParty([[-30, 0], [-24, 24], [-16, 28], [-8, 32], [30, 0], [24, 24], [16, 28], [8, 32]])],
    entities: [
      { kind: 'add', id: 'red-n', label: 'Anthropos', pos: [0, -35], size: 4 },
      { kind: 'add', id: 'red-s', label: 'Anthropos', pos: [0, 35], size: 4 },
      { kind: 'add', id: 'white-n', label: 'White Flame', pos: [-5, 0], size: 4 },
      { kind: 'add', id: 'white-s', label: 'White Flame', pos: [5, 0], size: 4 },
    ],
    effects: [
      { kind: 'line', from: [0, -35], dir: 180, width: 8, length: 85, tone: 'danger', steps: [0, 0], resolve: 0 },
      { kind: 'line', from: [0, 35], dir: 0, width: 8, length: 85, tone: 'danger', steps: [0, 0], resolve: 0 },
      { kind: 'tether', from: 'white-n', to: 't1', tone: 'warn', steps: [1, 1] },
      { kind: 'tether', from: 'white-s', to: 'd1', tone: 'warn', steps: [1, 1] },
      { kind: 'line', from: [-5, 0], dir: 270, width: 7, length: 50, tone: 'danger', steps: [1, 1], resolve: 1 },
      { kind: 'line', from: [5, 0], dir: 90, width: 7, length: 50, tone: 'danger', steps: [1, 1], resolve: 1 },
    ],
    note: 'Separate frames explain the two line cues; exact add positions and directions are illustrative, and the attacks can overlap.',
    alt: 'Paradeigma has two fixed Ray of Light lines and two targeted or tethered White Flame lines. Aim targeted lines away from the party and from one another.',
  }),
  'athena/glaukopis': trialSequence({
    arena,
    captions: ['Glaukopis lines up on the main tank', 'Tank mitigates while the party stays outside the line'],
    frames: [
      wholeParty([[0, 11], [-24, 4], [-20, 12], [-16, 20], [16, 4], [20, 12], [24, 20], [28, 28]]),
      wholeParty([[0, 11], [-24, 4], [-20, 12], [-16, 20], [16, 4], [20, 12], [24, 20], [28, 28]]),
    ],
    effects: [{ kind: 'line', from: [0, -42], dir: 180, width: 10, length: 84, tone: 'danger', steps: [0, 1], resolve: 1 }],
    note: 'Normal frontal line tankbuster; the diagram does not call for a tank swap.',
    alt: 'Glaukopis is a frontal line tankbuster on the main tank. Mitigate and keep the party out of its lane.',
  }),
  'athena/superchain-theory': trialSequence({
    arena,
    captions: ['First theory: use the donut anchor’s hole', 'Next theory: resolve the short-tether donut first', 'Move to the long-tether donut anchor', 'During Parthenos, dodge the line inside the donut hole'],
    frames: [
      wholeParty([[20, -8], [23, -7], [26, -8], [28, -5], [20, -3], [23, 0], [26, 0], [28, -2]]),
      wholeParty([[-14, -1], [-11, -4], [-8, -4], [-6, -1], [-14, 4], [-11, 6], [-8, 6], [-6, 3]]),
      wholeParty([[21, -1], [24, -4], [27, -4], [29, -1], [21, 4], [24, 6], [27, 6], [29, 3]]),
      wholeParty([[21, -1], [24, -4], [27, -4], [29, -1], [21, 4], [24, 6], [27, 6], [29, 3]]),
    ],
    entities: [
      { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
      chainOrb('circle-a', [-24, -12], 'Small orb', [0, 0]), chainOrb('circle-b', [-5, -24], 'Small orb', [0, 0]), chainOrb('circle-c', [10, -25], 'Small orb', [0, 0]),
      chainOrb('first-donut', [24, -5], 'Donut', [0, 0]), chainOrb('short-donut', [-10, 2], 'Short tether', [1, 1]),
      chainOrb('long-donut', [25, 2], 'Long tether', [2, 2]), chainOrb('late-donut', [25, 2], 'Donut', [3, 3]),
    ],
    effects: [
      { kind: 'circle', at: [-24, -12], r: 11, tone: 'danger', steps: [0, 0], resolve: 0 },
      { kind: 'circle', at: [-5, -24], r: 11, tone: 'danger', steps: [0, 0], resolve: 0 },
      { kind: 'circle', at: [10, -25], r: 11, tone: 'danger', steps: [0, 0], resolve: 0 },
      { kind: 'donut', at: 'first-donut', inner: 8, outer: 22, tone: 'danger', steps: [0, 0], resolve: 0 },
      { kind: 'tether', from: 'circle-a', to: 'first-donut', tone: 'warn', steps: [0, 0] },
      { kind: 'tether', from: 'circle-b', to: 'first-donut', tone: 'warn', steps: [0, 0] },
      { kind: 'tether', from: 'circle-c', to: 'first-donut', tone: 'warn', steps: [0, 0] },
      { kind: 'donut', at: 'short-donut', inner: 9, outer: 22, tone: 'danger', steps: [1, 1], resolve: 1 },
      { kind: 'tether', from: 'boss', to: 'short-donut', tone: 'warn', steps: [1, 1] },
      { kind: 'donut', at: 'long-donut', inner: 9, outer: 22, tone: 'danger', steps: [2, 2], resolve: 2 },
      { kind: 'tether', from: 'boss', to: 'long-donut', tone: 'warn', steps: [2, 2] },
      { kind: 'donut', at: [24, 2], inner: 9, outer: 22, tone: 'danger', steps: [3, 3], resolve: 3 },
      { kind: 'tether', from: 'boss', to: 'late-donut', tone: 'warn', steps: [3, 3] },
      { kind: 'line', from: [-50, -34], dir: 90, width: 9, length: 100, tone: 'danger', steps: [3, 3], resolve: 3 },
    ],
    note: 'Representative anchors only. Follow tether length and the safe ring hole; no exact orb coordinates are promised.',
    alt: 'Move to the first donut-tethered safe anchor, then use the short tether before the long tether. If Parthenos overlaps, dodge its line while staying in the safe hole of the donut ring.',
  }),
  'athena/parthenos': trialSequence({
    arena,
    captions: ['Parthenos draws a line through Athena', 'Step sideways clear of the line and its knockback'],
    frames: [southGroup, westGroup],
    effects: [{ kind: 'line', from: [0, -48], dir: 180, width: 10, length: 96, tone: 'danger', steps: [0, 1], resolve: 1 }],
    note: 'The line direction is illustrative. Being hit also knocks players back slightly.',
    alt: 'Dodge the line through Athena by moving to the side; avoid being knocked off the platform.',
  }),
  'athena/unnatural-enchainment': trialSequence({
    arena: panelArena,
    captions: ['Chains mark panels that will fall', 'Move to connected safe floor', 'Walk around the gaps; jumping is disabled'],
    frames: [
      southGroup,
      wholeParty([[-42, 22], [-30, 22], [-42, 32], [-30, 32], [-42, 42], [-30, 42], [-23, 25], [-23, 37]]),
      wholeParty([[-42, 22], [-30, 22], [-42, 32], [-30, 32], [-42, 42], [-30, 42], [-23, 25], [-23, 37]]),
    ],
    effects: [
      ...([[0, 0], [1, 0], [2, 0], [1, 1]] as Vec[]).map((cell): Effect => ({ kind: 'cell', cell, tone: 'warn', steps: [0, 0], resolve: 1 })),
      ...([[0, 0], [1, 0], [2, 0], [1, 1]] as Vec[]).map((cell): Effect => ({ kind: 'cell', cell, tone: 'danger', steps: [1, 2], resolve: 2 })),
    ],
    note: 'Generic grid illustration only; the actual arena has eight sections, and the exact collapse pattern can vary. Keep a route on the connected floor.',
    alt: 'Unnatural Enchainment marks sections of the floor before they collapse. Leave the marked panels and walk around gaps because jumping is disabled.',
  }),
  'athena/ultima-blade-adds': trialSequence({
    arena: { shape: 'circle', edge: 'deadly', scale: [1, 0.6] },
    captions: ['Ultima Blade contracts the arena and hits the party', 'Stay on the central safe floor and defeat the four Anthropos'],
    frames: [southGroup, wholeParty([[-7, -6], [-2, -5], [-6, 0], [-1, 1], [5, -6], [10, -5], [6, 0], [11, 1]])],
    entities: [
      { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
      { kind: 'add', id: 'north-add', label: 'Anthropos', pos: [0, -25], size: 4 },
      { kind: 'add', id: 'east-add', label: 'Anthropos', pos: [25, 0], size: 4 },
      { kind: 'add', id: 'south-add', label: 'Anthropos', pos: [0, 25], size: 4 },
      { kind: 'add', id: 'west-add', label: 'Anthropos', pos: [-25, 0], size: 4 },
    ],
    effects: [{ kind: 'raidwide', tone: 'danger', steps: [0, 0], resolve: 0 }],
    note: 'The reduced arena is drawn as a circle for legibility, not an exact octagon. Add placements are representative.',
    alt: 'Ultima Blade deals raidwide damage, then four Anthropos spawn in the smaller central safe area. Defeat the adds before Athena’s Power fills.',
  }),
  'athena/add-ray-of-light': trialSequence({
    arena,
    captions: ['Anthropos aims Ray of Light at the tank', 'Tank points the line away from the party'],
    frames: [
      wholeParty([[27, 1], [-24, 12], [-19, 16], [-14, 20], [-9, 24], [-4, 28], [1, 32], [6, 36]]),
      wholeParty([[27, 1], [-24, 12], [-19, 16], [-14, 20], [-9, 24], [-4, 28], [1, 32], [6, 36]]),
    ],
    entities: [{ kind: 'add', id: 'anthropos', label: 'Anthropos', pos: [0, 0], size: 5 }],
    effects: [{ kind: 'line', from: [-8, 0], dir: 90, width: 8, length: 60, tone: 'danger', steps: [0, 1], resolve: 1 }],
    note: 'The line is aimed at the tank; line width and add placement are schematic.',
    alt: 'Anthropos aims Ray of Light at the tank. The tank points the line away while the party stays out of its path.',
  }),
  'athena/clear-cut': trialSequence({
    arena,
    captions: ['Clear Cut: Anthropos faces its broad cone', 'Move behind the add'],
    frames: [
      wholeParty([[-35, -28], [-35, -20], [-35, -12], [-35, -4], [-35, 4], [-35, 12], [-35, 20], [-35, 28]]),
      wholeParty([[-35, -28], [-35, -20], [-35, -12], [-35, -4], [-35, 4], [-35, 12], [-35, 20], [-35, 28]]),
    ],
    entities: [{ kind: 'add', id: 'anthropos', label: 'Anthropos', pos: [0, 0], size: 5 }],
    effects: [{ kind: 'cone', at: 'anthropos', dir: 90, angle: 270, r: 55, tone: 'danger', steps: [0, 1], resolve: 1 }],
    note: 'A 270-degree frontal cone is shown; stand behind the add.',
    alt: 'Anthropos uses Clear Cut, a 270-degree frontal cone. Move behind it to avoid the attack.',
  }),
  'athena/palladion': trialSequence({
    arena,
    captions: ['Example marked player moves out; clear Athena’s dash lane and the circle', 'A different marked player is shown; keep clear of that dash lane and circle'],
    frames: [
      wholeParty([[30, 0], [-18, -24], [-10, -28], [-2, -32], [6, -27], [14, -23], [-12, 25], [4, 29]]),
      wholeParty([[-30, 0], [18, -24], [10, -28], [2, -32], [-6, -27], [-14, -23], [12, 25], [-4, 29]]),
    ],
    entities: [{ kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 }],
    effects: [
      { kind: 'line', from: [0, 0], dir: 90, width: 8, length: 30, tone: 'danger', steps: [0, 0], resolve: 0 },
      { kind: 'circle', at: [30, 0], r: 8, tone: 'danger', steps: [0, 0], resolve: 0 },
      { kind: 'line', from: [0, 0], dir: 270, width: 8, length: 30, tone: 'danger', steps: [1, 1], resolve: 1 },
      { kind: 'circle', at: [-30, 0], r: 8, tone: 'danger', steps: [1, 1], resolve: 1 },
    ],
    note: 'Each frame shows one representative marked player and the Athena-to-player dash lane; the marked player is inside their own circle. Other players stay outside both hazards. Target count, sequence, and geometry vary; post-add action 82D1 is separate.',
    alt: 'During add-phase Palladion, avoid both the marked circles and the dash lane from Athena to the marked player. The example shows one target at a time; it does not prescribe target count, order, or geometry.',
  }),
  'athena/after-adds': trialSequence({
    arena: panelArena,
    captions: ['After the adds, Athena destroys central panels', 'Move from the old octagon to connected outer floor', 'Theos’s Ultima: heal and mitigate on safe floor'],
    frames: [
      wholeParty([[-8, -5], [-4, -5], [-8, 0], [-4, 0], [4, -5], [8, -5], [4, 0], [8, 0]]),
      wholeParty([[34, -35], [34, -25], [34, -15], [34, -5], [34, 5], [34, 15], [34, 25], [34, 35]]),
      wholeParty([[34, -35], [34, -25], [34, -15], [34, -5], [34, 5], [34, 15], [34, 25], [34, 35]]),
    ],
    effects: [
      { kind: 'line', from: [0, -48], dir: 180, width: 22, length: 96, tone: 'warn', steps: [0, 0], resolve: 1 },
      ...([[1, 0], [1, 1], [1, 2]] as Vec[]).map((cell): Effect => ({ kind: 'cell', cell, tone: 'warn', steps: [0, 0], resolve: 1 })),
      ...([[1, 0], [1, 1], [1, 2]] as Vec[]).map((cell): Effect => ({ kind: 'cell', cell, tone: 'danger', steps: [1, 1], resolve: 1 })),
      { kind: 'raidwide', tone: 'danger', steps: [2, 2], resolve: 2 },
    ],
    note: 'Representative line and remaining connected outer floor only. The center-panel pattern is not a fixed promise; do not remain in the old octagon.',
    alt: 'When the adds die, leave the central octagon before Athena destroys the center panels. Move to connected outer floor and mitigate Theos’s Ultima.',
  }),
  'athena/dialogos': trialSequence({
    arena,
    captions: ['Dialogos marks a player for a stack', 'Group to share the hit', 'Spread for the personal circles'],
    frames: [
      wholeParty([[-35, 0], [-25, 0], [-15, 0], [-5, 0], [5, 0], [15, 0], [25, 0], [35, 0]]),
      wholeParty([[-4, 18], [0, 15], [4, 18], [-4, 22], [0, 25], [4, 22], [-2, 29], [2, 29]]),
      wholeParty([[-30, -26], [-10, -32], [10, -32], [30, -26], [-30, 26], [-10, 32], [10, 32], [30, 26]]),
    ],
    effects: [
      { kind: 'marker', marker: 'stack', on: 'd1', r: 8, tone: 'warn', steps: [0, 1], resolve: 1 },
      ...(['t1', 't2', 'h1', 'h2', 'd1', 'd2', 'd3', 'd4'] as const).map((id): Effect => ({ kind: 'marker', marker: 'spread', on: id, r: 8, tone: 'danger', steps: [2, 2], resolve: 2 })),
    ],
    note: 'One stack target is shown for example; follow the actual marker.',
    alt: 'Share Dialogos on its marked player, then spread when each player receives a circle AoE.',
  }),
});
