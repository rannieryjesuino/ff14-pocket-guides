import { awakening, boss, circle, flail, fourfold, player, splitFlame } from './diagrams'
import type { Diagram, Guide } from './model'

const thunderRelay: Diagram = {
  arena: 'schematic',
  description: 'Two consecutive hits of the relay. Each newly tethered player separates from the group before their hit.',
  frames: [
    {
      label: 'First player takes the hit away from the group',
      tokens: [boss([50, 26]), player([72, 52], 'one', '1'), player([42, 70], 'two', '2'), player([35, 72], 'group')],
      zones: [{ shape: 'line', from: [53, 29], to: [70, 49], width: 1, tone: 'fire' }, circle([72, 52], 15, 'danger')],
    },
    {
      label: 'Next player intercepts, then moves out',
      tokens: [boss([50, 26]), player([79, 76], 'one', '1'), player([67, 47], 'two', '2'), player([35, 72], 'group')],
      zones: [{ shape: 'line', from: [52, 29], to: [65, 44], width: 1, tone: 'fire' }],
      path: [[70, 46], [82, 40]],
    },
    {
      label: 'Second player takes the next hit alone',
      tokens: [boss([50, 26]), player([57, 75], 'one', '1'), player([83, 39], 'two', '2'), player([35, 72], 'group')],
      zones: [{ shape: 'line', from: [53, 27], to: [80, 38], width: 1, tone: 'fire' }, circle([83, 39], 14, 'danger')],
    },
  ],
}

const [thunderOpening, thunderIntercept, thunderHit] = thunderRelay.frames
const invulnRelay: Diagram = {
  arena: 'schematic',
  description: 'After the first hit, an assigned tank takes the tether and holds it for the agreed invulnerability window. Continue with fresh players after the tank.',
  frames: [
    { ...thunderOpening!, label: 'First player takes one hit apart from the party' },
    { ...thunderIntercept!, label: 'Assigned tank intercepts and moves away', tokens: [boss([50, 26]), player([79, 76], 'one', '1'), player([67, 47], 'tank', 'T'), player([35, 72], 'group')] },
    { ...thunderHit!, label: 'Tank holds tether for the invulnerability window', tokens: [boss([50, 26]), player([53, 75], 'one', '1'), player([83, 39], 'tank', 'T'), player([35, 72], 'group')] },
    { label: 'Pass to a fresh player before protection ends', tokens: [boss([50, 26]), player([83, 39], 'tank', 'T'), player([64, 34], 'next', '2'), player([35, 72], 'group')], zones: [{ shape: 'line', from: [53, 27], to: [60, 33], width: 1, tone: 'fire' }], path: [[67, 32], [78, 22]] },
  ],
}

const gaolChain: Diagram = {
  arena: 'schematic',
  description: 'One possible side for the gaol chain. The surviving rock starts the chain and the last gaol leaves sludge under Titan. Exact placement depends on the rock.',
  frames: [
    { label: 'Line up three gaols from the rock to Titan', tokens: [
      boss([50, 20]), { id: 'rock', kind: 'add', at: [17, 80], label: 'R' },
      { id: 'one', kind: 'tower', at: [29, 69], label: '1' },
      { id: 'two', kind: 'tower', at: [39, 52], label: '2' },
      { id: 'three', kind: 'tower', at: [48, 34], label: '3' },
    ] },
    { label: 'The rock bursts and starts the chain', zones: [circle([17, 80], 19, 'danger')], tokens: [
      boss([50, 20]), { id: 'one', kind: 'tower', at: [29, 69], label: '1' },
      { id: 'two', kind: 'tower', at: [39, 52], label: '2' }, { id: 'three', kind: 'tower', at: [48, 34], label: '3' },
    ] },
    { label: 'The last gaol leaves sludge under Titan', zones: [
      circle([29, 69], 20, 'danger'), circle([39, 52], 20, 'danger'), circle([48, 34], 20, 'danger'),
    ], tokens: [boss([50, 20])] },
  ],
}

