import type { Moveset } from '../moveset';

const researchedOn = '2026-12-06';
const timeline = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/05-shb/raid/e10n.txt';
const triggers = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/05-shb/raid/e10n.ts';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Promise:_Litany';

const guide = 'https://www.hungrychad.com/2020/12/final-fantasy-xiv-edens-promise-litany-e10-guide.html';

export const edensPromiseLitanyMoveset: Moveset = {
  dutyId: 'edens-promise-litany',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: 'HungryChad Normal guide', url: guide, supports: 'Independent descriptions of later Normal mechanics.', accessed: researchedOn },
    { title: 'Cactbot Normal timeline', url: timeline, supports: 'Action names and ordering; timeline offsets are not game timings.', accessed: researchedOn },
    { title: 'Cactbot Normal triggers', url: triggers, supports: 'Normal encounter callouts and tells where available.', accessed: researchedOn },
    { title: 'FFXIV Community Wiki Normal encounter', url: wiki, supports: 'Normal encounter mechanics and responses.', accessed: researchedOn },
  ],
  sourceGap: 'No current-patch combat log or gameplay inspected. Exact unreported geometry, action mappings and rarely seen repeats remain unverified.',
  audit: { on: researchedOn, by: 'GPT 6.1 Terra high /root/audit_e10 (session 01a24bbf-7e97-7911-b828-bbad2670fa9e)', method: 'subagent', encounters: ['shadowkeeper'], added: 2, notes: 'Compared authored pre-card inventory with Normal sources; unresolved mappings and source gaps remain explicit.' },
  encounters: [{ encounterId: 'shadowkeeper', entries: [
    { kind: "arena", name: "Open edge", effect: "Falling from the arena can kill.", sources: [wiki, timeline] },
    { kind: "cast", name: "Forward / Backward Implosion", effect: "Move to the opposite side of the named front or rear half.", sources: [wiki, timeline] },
    { kind: "cast", name: "Forward / Backward Shadow Implosion", effect: "Read the shadow tail to predict facing, then avoid the named half.", sources: [wiki, timeline], covers: 'implosion' },
    { kind: "cast", name: "Deepshadow Nova", effect: "Unavoidable raidwide damage.", sources: [wiki, timeline] },
    { kind: "cast", name: "Spawn Shadow / Shadow Warrior", effect: "Track the tethered clone through its movement and stand behind it.", sources: [wiki, timeline], covers: 'warrior' },
    { kind: "add", name: "Shadow clones", effect: "Three clones move around the arena; follow the one originally tethered.", sources: [wiki, timeline], covers: 'warrior' },
    { kind: "cast", name: "Barbs of Agony", effect: "Timeline event; exact effect requires further verification.", sources: [timeline] },
    { kind: "cast", name: "Fade to Shadow", effect: "Two edge shadows explode in their quadrants; later overlaps include implosions.", sources: [wiki, timeline] },
    { kind: "cast", name: "Shadowy Eruption", effect: "Dodge targeted ground explosions; later occurrences follow clone attacks.", sources: [wiki, timeline] },
    { kind: "transition", name: "Sword phase", effect: "The boss stands and performs a close blast before sword phase.", sources: [wiki, timeline] },
    { kind: "cast", name: "Cloak of Shadows", effect: "Timeline event during the transition; exact mapping requires confirmation.", sources: [timeline] },
    { kind: "cast", name: "Throne of Shadow", effect: "Timeline event during sword phase; exact effect requires confirmation.", sources: [timeline] },
    { kind: "cast", name: "Umbra Smash", effect: "Four hits on the tank with slashing vulnerability.", sources: [wiki, timeline] },
    { kind: "cast", name: "Shadow's Edge", effect: "Line tankbuster; keep the party clear.", sources: [wiki, timeline] },
    { kind: "cast", name: "Left / Right Giga Slash", effect: "Avoid the named side relative to the boss.", sources: [wiki, timeline] },
    { kind: "cast", name: "Left / Right Shadow Slash", effect: "Read the shadow facing and avoid the named side; later two resolve in sequence.", sources: [wiki, timeline], covers: 'slash' },
    { kind: "cast", name: "Voidgate / Void Pulse", effect: "Three towers require at least two players each; later overlaps with Giga Slash.", sources: [wiki, timeline], covers: 'voidgate' },
    { kind: "cast", name: "Distant Scream", effect: "Knockback and raidwide during transition back to beast form.", sources: [wiki, timeline] },
    { kind: "transition", name: "Later combinations", effect: "Shadow cleaves resolve sequentially; other attacks overlap with Fade to Shadow and Voidgate.", sources: [wiki, timeline] },
    { kind: "cast", name: "Sequential Shadow Implosions", effect: "Later two front or back shadow implosions resolve in order; read both tells.", sources: [timeline], covers: 'implosion' },
    { kind: "cast", name: "Chasing Shadowy Eruption", effect: "Later targeted eruptions repeat three times; keep moving.", sources: [timeline, guide] },
  ] }],
};
