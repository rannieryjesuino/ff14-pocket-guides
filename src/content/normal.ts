import { aetherchain, buster, faerieAdds, flameRune, flail, frontalBuster, frontalDodge, frostDance, groundCircle, iceBlock, lineDodge, lookAway, morbolFruit, phantomRune, pointBlank } from './diagrams'
import { debilitator, diabolicGate, doomsay, eikonizer, eyeOfBeholder, growthRune, intemperateTorrent, lifegate, particleBeam, pitilessFlail, scythes, shadowcourt, sow, thirtyThorns, voidAero3, voidDeath, voidDeath4, wardensWrath, waterRune, wormhole } from './normal-visuals'
import type { Guide } from './model'

const checked = '2026-11-29'
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/'

export const aurum: Guide = {
  review: 'pending', sourceChecked: checked, verifiedPatch: '7.4',
  sources: [
    { title: 'Aurum Vale encounter reference', url: wiki + 'The_Aurum_Vale', supports: 'Fruit cleanses, cast names, boss order and patch 7.4 changes.' },
    { title: 'The Scrub · Patch 7.4 gameplay guide', url: 'https://www.youtube.com/watch?v=Yw510I55d-s', supports: 'Post-rework dungeon and boss footage.' },
  ],
  encounters: [
    {
      id: 'locksmith', name: 'Locksmith', coverage: { summary: 'complete', detailed: 'partial' },
      phases: [{ name: 'Locksmith', mechanics: [
        {
          id: 'gold-rush', name: 'Gold Rush', category: 'debuff', risk: 'high',
          action: 'At 2 stacks of Gold Lung, eat a Morbol Fruit at the edge.',
          tell: 'Gold Rush adds a Gold Lung stack to everyone.',
          roles: { healer: 'Heal Gold Rush damage. Use fruit for stacks.', tank: 'Hold Locksmith on dry ground with the fruit accessible.' },
          diagram: morbolFruit('Gold Lung'),
          details: 'Interact with a fruit at the perimeter to remove all your Gold Lung stacks. If a nearby fruit has already been used, move to another one. Avoid crossing the yellow pools on your way.',
        },
        {
          id: 'gold-dust', name: 'Gold Dust', category: 'avoid', risk: 'routine', diagram: groundCircle('A ground telegraph follows the initial targeting of a player; leave the place it appeared.'),
          action: 'Step out of the circular ground marker.',
          tell: 'A ground AoE targets a party member’s location.',
        },
      ] }],
    },
    {
      id: 'coincounter', name: 'Coincounter', coverage: { summary: 'complete', detailed: 'partial' },
      phases: [{ name: 'Coincounter', mechanics: [
        {
          id: '100-tonze-swing', name: '100-Tonze Swing', category: 'avoid', risk: 'lethal',
          action: 'Get out of the circle around Coincounter.',
          tell: 'Coincounter raises his club with both hands.',
          diagram: pointBlank('The area immediately around Coincounter is dangerous. Move outside the telegraphed circle.'),
          details: 'Leave melee range when the circle appears. The attack is also susceptible to a stun when one is available.',
        },
        {
          id: 'glower', name: 'Glower', category: 'avoid', risk: 'high', diagram: lineDodge('The eye beam hits a line toward the selected player. Anyone can be the original target.'),
          action: 'Sidestep the line aimed at a player.',
          tell: 'A long rectangular telegraph extends from Coincounter.',
          roles: { healer: 'Cleanse Paralysis if a player is hit.' },
        },
        {
          id: 'eye-of-the-beholder', name: 'Eye of the Beholder', category: 'avoid', risk: 'high', diagram: eyeOfBeholder,
          action: 'Get close or behind him, then be ready to run out for Swing.',
          tell: 'A wide fan telegraph hits farther away from Coincounter.',
        },
        {
          id: '100-tonze-swipe', name: '100-Tonze Swipe', category: 'avoid', risk: 'high', diagram: frontalDodge('Face Coincounter away and dodge around the one-handed frontal swipe.'),
          action: 'Move to the side of the frontal cone.',
          tell: 'Coincounter winds up with his club in one hand.',
          roles: { tank: 'Face the boss away from the group and sidestep the frontal attack.' },
        },
      ] }],
    },
    {
      id: 'misers-mistress', name: 'Miser’s Mistress', coverage: { summary: 'complete', detailed: 'partial' },
      phases: [{ name: 'Miser’s Mistress', mechanics: [
        {
          id: 'burr-burrow', name: 'Burr Burrow', category: 'debuff', risk: 'high',
          action: 'Eat a Morbol Fruit to clear Burrs before they build up.',
          tell: 'Burr Burrow hits the party and adds to the Burrs debuff.',
          diagram: morbolFruit('Burrs'),
          details: 'Burr Burrow deals more damage as stacks accumulate. Hooked Burrs also applies a stack to a target. Use the interactable fruit at the edge rather than the spawned enemies.',
        },
        {
          id: 'bad-breath', name: 'Bad Breath', category: 'avoid', risk: 'high', diagram: frontalDodge('Leave the broad cone in front of Miser’s Mistress. It applies multiple debuffs on hit.'),
          action: 'Dodge to the side or behind before the cone goes off.',
          tell: 'A wide frontal cone telegraphs toward the boss’s target.',
          roles: { tank: 'Aim the boss away from the party and leave the cone during the cast.' },
        },
        {
          id: 'sow', name: 'Sow', category: 'adds', risk: 'high', diagram: sow,
          action: 'Destroy the spawned fruit before it hatches into seedlings.',
          tell: 'Attackable Strange Morbol Fruit appear during the fight.',
          roles: { dps: 'Switch to the fruit immediately. Seedlings apply additional Burrs.' },
        },
        {
          id: 'vine-probe', name: 'Vine Probe', category: 'avoid', risk: 'routine', diagram: lineDodge('The boss telegraphs a line directly ahead.'),
          action: 'Sidestep the line in front of the boss.',
          tell: 'A narrow frontal column is telegraphed.',
          summary: false,
        },
      ] }],
    },
  ],
}

