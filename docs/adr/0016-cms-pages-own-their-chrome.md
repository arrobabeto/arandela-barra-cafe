# ADR-0016: CMS pages own their header and footer

**Status:** Accepted

## Context

The Arandela landing design places the site header _inside_ the hero, transparent over the hero photograph, and ends with a footer carrying three branch addresses, phone numbers, opening hours and social links.

`Base.astro` previously rendered `Navigation` and `Footer` for every route. That conflicts with the design in two ways:

- A header rendered as a sibling above `<slot />` cannot sit over the hero image without absolute positioning that would then overlay unrelated routes.
- Branch addresses, hours and social links are content a client edits. `AGENTS.md` requires such content to live in Orbitype, but layout components receive no CMS data — pages fetch, components render props (ADR-0007).

## Decision

`Base.astro` accepts `chrome?: boolean` (default `true`). `src/pages/[...slug].astro` passes `chrome={false}`.

CMS pages compose their own chrome from sections:

- `SectionHero` renders `SiteHeader` from its `header` prop, overlaid on the hero.
- `SectionFooter` is the last entry in `page.sections`.

Non-CMS routes (`404`, `posts/*`) keep the shared `Navigation` and `Footer`.

Shared chrome across several CMS pages belongs in `templates.sections_before` / `sections_after` (ADR-0013), not back in the layout.

## Consequences

- **Positive:** Header and footer copy is editable in Orbitype without a redeploy.
- **Positive:** The hero overlay matches the design without absolute positioning leaking into other routes.
- **Negative:** A new CMS page that omits `SectionHero` and `SectionFooter` renders with no chrome. `content-manifest.json` guards the home page against this; other pages need their own entries.
- **Negative:** Two footer implementations exist — `SectionFooter` for CMS routes and `Footer.astro` for the rest.
