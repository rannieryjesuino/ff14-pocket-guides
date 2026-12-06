import type { Moveset } from '../moveset';

const researchedOn = '2026-12-06';
const timeline = "https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/05-shb/raid/e6n.txt";
const triggers = "https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/05-shb/raid/e6n.ts";
const wiki = "https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Verse:_Furor";

export const edensVerseFurorMoveset: Moveset = {
  dutyId: "edens-verse-furor",
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: "Cactbot Normal timeline — Eden's Verse: Furor", url: timeline, supports: "Normal action names and phase order; timeline offsets are not player timings.", accessed: researchedOn },
    { title: "Cactbot Normal triggers — Eden's Verse: Furor", url: triggers, supports: "Normal markers and action responses.", accessed: researchedOn },
    { title: "FFXIV Community Wiki — Eden's Verse: Furor", url: wiki, supports: "Independent Normal encounter description and responses.", accessed: researchedOn },
  ],
  sourceGap: 'No current-patch combat log or gameplay was inspected; exact timing, undocumented geometry, and uncertain action-to-visual mappings remain unverified.',
  audit: { on: researchedOn, by: 'GPT 6.1 Terra high /root/audit_e6 (session 01a24b93-6f2b-72a0-9a6c-fc047747ba10)', method: 'subagent', encounters: ['heritors-of-fury'], added: 3, notes: 'Thorns, Heat Burst and clone-charge mappings and any enrage remain unconfirmed; Occluded Front pushes toward the barrier.' },
  encounters: [
    {
      encounterId: "heritors-of-fury",
      entries: [
        { kind: 'debuff', name: 'Light Headed', effect: 'Hands of Flame applies Light Headed; another concussive hit can cause a long stun.', sources: [wiki] },
        { kind: 'debuff', name: 'Magic Vulnerability', effect: 'Air Bump pairs receive Magic Vulnerability; keep pair circles apart and avoid the following ground circles.', sources: [wiki], covers: 'aerial' },
        { kind: 'arena', name: 'Fused Hands of Flame side lanes', effect: 'Outer lanes explode while the middle lane remains safe, alongside a tank charge.', sources: [wiki] },
        { kind: "arena", name: "Deadly arena edge", effect: "Touching the arena boundary kills.", sources: [timeline, wiki], lethal: true, covers: 'downburst' },
        { kind: "transition", name: "Garuda, Ifrit, combined primals and Raktapaksa", effect: "The encounter progresses through solo, simultaneous, then fused forms.", sources: [timeline, wiki] },
        { kind: "cast", name: "Ferostorm", effect: "Avoid the directional feather-blade cones.", sources: [timeline, wiki] },
        { kind: "cast", name: "Superstorm", effect: "Garuda raidwide damage.", sources: [timeline, wiki], covers: 'superstorm' },
        { kind: "cast", name: "Air Bump", effect: "Two-person enumeration markers: form separate pairs.", sources: [timeline, wiki], covers: 'aerial' },
        { kind: "cast", name: "Thorns", effect: "Follows Air Bump; precise action mapping is uncertain.", sources: [timeline, wiki] },
        { kind: "cast", name: "Downburst", effect: "Center knockback; position safely relative to the edge.", sources: [timeline, wiki], covers: 'downburst' },
        { kind: "cast", name: "Storm of Fury", effect: "Move out of point-blank damage and avoid baited cones.", sources: [timeline, wiki] },
        { kind: "cast", name: "Vacuum Slice", effect: "Lethal wind barrier divides the arena; avoid it.", sources: [timeline, wiki], lethal: true, covers: 'vacuum' },
        { kind: "cast", name: "Occluded Front", effect: "Wind orb knockback pushes toward the central barrier; use a safe gap and avoid the orbs afterward.", sources: [timeline, wiki] },
        { kind: "cast", name: "Irresistible Pull", effect: "Wind-orb sequence follows with movement and additional hazards.", sources: [timeline, wiki] },
        { kind: "cast", name: "Touchdown", effect: "Ifrit lands with proximity damage; move away.", sources: [timeline, wiki] },
        { kind: "cast", name: "Hands of Flame", effect: "Tank tether and debuff; tanks swap as needed.", sources: [timeline, wiki] },
        { kind: "cast", name: "Hands of Hell", effect: "Three tethered attacks: distribute one tether per player.", sources: [timeline, wiki] },
        { kind: "cast", name: "Instant Incineration", effect: "Tankbuster; mitigate.", sources: [timeline, wiki], covers: 'incineration' },
        { kind: "cast", name: "Eruption", effect: "Dodge targeted ground circles.", sources: [timeline, wiki] },
        { kind: "cast", name: "Strike Spark", effect: "Fire-orb setup; the timeline separates this action from Hot Foot.", sources: [timeline, wiki] },
        { kind: "cast", name: "Hot Foot", effect: "Ifrit kicks a fire orb; move to the safe area near Ifrit and avoid its explosion.", sources: [timeline, wiki] },
        { kind: "cast", name: "Inferno Howl", effect: "Raidwide damage.", sources: [timeline, wiki], covers: 'howl' },
        { kind: "cast", name: "Firestorm", effect: "Fused-phase transition damage.", sources: [timeline, wiki] },
        { kind: "cast", name: "Radiant Plume", effect: "Avoid circular fire zones followed by cones.", sources: [timeline, wiki] },
        { kind: "cast", name: "Heat Burst", effect: "Fused phase action; exact mapping remains unverified.", sources: [timeline, wiki] },
        { kind: "cast", name: "Conflag Strike", effect: "Move behind Raktapaksa to avoid the attack.", sources: [timeline, wiki], covers: 'conflag' },
        { kind: "add", name: "Fused clone charges", effect: "Avoid clone charge lanes during later overlapping mechanics.", sources: [wiki] },
        { kind: "transition", name: "Combined phase overlaps", effect: "Wind barrier, eruptions, kicked wind orbs and knockback combine.", sources: [timeline, wiki] },
        { kind: "transition", name: "Fused phase overlaps", effect: "Pair stacks, tethers, eruptions, charges, knockbacks and circles combine.", sources: [timeline, wiki] },
      ],
    },
  ],
};