export const dun: Guide = {
  review: 'pending', sourceChecked: checked, verifiedPatch: null,
  sources: [
    { title: 'Dun Scaith encounter reference', url: wiki + 'Dun_Scaith', supports: 'Boss order, cast names, deck knockbacks, towers, gates and roles.' },
    { title: 'Dun Scaith quick reference', url: 'https://ffxiv.guide/hw/dun-scaith', supports: 'Independent cross-check of Deathgaze, Ferdiad, Scathach and Diabolos.' },
  ],
  encounters: [
    {
      id: 'deathgaze', name: 'Deathgaze Hollow', coverage: { summary: 'partial', detailed: 'partial' },
      phases: [{ name: 'Airship deck', mechanics: [
        {
          id: 'void-aero-iv', name: 'Void Aero IV', category: 'knockback', risk: 'lethal',
          action: 'Line up so the knockback pushes you into an ice block.',
          tell: 'Void Blizzard IV drops ice blocks at the proximity markers before the wind cast.',
          diagram: iceBlock,
          details: 'Put the ice behind you in the direction you will be pushed. A correctly timed Arm’s Length or Surecast can also prevent the knockback. Later, there may be only one ice block.',
        },
        {
          id: 'void-death', name: 'Void Death', category: 'avoid', risk: 'lethal', diagram: voidDeath,
          action: 'Keep running away from the black hole through both pulls.',
          tell: 'A dark vortex opens on the deck and repeatedly draws players inward.',
        },
        {
          id: 'doomsay', name: 'Doomsay', category: 'debuff', risk: 'lethal', diagram: doomsay,
          action: 'Get Doom cleansed before the countdown ends.',
          tell: 'Doom appears on selected players in the party list.',
          roles: { healer: 'Check the party list and Esuna anyone with Doom.' },
        },
        {
          id: 'void-aero-iii', name: 'Void Aero III', category: 'knockback', risk: 'lethal', diagram: voidAero3,
          action: 'Align the center wind with one of the purple barriers behind you.',
          tell: 'A green wind AoE forms in the center of the deck.',
          details: 'Stay far enough from the center to reduce proximity damage. Later, look for Bolt of Darkness and avoid lining up with the boss.',
        },
        {
          id: 'void-death-iv', name: 'Void Death IV', category: 'avoid', risk: 'lethal', diagram: voidDeath4,
          action: 'Step off the dark floor squares before the cast finishes.',
          tell: 'The gray squares on the deck pulse during the cast.',
        },
      ] }],
    },
    {
      id: 'ferdiad', name: 'Ferdiad Hollow', coverage: { summary: 'partial', detailed: 'partial' },
      phases: [{ name: 'Ferdiad Hollow', mechanics: [
        {
          id: 'wormhole', name: 'Wormhole', category: 'assignment', risk: 'high', diagram: wormhole,
          action: 'Match portal colors. Stand under the yellow ring’s exit and away from the blue orb’s exit.',
          tell: 'A tether links a ring or orb to an Atomos. Find the matching color on the outside.',
          details: 'A yellow ring creates a donut with safety under its exit. A blue orb creates a circle around its exit. More than one portal can activate later.',
        },
        {
          id: 'debilitator', name: 'Debilitator', category: 'assignment', risk: 'high', diagram: debilitator,
          action: 'Flip the pools to the element your group is resistant to.',
          tell: 'The alliance receives a Fire Resistance Down or Water Resistance Down debuff.',
          details: 'For Fire Resistance Down, step on red pools to turn them blue. For Water Resistance Down, step on blue pools to turn them red. Flameflow checks the pools.',
        },
        {
          id: 'abyssal-scythe', name: 'Abyssal Scythe', category: 'spread', risk: 'routine', diagram: scythes,
          action: 'Take your red marker away from the group.',
          tell: 'Selected players receive a red target marker before scythes land.',
        },
      ] }],
    },
    {
      id: 'proto-ultima', name: 'Proto Ultima', coverage: { summary: 'partial', detailed: 'unavailable' },
      note: 'This encounter takes place between Ferdiad Hollow and Scathach.',
      phases: [{ name: 'Proto Ultima', mechanics: [
        {
          id: 'eikonizer', name: 'Eikonizer', category: 'stack', risk: 'high', diagram: eikonizer,
          action: 'Stack at the marked orb, then move away from the proximity markers.',
          tell: 'The boss becomes untargetable and the orb in the center gains a stack marker.',
        },
        {
          id: 'diffractive-laser', name: 'Diffractive Laser', category: 'tankbuster', risk: 'high', diagram: frontalBuster('The untelegraphed frontal tankbuster must be aimed away from the alliance.'),
          action: 'Keep the boss facing away from the alliance.',
          tell: 'An untelegraphed frontal cone hits the active tank.',
          roles: { tank: 'Aim away from the group and mitigate.' },
        },
      ] }],
    },
    {
      id: 'scathach', name: 'Scathach', coverage: { summary: 'partial', detailed: 'partial' },
      phases: [{ name: 'Scathach', mechanics: [
        {
          id: 'shadowcourt', name: 'Shadowcourt adds', category: 'adds', risk: 'wipe', diagram: shadowcourt,
          action: 'Defeat the adds before Scathach emerges from her cocoon. Soak the towers.',
          tell: 'Around half health, the boss enters a cocoon and summons adds.',
          roles: { tank: 'Pick up the adds and interrupt the Hound’s cast when possible.', dps: 'Switch to the adds. Cover an empty tower.' },
          details: 'Each tower needs one player. Watch for the towers while attacking the adds.',
        },
        {
          id: 'thirty-thorns', name: 'Thirty Thorns', category: 'tankbuster', risk: 'high', diagram: thirtyThorns,
          action: 'Mitigate the hits, then leave melee range for the follow-up circle.',
          tell: 'The tank takes a three-part hit before a short point-blank telegraph.',
          roles: { tank: 'Use mitigation on the tankbuster, then move out of the follow-up.' },
        },
      ] }],
    },
    {
      id: 'diabolos', name: 'Diabolos', coverage: { summary: 'partial', detailed: 'partial' },
      phases: [
        { name: 'Diabolos', mechanics: [
          { id: 'nightmare', name: 'Nightmare', category: 'gaze', risk: 'high', action: 'Turn away from Diabolos before the cast resolves.', tell: 'Nightmare is a gaze attack that inflicts Sleep.', diagram: lookAway },
        ] },
        { name: 'Lifegate', mechanics: [
          { id: 'lifegate', name: 'Lifegate', category: 'adds', risk: 'high', diagram: lifegate, action: 'Keep attacking Lifegate as it refills. Destroy the smaller Deathgates.', tell: 'Diabolos withdraws and a gate takes his place.' },
        ] },
        { name: 'Diabolos Hollow', mechanics: [
          { id: 'diabolic-gate', name: 'Diabolic Gate', category: 'adds', risk: 'wipe', diagram: diabolicGate, action: 'Send part of the alliance into the large gate and kill Shadow Dahak.', tell: 'A large gate with a glowing circle appears in the center.', details: 'Some players should stay outside with Diabolos. Inside, stay within the arena boundary.' },
          { id: 'hollow-camisado', name: 'Hollow Camisado', category: 'tankbuster', risk: 'lethal', diagram: buster('The initial absorb shield makes Hollow Camisado a guaranteed critical hit.', true), action: 'Mitigate and heal the active tank, especially while the shield is up.', tell: 'The opening absorb shield gives Diabolos Hollow guaranteed critical hits.', roles: { tank: 'Use strong mitigation while the shield is up.', healer: 'Keep the tank topped up until the shield breaks.' } },
          { id: 'hollow-nightmare', name: 'Hollow Nightmare', category: 'gaze', risk: 'lethal', action: 'Turn away from Diabolos Hollow before the gaze resolves.', tell: 'A gaze during the second form can inflict Doom.', diagram: lookAway },
          { id: 'particle-beam', name: 'Particle Beam', category: 'towers', risk: 'high', diagram: particleBeam, action: 'Soak the towers. Leave the center tower to a tank.', tell: 'Multiple towers appear, including a distinct center tower.', roles: { tank: 'Take the center tower. Other players cover outer towers.' } },
        ] },
      ],
    },
  ],
}

