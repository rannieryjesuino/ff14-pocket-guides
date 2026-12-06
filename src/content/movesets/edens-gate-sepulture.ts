import type { Moveset } from '../moveset';

const researchedOn = '2026-12-06';
const timeline = "https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/05-shb/raid/e4n.txt";
const triggers = "https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/05-shb/raid/e4n.ts";
const wiki = "https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Gate:_Sepulture";

export const edensGateSepultureMoveset: Moveset = {
  dutyId: "edens-gate-sepulture",
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: "Cactbot Normal timeline — Eden's Gate: Sepulture", url: timeline, supports: "Normal action names and phase order; timeline offsets are not player timings.", accessed: researchedOn },
    { title: "Cactbot Normal triggers — Eden's Gate: Sepulture", url: triggers, supports: "Normal markers and action responses.", accessed: researchedOn },
    { title: "FFXIV Community Wiki — Eden's Gate: Sepulture", url: wiki, supports: "Independent Normal encounter description and responses.", accessed: researchedOn },
  ],
  sourceGap: 'No current-patch combat log or gameplay was inspected; exact timing, undocumented geometry, and uncertain action-to-visual mappings remain unverified.',
  audit: { on: researchedOn, by: 'GPT 6.1 Terra high /root/audit_e4 (session 01a24b93-44af-7be3-90fb-18fbd6a07c59)', method: 'subagent', encounters: ['titan'], added: 3, notes: 'Bury effect and commented 4141 mapping unconfirmed; no current gameplay or combat log; no omissions questioned.' },
  encounters: [
    {
      encounterId: "titan",
      entries: [
        { kind: 'debuff', name: 'Physical Vulnerability Up', effect: 'Stonecrusher applies physical vulnerability; a routine Normal swap is not established.', sources: [wiki], covers: 'stonecrusher' },
        { kind: 'debuff', name: 'Earthen Fury bleed', effect: 'Earthen Fury inflicts partywide damage over time.', sources: [wiki, triggers], covers: 'fury' },
        { kind: 'cast', name: 'Bury', effect: 'Bomb-associated event listed in the timeline; its effect and commented action mapping are unverified.', sources: [timeline] },
        { kind: "arena", name: "Open arena edge", effect: "Falling from the arena kills; players can be raised after a delay.", sources: [timeline, wiki], lethal: true, covers: 'geocrush' },
        { kind: "cast", name: "Voice of the Land", effect: "Raidwide damage.", sources: [timeline, wiki], covers: 'voice' },
        { kind: "cast", name: "Evil Earth", effect: "Sequential tile explosions spread outward; move onto cleared tiles.", sources: [timeline, wiki] },
        { kind: "cast", name: "Weight of the Land", effect: "Glowing floor tiles explode; stand on safe tiles.", sources: [timeline, wiki] },
        { kind: "cast", name: "Stonecrusher", effect: "Small cleaving tankbuster; mitigate and keep others clear.", sources: [timeline, wiki], covers: 'stonecrusher' },
        { kind: "cast", name: "Crumbling Down", effect: "Boulders land with proximity damage; move away.", sources: [timeline, wiki] },
        { kind: "cast", name: "Seismic Wave", effect: "Hide behind a surviving non-glowing boulder.", sources: [timeline, wiki], covers: 'seismic' },
        { kind: "cast", name: "Geocrush", effect: "Knockback from the landing point; stand close or use immunity.", sources: [timeline, wiki], covers: 'geocrush' },
        { kind: "transition", name: "Earthen Gauntlets", effect: "Titan takes a gauntlet form before Massive Landslide.", sources: [timeline, wiki] },
        { kind: "cast", name: "Massive Landslide", effect: "Stand in front for the first hit then move to a cleared side.", sources: [timeline, wiki] },
        { kind: "cast", name: "Left and Right Landslide", effect: "Later gauntlet pattern includes directional landslides and jumps.", sources: [timeline, wiki] },
        { kind: "transition", name: "Earthen Armor", effect: "Titan returns from a transformed form.", sources: [timeline, wiki] },
        { kind: "cast", name: "Bomb Boulders", effect: "Staggered bombs explode in spawn order; simultaneous patterns require avoiding the blasts.", sources: [timeline, wiki] },
        { kind: "cast", name: "Cobalt Bomb", effect: "Enlarged cobalt bomb explodes; move away.", sources: [timeline, wiki] },
        { kind: "cast", name: "Explosion", effect: "Bomb boulders detonate; resolve their order.", sources: [timeline, wiki] },
        { kind: "transition", name: "Earthen Wheels", effect: "Titan takes a wheeled form before Fault Zone.", sources: [timeline, wiki] },
        { kind: "cast", name: "Fault Zone", effect: "Avoid the charge line and position on the wider side for the knockback.", sources: [timeline, wiki] },
        { kind: "cast", name: "Magnitude 5.0", effect: "Donut attack; move close to Titan.", sources: [timeline, wiki], covers: 'magnitude' },
        { kind: "cast", name: "Earthen Fury", effect: "Heavy raidwide damage and bleed.", sources: [timeline, wiki], covers: 'fury' },
        { kind: "transition", name: "Late overlaps", effect: "Later mechanics combine Bomb Boulders or Crumbling Down with Evil Earth; phase order varies.", sources: [timeline, wiki] },
      ],
    },
  ],
};
