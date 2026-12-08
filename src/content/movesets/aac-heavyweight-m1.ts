import type { Moveset } from '../moveset';

const researchedOn = '2026-12-08';
const lodestone = 'https://na.finalfantasyxiv.com/lodestone/topics/detail/06944d892fd98cc00b2a28ff77edbafa4f7eef54';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/AAC_Heavyweight_M1';
const icy = 'https://www.icy-veins.com/ffxiv/aac-heavyweight-m1-normal-raid-guide';

// Independently audited inventory before guide card authoring.
export const aacHeavyweightM1Moveset: Moveset = {
  dutyId: 'aac-heavyweight-m1',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'Square Enix — Patch 7.4 notes',
      url: lodestone,
      supports: 'Official Normal M9N metadata: Patch 7.4, level 100, item level 745, unlock quest The Breathtaker.',
      accessed: researchedOn,
    },
    {
      title: 'FFXIV Online Wiki — AAC Heavyweight M1',
      url: wiki,
      supports: 'Normal encounter arena, casts, adds, debuffs, and phase sequences (via supplied extract).',
      accessed: researchedOn,
    },
    {
      title: 'Icy Veins — AAC Heavyweight M1 Normal',
      url: icy,
      supports: 'Independent Normal raid mechanics and role/party responses (via supplied extract).',
      accessed: researchedOn,
    },
  ],
  audit: {
    on: '2026-12-08',
    by: 'Coordinator independent audit (../sources/heavyweight-m1-independent-audit.txt)',
    method: 'fresh-session',
    encounters: ['vamp-fatale'],
    added: 0,
    notes:
      'Independent Normal M9N audit from Patch 7.4 Lodestone notes, Console Games Wiki, and Icy Veins prior to card authoring. Confirmed 4x4 Ring Noir arena, Normal Vamp Stomp bat counts (2/3/5), 2x4 Coffinmaker/Dead Wake progression (2x3 -> 2x2 -> 2x1), two non-overlapping Penetrating Pitch healer stacks, 4 Aetherletting puddles (+/X cracks), Brutal Rain 4->5 hits, and second 2x4 Sadistic Screech with E/W large & N/S small saws, two Plummet towers, and two Fatal Flail adds before Barbed Burst.',
  },
  sourceGap:
    'Built strictly from coordinator-supplied condensed extracts without live web access, raw combat logs, or in-game verification. Exact action IDs, cast times, damage types, exact debuff names/durations (e.g., saw DoT or Vulnerability Up), exact bat coordinates in Vamp Stomp, exact saw and Plummet tower coordinates in the second Sadistic Screech, exact HP/time triggers, and whether a separate hard enrage exists are unverified. Per-host line attribution is not separated in the supplied combined extracts.',
  encounters: [
    {
      encounterId: 'vamp-fatale',
      entries: [
        {
          kind: 'arena',
          name: 'Ring Noir 4x4 arena and open edges',
          effect: 'Initially a square 4-by-4 tiled arena surrounded by open fatal edges; falling off kills.',
          sources: [wiki, icy],
          lethal: true,
        },
        {
          kind: 'cast',
          name: 'Killer Voice',
          effect: 'Unavoidable party-wide raidwide damage; healers heal and mitigate.',
          sources: [wiki, icy],
        },
        {
          kind: 'cast',
          name: 'Half Moon',
          effect:
            'Two sequential half-arena cleaves: first strikes the orb-indicated side, then the opposite side. After the second Crowd Kill (and on restoration), a center strip is added so true safety shifts farther onto the opposite flank; also overlaps Coffinfiller lines from behind the party during the first Sadistic Screech.',
          sources: [wiki, icy],
          covers: 'half-moon',
        },
        {
          kind: 'cast',
          name: 'Hardcore',
          effect:
            'Two independent circular tankbusters target both tanks; tanks separate circles from each other and the party and mitigate. Becomes bigger after Crowd Kill buffs on restoration.',
          sources: [wiki, icy],
          covers: 'hardcore',
        },
        {
          kind: 'cast',
          name: 'Vamp Stomp',
          effect:
            'Begins with a center circle telegraph, then emits a center-outward pulse that ignites Normal bat groups (2 inner, 3 middle, 5 outer). Dodge the center circle, let inner bat waves resolve, and step into spent space while outer waves pop; later overlaps Finale Fatale.',
          sources: [wiki, icy],
          covers: 'vamp-stomp',
        },
        {
          kind: 'add',
          name: 'Bats (Vamp Stomp waves)',
          effect:
            'Normal spawns 2 inner, 3 middle, and 5 outer bats ignited sequentially by Vamp Stomp; touching bats before ignition does not deal damage. Exact bat coordinates are unverified.',
          sources: [wiki, icy],
          covers: 'vamp-stomp',
        },
        {
          kind: 'cast',
          name: 'Sadistic Screech',
          effect:
            'Transforms the 4x4 arena into a 2x4 grid by removing both outer columns (used in two distinct sub-phases: Coffinmaker first, saws and towers second) and restores the arena afterward.',
          sources: [wiki, icy],
        },
        {
          kind: 'transition',
          name: 'First Sadistic Screech — 2x4 Coffinmaker phase',
          effect:
            'First Sadistic Screech removes both outer columns, leaving a 2x4 arena for the Coffinmaker progression.',
          sources: [wiki, icy],
          covers: 'coffinmaker',
        },
        {
          kind: 'add',
          name: 'Coffinmaker',
          effect:
            'Spawns at the north end of the 2x4 arena and is lethal to touch; advances south row by row and must be killed before the final row is lost.',
          sources: [wiki, icy],
          lethal: true,
          covers: 'coffinmaker',
        },
        {
          kind: 'cast',
          name: 'Dead Wake',
          effect:
            'Coffinmaker advances row by row from north to south, consuming floor tiles and shrinking usable space from 2x4 to 2x3, 2x2, and 2x1.',
          sources: [wiki, icy],
          lethal: true,
          covers: 'coffinmaker',
        },
        {
          kind: 'cast',
          name: 'Flaying Fry',
          effect:
            'Eight individual spread markers target all players while the arena is 2x2; spread without overlapping on the remaining tiles.',
          sources: [wiki, icy],
        },
        {
          kind: 'cast',
          name: 'Penetrating Pitch',
          effect:
            'Two non-overlapping healer stack markers resolve while the arena is 2x1; split into two separate groups (one per tile) because cross-soaking both stacks can be lethal.',
          sources: [wiki, icy],
          lethal: true,
          covers: 'penetrating-pitch',
        },
        {
          kind: 'cast',
          name: 'Coffinfiller',
          effect:
            'Line attacks across the remaining floor that can overlap with a late Half Moon cleave from the boss behind the party while finishing Coffinmaker.',
          sources: [wiki, icy],
        },
        {
          kind: 'transition',
          name: 'Arena restoration',
          effect: 'Sadistic Screech restores the full 4x4 arena after the 2x4 sub-phase.',
          sources: [wiki, icy],
        },
        {
          kind: 'cast',
          name: 'Crowd Kill',
          effect:
            'Grants Satisfied to the boss and empowers subsequent mechanics: after the second Crowd Kill, Half Moon adds a center strip; on restoration after the second Sadistic Screech, both Half Moon and Hardcore tank circles are buffed.',
          sources: [wiki, icy],
        },
        {
          kind: 'debuff',
          name: 'Satisfied',
          effect: 'Boss buff granted by Crowd Kill that empowers later Half Moon and Hardcore attacks.',
          sources: [wiki, icy],
        },
        {
          kind: 'cast',
          name: 'Finale Fatale',
          effect:
            'Converts the arena into a circular effective ring with electrified edges and floor circle AoEs; later in the fight it overlaps with Vamp Stomp.',
          sources: [wiki, icy],
          lethal: true,
        },
        {
          kind: 'arena',
          name: 'Electrified ring edge',
          effect:
            'During Finale Fatale until Insatiable Thirst, the circular outer rim is electrified and dangerous to stand in.',
          sources: [wiki, icy],
          lethal: true,
          covers: 'aetherletting',
        },
        {
          kind: 'cast',
          name: 'Aetherletting',
          effect:
            'Four spread puddles target players and become crossed line attacks (+ or X according to crack shape); bait puddles away from center without standing in the electrified rim, then move out of the resulting line lanes.',
          sources: [wiki, icy],
          covers: 'aetherletting',
        },
        {
          kind: 'cast',
          name: 'Brutal Rain',
          effect:
            'Multi-hit party stack attack dealing 4 hits initially and 5 hits in its later version; stay stacked and mitigate/heal through every hit.',
          sources: [wiki, icy],
        },
        {
          kind: 'cast',
          name: 'Insatiable Thirst',
          effect: 'Removes the dangerous electrified rim created by Finale Fatale.',
          sources: [wiki, icy],
        },
        {
          kind: 'transition',
          name: 'Second Sadistic Screech — 2x4 saws and towers',
          effect:
            'Second Sadistic Screech again reduces the arena to 2x4, introducing edge saws, two simultaneous Plummet towers, and two Fatal Flail adds.',
          sources: [wiki, icy],
          covers: 'plummet-flails',
        },
        {
          kind: 'arena',
          name: 'Arena saws (E/W large, N/S small)',
          effect:
            'During the second Sadistic Screech 2x4 phase, larger saws occupy the east/west edges and smaller saws occupy the north/south edges, inflicting damage and a DoT on contact; exact saw coordinates are unverified.',
          sources: [wiki, icy],
          covers: 'plummet-flails',
        },
        {
          kind: 'cast',
          name: 'Plummet',
          effect:
            'Two simultaneous towers appear during the second Sadistic Screech; at least one player must soak each tower. Exact tower coordinates are unverified.',
          sources: [wiki, icy],
          lethal: true,
          covers: 'plummet-flails',
        },
        {
          kind: 'add',
          name: 'Fatal Flail',
          effect:
            'Two adds corresponding to the two Plummet towers; defeat both before Barbed Burst resolves (use Normal name Fatal Flail, not early guide typos).',
          sources: [wiki, icy],
          lethal: true,
          covers: 'plummet-flails',
        },
        {
          kind: 'cast',
          name: 'Barbed Burst',
          effect:
            'Follow-up cast tied to Fatal Flail adds; both Fatal Flails must be defeated before Barbed Burst resolves.',
          sources: [wiki, icy],
          lethal: true,
          covers: 'plummet-flails',
        },
        {
          kind: 'transition',
          name: 'Late phase buffs and overlaps',
          effect:
            'On restoration after the second Sadistic Screech, Crowd Kill buffs Half Moon (added center strip) and Hardcore (bigger tank circles), and Finale Fatale later overlaps with Vamp Stomp until defeat.',
          sources: [wiki, icy],
        },
      ],
    },
  ],
};