const checked = '2026-11-29'
export const firstCircleSavage: Guide = {
  review: 'pending', sourceChecked: checked, verifiedPatch: null,
  sources: [
    { title: 'The Balance · P1S encounter guide', url: 'https://www.thebalanceffxiv.com/encounters/savage/pandaemonium/p1s/', supports: 'Savage abilities, role responsibilities and debuff behavior.' },
    { title: 'AkhMorning · P1S strategy and timeline', url: 'https://www.akhmorning.com/raids/p1s/', supports: 'Verified phase ordering, crystals, Shining Cells and timer assignments.' },
  ],
  encounters: [{
    id: 'erichthonios', name: 'Erichthonios', coverage: { summary: 'partial', detailed: 'partial' },
    strategies: [{ id: 'assigned-spots', name: 'Assigned spots', note: 'Agree on tiles, near/far shackles spots and any Intemperance flex assignments before pulling.' }],
    phases: [
      { name: 'Opening and Intemperance', sequence: 'ordered', mechanics: [
        { id: 'heavy-hand', name: 'Heavy Hand', category: 'tankbuster', risk: 'high', action: 'Mitigate and heal the single-target tankbuster.', tell: 'The cast targets the active tank.', roles: { tank: 'Use personal mitigation for Heavy Hand.' } },
        { id: 'aetherial-shackles', name: 'Aetherial Shackles', category: 'assignment', risk: 'wipe', action: 'Send red far and keep purple close. Hold assigned distances.', tell: 'One player gets red Shackles of Loneliness and another gets purple Shackles of Companionship.', details: 'Red splashes its holder and the three farthest players. Purple splashes its holder and the three nearest players. Spread each splash so no one takes both.' },
        { id: 'gaolers-flail', name: 'Gaoler’s Flail', category: 'avoid', risk: 'lethal', action: 'Read both weapons in order. Dodge the sliced half, the close hit or the outer ring as shown.', tell: 'A sickle hits one side. A morningstar hits close. A chakram hits outside.', details: 'Resolve the first weapon before moving for the second. The diagram shows just the sickle pattern.', diagram: flail },
        { id: 'intemperance', name: 'Intemperance', category: 'assignment', risk: 'wipe', action: 'Cover the assigned fire and ice tiles. Alternate elements and avoid purple.', tell: 'Nine floor tiles each show a crystal stack. During Intemperate Torment, the raised or lowered hand indicates which end goes first.', details: 'Recheck your assignment for each of the three activations. Every active elemental tile needs a player. Purple is lethal. Taking an element you already have inflicts heavy damage and Damage Down.' },
      ] },
      { name: 'First Shining Cells', mechanics: [
        { id: 'aetherchain', name: 'Aetherchain', category: 'avoid', risk: 'lethal', action: 'Stand on the floor color opposite the orbs.', tell: 'Red or white orbs circle the boss after the room becomes round.', details: 'For Aetherflail, satisfy the safe color and the indicated side and in/out requirement together.' },
        { id: 'shackles-of-time', name: 'Shackles of Time', category: 'assignment', risk: 'lethal', action: 'Debuff holder: stand on the color opposite the party before the timer ends.', tell: 'One player receives Shackles of Time.', details: 'The holder’s floor color erupts on expiry. The rest of the party takes the other color.' },
      ] },
      { name: 'Second square arena', mechanics: [
        { id: 'fourfold-shackles', name: 'Fourfold Shackles', category: 'assignment', risk: 'wipe', action: 'Check color and timer. Take the assigned near or far spot and hold it.', tell: 'Everyone receives one shackle, with a 3, 8, 13 or 18 second timer.', diagram: fourfold, details: 'Four pairs resolve from shortest timer to longest. Red must be isolated with the far spots, and purple with the near spots. Follow the party’s diagram for the exact intercardinals assigned to each timer.' },
      ] },
    ],
  }],
}

