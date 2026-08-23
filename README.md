# Arandela Barra de Café

Sitio web de **Arandela Barra de Café**, cafetería de especialidad en San Luis Potosí, SLP.

Construido con [Astro](https://astro.build) y [Orbitype](https://www.orbitype.com) como CMS. Las páginas se componen desde secciones JSON editables en el CMS, con SEO renderizado en servidor y caché en CDN vía Vercel.

---

## Sobre el proyecto

| Campo     | Valor                        |
| --------- | ---------------------------- |
| Nombre    | Arandela Barra de Café       |
| Tipo      | Cafetería de especialidad    |
| Ubicación | San Luis Potosí, SLP, México |
| Idioma    | Español (`es`)               |
| Paquete   | `arandela`                   |

---

## Inicio rápido

```bash
corepack enable
pnpm install
pnpm run setup
pnpm run bootstrap   # si aún no tienes template.lock.json
pnpm dev
```

Abre `http://localhost:4321`. En desarrollo el sitio corre en **modo mock** con contenido de ejemplo hasta conectar el CMS en producción.

Antes del primer deploy en Vercel, revisa [docs/FIRST-DEPLOY.md](docs/FIRST-DEPLOY.md) (env de producción, orden CMS, un solo repo git).

## Requisitos

- Node **24.x** (ver `.nvmrc` / `.node-version` / `engines`)
- pnpm 11, vía `corepack enable`

## Scripts

| Script                  | Propósito                                                 |
| ----------------------- | --------------------------------------------------------- |
| `pnpm dev`              | Servidor de desarrollo en el puerto 4321                  |
| `pnpm run build`        | Build de producción (según `RENDER_MODE`)                 |
| `pnpm run setup`        | Crea `.env` desde `.env.example`, sincroniza tipos, husky |
| `pnpm run setup:client` | `setup` + `bootstrap` interactivo                         |
| `pnpm run bootstrap`    | Checklist de proyecto (dominio, locale, lock)             |
| `pnpm run cms:install`  | Instala el schema del CMS (CLI)                           |
| `pnpm run cms:seed`     | Carga contenido inicial                                   |
| `pnpm run lint`         | ESLint, cero warnings                                     |
| `pnpm run typecheck`    | `astro check`                                             |
| `pnpm run verify`       | Lint, typecheck, e2e y builds (mock)                      |

## Configuración

1. Variables públicas en `.env` — `PUBLIC_SITE_NAME`, `PUBLIC_SITE_DESCRIPTION`, etc.
2. Conectar Orbitype: `ORBITYPE_API_SQL_KEY` y `ORBITYPE_MOCK=false`
3. Instalar schema: `pnpm run cms:install` y `pnpm run cms:seed`
4. Tokens de diseño en `src/styles/global.css`
5. Locale en `src/config/locales.ts` (actualmente `es`)

## Documentación técnica

| Documento                                                      | Contenido                           |
| -------------------------------------------------------------- | ----------------------------------- |
| [docs/00-TEMPLATE-BLUEPRINT.md](docs/00-TEMPLATE-BLUEPRINT.md) | Arquitectura y contrato Orbitype    |
| [docs/01-orbitype-cms.md](docs/01-orbitype-cms.md)             | Guía del CMS                        |
| [docs/03-deployment.md](docs/03-deployment.md)                 | Vercel, modos de render, revalidate |

## Origen

Proyecto basado en [orbitype-astro-template](https://github.com/arrobabeto/orbitype-astro-template).

## Licencia

Propietario — Arandela Barra de Café.
