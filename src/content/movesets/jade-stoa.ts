import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const lodestone = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/f1fc9fb6093/';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/The_Jade_Stoa';
const gamerEscape = 'https://ffxiv.gamerescape.com/wiki/The_Jade_Stoa';
const pocket = 'https://ffxiv.guide/sb/byakko';
const data = 'https://ffxivguide.akurosia.org/sb/the-jade-stoa.html';

export const jadeStoaMoveset: Moveset = {
  dutyId: 'jade-stoa',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'The Lodestone: The Jade Stoa',
      url: lodestone,
      supports: 'Official duty name, Stormblood Patch 4.2, level 70 requirement, minimum item level 325, and 8-player trial composition.',
      accessed: researchedOn,
    },
    {
      title: 'Console Games Wiki: The Jade Stoa',
      url: wiki,
      supports: 'Normal-mode phase order (opening, Hakutei on ground, Free-Fall, Fell Swoop, final phase overlaps), core casts, White Herald, bleed puddles, Free-Fall hazards, Distant Clap, Hundredfold Havoc, Bombogenesis, and Unrelenting Anguish.',
      accessed: researchedOn,
    },
    {
      title: 'Gamer Escape: The Jade Stoa',
      url: gamerEscape,
      supports: 'Corroboration of Normal-mode Phase 1 abilities, Hakutei / The Roar of Thunder, Free-Fall descent, Fell Swoop, Fire and Lightning, and later-phase AoEs.',
      accessed: researchedOn,
    },
    {
      title: 'FFXIV Pocket Guide: The Jade Stoa (Hard)',
      url: pocket,
      supports: 'Regular level 70 trial summary (titled Hard on ffxiv.guide, not Extreme): core Byakko attacks, Hakutei tanking and burn, Free-Fall hazards and landing, and Hundredfold Havoc.',
      accessed: researchedOn,
    },
    {
      title: 'Akurosia: The Jade Stoa',
      url: data,
      supports: 'Regular duty enemy, action, and status record, including data-only entries such as Answer on High.',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Documentary research and independent pre-card audit only (no gameplay footage, raw combat log, or in-game verification). Steel Claw exact Normal name/behavior and target rules, Aramitama Souls (data-only/unconfirmed in Normal), and Answer on High (regular duty data record with uncertain in-fight mapping) remain honest gaps. Exact HP triggers, hard enrage status, and verified game patch are not established.',
  audit: {
    on: researchedOn,
    by: 'ValerIA',
    method: 'fresh-session',
    encounters: ['byakko'],
    added: 6,
    notes:
      'Independent pre-card audit of the 19-entry draft against full Console Games Wiki and FFXIV Pocket Guide Normal pages plus the Akurosia regular duty action record. Confirmed phase order (opening -> Hakutei on ground -> HP-scaled The Roar of Thunder launches Free-Fall -> Fell Swoop landing raidwide -> final phase overlaps), White Herald in Normal (mitigate marked Hakutei target, others away, dodge follow-up column), separate Byakko and Hakutei Fire and Lightning casts, Unrelenting Anguish ground orbs, Bombogenesis spread (can overlap Hundredfold Havoc arrow lanes), final Distant Clap hitbox-safe donut, and Sweep the Leg rear safe zone without unsupported knockback. Added six entries: lethal Free-Fall outer edge, observed rising/expanding orbs, in-flight line hazards, in-flight hitbox-safe donut (separate from final Distant Clap), separated Aramitama Souls gap (distinct from confirmed Hakutei bleed puddles, no orb interception claim), and data-only Answer on High gap. Kept Steel Claw as an unconfirmed gap with no added enrage; kept Fell Swoop mitigation/healing after landing.',
  },
  encounters: [
    {
      encounterId: 'byakko',
      entries: [
        // Arena and opening (Byakko on ground)
        {
          kind: 'arena',
          name: 'Circular platform',
          effect: 'Circular ground arena whose outer edges are safe during ground phases.',
          sources: [wiki, gamerEscape],
          omit: 'Baseline circular ground arena with safe outer edges; the lethal Free-Fall outer boundary is covered separately.',
        },
        {
          kind: 'cast',
          name: 'Storm Pulse',
          effect: 'Unavoidable moderate raid-wide magical damage hitting all eight players.',
          sources: [wiki, gamerEscape, pocket, data],
          covers: 'storm-pulse',
        },
        {
          kind: 'cast',
          name: 'Heavenly Strike',
          effect: 'Heavy single-target tankbuster aimed at Byakko’s primary target; requires defensive mitigation and tank healing.',
          sources: [wiki, gamerEscape, pocket, data],
          covers: 'heavenly-strike',
        },
        {
          kind: 'cast',
          name: 'State of Shock',
          effect: 'Byakko lunges at a player, scoops them into his tiger-fist, and immobilizes them ahead of Highest Stakes.',
          sources: [wiki, gamerEscape, pocket, data],
          covers: 'highest-stakes',
        },
        {
          kind: 'cast',
          name: 'Highest Stakes',
          effect:
            'Follows State of Shock with a stack marker where Byakko slams the grabbed player down; non-grabbed players must stack to share the impact damage or the grabbed player is killed.',
          sources: [wiki, gamerEscape, pocket, data],
          lethal: true,
          covers: 'highest-stakes',
        },
        {
          kind: 'cast',
          name: 'Sweep the Leg',
          effect:
            'Massive frontal-cone AoE covering nearly the entire platform immediately after State of Shock / Highest Stakes; move directly behind Byakko into the rear safe zone.',
          sources: [wiki, gamerEscape, pocket, data],
          covers: 'sweep-the-leg',
        },
        {
          kind: 'cast',
          name: 'Fire and Lightning',
          effect:
            'Wide line AoE aimed at a player; occurs from Byakko and separately from Hakutei during the add phase in Normal mode. Sidestep perpendicular out of the column.',
          sources: [wiki, gamerEscape, pocket, data],
          covers: 'fire-and-lightning',
        },

        // Hakutei on ground (add phase before Free-Fall)
        {
          kind: 'add',
          name: 'Hakutei',
          effect:
            'White tiger add summoned onto the ground platform before Free-Fall; a tank picks up and faces Hakutei away from the party while DPS focus it down.',
          sources: [wiki, gamerEscape, pocket, data],
          covers: 'hakutei-add',
        },
        {
          kind: 'arena',
          name: 'Hakutei bleed puddles',
          effect: 'Persistent ground puddles appear during the Hakutei phase and inflict Bleeding if stepped in; stay out of them.',
          sources: [wiki, gamerEscape, data],
          covers: 'hakutei-add',
        },
        {
          kind: 'cast',
          name: 'White Herald',
          effect:
            'Confirmed in Normal during Hakutei: proximity/flare marker on Hakutei’s targeted player. Mitigate the marked target while everyone else moves away, then dodge the follow-up column.',
          sources: [wiki, pocket, data],
          covers: 'white-herald',
        },
        {
          kind: 'cast',
          name: 'The Roar of Thunder',
          effect:
            'Cast by Hakutei at the end of the add phase; raid-wide damage scales down as Hakutei’s HP is reduced, then launches the party into the Free-Fall transition.',
          sources: [wiki, gamerEscape, pocket, data],
          covers: 'hakutei-add',
        },
        {
          kind: 'cast',
          name: 'Steel Claw',
          effect:
            'Logged/referenced tank or cleave strike associated with Hakutei; exact Normal cast name, footprint, and target rules remain unconfirmed.',
          sources: [wiki, pocket, data],
        },
        {
          kind: 'add',
          name: 'Aramitama Souls',
          effect:
            'Data-only or Extreme-associated soul orb reference separated from confirmed Hakutei bleed puddles; no confirmed Normal orb-interception mechanic.',
          sources: [wiki, data],
        },

        // Free-Fall intermission (actions unavailable while falling)
        {
          kind: 'transition',
          name: 'Free-Fall Transition',
          effect:
            'Launched by The Roar of Thunder; players fall through the sky unable to use actions and must dodge in-flight hazards before landing.',
          sources: [wiki, gamerEscape, pocket],
          covers: 'free-fall',
        },
        {
          kind: 'arena',
          name: 'Free-Fall outer edge',
          effect: 'The outer boundary of the arena becomes lethal during Free-Fall; stay away from the edge while dodging.',
          sources: [wiki],
          lethal: true,
          covers: 'free-fall',
        },
        {
          kind: 'arena',
          name: 'Free-Fall rising orbs',
          effect: 'Observed rising and expanding orb hazards appear during the Free-Fall descent; maneuver around them without touching the outer edge.',
          sources: [wiki, gamerEscape, pocket],
          covers: 'free-fall',
        },
        {
          kind: 'arena',
          name: 'Free-Fall line hazards',
          effect: 'Observed linear AoE hazards slice across the descent space during Free-Fall; sidestep clear of marked paths.',
          sources: [wiki, gamerEscape, pocket],
          covers: 'free-fall',
        },
        {
          kind: 'arena',
          name: 'Free-Fall donut AoE',
          effect:
            'Observed in-flight donut AoE during Free-Fall with its safe zone inside the hitbox, separate from final-phase Distant Clap.',
          sources: [wiki, pocket],
          covers: 'free-fall',
        },
        {
          kind: 'cast',
          name: 'Fell Swoop',
          effect:
            'Heavy raid-wide landing attack concluding Free-Fall; apply party mitigation and healing after landing back on the platform once actions return.',
          sources: [wiki, gamerEscape, pocket, data],
          covers: 'fell-swoop',
        },

        // Final phase overlaps
        {
          kind: 'cast',
          name: 'Distant Clap',
          effect:
            'Final-phase large lightning donut AoE centered on Byakko with a reliable safe zone inside his hitbox (distinct from the in-flight Free-Fall donut).',
          sources: [wiki, gamerEscape, data],
          covers: 'distant-clap',
        },
        {
          kind: 'cast',
          name: 'Hundredfold Havoc',
          effect:
            'Staggered radiating lightning/arrow paths expanding outward from the center; wait outside the first lanes and step into resolved safe lanes as subsequent waves expand.',
          sources: [wiki, gamerEscape, pocket, data],
          covers: 'hundredfold-havoc',
        },
        {
          kind: 'cast',
          name: 'Bombogenesis',
          effect:
            'Individual spread circle AoE markers on players that can overlap with Hundredfold Havoc arrow lanes; spread apart to avoid overlapping damage.',
          sources: [wiki, gamerEscape, data],
          covers: 'bombogenesis',
        },
        {
          kind: 'cast',
          name: 'Unrelenting Anguish',
          effect: 'Red ground orbs spawn near the center and travel outward across the arena; weave through gaps between orbs.',
          sources: [wiki, gamerEscape, pocket, data],
          covers: 'unrelenting-anguish',
        },
        {
          kind: 'transition',
          name: 'Final phase loop',
          effect:
            'After Fell Swoop, Byakko returns and overlaps final-phase AoEs with repeating core attacks (Storm Pulse, Heavenly Strike, State of Shock / Highest Stakes, Sweep the Leg, Fire and Lightning) until defeated.',
          sources: [wiki, gamerEscape, pocket],
          covers: 'fell-swoop',
        },
        {
          kind: 'cast',
          name: 'Answer on High',
          effect: 'Listed in the regular duty action record; exact in-fight mapping and player-facing response remain unconfirmed.',
          sources: [data],
        },
      ],
    },
  ],
};
