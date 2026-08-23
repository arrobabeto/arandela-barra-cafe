# First deploy checklist

Ordered steps for the first production deploy on Vercel. Skipping steps causes empty sites, HTTP 500s, or fixes that never reach production.

## 1. Local setup

```bash
corepack enable
pnpm install
pnpm run setup
pnpm run bootstrap   # client clones — do not skip
```

`bootstrap` sets production `PUBLIC_SITE_URL`, default locale, `package.json` name, and `template.lock.json`.

Alternative: `pnpm run setup:client` runs setup then bootstrap.

## 2. One git repository

The Vercel project must import **the same repository** you develop in. If Vercel points at a different repo (or an old fork), production will not pick up your fixes.

Record `canonicalRepository` in `template.lock.json` during bootstrap. Check with:

```bash
pnpm run check:git-remote
```

## 3. CMS before live mode

From an authorized machine (never via HTTP):

1. `pnpm run cms:install` — confirm connector scope first
2. `pnpm run cms:seed` or author content manually
3. Only then set `ORBITYPE_MOCK=false` on Vercel Production

`ORBITYPE_MOCK=false` with an empty CMS yields confusing behaviour or blank pages.

## 4. Vercel Production environment variables

| Variable                   | Required             | Notes                                                   |
| -------------------------- | -------------------- | ------------------------------------------------------- |
| `PUBLIC_SITE_URL`          | yes                  | `https://your-domain` — never `localhost` in Production |
| `PUBLIC_SITE_NAME`         | yes                  | Site title                                              |
| `PUBLIC_SITE_DESCRIPTION`  | yes                  | Meta description default                                |
| `PUBLIC_ORGANIZATION_NAME` | yes                  | Schema.org / footer                                     |
| `ORBITYPE_MOCK`            | yes                  | `false` in Production                                   |
| `ORBITYPE_API_SQL_URL`     | yes                  | Default in `.env.example`                               |
| `ORBITYPE_API_SQL_KEY`     | yes                  | Connector-scoped SQL key                                |
| `RENDER_MODE`              | optional             | `server` (default) or `static`                          |
| `REVALIDATE_SECRET`        | if using workflows   | For `/api/revalidate`                                   |
| `MAIL_*`                   | if contact form live | Wire `EmailProvider` first                              |

Do **not** deploy `ORBITYPE_SQL_API_KEY`, Figma keys, or other authoring-only vars to Vercel.

Vercel runs `check:vercel-env` when `VERCEL=1` and `VERCEL_ENV=production` (add to build command if needed):

```bash
pnpm run check:vercel-env && pnpm run build
```

## 5. Fonts and CSP

Default CSP in `src/middleware.ts` sets `font-src 'self'`. **Google Fonts will not load** without changing CSP or self-hosting.

- Add fonts under `public/fonts/` and `@font-face` in `src/styles/global.css`
- Default template uses system UI until you add project fonts

## 6. Images

After Figma exports to `public/`, compress JPG/WebP and run:

```bash
pnpm run check:assets
```

## 7. Pre-launch verify

```bash
pnpm run verify
```

This includes a Node runtime check for `sanitize-html` (catches `htmlparser2` ESM issues before deploy — see `docs/DEVIATIONS.md` D-28).

## 8. Custom home (non-welcome)

Replacing `SectionWelcome` on home requires updating:

- CMS content (sections JSON)
- `content-manifest.json` (`requiredPages.home.components`)
- E2E welcome tests in `tests/e2e/welcome.spec.ts` if you remove `SectionWelcome`

See also [03-deployment.md](03-deployment.md) and [preview-promote.md](preview-promote.md).