export const dancingPlagueExtreme: Guide = {
  review: 'pending', sourceChecked: checked, verifiedPatch: null,
  sources: [
    { title: 'Titania Extreme encounter reference', url: 'https://ffxiv.consolegameswiki.com/wiki/The_Dancing_Plague_(Extreme)', supports: 'Phase sequence, tether counts, stack groups and root combinations.' },
    { title: 'Titania Extreme player guide', url: 'https://www.hungrychad.com/2020/01/final-fantasy-xiv-titania-extreme-guide.html', supports: 'Independent choreography and tank invulnerability option.' },
  ],
  encounters: [{
    id: 'titania', name: 'Titania', coverage: { summary: 'partial', detailed: 'partial' },
    strategies: [
      { id: 'relay', name: 'Thunder relay', note: 'Assign a Thunder Rune order before pulling. Keep the same two light parties for Flame Rune.' },
      { id: 'tank-invuln', name: 'Tank invulnerability', note: 'Plan which tank takes over Thunder Rune, their invulnerability window and who resumes the relay. Flame Rune light parties stay the same.' },
    ],
    phases: [
      { name: 'Castle arena', sequence: 'ordered', mechanics: [
        { id: 'mist-rune', name: 'Mist Rune', category: 'towers', risk: 'high', action: 'Occupy all eight puddles with one player each.', tell: 'A puddle appears at each clock position.', details: 'Take your agreed clock spot early, then regroup into your light party for Flame Rune.' },
        { id: 'flame-rune', name: 'Flame Rune', category: 'stack', risk: 'lethal', action: 'Share each stack in a separate puddle with its light party.', tell: 'Two players gain fire stack markers after the puddles resolve.', diagram: splitFlame },
        { id: 'chain-of-brambles', name: 'Chain of Brambles', category: 'tether', risk: 'high', action: 'Start together, then run apart from your tether partner.', tell: 'Each tether links a support to a DPS.', details: 'Have supports and DPS take opposite sides, and run in opposite directions after the tethers appear.' },
      ] },
      { name: 'Forest arena', mechanics: [
        {
          id: 'thunder-rune', name: 'Thunder Rune', category: 'tether', risk: 'wipe',
          action: 'Pass the tether to the next player after each hit. Take your hit away from the party.',
          tell: 'A transferable tether appears, and its hit applies Lightning Resistance Down II.',
          diagram: thunderRelay,
          details: 'A debuffed player cannot safely take another hit without protection. The first relay has six hits. In the final phase, plan for a seventh.',
          roles: { healer: 'Heal the active tether holder and stay outside their splash.', dps: 'Watch the agreed order and intercept only when you are next.' },
          strategies: {
            'tank-invuln': {
              action: 'Use the assigned tank’s invulnerability for the planned hits, then pass to a fresh player.',
              details: 'After the first hit, have the designated tank intercept. Use their job’s planned window and hand off before it expires. Continue the assigned relay for the remaining hits.',
              roles: { tank: 'Confirm which hits your invulnerability will cover. Announce the handoff.', healer: 'Prepare for the tank’s specific invulnerability and heal the relay once it resumes.' },
              diagram: invulnRelay,
            },
          },
        },
        { id: 'fae-light', name: 'Fae Light', category: 'tankbuster', risk: 'lethal', action: 'Keep both tanks together in front for the three-hit cleave. Everyone else stays out.', tell: 'Fae Light is a shared cone tankbuster with three consecutive hits.', roles: { tank: 'Stack with the other tank and mitigate the sequence.', healer: 'Support both tanks across all three hits.' } },
        { id: 'growth-rune', name: 'Growth Rune', category: 'movement', risk: 'lethal', action: 'Read the two root origins. For brambles, break tethers toward uncovered corners.', tell: 'Two opposite origins warn where thorn lines will spread.' },
        { id: 'frost-rune', name: 'Frost Rune', category: 'movement', risk: 'high', action: 'Step into a resolved circle, then spread for Uplift.', tell: 'Circles appear from the center outward around the edge, then hit in appearance order.' },
      ] },
      { name: 'Adds and giants', mechanics: [
        { id: 'being-mortal', name: 'Being Mortal', category: 'adds', risk: 'wipe', action: 'Defeat all three adds before Titania’s power reaches 100%.', tell: 'The power gauge fills during the adds and giant adds.', roles: { tank: 'Pick up Puck and Peaseblossom separately.', dps: 'Switch to adds and keep attacking through the giant phase.' } },
      ] },
      { name: 'Final phase', mechanics: [
        { id: 'final-thunder-rune', name: 'Thunder Rune', category: 'tether', risk: 'wipe', action: 'Repeat your tether plan and cover the seventh hit.', tell: 'The tether returns after the add phase with one more hit.', details: 'Use the same strategy as the first Thunder Rune. Assign a fresh player for the seventh hit if needed.' },
      ] },
    ],
  }],
}

