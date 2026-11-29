# FF14 Pocket Guides

An unofficial, visual, quick-reference companion for Final Fantasy XIV duties. Designed to be useful before a fight and while playing, on a phone or in a narrow window beside the game.

## Product vision

Find a duty quickly, identify the current boss or mechanic, and understand what to do at a glance. Prioritize actions that prevent deaths, massive damage and wipes. Expand details when learning a fight; never sacrifice readability for completeness.

- Summary-first guides, with optional detailed chronological walkthroughs.
- Animated, interactive arena diagrams and concise explanations; static diagrams for simple mechanics.
- Duty Roulette navigation alongside a general catalog, search, filters and personal unlock tracking.
- One boss at a time by default, with a full-duty overview available.
- Role-aware guidance, encounter difficulty and strategy selection.
- Mobile-first, responsive, compact-friendly, dark by default.
- Public, static site on GitHub Pages; no login, backend or database. Preferences stay in the browser.

## Project status

The representative MVP V2 is available for local review on `implementation/codex`. Discovery decisions remain in the documentation below. Guide content on this branch is draft material pending maintainer approval.

## Run locally

Use Node.js 22.13 or later and the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Vite. Use the catalog to browse all seven duty variants, or search for an official name, boss, mechanic or common shorthand such as `P1S` or `UWU`. Use the preferences menu to change the theme, density and autoplay. Favorites, unlocks, recent guides and preferences live in this browser.

Every documented mechanic has an arena diagram or a compact visual sequence. The role controls highlight the corresponding tokens and contextual tips. Use step controls on animated mechanics and example controls when a cast has alternate tells. On narrow screens, boss navigation, difficulty and mechanic search share the sticky toolbar.

For production and code checks, run:

```sh
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm preview
```

`pnpm validate:content` runs just the catalog and content checks. The branch CI runs the checks and build. The static output in `dist/` uses relative assets and hash routes for GitHub Pages project URLs. Publication follows maintainer review.

## Guide coverage in the MVP

| Duty | Summary | Detailed |
| --- | --- | --- |
| The Aurum Vale | Complete | Partial |
| Dun Scaith | Partial | Partial, unavailable for Proto Ultima |
| Asphodelos: The First Circle | Complete | Partial |
| Asphodelos: The First Circle (Savage) | Partial | Partial |
| The Dancing Plague | Partial | Partial |
| The Dancing Plague (Extreme) | Partial | Partial |
| The Weapon's Refrain (Ultimate) | Partial | Partial, unavailable for Ultima Weapon |

Coverage describes the scope of the draft. Every guide is pending maintainer review. Encounter pages list the source references and patch metadata. The High-level Dungeons roulette has no entries in the representative catalog.

The roulette labels follow the [Lodestone Game Manual](https://na.finalfantasyxiv.com/game_manual/pp/). Duty memberships were cross-checked against the [Duty Roulette tables](https://ffxiv.consolegameswiki.com/wiki/Duty_Roulette).

### Art provenance

The environment art in `public/art/` was made with the built-in ImageGen tool. The prompts depict a floating citadel, a sulfur cavern, a haunted castle, an obsidian coliseum, a fae garden, and an ember-lit battlefield. These are original environmental illustrations. The SVG diagrams are original, source-checked schematics written for the guide.

## Documentation

- [Product specification](docs/product-spec.md)
- [UX guidelines](docs/ux-guidelines.md)
- [Architecture](docs/architecture.md)
- [Content production and validation](docs/content-guidelines.md)
- [Roadmap and MVP acceptance](docs/roadmap.md)
- [MVP V1 retrospective](docs/mvp-v1-retrospective.md)
- [Agent instructions](AGENTS.md)

## Contributions

Issues and pull requests are welcome. All contributions, including AI-assisted guides, require maintainer approval before publication. No autonomous guide generation or publishing.

## Language and license

The initial site will be in English; Brazilian Portuguese is the first planned additional language. The code is licensed under [MIT](LICENSE). Final Fantasy XIV and its associated trademarks and third-party materials belong to their respective rights holders. The MIT license does not grant rights over those materials. This is an independent fan project, not affiliated with or endorsed by Square Enix.
