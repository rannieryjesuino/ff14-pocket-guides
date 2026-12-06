import type { Moveset } from '../moveset';

const researchedOn = '2026-12-06';
const timeline = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/05-shb/raid/e11n.txt';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Promise:_Anamorphosis';

export const edensPromiseAnamorphosisMoveset: Moveset = {
  dutyId: 'edens-promise-anamorphosis',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: 'Cactbot Normal timeline', url: timeline, supports: 'Action names and ordering; timeline offsets are not game timings.', accessed: researchedOn },
    { title: 'FFXIV Community Wiki Normal encounter', url: wiki, supports: 'Normal encounter mechanics and responses.', accessed: researchedOn },
  ],
  sourceGap: 'Normal trigger file was not reviewed by the implementer; no current-patch combat log or gameplay inspected. Exact unreported geometry, action mappings and rarely seen repeats remain unverified.',
  audit: { on: researchedOn, by: 'GPT 6.1 Terra high /root/audit_e11 (session 01a24bbf-8df2-7c20-a8fc-951d2ac8c99e)', method: 'subagent', encounters: ['fatebreaker'], added: 2, notes: 'Compared authored pre-card inventory with Normal sources; unresolved mappings and source gaps remain explicit.' },
  encounters: [{ encounterId: 'fatebreaker', entries: [
    { kind: "arena", name: "Open edge", effect: "Knockback can send players off the arena.", sources: [wiki, timeline] },
    { kind: "cast", name: "Burnt Strike: fire", effect: "Avoid the line and stand close enough to survive the outward knockback.", sources: [wiki, timeline], covers: 'fire' },
    { kind: "cast", name: "Burnt Strike: lightning", effect: "Avoid the initial line and the immediately following wider blast.", sources: [wiki, timeline], covers: 'lightning' },
    { kind: "cast", name: "Burnt Strike: light / Shining Blade", effect: "Avoid the line, then move out of targeted ground areas.", sources: [wiki, timeline] },
    { kind: "cast", name: "Bound of Faith: fire", effect: "A stunned player receives a stack marker; share damage.", sources: [wiki, timeline], covers: 'fire-bound' },
    { kind: "cast", name: "Bound of Faith: lightning", effect: "A stunned player takes heavy damage over time and needs healing.", sources: [wiki, timeline], covers: 'fire-bound' },
    { kind: "cast", name: "Light sequence: Sinsight", effect: "Timeline lists a light variant; exact response needs further confirmation.", sources: [timeline] },
    { kind: "cast", name: "Floating Fetters / Solemn Charge / Sinsmite / Sinsmoke", effect: "Timeline names occurring around the elemental sequence; exact action mappings need confirmation.", sources: [timeline] },
    { kind: "cast", name: "Burnished Glory", effect: "Unavoidable raidwide damage.", sources: [wiki, timeline] },
    { kind: "cast", name: "Powder Mark / Burn Mark", effect: "Tank hit followed by delayed large area attack; isolate the affected tank.", sources: [wiki, timeline] },
    { kind: "cast", name: "Turn of the Heavens / Brightfire", effect: "Circles matching the boss element have wider bursts; use spaces between opposite-element circles.", sources: [wiki, timeline] },
    { kind: "cast", name: "Shifting Sky", effect: "Center knockback followed by a large serpent cone and ordered lightning then fire clone lines.", sources: [wiki, timeline], covers: 'shifting' },
    { kind: "add", name: "Demi-Gukumatz", effect: "Serpent telegraphs a large cone; move behind it.", sources: [wiki, timeline] },
    { kind: "add", name: "Fatebreaker's Images", effect: "Clones perform elemental lines during Shifting Sky.", sources: [wiki, timeline] },
    { kind: "cast", name: "Prismatic Deception", effect: "Find the outermost hidden copy and avoid all three line attacks.", sources: [wiki, timeline], covers: 'prismatic' },
    { kind: "cast", name: "Mortal Burn Mark", effect: "Timeline event in the light sequence; exact effect needs confirmation.", sources: [timeline] },
    { kind: "transition", name: "Later light and repeat sequences", effect: "Light variants and later combinations occur after the initial elemental mechanics.", sources: [wiki, timeline] },
    { kind: "transition", name: "Late Powder Mark overlap", effect: "Burn Mark resolves during Turn of the Heavens; the affected tank must resolve both.", sources: [timeline] },
    { kind: "transition", name: "Consecutive elemental lines", effect: "Later Burnt Strikes occur consecutively and can change element; read each tell.", sources: [timeline] },
  ] }],
};
