import { addsAppear, circlesUnder, raidwide, ring } from '../../diagram/templates';
import { add, boss, schematic, trialSequence, wholeParty } from './arr-trial-visuals';
import { limitlessBlueMoveset } from '../movesets/limitless-blue';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const island = { shape: 'circle', edge: 'deadly' } as const;
const nearCenter = wholeParty(ring(8, 13, 0, [-8, 0]));

const guide: Guide = {
  dutyId: 'limitless-blue',
  difficulty: 'hard',
  sources: limitlessBlueMoveset.sources,
  validation: {
    status: 'approved', aiAssisted: true, patchVerified: null, reviewedBy: 'ValerIA',
    researchedOn: limitlessBlueMoveset.researchedOn,
    notes: "The Hard-mode shield, boarding, add and weather checks are documented. Several separately named wind, bubble and weather actions need further confirmation.",
  },
  encounters: [{
    id: 'bismarck', name: "Bismarck",
    coverage: { summary: 'partial', detailed: 'partial' },
    overview: "Raise the shield when Bismarck dives. Fire both Dragonkillers to board his back. Split and kill the Sanuwa before Breach Blast, then follow the weather for Vapor Bubbles.",
    mechanics: [
      {
        id: "island", name: "Cetacean Rage / Magitek Field Generator", categories: ["arena", "enrage"],
        severity: 'lethal', summary: true,
        tell: "Bismarck dives before striking the island.",
        action: "Use the central generator during the dive. Stay away from the open edge.",
        details: [
          "The opening ram stuns the party. Mistimed shields cost island integrity. Breach Blast destroys the generator, so later rams cannot be shielded.",
        ],
      },
      {
        id: "boarding", name: "Dragonkillers / Whaleback", categories: ["arena", "adds"],
        severity: 'lethal', summary: true,
        tell: "A message announces that both Dragonkillers are ready.",
        action: "Fire a Dragonkiller at each end, then board from the east when Bismarck is chained alongside.",
        roles: { dps: "Start attacking as soon as you land on the back. Use the full boarding window." },
        details: [
          "Whaleback lets you hit the Chitin Carapace on the first boarding and the Corona after Breach Blast. There is periodic damage while mounted. Bismarck puts riders back on the island when the window ends.",
        ],
      },
      {
        id: "sanuwa", name: "Ul'sanuwa / So'sanuwa", categories: ["adds", "cleave", "tether"],
        severity: 'high', summary: true,
        tell: "The two Sanuwa appear after the shell breaks.",
        action: "Tank the Sanuwa apart, point both away from the group and kill them before Breach Blast.",
        roles: { tank: "Pick up one each. Move them apart until their proximity tether breaks." },
        details: [
          "Keeping the pair together gives them damage resistance. Both have frontal fin attacks.",
        ],
      },
      {
        id: "breach", name: "Breach Blast", categories: ["raidwide", "enrage"],
        severity: 'lethal', summary: true,
        tell: "Bismarck returns after the Sanuwa wave and casts a heavy raidwide.",
        action: "Finish both Sanuwa, group for shields and heal through Breach Blast.",
        roles: { healer: "Shield and top up before the hit. Surviving Sanuwa make it much worse." },
      },
      {
        id: "weather", name: "Vapor Bubbles / Lightning Bolt", categories: ["adds", "arena"],
        severity: 'lethal', summary: true,
        tell: "Vapor Bubbles spawn once Bismarck controls the weather.",
        action: "In thunder, leave the bubbles alive to take the strikes. In rain, destroy them.",
        consequence: "Killing bubbles in thunder redirects lightning to players. Overlapping strikes can kill the group.",
      },
      {
        id: "vundu", name: "Vundu knockbacks", categories: ["adds", "line", "knockback"],
        severity: 'high', summary: true,
        tell: "Lan'maii and Vuk'maii Vundu appear on the island.",
        action: "Tank and kill the Vundu. Sidestep their wind lines to avoid being pushed off.",
        roles: { tank: "Bring loose adds together on stable ground and face them away from the party." },
      },
      {
        id: "tornado", name: "Sanuwa-phase tornadoes and water", categories: ["arena", "aoe"],
        severity: 'moderate', summary: false,
        tell: "Moving tornadoes and blue ground hazards appear on the island.",
        action: "Move around the tornadoes and leave the marked water circles while fighting the Sanuwa.",
      },
    ],
    phases: [
      {
        id: "shell", name: "Protect the island and break the shell", order: 'variable',
        sequence: [
          { mechanic: "island" }, { mechanic: "vundu" }, { mechanic: "boarding" },
        ],
      },
      {
        id: "sanuwa", name: "Sanuwa and Breach Blast", order: 'variable',
        sequence: [
          { mechanic: "sanuwa" }, { mechanic: "tornado" }, { mechanic: "breach" },
        ],
      },
      {
        id: "corona", name: "Weather and the Corona", order: 'variable',
        sequence: [
          { mechanic: "weather" }, { mechanic: "vundu" }, { mechanic: "boarding" }, { mechanic: "island" },
        ],
      },
    ],
  }],
};

