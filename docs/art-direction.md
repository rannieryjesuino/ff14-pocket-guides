# Duty Console art direction

Use this workflow for **decorative art**, not instructional diagrams. The approved direction for guide covers is **B: graphic silhouette poster**. The selected UI ornament direction is **F2: faceted aether**. The home uses a giant Mothercrystal-inspired background. The maintainer approved this visual rollout and its merge to `main` on 2026-12-05 after reviewing the preview with covers for all 65 registered guide variants. This approval does not change guide-content review or coverage status.

## Shared language

Clean Eorzean expedition archive: broad flat shadow masses, readable silhouettes, indigo and slate foundations, muted violet, selective amber or brass. Example palette: `#181e32`, `#3c4864`, `#706986`, `#e99960`, `#ffe0a3`. Adapt accents to the encounter rather than reproducing the same palette verbatim. Avoid black speckles, paper grain, stippling, hatching, dirty overlays, excessive particles and tiny texture. Test values and shape separation, not just color. Use original fan illustration; do not copy official UI, logos, screenshots or promotional artwork.

### Guide covers: silhouette poster (B)

The site prefers a cover for the exact variant. A Normal variant with no cover can reuse the Hard artwork for the same duty as decoration; other difficulties do not borrow it. This does not add a guide or imply the same mechanics.

Use the [approved Behemoth style reference](art-references/behemoth-b.webp) as the shared image input for ChatGPT and Antigravity (AGY) where supported. It anchors form and finish, **not** the composition, boss, or party. That reference loses the party at the bottom in a centered mobile crop: do not copy that layout.

