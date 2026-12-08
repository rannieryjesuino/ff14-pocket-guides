import type { Moveset } from '../moveset';

const researchedOn = '2026-12-08';
const lodestone = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/435f30bec71/';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/AAC_Cruiserweight_M4';
const icy = 'https://www.icy-veins.com/ffxiv/aac-cruiserweight-m4-normal-raid-guide';

// Inventory and independent audit precede guide authorship.
export const aacCruiserweightM4Moveset: Moveset = {
  dutyId: 'aac-cruiserweight-m4',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'Eorzea Database — AAC Cruiserweight M4',
      url: lodestone,
      supports: 'Official Normal M8N metadata (Patch 7.2, Lv100, i715, quest The Lone Wolf).',
      accessed: researchedOn,
    },
    {
      title: 'FFXIV Console Games Wiki — AAC Cruiserweight M4',
      url: wiki,
      supports: 'Normal Howling Blade encounter mechanics via supplied independent audit extract.',
      accessed: researchedOn,
    },
    {
      title: 'Icy Veins — AAC Cruiserweight M4 Normal',
      url: icy,
      supports: 'Independent Normal encounter mechanics and role responses via supplied audit extract.',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'No live in-game, footage, or combat-log verification; exact action IDs are unavailable and omitted. Sources differ on Ravenous Saber hit count and whether Tracking Tremors targets a random player or a healer. Exact AoE dimensions, cast timings, upgraded Phase 2 Wind/stone wolf follow-up timings, and any hard enrage outside Saber Intensity remain unverified.',
  audit: { on: '2026-12-08', by: 'Astri independent coordinator (not inventory author)', method: 'fresh-session', encounters: ['howling-blade'], added: 2, notes: 'Direct Normal source comparison found omitted Vulnerability Up and the two named targetable-add frontal lines; renamed the Fanged Charge entry to distinguish the attack from its emitters. Ravenous Saber hit count and precise cast timings remain unverified.' },
  encounters: [
    {
      encounterId: 'howling-blade',
      entries: [
    { kind: 'debuff', name: 'Vulnerability Up', effect: 'Avoidable attacks can apply stacking Vulnerability Up.', sources: [wiki] },
    { kind: 'cast', name: 'Weal of Stone and Weal of Wind (Tactical Pack)', effect: 'Each add can emit a forward line while spread or stack markers resolve; aim both adds away from the group.', sources: [wiki], covers: 'tactical-pack' },
        {
          kind: 'arena',
          name: "Hunter's Ring and boundary",
          effect:
            'Circular arena surrounded by a bleed/fall boundary that is fatal to cross or fall from; Ravenous Saber later shrinks the usable ring.',
          sources: [wiki, icy],
          lethal: true,
        },
        {
          kind: 'cast',
          name: 'Extraplanar Pursuit',
          effect: 'Raidwide damage; mitigate and heal through.',
          sources: [wiki, icy],
        },
        {
          kind: 'cast',
          name: 'Great Divide',
          effect:
            'Line tankbuster shared only between both tanks; tanks stack together in the line while healers and DPS move out.',
          sources: [wiki, icy],
          covers: 'great-divide',
        },
        {
          kind: 'add',
          name: "Wolves' Reign shades",
          effect:
            'Three untargetable shades telegraph edge directions for eventual edge circle AoEs during Wolves’ Reign.',
          sources: [wiki, icy],
          covers: 'wolves-reign',
        },
        {
          kind: 'cast',
          name: "Wolves' Reign",
          effect:
            'Initial point-blank AoE around the boss plus three shade directions with eventual edge circles; the boss jumps to an edge, dashes straight through the ring, then turns at the new edge to cleave forward with knockback.',
          sources: [wiki, icy],
          covers: 'wolves-reign',
        },
        {
          kind: 'cast',
          name: "Wolves' Reign (Phase 2 stone wolf variant)",
          effect:
            'Upgraded Phase 2 Wolves’ Reign accelerates and adds two stone wolf line AoEs alongside the dash and forward knockback cleave; the smaller arena makes a hit especially likely to knock players off.',
          sources: [wiki, icy],
        },
        {
          kind: 'add',
          name: 'Moonlit Shadows',
          effect:
            'Four untargetable clones positioned at cardinal edges during Beckon Moonlight; each raised-sword side indicates a half-room cleave.',
          sources: [wiki, icy],
          covers: 'beckon-moonlight',
        },
        {
          kind: 'cast',
          name: 'Beckon Moonlight',
          effect:
            'Four cardinal Moonlit Shadows cleave half the room on their sword side in appearance sequence (never assume a fixed clockwise order); move to the safe quarter for the first two cleaves, then shift to the new safe quarter for the next two.',
          sources: [wiki, icy],
          covers: 'beckon-moonlight',
        },
        {
          kind: 'cast',
          name: 'Beckon Moonlight (stone wolf variant)',
          effect:
            'Later Beckon Moonlight variant adds four stone wolves projecting cross-arena lanes, followed by baited circle AoEs.',
          sources: [wiki, icy],
        },
        {
          kind: 'add',
          name: 'Shadowchase clones',
          effect:
            'Five untargetable clones spawn outward at pentagon vertices and fire forward line AoEs.',
          sources: [wiki, icy],
          covers: 'shadowchase',
        },
        {
          kind: 'cast',
          name: 'Shadowchase',
          effect:
            'Five outward clones at pentagon vertices fire forward line AoEs; stand behind a clone to stay safe.',
          sources: [wiki, icy],
          covers: 'shadowchase',
        },
        {
          kind: 'cast',
          name: 'Shadowchase (Wind wolf follow-up)',
          effect:
            'Upgraded Shadowchase adds Wind wolf follow-up line attacks; re-read each follow-up line origin and axis after dodging the initial clone lines.',
          sources: [wiki, icy],
        },
        {
          kind: 'add',
          name: 'Stone wolves and Wind wolves',
          effect:
            'Untargetable elemental wolf manifestations project supplementary line or cross-lane AoEs in upgraded Phase 2 mechanics.',
          sources: [wiki, icy],
        },
        {
          kind: 'cast',
          name: 'Bare Fangs',
          effect:
            'Summons Gleaming Fangs in two groups of two (first and second) to cleave lanes across the arena; frequently overlaps Terrestrial Rage.',
          sources: [wiki, icy],
          covers: 'bare-fangs',
        },
        {
          kind: 'cast',
          name: 'Fanged Charge (Gleaming Fangs)',
          effect:
            'Two pairs of fangs fire in sequence (first set, then second set); start near the second pair’s lanes and move into the first pair’s spent lanes.',
          sources: [wiki, icy],
          covers: 'bare-fangs',
        },
        {
          kind: 'cast',
          name: 'Terrestrial Rage',
          effect:
            'Three rounds of baited circle AoEs drop on player positions, often overlapping Bare Fangs / Gleaming Fangs before Heavensearth.',
          sources: [wiki, icy],
          covers: 'bare-fangs',
        },
        {
          kind: 'cast',
          name: 'Heavensearth',
          effect:
            'Party stack following the three rounds of Terrestrial Rage; gather together to share damage.',
          sources: [wiki, icy],
          covers: 'bare-fangs',
        },
        {
          kind: 'cast',
          name: 'Tactical Pack',
          effect:
            'Add-phase call that spawns one Wolf of Stone and one Wolf of Wind; tanks pick up separate wolves (they can be brought together) and face their line attacks away from the party.',
          sources: [wiki, icy],
          covers: 'tactical-pack',
        },
        {
          kind: 'add',
          name: 'Wolf of Stone',
          effect:
            'Targetable add spawned during Tactical Pack; picked up by one tank and pointed away from the party for line attacks.',
          sources: [wiki, icy],
          covers: 'tactical-pack',
        },
        {
          kind: 'add',
          name: 'Wolf of Wind',
          effect:
            'Targetable add spawned during Tactical Pack; picked up by the other tank and pointed away from the party for line attacks.',
          sources: [wiki, icy],
          covers: 'tactical-pack',
        },
        {
          kind: 'cast',
          name: 'Gust (and Tactical Pack stack cue)',
          effect:
            'During Tactical Pack, Gust places spread markers on all players while a contrasting group stack cue requires the party to stack; read the marker and spread or stack accordingly.',
          sources: [wiki, icy],
          covers: 'tactical-pack',
        },
        {
          kind: 'enrage',
          name: 'Saber Intensity',
          effect:
            'Add-phase gauge that fills until both Tactical Pack wolves are defeated; if Saber Intensity fills, the party wipes.',
          sources: [wiki, icy],
          lethal: true,
          covers: 'tactical-pack',
        },
        {
          kind: 'transition',
          name: 'Ravenous Saber',
          effect:
            'Phase-transition multi-hit raidwide (exact hit count varies across sources) that shrinks the circular arena.',
          sources: [wiki, icy],
        },
        {
          kind: 'cast',
          name: 'Terrestrial Titans',
          effect:
            'Three sets of three slashed pillars appear with no early ground telegraph; read each pillar’s downward slash slope and dodge out of its fall vector.',
          sources: [wiki, icy],
          covers: 'terrestrial-titans',
        },
        {
          kind: 'cast',
          name: 'Titanic Pursuit',
          effect: 'Raidwide damage paired with the Terrestrial Titans phase; mitigate and heal.',
          sources: [wiki, icy],
        },
        {
          kind: 'cast',
          name: 'Tracking Tremors',
          effect:
            'Five-hit party stack; stay grouped until all five hits finish (sources conflict on whether the target is random or a healer).',
          sources: [wiki, icy],
          covers: 'tracking-tremors',
        },
        {
          kind: 'transition',
          name: 'Phase 2 combinations and repeat',
          effect:
            'After Ravenous Saber, accelerated and upgraded variants of Wolves’ Reign, Beckon Moonlight, Shadowchase, Bare Fangs, Terrestrial Titans, and Tracking Tremors repeat until defeat.',
          sources: [wiki, icy],
        },
      ],
    },
  ],
};