export const firstCircle: Guide = {
  review: 'pending', sourceChecked: checked, verifiedPatch: null,
  sources: [
    { title: 'First Circle encounter reference', url: wiki + 'Asphodelos:_The_First_Circle', supports: 'Normal-mode flail, crystals and floor mechanics.' },
    { title: 'Icy Veins · First Circle Normal', url: 'https://www.icy-veins.com/ffxiv/the-first-circle-normal-raid-guide', supports: 'Normal Aetherchain color and floor responses.' },
    { title: 'MTQcapture · First Circle raid guide', url: 'https://www.youtube.com/watch?v=HCh0pu1SKvU', supports: 'Recorded Normal encounter walkthrough.' },
  ],
  encounters: [{
    id: 'erichthonios', name: 'Erichthonios', coverage: { summary: 'complete', detailed: 'partial' },
    phases: [
      { name: 'Chains and flails', mechanics: [
        { id: 'gaolers-flail', name: 'Gaoler’s Flail', category: 'avoid', risk: 'high', action: 'Move to the side opposite the spinning flail.', tell: 'Erichthonios spins his flail on the side he is about to hit.', diagram: flail },
        { id: 'pitiless-flail', name: 'Pitiless Flail', category: 'knockback', risk: 'lethal', diagram: pitilessFlail, action: 'Aim the knockback line away from the party, then regroup on the stack.', tell: 'A line telegraph follows one player, followed by a stack marker on that player.', details: 'If targeted, start close enough to the boss to stay in the arena or use knockback immunity. Other players step out of the line and then meet the target for the stack.' },
        { id: 'heavy-hand', name: 'Heavy Hand', category: 'tankbuster', risk: 'high', diagram: buster('Erichthonios directly targets the active tank with Heavy Hand.'), action: 'Mitigate and heal the active tank.', tell: 'Heavy Hand directly targets the active tank.', roles: { tank: 'Mitigate before the cast ends.', healer: 'Cover the active tank before the hit.' } },
        { id: 'wardens-wrath', name: 'Warden’s Wrath', category: 'raidwide', risk: 'routine', diagram: wardensWrath, action: 'Mitigate and heal the party-wide hit.', tell: 'Warden’s Wrath targets the whole party.', roles: { healer: 'Restore the group’s HP after the cast.' }, summary: false },
      ] },
      { name: 'Intemperance', mechanics: [
        { id: 'intemperate-torrent', name: 'Intemperate Torrent', category: 'assignment', risk: 'lethal', diagram: intemperateTorrent, action: 'Take the opposite element from the bottom crystal. Stay off the purple cross.', tell: 'Your red or blue triangle shows your debuff. The bottom crystal in each quadrant hits next.', details: 'Recheck your debuff after each of the three hits. Later combinations require both the correct element and the safe half from Gaoler’s Flail.' },
      ] },
      { name: 'Shining Cells', mechanics: [
        { id: 'aetherchain', name: 'Aetherchain', category: 'avoid', risk: 'high', diagram: aetherchain(), action: 'Stand on a wedge that does not match the circling orbs.', tell: 'After Shining Cells changes the floor, colored orbs form around Erichthonios.', details: 'For Aetherflail, choose the opposite color within the half away from the swinging flail.' },
      ] },
    ],
  }],
}

