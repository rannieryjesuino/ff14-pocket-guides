# Roadmap and MVP acceptance

## Phase 0 — Discovery (completed)

24 product discovery questions settled product direction, UX, catalog/navigation, guide workflow, infrastructure, scope and licensing. The discovery documentation is the output. Three independent MVP v1 implementations have since been reviewed; see [retrospective](mvp-v1-retrospective.md). The main branch remains the shared specification baseline.

## Phase 1 — Representative MVP

Build and iterate on a small but varied set before scaling. Approved validation duties:

| Duty | Validation purpose |
| --- | --- |
| The Aurum Vale | Dungeon and simple mechanics |
| Dun Scaith | Alliance raid, multiple bosses and group responsibilities |
| Asphodelos: The First Circle | Normal raid and its Savage variant |
| The Dancing Plague | Trial and its Extreme variant |
| The Weapon's Refrain (Ultimate) | Complex multi-phase mechanics and strategies |

Validate representative normal and advanced versions; ensure the model and UI can represent the intended complete guide experience, while allowing clearly marked partial guide publication. Verify game facts during content research. The list is for validation, not a claim that the maintainer has unlocked every duty.

Suggested execution order (not separately approved): establish minimal static app and data contracts; prototype representative Summary/diagram; validate navigation, responsive behavior and local preferences; exercise advanced content/variants and refine model; manually review and approve content; configure deployment and confirm acceptance.

### MVP v2 refinement

Iterate independently on the existing experimental implementations using the approved shared requirements from the v1 retrospective. Prioritize visual coverage of every documented mechanic, consistent role tokens and highlighting, contextual role tips, thematic discovery screens, and efficient combat card/header layouts. Preserve each implementation's creative freedom. No expansion of the approved duty scope, stack change or production deployment is implied by this refinement. Treat limitations of the first MVP as observations, not definitive judgments of model capability.

### Acceptance criteria

- Find a duty quickly via search or roulette navigation; show general catalog, relevant filters, unlock status and availability accurately.
- Navigate bosses rapidly; one boss by default, full-duty overview available.
- Essential responses understandable at a glance without expansion or waiting for motion.
- Summary prioritizes risk; Detailed supports learning the encounter with verified phases/sequence and expandable details. Variant and strategy choices apply correctly.
- Role emphasis preserves access to all roles' critical information, highlights selected role tokens in diagrams without removing others, and surfaces concise contextual tips where applicable.
- Every documented mechanic has a meaningful functional visual. Use consistent schematic role tokens (blue shields T, green circles H, red diamonds D) and simple reusable primitives; no bespoke boss artwork is required for diagrams.
- Themed artwork and content-type icons support discovery; combat headers and adaptive-height cards prioritize useful space. Avoid unnecessary scrolling without imposing arbitrary limits or sacrificing legibility.
- Comfortable/Compact and dark/light/system work on desktop, phone and narrow side window.
- Dynamic diagrams loop by default, pause on inspection and can resume/restart/step; static diagrams remain appropriate for simple mechanics.
- Local preferences, favorites, history, last boss and individual/bulk unlock choices persist correctly.
- Most new encounters can be authored declaratively without bespoke programming; a representative complex encounter is expressible with compositions/custom escape hatch.
- Smooth practical use during manual checks; no invented performance target.
- Sources and coverage/validation metadata present, human review completed for published guides.
- Basic unit/validation, type, lint and build checks pass. GitHub Actions deploys to public GitHub Pages.
- English UI/content; localization-ready design.

## Phase 2 — Immediate post-validation evolution

Prioritize duties close to the maintainer's actual unlocked content and current game progression. The maintainer will specify which ones; do not infer the list or autonomously generate missing guides. After the foundational UX and data models have been validated and refined, favor more normal-difficulty guides over deep coverage of a small set. Support publication by boss and depth.

### Roulette guide coverage checklist — through Shadowbringers (Lv. 80)

Approved scope: all regular-difficulty duties in the Alliance Raids, Normal Raids and Trials roulettes from A Realm Reborn through Shadowbringers, including patch content. Excludes Coils of Bahamut, Extreme, Unreal, Savage, Ultimate and duties outside these three roulettes. This is a tracking backlog, not authorization to generate guides autonomously.

Status definitions (reuse the existing content model; do not introduce a separate application status):

- **Not implemented** — no registered guide for the eligible roulette variant; a catalog-only entry does not count.
- **Pending review** — a guide is registered (`validation.status: 'pending-review'`) and still awaits maintainer approval.
- **Done** — the guide has explicit maintainer approval (`validation.status: 'approved'`). Partial Summary or Detailed coverage is tracked independently in the guide's `coverage` metadata and does not keep an approved guide in Pending review.

