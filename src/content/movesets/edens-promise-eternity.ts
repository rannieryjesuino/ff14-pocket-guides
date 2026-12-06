import type { Moveset } from '../moveset';

const researchedOn = '2026-12-06';
const timeline = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/05-shb/raid/e12n.txt';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Promise:_Eternity';

const guide = 'https://www.hungrychad.com/2020/12/final-fantasy-xiv-edens-promise-eternity-e12-guide.html';

export const edensPromiseEternityMoveset: Moveset = {
  dutyId: 'edens-promise-eternity',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: 'HungryChad Normal guide', url: guide, supports: 'Independent descriptions of later Normal mechanics.', accessed: researchedOn },
    { title: 'Cactbot Normal timeline', url: timeline, supports: 'Action names and ordering; timeline offsets are not game timings.', accessed: researchedOn },
    { title: 'FFXIV Community Wiki Normal encounter', url: wiki, supports: 'Normal encounter mechanics and responses.', accessed: researchedOn },
  ],
  sourceGap: 'Normal trigger file was not reviewed by the implementer; no current-patch combat log or gameplay inspected. Exact unreported geometry, action mappings and rarely seen repeats remain unverified.',
  audit: { on: researchedOn, by: 'GPT 6.1 Terra high /root/audit_e12 (session 01a24bbf-9c1a-7ac2-aa6e-9549f7747679)', method: 'subagent', encounters: ['edens-promise'], added: 1, notes: 'Compared authored pre-card inventory with Normal sources; unresolved mappings and source gaps remain explicit.' },
  encounters: [{ encounterId: 'edens-promise', entries: [
    { kind: "arena", name: "Open edge", effect: "Players can fall to their deaths.", sources: [wiki, timeline] },
    { kind: "cast", name: "Maleficium", effect: "Unavoidable raidwide damage.", sources: [wiki, timeline] },
    { kind: "cast", name: "Cast: Leviathan / Temporary Current", effect: "Center lane is safe.", sources: [wiki, timeline], covers: 'levi' },
    { kind: "cast", name: "Cast: Garuda / Ferostorm", effect: "Intercardinal positions are safe.", sources: [wiki, timeline] },
    { kind: "cast", name: "Cast: Ramuh / Judgment Jolt", effect: "Stand at the outer ring near maximum melee range.", sources: [wiki, timeline] },
    { kind: "cast", name: "Cast: Ifrit / Conflag Strike", effect: "Stand immediately to either side of the boss.", sources: [wiki, timeline] },
    { kind: "cast", name: "Formless Judgment", effect: "Both tanks receive single-target tankbusters.", sources: [wiki, timeline] },
    { kind: "transition", name: "Platform intermission", effect: "Use the glowing transport circles to move between platforms before each is destroyed.", sources: [wiki, timeline], covers: 'platforms' },
    { kind: "add", name: "Guardian of Eden", effect: "Untargetable guardian appears during the platform sequence.", sources: [wiki, timeline] },
    { kind: "add", name: "Memory crystal and sculptures", effect: "Defeat adds attacking the crystal; the memory gauge reaching zero is not a failure condition.", sources: [wiki, timeline], covers: 'platforms' },
    { kind: "cast", name: "Earth Shaker / Obliteration", effect: "Two targeted cones and a line stack overlap on the first platform.", sources: [wiki, timeline] },
    { kind: "cast", name: "Classical Sculpture", effect: "Timeline event from Chiseled Sculpture; effect mapping requires further confirmation.", sources: [timeline] },
    { kind: "cast", name: "Palm of Temperance", effect: "Side-origin knockback on the second platform; aim to stay on the platform.", sources: [wiki, timeline] },
    { kind: "cast", name: "Laser Eye", effect: "Center-origin knockback on the third platform; position to stay on the platform.", sources: [wiki, timeline] },
    { kind: "cast", name: "Eternal Oblivion", effect: "Timeline lists platform transition events; exact effect mapping needs confirmation.", sources: [timeline] },
    { kind: "cast", name: "Paradise Lost", effect: "Timeline lists this event when the boss returns; exact effect requires confirmation.", sources: [timeline] },
    { kind: "cast", name: "Stock / Release", effect: "Remember two tethered primals and solve their simultaneous overlapping attacks; not all combinations are charted.", sources: [wiki, timeline] },
    { kind: "cast", name: "Junction Shiva / Diamond Dust", effect: "Raidwide followed by an icy floor, spread markers, then stack.", sources: [wiki, timeline], covers: 'shiva' },
    { kind: "cast", name: "Shiva Rapturous Reach", effect: "Avoid the glowing-arm half-room cleave while spreading.", sources: [wiki, timeline], covers: 'shiva' },
    { kind: "cast", name: "Junction Titan / Earthen Fury", effect: "Raidwide followed by large and small boulders; start at the later small set, away from the large ones, then move to the first set after it explodes.", sources: [wiki, timeline], covers: 'titan' },
    { kind: "cast", name: "Titan Rapturous Reach", effect: "Avoid the glowing-arm cleave while sharing the stack marker.", sources: [wiki, timeline], covers: 'titan' },
    { kind: "cast", name: "Double Cast", effect: "A later Cast can resolve two tethered primal attacks together; two consecutive Cast events are separate occurrences.", sources: [timeline, guide] },
    { kind: "transition", name: "Return and later repetitions", effect: "After the platform sequence, either junction can occur first; stored primal attacks resolve after the junction.", sources: [wiki, timeline] },
    { kind: "debuff", name: "Second platform healer stacks", effect: "Two healer stack markers spawn Chiseled Sculptures; the markers can be combined, then defeat the adds.", sources: [wiki] },
    { kind: "cast", name: "Stock / Release: Leviathan and Garuda", effect: "Use the shared center lane and intercardinal safe area.", sources: [wiki], covers: 'stock' },
  ] }],
};