export const dancingPlague: Guide = {
  review: 'pending', sourceChecked: checked, verifiedPatch: null,
  sources: [{ title: 'Dancing Plague encounter reference', url: wiki + 'The_Dancing_Plague', supports: 'Normal-mode Rune tells, puddles, add order and phase changes.' }],
  encounters: [{
    id: 'titania', name: 'Titania', coverage: { summary: 'partial', detailed: 'partial' },
    phases: [
      { name: 'Castle arena', mechanics: [
        { id: 'phantom-rune', name: 'Phantom Rune', category: 'avoid', risk: 'high', action: 'Wings open: move out. Staff spinning: move under Titania.', tell: 'Titania’s wings or staff reveal whether the attack is a circle or donut.', diagram: phantomRune },
        { id: 'water-rune', name: 'Water Rune', category: 'towers', risk: 'high', diagram: waterRune, action: 'Put at least one player in each puddle until it resolves.', tell: 'Four water puddles appear, each with a timer.', details: 'Fill any unoccupied puddle. After they resolve, share the upcoming Flame Rune stack in one of the puddles.' },
        { id: 'flame-rune', name: 'Flame Rune', category: 'stack', risk: 'lethal', action: 'Stack together inside a water puddle.', tell: 'A stack marker appears after Water Rune.', diagram: flameRune },
        { id: 'divination-rune', name: 'Divination Rune', category: 'tankbuster', risk: 'high', diagram: frontalBuster('Divination Rune hits the active tank and anyone standing in the frontal cone.'), action: 'Keep the frontal hit away from the party.', tell: 'Titania casts Divination Rune on the active tank.', roles: { tank: 'Face away from the group and mitigate.', healer: 'Heal the tank after the hit.' } },
      ] },
      { name: 'Forest arena', mechanics: [
        { id: 'growth-rune', name: 'Growth Rune', category: 'avoid', risk: 'high', diagram: growthRune, action: 'Move out of the paths shown by the root markers.', tell: 'A star marker shows the directions that roots will grow.' },
        { id: 'frost-rune', name: 'Frost Rune', category: 'movement', risk: 'high', diagram: frostDance(), action: 'Move into a circle after it goes off. Spread for the next AoEs.', tell: 'Ice circles appear in sequence, then resolve in the same order.', details: 'Wait on a later circle and step into an earlier one after its hit. Leave room for the Mist Rune spreads.' },
      ] },
      { name: 'Adds and giants', mechanics: [
        { id: 'puck-peaseblossom', name: 'Puck, Peaseblossom and Mustardseed', category: 'adds', risk: 'wipe', diagram: faerieAdds('Relative placements only. Give Puck and Peaseblossom separate tanks and defeat the adds before the gauge fills.'), action: 'Defeat the adds before Titania’s power fills. Avoid the front of Puck.', tell: 'Titania leaves the arena and summons three adds, then brings them back as giants.', roles: { tank: 'Split Puck and Peaseblossom between the tanks. Keep Puck’s cleave away from the group.' } },
      ] },
    ],
  }],
}