Source of truth: [registered guides](../src/content/index.ts), their validation and encounter coverage metadata, and the [catalog](../src/content/catalog.ts). Update this checklist and the totals when a guide is added, its coverage changes or the maintainer approves it. Do not infer approval from implementation or catalog presence. Follow the mandatory [guide-approval skill](../.agents/skills/guide-approval/SKILL.md): update Pending review during implementation, then synchronize approved guide metadata and Done rows/totals on the PR head before an authorized merge.

Snapshot: 2026-12-06.

| Roulette | Total | Not implemented | Pending review | Done |
| --- | ---: | ---: | ---: | ---: |
| Alliance Raids | 12 | 0 | 0 | 12 |
| Normal Raids | 36 | 0 | 0 | 36 |
| Trials | 36 | 0 | 0 | 36 |
| **Total** | **84** | **0** | **0** | **84** |

#### Alliance Raids (24 players)

| Level | Series | Duty | Status |
| ---: | --- | --- | --- |
| 50 | Crystal Tower | The Labyrinth of the Ancients | Done |
| 50 | Crystal Tower | Syrcus Tower | Done |
| 50 | Crystal Tower | The World of Darkness | Done |
| 60 | Shadow of Mhach | The Void Ark | Done |
| 60 | Shadow of Mhach | The Weeping City of Mhach | Done |
| 60 | Shadow of Mhach | Dun Scaith | Done |
| 70 | Return to Ivalice | The Royal City of Rabanastre | Done |
| 70 | Return to Ivalice | The Ridorana Lighthouse | Done |
| 70 | Return to Ivalice | The Orbonne Monastery | Done |
| 80 | YoRHa: Dark Apocalypse | The Copied Factory | Done |
| 80 | YoRHa: Dark Apocalypse | The Puppets' Bunker | Done |
| 80 | YoRHa: Dark Apocalypse | The Tower at Paradigm's Breach | Done |

Nine Alliance Raid guides are approved. Syrcus Tower has complete Summary and Detailed coverage. The Labyrinth of the Ancients has four encounters with partial Summary and Detailed coverage. The World of Darkness and Dun Scaith have complete Summary and partial Detailed coverage. The Void Ark and The Weeping City of Mhach have complete Summary and partial Detailed coverage for all bosses plus approved partial interludes (Forward Port Ventilator and Headstone). The Royal City of Rabanastre is approved with partial Summary and Detailed coverage for its four bosses. The Ridorana Lighthouse and The Orbonne Monastery are approved. Detailed coverage remains partial for all eight bosses. Summary gaps remain for Yiazmat (Wind Azer Explosion and Face Off) and Ultima (Holy, the Dominions’ Bombardment and Ray of Light, and the exact relationship of Aspersory, Materialize, and Prevailing Current to the moving ewers).

The three YoRHa guides were approved by Ranniery. Coverage is tracked by encounter; documented gaps and diagram limitations remain visible in each guide and moveset.

#### Normal Raids (8 players)

O1 is approved with partial Summary and Detailed coverage. Its later Classical Elements variation and Thunderbolt remain unverified.

O2 and O3 are approved by Astri with partial Summary and Detailed coverage. O2's status effects, late rotation and enrage, and O3's penalty names, unmapped actions and late order remain unverified; neither was verified in-game.

| Level | ID | Duty | Status |
| ---: | --- | --- | --- |
| 60 | A1 | Alexander - The Fist of the Father | Done |
| 60 | A2 | Alexander - The Cuff of the Father | Done |
| 60 | A3 | Alexander - The Arm of the Father | Done |
| 60 | A4 | Alexander - The Burden of the Father | Done |
| 60 | A5 | Alexander - The Fist of the Son | Done |
| 60 | A6 | Alexander - The Cuff of the Son | Done |
| 60 | A7 | Alexander - The Arm of the Son | Done |
| 60 | A8 | Alexander - The Burden of the Son | Done |
| 60 | A9 | Alexander - The Eyes of the Creator | Done |
| 60 | A10 | Alexander - The Breath of the Creator | Done |
| 60 | A11 | Alexander - The Heart of the Creator | Done |
| 60 | A12 | Alexander - The Soul of the Creator | Done |
| 70 | O1 | Deltascape V1.0 | Done |
| 70 | O2 | Deltascape V2.0 | Done |
| 70 | O3 | Deltascape V3.0 | Done |
| 70 | O4 | Deltascape V4.0 | Done |
| 70 | O5 | Sigmascape V1.0 | Done |
| 70 | O6 | Sigmascape V2.0 | Done |
| 70 | O7 | Sigmascape V3.0 | Done |
| 70 | O8 | Sigmascape V4.0 | Done |
| 70 | O9 | Alphascape V1.0 | Done |
| 70 | O10 | Alphascape V2.0 | Done |
| 70 | O11 | Alphascape V3.0 | Done |
| 70 | O12 | Alphascape V4.0 | Done |
| 80 | E1 | Eden's Gate: Resurrection | Done |
| 80 | E2 | Eden's Gate: Descent | Done |
| 80 | E3 | Eden's Gate: Inundation | Done |
| 80 | E4 | Eden's Gate: Sepulture | Done |
| 80 | E5 | Eden's Verse: Fulmination | Done |
| 80 | E6 | Eden's Verse: Furor | Done |
| 80 | E7 | Eden's Verse: Iconoclasm | Done |
| 80 | E8 | Eden's Verse: Refulgence | Done |
| 80 | E9 | Eden's Promise: Umbra | Done |
| 80 | E10 | Eden's Promise: Litany | Done |
| 80 | E11 | Eden's Promise: Anamorphosis | Done |
| 80 | E12 | Eden's Promise: Eternity | Done |

