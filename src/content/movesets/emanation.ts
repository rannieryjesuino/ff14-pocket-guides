import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const lodestone = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/7992a4eab66/';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Emanation';
const gamerEscape = 'https://ffxiv.gamerescape.com/wiki/Emanation';
const thonky = 'https://www.thonky.com/final-fantasy-xiv/duties/emanation';
const log = 'https://ffxivguide.akurosia.org/sb/emanation.html';
const actionCsv = 'https://raw.githubusercontent.com/xivapi/ffxiv-datamining/master/csv/en/Action.csv';
const attackTypeCsv = 'https://raw.githubusercontent.com/xivapi/ffxiv-datamining/master/csv/en/AttackType.csv';

export const emanationMoveset: Moveset = {
  dutyId: 'emanation',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'The Lodestone: Emanation',
      url: lodestone,
      supports: 'Official duty name, level 67 requirement, and 8-player trial composition.',
      accessed: researchedOn,
    },
    {
      title: 'Console Games Wiki: Emanation',
      url: wiki,
      supports: 'Normal-mode Vril rules, single Alluring Embrace occurrence, Divine Denial, and phase mechanics.',
      accessed: researchedOn,
    },
    {
      title: 'Gamer Escape: Emanation',
      url: gamerEscape,
      supports: 'Opening Dreaming Kshatriya behavior, Inner Demons response, The Path of Light, and core Lakshmi attacks.',
      accessed: researchedOn,
    },
    {
      title: 'Thonky: Emanation Guide',
      url: thonky,
      supports: 'Vril usage cues, Divine Denial knockback behavior, The Path of Light, and Alluring Arm cross-plus-circle pattern.',
      accessed: researchedOn,
    },
    {
      title: 'Akurosia: Emanation',
      url: log,
      supports: 'Normal-mode duty action table, enemy roster, and status entries.',
      accessed: researchedOn,
    },
    {
      title: 'FFXIV Datamining: Action.csv',
      url: actionCsv,
      supports: 'Game action records for The Path of Light, Tail Slap, Inner Demons, and Chanchala.',
      accessed: researchedOn,
    },
    {
      title: 'FFXIV Datamining: AttackType.csv',
      url: attackTypeCsv,
      supports: 'Physical damage classification for Tail Slap.',
      accessed: researchedOn,
    },
  ],
  audit: {
    on: researchedOn,
    by: 'Codex e ValerIA',
    method: 'fresh-session',
    encounters: ['lakshmi'],
    added: 4,
    notes:
      'Independent documentary audit by Codex and confirmed on key points by ValerIA (no video, raw combat log, or in-game check). Kept one-charge Vril and visual-cue timing without fixed-duration or knockback-immunity promises, narrowed Chanchala, kept The Path of Light without unverified angle or Extreme comparisons, removed single-target wording and suspended omission on Tail Slap, corrected Alluring Arm to two crosses plus two circles, and reopened Blissful Arrow, Blissful Spear, and Jagadishwari as unconfirmed gaps.',
  },
  encounters: [
    {
      encounterId: 'lakshmi',
      entries: [
        {
          kind: 'arena',
          name: 'Vril',
          effect:
            'Duty action holding one charge in Normal; replenished by glowing blue orbs (such as during Stotram). Walking through an orb while already charged consumes it.',
          sources: [wiki, gamerEscape, thonky, log],
          covers: 'vril',
        },
        {
          kind: 'arena',
          name: 'Open platform edge',
          effect: 'Circular arena with an open drop-off; being knocked off the platform kills the player.',
          sources: [wiki, thonky],
          lethal: true,
          covers: 'divine-denial',
        },
        {
          kind: 'add',
          name: 'Dreaming Kshatriya',
          effect:
            'Two adds open the trial while Lakshmi is shielded. Focus one at a time because Stotram damages the party and heals the adds.',
          sources: [wiki, gamerEscape, thonky, log],
          covers: 'opening-adds',
        },
        {
          kind: 'cast',
          name: 'Inner Demons',
          effect:
            'Circle AoE centered on a Dreaming Kshatriya (0x258D). Stepping out is corroborated; Gamer Escape also notes turning away if remaining inside.',
          sources: [gamerEscape, thonky, log, actionCsv],
          covers: 'inner-demons',
        },
        {
          kind: 'debuff',
          name: 'Terror',
          effect: 'Status listed under Dreaming Kshatriya in the duty record; exact trigger condition to verify in play.',
          sources: [log],
          covers: 'inner-demons',
        },
        {
          kind: 'cast',
          name: 'Tail Slap',
          effect:
            'Logged under Dreaming Kshatriya (0x258C) as an AoE and in game data as a physical cone, while Gamer Escape describes an individual strike; exact Normal player-facing tell remains unconfirmed.',
          sources: [gamerEscape, log, actionCsv, attackTypeCsv],
        },
        {
          kind: 'cast',
          name: 'Stotram',
          effect:
            'Unavoidable raidwide magical damage. Heals active Dreaming Kshatriya in the opening phase and provides a documented opportunity to replenish Vril orbs.',
          sources: [wiki, gamerEscape, thonky, log],
          covers: 'stotram',
        },
        {
          kind: 'cast',
          name: 'The Pull of Light',
          effect: 'Heavy tankbuster targeting the main tank (highest enmity).',
          sources: [wiki, gamerEscape, thonky, log],
          covers: 'pull-of-light',
        },
        {
          kind: 'cast',
          name: 'The Pall of Light',
          effect: 'Stack marker on a player; gather on the target to split the magical damage.',
          sources: [wiki, gamerEscape, thonky, log],
          covers: 'pall-of-light',
        },
        {
          kind: 'cast',
          name: 'Hand of Grace',
          effect: 'Cross-shaped AoE markers on targeted players; spread without overlapping and hold still so safe spots stay open.',
          sources: [wiki, gamerEscape, thonky, log],
          covers: 'hand-of-grace',
        },
        {
          kind: 'cast',
          name: 'Hand of Beauty',
          effect: 'Circle AoE markers on targeted players; carry near the edge away from the group without overlapping, then leave the expanding puddles.',
          sources: [wiki, gamerEscape, thonky, log],
          covers: 'hand-of-beauty',
        },
        {
          kind: 'cast',
          name: 'Alluring Arm',
          effect:
            'Combines two players marked with crosses (Hand of Grace) and two players marked with circles (Hand of Beauty); marked players separate and hold position for unmarked allies.',
          sources: [gamerEscape, thonky, log],
          covers: 'alluring-arm',
        },
        {
          kind: 'transition',
          name: 'Alluring Embrace',
          effect:
            'Lakshmi becomes untargetable and moves away before the kiss cutscene. Activate Vril before the kiss or die; documented once in Normal.',
          sources: [wiki, gamerEscape, thonky, log],
          lethal: true,
          covers: 'alluring-embrace',
        },
        {
          kind: 'cast',
          name: 'Divine Denial',
          effect:
            'After Alluring Embrace, Lakshmi moves to the center and the whole platform glows before a magical raidwide knockback. Move inward and activate Vril before impact; displacement still occurs even with Vril, and regular knockback immunities fail.',
          sources: [wiki, gamerEscape, thonky, log],
          lethal: true,
          covers: 'divine-denial',
        },
        {
          kind: 'cast',
          name: 'The Path of Light',
          effect:
            'After the cutscene, the player second in enmity gets a spinning blue marker (0x248F / 0x24A1); Lakshmi faces them and fires a wide magical cone.',
          sources: [gamerEscape, thonky, log, actionCsv],
          covers: 'path-of-light',
        },
        {
          kind: 'debuff',
          name: 'Chanchala',
          effect:
            'Recorded as a Lakshmi action and boss status in Normal, but which attacks gain extra effects or require Vril in Normal remains unconfirmed.',
          sources: [wiki, thonky, log, actionCsv],
        },
        {
          kind: 'cast',
          name: 'Blissful Arrow',
          effect: 'Named action in the Normal duty record; exact visible effect in Normal remains unconfirmed.',
          sources: [log],
        },
        {
          kind: 'cast',
          name: 'Blissful Spear',
          effect:
            'Named action in the Normal duty record; exact visible effect in Normal remains unconfirmed (do not assume the Extreme spear-recharge sequence).',
          sources: [log],
        },
        {
          kind: 'cast',
          name: 'Jagadishwari',
          effect: 'Named action in the Normal duty record; exact visible effect in Normal remains unconfirmed.',
          sources: [log],
        },
      ],
    },
  ],
};