export const weaponsRefrain: Guide = {
  review: 'pending', sourceChecked: checked, verifiedPatch: null,
  sources: [
    { title: 'Icy Veins · UWU phase guides', url: 'https://www.icy-veins.com/ffxiv/the-weapons-refrain-ultimate-guides-hub', supports: 'Awakening, primal mechanics, Titan gaol geometry and Ultima phases.' },
    { title: 'Icy Veins · Lahabrea and Ultima', url: 'https://www.icy-veins.com/ffxiv/the-weapons-refrain-ultimate-guides-ultima', supports: 'Four limit breaks and late-fight mechanic names.' },
    { title: 'Tuufless · Elemental UWU strategy', url: 'https://ffxiv.tuufless.com/elemental/uwu/01_garuda/', supports: 'Midruda cleansing choreography and Beyond Limits assignments.' },
    { title: 'UWU encounter cross-reference', url: "https://ffxiv.consolegameswiki.com/wiki/The_Weapon's_Refrain_(Ultimate)", supports: 'Primal phase and cast identifiers.' },
  ],
  encounters: [
    {
      id: 'garuda', name: 'Garuda', coverage: { summary: 'partial', detailed: 'partial' },
      strategies: [{ id: 'midruda', name: 'Midruda', note: 'The documented Garuda convention uses the off-tank, D1 and D2 for planned cleanses. Agree on who collects each primal’s Beyond Limits.' }],
      phases: [
        { name: 'Opening', mechanics: [
          { id: 'mistral-song', name: 'Mistral Song', category: 'tankbuster', risk: 'lethal', action: 'Send the marked healer behind the off-tank so the tank intercepts.', tell: 'One healer receives a green marker before the frontal hit.', roles: { tank: 'Off-tank: stand between Garuda and the marked healer.', healer: 'Marked healer: line up through the off-tank.' } },
        ] },
        { name: 'Awakening Garuda', sequence: 'ordered', mechanics: [
          { id: 'thermal-low', name: 'Thermal Low', category: 'assignment', risk: 'wipe', action: 'Cleanse two stacks at a time on the assigned players to charge Garuda four times.', tell: 'Spiny Plume and Friction build Thermal Low. Cleansing enough stacks gives Garuda Aetherically Charged.', details: 'In Midruda, three charge gains come from the Spiny Plume bubble. The off-tank, D1 and D2 cleanse in that order. Leave time to heal between group-wide hits. The last charge comes from the off-tank’s Mesohigh cleanse.' },
          { id: 'mesohigh', name: 'Mesohigh', category: 'tether', risk: 'wipe', action: 'Intercept the sisters’ tethers with the assigned players who still have Thermal Low.', tell: 'Chirada and Suparna produce Mesohigh tethers.', roles: { tank: 'The off-tank uses their two-stack cleanse for the fourth charge.' } },
          { id: 'garuda-beyond-limits', name: 'Beyond Limits', category: 'assignment', risk: 'wipe', action: 'Defeat Garuda after she awakens. Have the assigned healer collect the light.', tell: 'An awakened Garuda leaves a glowing pillar on defeat.', diagram: awakening },
        ] },
      ],
    },
    {
      id: 'ifrit', name: 'Ifrit', coverage: { summary: 'partial', detailed: 'partial' },
      phases: [
        { name: 'Awakening Ifrit', mechanics: [
          { id: 'infernal-nails', name: 'Infernal Nails', category: 'adds', risk: 'wipe', action: 'Grow all four nails with Eruption, then destroy them in the agreed order.', tell: 'Four nails spawn before the baited Eruptions.', details: 'When grown nails die, they grant Ifrit awakening stacks. Their death order determines the later Crimson Cyclone charge order.' },
          { id: 'searing-wind', name: 'Searing Wind', category: 'spread', risk: 'lethal', action: 'If debuffed, stay apart from the party until Searing Wind ends.', tell: 'One healer gains Searing Wind, which repeatedly hits and knocks back players nearby.', roles: { healer: 'Searing Wind target: isolate. The other healer supports the party.' } },
          { id: 'ifrit-beyond-limits', name: 'Beyond Limits', category: 'assignment', risk: 'wipe', action: 'After killing awakened Ifrit, leave the light for its assigned player.', tell: 'A glowing pillar appears after Ifrit dies.', details: 'Respect the opening Titan knockback while collecting the pillar. Keep the Beyond Limits recipients distinct: a caster, a healer and a melee across the three primals.' },
        ] },
      ],
    },
    {
      id: 'titan', name: 'Titan', coverage: { summary: 'partial', detailed: 'partial' },
      phases: [
        { name: 'Awakening Titan', sequence: 'ordered', mechanics: [
          { id: 'granite-gaol', name: 'Granite Gaol', category: 'assignment', risk: 'wipe', action: 'Line the three gaols from the surviving rock toward Titan. Chain the blasts so the last puddle touches him.', tell: 'After the knockback, three players are marked for gaols at their feet.', diagram: gaolChain, details: 'Assign front-to-back priority before pulling. Avoid the first Landslide on the way to the gaol spots. Place the first gaol inside the surviving rock’s blast and the next two close enough for each explosion to reach the next gaol. Keep free players out of the sludge.' },
          { id: 'landslide', name: 'Landslide', category: 'movement', risk: 'lethal', action: 'Dodge the first lines, then step into a resolved line before the second set.', tell: 'Awakened Titan adds a second set of lines between the first ones.' },
          { id: 'titan-beyond-limits', name: 'Beyond Limits', category: 'assignment', risk: 'wipe', action: 'After killing awakened Titan, have the remaining assigned player take the light.', tell: 'The final Beyond Limits pillar appears before the transition.' },
        ] },
      ],
    },
    {
      id: 'lahabrea', name: 'Lahabrea', coverage: { summary: 'complete', detailed: 'partial' },
      phases: [
        { name: 'Limit break transition', sequence: 'ordered', mechanics: [
          { id: 'self-destruct', name: 'Self-Destruct', category: 'adds', risk: 'wipe', action: 'Use caster LB3 on the Magitek Bits and finish any survivors.', tell: 'Six bits begin casting Self-Destruct after Freefire.', roles: { dps: 'Assigned caster: hit the bits with LB3. Other players should help finish them.' } },
          { id: 'blight', name: 'Blight', category: 'raidwide', risk: 'wipe', action: 'Use healer LB3 as soon as Down for the Count falls off.', tell: 'Blight reduces the party to 1 HP and applies Doom.', roles: { healer: 'The healer with Beyond Limits uses LB3 to remove Doom.' } },
          { id: 'dark-iv', name: 'Dark IV', category: 'adds', risk: 'wipe', action: 'Use melee LB3 on Lahabrea before Dark IV completes.', tell: 'Lahabrea becomes targetable after Blight.', roles: { dps: 'The melee with Beyond Limits uses LB3.' } },
          { id: 'ultima-transition', name: 'Ultima', category: 'raidwide', risk: 'wipe', action: 'Use tank LB3 and shield the party for Ultima.', tell: 'Ultima Weapon appears immediately after Lahabrea is defeated.', roles: { tank: 'Use LB3 before Ultima resolves.', healer: 'Shield the party for the raidbuster.' } },
        ] },
      ],
    },
    {
      id: 'ultima-weapon', name: 'Ultima Weapon', coverage: { summary: 'partial', detailed: 'unavailable' },
      phases: [{ name: 'Ultima Weapon', mechanics: [
        { id: 'aetheric-boom', name: 'Aetheric Boom', category: 'assignment', risk: 'wipe', action: 'Use the agreed knockback and orb-soak assignments. Intercept the orbs before they meet.', tell: 'The cast knocks players back before pairs of orbs move toward each other.', details: 'Agree on groups before pulling. The late intermissions require a full strategy reference.' },
      ] }],
    },
  ],
}