All 12 Alexander normal raid guides (A1–A12 across Gordias, Midas, and The Creator) are approved (**Done**) with complete Summary coverage (A2, A3, A6, A8, and A12 have complete Detailed phase coverage; A1, A4, A5 Ratfinx, A7, A9, A10, and A11 have partial Detailed phase timing). Of the 24 Omega and Eden normal raids in scope, O1–O12 and E1–E12 are Done. E10–E12 were approved by Ranniery with partial Summary and Detailed coverage; the moveset inventories retain uncharted attacks, overlaps, and source gaps. E4–E9 were approved by Ranniery with partial Summary and Detailed coverage; the moveset inventories retain gaps such as Titan’s uncharted patterns, Ramuh’s Ixion lanes, Furor’s later overlaps and late-fight source gaps. O10–O12 and E1–E3 were approved by Ranniery with partial Summary and Detailed coverage; unresolved mechanics and source gaps remain listed in each guide. O4–O9 were approved by Ranniery with partial Summary and Detailed coverage; the individual guides preserve the unresolved sources and late-fight details. The existing Asphodelos guide is Lv. 90 and is outside this checklist.

#### Trials (8 players)

Membership checked against [Duty Roulette: Trials](https://ffxiv.consolegameswiki.com/wiki/Duty_Roulette#Duty_Roulette:_Trials) on 2026-11-30. Include the regular roulette versions, even when named (Hard). Exclude the original four-player Ifrit/Titan/Garuda trials (Leveling), The Porta Decumana (Main Scenario), Urth's Fount (Mentor only), removed duties and Extreme/Unreal variants.

##### A Realm Reborn (13)

| Level | Duty | Boss | Status |
| ---: | --- | --- | --- |
| 50 | The Bowl of Embers (Hard) | Ifrit | Done |
| 50 | The Howling Eye (Hard) | Garuda | Done |
| 50 | The Navel (Hard) | Titan | Done |
| 50 | Thornmarch (Hard) | Good King Moggle Mog XII | Done |
| 50 | A Relic Reborn: The Chimera | Dhorme Chimera | Done |
| 50 | A Relic Reborn: The Hydra | Hydra | Done |
| 50 | The Whorleater (Hard) | Leviathan | Done |
| 50 | Battle on the Big Bridge | Gilgamesh | Done |
| 50 | The Striking Tree (Hard) | Ramuh | Done |
| 50 | The Akh Afah Amphitheatre (Hard) | Shiva | Done |
| 50 | The Dragon's Neck | Ultros & Typhon | Done |
| 50 | The Chrysalis | Nabriales | Done |
| 50 | Battle in the Big Keep | Gilgamesh & Enkidu | Done |

All 13 A Realm Reborn Trial guides are approved. The Striking Tree (Hard) and The Dragon's Neck have complete Summary and partial Detailed coverage. The other six guides added in this batch have partial Summary and Detailed coverage, with the outstanding actions recorded in their moveset inventories.

##### Heavensward (7)

| Level | Duty | Boss | Status |
| ---: | --- | --- | --- |
| 53 | Thok ast Thok (Hard) | Ravana | Done |
| 57 | The Limitless Blue (Hard) | Bismarck | Done |
| 60 | The Singularity Reactor | King Thordan | Done |
| 60 | Containment Bay S1T7 | Sephirot | Done |
| 60 | The Final Steps of Faith | Nidhogg | Done |
| 60 | Containment Bay P1T6 | Sophia | Done |
| 60 | Containment Bay Z1T9 | Zurvan | Done |

All seven Heavensward roulette guides are approved following delegated review by ValerIA. Summary and Detailed coverage are partial, with remaining actions recorded in the moveset inventories.

##### Stormblood (9)

| Level | Duty | Boss | Status |
| ---: | --- | --- | --- |
| 63 | The Pool of Tribute | Susano | Done |
| 67 | Emanation | Lakshmi | Done |
| 70 | The Royal Menagerie | Shinryu | Done |
| 70 | The Jade Stoa | Byakko | Done |
| 70 | Castrum Fluminis | Tsukuyomi | Done |
| 70 | The Great Hunt | Rathalos | Done |
| 70 | Hells' Kier | Suzaku | Done |
| 70 | The Wreath of Snakes | Seiryu | Done |
| 70 | Kugane Ohashi | Yojimbo | Done |

The Pool of Tribute (Normal) is approved following delegated review by ValerIA. Summary and Detailed coverage remain partial; the unresolved actions and timing are recorded in the moveset inventory.

Emanation (Normal) is approved following delegated review by ValerIA. Summary and Detailed coverage remain partial; the five unresolved actions are recorded in the moveset inventory.

The Royal Menagerie (Normal) is approved following delegated review by ValerIA. Summary and Detailed coverage remain partial; late attack attribution, the green marker, and data-only actions remain gaps in the moveset inventory.

The Jade Stoa (Normal) is approved following ValerIA's independent moveset audit and delegated guide review. Summary and Detailed coverage are partial; Steel Claw, Aramitama Souls, and Answer on High remain recorded gaps in the moveset inventory.

The Wreath of Snakes (Normal) is approved following ValerIA's independent moveset audit and delegated guide review. Summary and Detailed coverage remain partial; Dragon’s Wake, Stoneskin, Blazing Aramitama, and Great Typhoon remain recorded gaps.

Hells' Kier (Normal) is approved following ValerIA's independent moveset audit and delegated guide review. Summary and Detailed coverage remain partial; uncertain timings, names and status effects remain recorded in the moveset inventory.

Castrum Fluminis (Normal) is approved following ValerIA's independent moveset audit and delegated guide review. Summary and Detailed coverage remain partial; unconfirmed details are recorded in the moveset inventory.

The Great Hunt (Normal) is approved following ValerIA's independent moveset audit and delegated guide review. Summary and Detailed coverage remain partial; unconfirmed details are recorded in the moveset inventory.

Kugane Ohashi (Normal) is approved following ValerIA's independent moveset audit and delegated guide review. Summary and Detailed coverage remain partial; unconfirmed details are recorded in the moveset inventory.

##### Shadowbringers (7)

| Level | Duty | Boss | Status |
| ---: | --- | --- | --- |
| 73 | The Dancing Plague | Titania | Done |
| 79 | The Crown of the Immaculate | Innocence | Done |
| 80 | The Dying Gasp | Hades | Done |
| 80 | Cinder Drift | Ruby Weapon | Done |
| 80 | The Seat of Sacrifice | Warrior of Light | Done |
| 80 | Castrum Marinum | Emerald Weapon | Done |
| 80 | The Cloud Deck | Diamond Weapon | Done |

The Crown of the Immaculate (Normal) is approved following independent delegated review. Summary and Detailed coverage stay partial; unconfirmed late cast mappings are recorded in the moveset inventory.

The Dying Gasp (Normal) is approved following independent delegated review. Summary and Detailed coverage remain partial, with exact timings and unidentified add casts recorded as gaps.

Cinder Drift (Normal) is approved following independent delegated review. Summary and Detailed coverage stay partial; uncertain cast mappings remain recorded in the moveset inventory.

Castrum Marinum (Normal) is approved following independent delegated review. Summary and Detailed coverage remain partial; exact phase timing and uncertain effect mappings are tracked in the moveset inventory.

The Cloud Deck (Normal) is approved following independent delegated review. Summary and Detailed coverage remain partial; precise pad lockout timing and late attack variants are recorded as gaps.

The Seat of Sacrifice (Normal) is approved following independent delegated review. Summary and Detailed coverage remain partial, with phase transitions and some action mappings still open in the moveset inventory.

The Bowl of Embers (Hard), The Howling Eye (Hard), and Thornmarch (Hard) are approved with complete Summary and Detailed coverage. The Navel (Hard), A Relic Reborn: The Chimera, and The Dancing Plague (Normal) are approved with complete Summary and partial Detailed coverage. Titania's Extreme variant is outside this checklist.

## Phase 3 — Breadth

Expand normal-difficulty dungeons, trials, normal raids and alliance raids, particularly Duty Roulette coverage. Maintain catalog separately from guide availability. Add PT-BR soon after MVP as the first additional language; exact sequencing is to be decided.

## Phase 4 — Depth

Expand Detailed guides and Extreme, Savage and Ultimate coverage, including additional verified strategies. Continue improving the shared diagram library without compromising default Summary UX.

## Deferred/non-goals

No server/backend/database/login, synchronization, autonomous guide generation, heavy automated test suite or active community-engagement platform for MVP. External contributions are welcome with maintainer review. Roadmap changes require maintainer direction; no implied automatic content generation.