export const limitlessBlue = withVisuals(guide, {
  island: trialSequence({
    arena: island,
    captions: ['Cetacean Rage: Bismarck dives toward the island', 'Operate the central field generator'],
    alt: 'One player activates the field generator during the dive. Everyone stays on the island away from the open rim.',
    entities: [boss([44, 0], 270), add('field', 'Generator', [0, 0])],
    frames: [nearCenter, { ...nearCenter, h1: [0, -8] }],
    effects: [{ kind: 'tower', at: 'field', r: 8, tone: 'warn', steps: [0, 0] }, { kind: 'circle', at: 'field', r: 26, tone: 'safe', steps: [1, 1] }],
    note: 'The green area represents the active island shield.',
  }),
  boarding: trialSequence({
    arena: island,
    captions: ['Both Dragonkillers become available', 'Fire both and move east to board', 'Attack the exposed target from Bismarck’s back'],
    alt: 'Two players fire the north and south Dragonkillers. The party gathers at the east boarding point, then moves onto Bismarck before attacking.',
    entities: [add('north', 'Dragonkiller', [0,-36]), add('south', 'Dragonkiller', [0,36]), boss([[50,0],[43,0],[35,1]],270)],
    frames: [
      { ...nearCenter, t2: [0,-29], d4: [0,29] },
      wholeParty([[24,-12],[23,-4],[23,4],[23,12],[32,-13],[32,-4],[32,5],[32,14]]),
      wholeParty([[34,-16],[43,-12],[30,-7],[46,-3],[29,3],[45,6],[31,12],[39,15]]),
    ],
    effects: [
      { kind: 'tower', at: 'north', r: 6, tone: 'warn', steps: [0,0] },
      { kind: 'tower', at: 'south', r: 6, tone: 'warn', steps: [0,0] },
      { kind: 'tether', from: 'north', to: 'boss', tone: 'neutral', steps: [1,1] },
      { kind: 'tether', from: 'south', to: 'boss', tone: 'neutral', steps: [1,1] },
      { kind: 'arrow', from: [25, 0], to: [40, 0], steps: [1,1] },
      { kind: 'circle', at: 'boss', r: 18, tone: 'safe', steps: [2,2] },
    ],
    note: 'The green area represents the boarding surface at the east edge.',
  }),
  sanuwa: addsAppear({
    arena: island, bossAt: null,
    adds: [{ id: 'ul', label: 'Ul’sanuwa', pos: [[-8,0],[-25,0]] }, { id: 'so', label: 'So’sanuwa', pos: [[8,0],[25,0]] }],
    moves: { t1: [-37,0], t2: [37,0], h1: [-13,17], h2: [13,17] },
    extra: [{ kind: 'tether', from: 'ul', to: 'so', tone: 'danger', steps: [0,0] }],
    captions: ['Ul’sanuwa and So’sanuwa tether when close', 'Each tank pulls one away and faces it out'],
    alt: 'Each tank holds one Sanuwa on an opposite side, turning its frontal attacks away from the party.',
    note: schematic,
  }),
  breach: raidwide({ arena: island, caption: 'Breach Blast: kill the Sanuwa and mitigate', alt: 'Defeat both Sanuwa before the party-wide blast. The field generator breaks during the hit.' }),
  weather: trialSequence({
    arena: island, captions: ['Thunder: keep the Vapor Bubbles alive', 'Rain: switch to and destroy the bubbles'],
    alt: 'Vapor Bubbles absorb lightning in thunder. In rain the party switches to the bubbles to stop their attacks.',
    entities: [add('w', 'Vapor', [-23,-9]), add('e','Vapor',[23,-9])],
    frames: [nearCenter, { ...nearCenter, d1: [-27, 1], d2: [-18, 2], d3: [17, 2], d4: [27, 1] }],
    effects: [
      { kind: 'circle', at: 'w', r: 8, tone: 'safe', steps: [0,0] },
      { kind: 'circle', at: 'e', r: 8, tone: 'safe', steps: [0,0] },
      { kind: 'arrow', from: [-22,8], to: [-23,-4], steps: [1,1] },
      { kind: 'arrow', from: [22,8], to: [23,-4], steps: [1,1] },
    ],
  }),
  vundu: trialSequence({
    arena: island, captions: ['Vundu wind: a lane lines up across the island', 'Sidestep the gust on stable ground'],
    alt: 'Move sideways out of the Vundu line so the gust cannot push you over the edge.',
    entities: [add('vuk', 'Vuk’maii Vundu', [0,-29]), add('lan', 'Lan’maii Vundu', [18,-15])],
    frames: [nearCenter, wholeParty([[-14,-17],[13,-19],[-28,-6],[26,-5],[-27,9],[27,10],[-15,15],[15,14]])],
    effects: [{ kind: 'line', from: 'vuk', dir: 180, width: 14, length: 73, resolve: 1 }],
  }),
  tornado: circlesUnder({ arena: island, noBoss: true, targets: ['d1','d4'], captions: ['Water circles and tornadoes threaten the island', 'Keep clear of the moving wind and water marks'], alt: 'Players step out of marked water circles and make space for the roaming tornadoes.', note: 'Water circles shown. Keep moving around roaming tornadoes separately.' }),
});