1. Identify exact duty, difficulty and encounter in the repository. Choose one verified signature mechanic; read the corresponding guide and moveset. If there is no clear mechanic for a cover, use the recognizable boss or arena instead. The final boss is not mandatory. Do not invent cues or consequences. A pose may be dramatized (crouching under O2's gold orbs is fine), but don't imply that it is a required action.
2. Sketch one readable action first. Choose 2–3 foreground figures only when the scene needs a party; a cover does not need all eight players. Put a race cue and one large job cue on each, using the bank below. Keep the boss, mechanic and responders distinguishable. If a job prop reads like a mechanic marker, pick a different job.
3. Draft wide, then check the artwork in the home dossier and in the direct guide banner at 360–390 px viewport width, plus the direct guide banner on a wide desktop. The home dossier and guide banner crop independently. Check the artwork under the guide's title scrim, not just as a flat centered crop. All critical cues must survive; decorative tips of silhouettes may crop. Avoid forcing art into active combat controls or replacing role tokens or diagrams.

### Home backgrounds: atmospheric and subordinate

Keep the existing Duty Roulette-inspired home intact: the search, category rail, duty list, selected-duty dossier with its own artwork, Favorites and Recent duties stay in place. The Mothercrystal is a noninteractive background layer, not a hero section or a replacement for dossier art. Use the Mothercrystal only behind the empty roulette pane. Keep the search toolbar on an opaque theme surface, flush with the existing bronze top border of the Duty Console frame; keep selected-duty details opaque enough to read. Use F2 facets only on the outer frame for this treatment.

Make one colossal suspended Mothercrystal-inspired gemstone the clear focal subject. Keep its silhouette away from title and search at desktop sizes; on narrow screens, reframe the background toward the crystal rather than shrinking it away. Use layered landscape planes, a soft focal glow and very little texture; the editorial treatment A is a secondary inspiration for atmospheric depth, not a requirement for the guide covers. Keep search, column headings and navigation in quiet low-contrast areas. Put stronger light behind negative space rather than beneath text. Test desktop and mobile crops with the actual UI overlaid. No baked typography or controls.

### Menu and frame treatments: small, reusable SVG/CSS

Use **F2 (faceted aether)**: hairline muted brass with small lilac diamond facets at the corners. Use a few reusable corners and dividers, small visual hierarchy, and muted accent colors. Generate concept art if helpful, but implement approved ornaments as lightweight SVG/CSS with shared tokens. Test at display size, including corners around active and inactive states. Preserve focus indicators, hit areas and contrast; ornaments are decorative and must not look like UI actions. Do not generate a new frame per cover.

## Silhouette bank

Pick a visible contour feature, not fine facial details or clothing texture.

| Race | Distinctive silhouette cue |
| --- | --- |
| Au Ra | Lateral curved horns and reptilian tail; scales optional. |
| Hrothgar | Strong feline muzzle in profile, feline ears and tail. |
| Miqo'te | Short feline ears and curved tail with a human face. |
| Viera | Long hare ears with visible space between them. |
| Lalafell | Short, compact adult proportions; use a taller teammate for scale. |
| Roegadyn | Tall, broad stance, broad shoulders and strong forearm silhouette. |
| Elezen | Long limbs and pointed ears in profile or three-quarter view. |
| Hyur | Human outline; let the job carry the identifying shape. |

| Role | Job cues (choose the most legible, not all props) |
| --- | --- |
| Tank | **Paladin:** one-handed sword and shield. **Warrior:** broad two-handed axe. **Dark Knight:** oversized greatsword, no shield. **Gunbreaker:** gunblade in profile with visible cartridge mechanism. |
| Healer | **White Mage:** long curved-head staff and light robe. **Scholar:** open book and optional small fairy. **Astrologian:** ringed star globe away from body. **Sage:** four separated floating nouliths. |
| Melee | **Dragoon:** long spear, optional draconic armor contour. **Monk:** gauntlets and martial stance. **Ninja:** two short daggers away from torso. **Samurai:** curved blade and visible scabbard. **Reaper:** large crescent scythe. **Viper:** two noticeably long blades or double-bladed assembly. |
| Physical ranged | **Bard:** distinctive bow, optional harp shape. **Machinist:** magitek firearm in profile. **Dancer:** two round chakrams separated from body. |
| Magical ranged | **Black Mage:** wide pointed hat and staff. **Summoner:** grimoire, optional small Egi. **Red Mage:** slim rapier and offhand floating focus; plumed hat optional. **Pictomancer:** oversized brush and palette. |

Examples to remix: Hrothgar Gunbreaker; Au Ra Reaper; Roegadyn Warrior; Elezen Astrologian; Miqo'te Dancer; Lalafell Pictomancer; Hyur Red Mage; Viera Sage. These are **not** fixed pairings. Do not repeat a race/job pair from the previous four approved covers unless deliberately depicting an explicitly recurring party. Check the batch's preceding entries as you go. If no art log exists yet, record choices in the current batch notes. Keep extremely similar silhouettes out of the same group; standard raid covers do not default to limited jobs. For contextual cues consult the official [job guide](https://na.finalfantasyxiv.com/jobguide/battle/) and [race reference](https://na.finalfantasyxiv.com/a_realm_reborn/world/races) if needed, not for routine selections.

## Batch integration

Assign distinct guide variants in equal batches: three to ChatGPT and three to
AGY/Gemini per round. Record assignments before generating; do not send the same
cover to both unless a comparison is requested. Borrow the reference's style,
not its arena, composition, boss or recurring characters. Check every crop before
integrating; hold failed drafts rather than quietly moving their slots to the
other generator. Integrate accepted lots in `design/art-direction-guide`, not
`main`. Hold production publication until the entire artwork rollout is ready
and the maintainer authorizes the combined merge.

## Reusable prompt and handoff

Give each generator the same fields and reference image. Text-only fallback: name the B treatment and use the concrete style block; don't claim visual parity without testing.

```text
FF14 Pocket Guides | [asset type: cover / home / ornament concept]
Exact duty and difficulty (cover only): [ID / difficulty / encounter]
Focal subject and observed action: [single mechanic and correct response, or subject]
Cast in silhouette: [race + contour cue + job + iconic prop + purposeful pose]
Composition: [subject hierarchy, crop-safe region, quiet zones under UI]
Style anchor: [attach B for covers; use selected home/frame study only when approved]
Broad clean shadow masses, crisp silhouettes, intentional negative space, selective
warm accents, original fan illustration. No grit, black flecks, stippling, grain,
grunge, hatching, random sparks, text, logos or UI baked into the artwork.
```

Record for review: asset type, duty/difficulty and mechanic source (if relevant), generator, prompt version, attached references, cast, draft/accepted state, and tested crops. Preview with the UI at desktop and phone sizes. Verify that the scene reads at a glance, shadows stay clean, race/job cues don't rely on zoom, mechanic response is truthful and text remains readable. Keep rejected drafts out of runtime assets. Art approval is separate from guide content approval and deployment authorization.
