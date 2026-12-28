# Contributor guide

## Project overview

Planet Ghibli is a small TypeScript web app that displays Studio Ghibli films
and related people, locations, and vehicles. The browser client fetches data
from the Studio Ghibli API and is bundled with webpack. Express serves the
development build with webpack middleware and hot module replacement.

## Repository layout

- `src/index.ts` - home page entry point and MVC implementation.
- `src/film.ts` - film details page entry point and MVC implementation.
- `src/css/` - page and shared stylesheets.
- `src/templates/` - HTML templates used by `HtmlWebpackPlugin`.
- `webpack.config.ts` - development and production webpack configuration.
- `server.ts` - local Express development server on port `3000`.
- `global.d.ts` and `declarations.d.ts` - shared TypeScript declarations.
- `docs/` - API flow and wireframe documentation.
- `dist/` - generated webpack output; do not edit by hand.
- `research/` - local research material; it is ignored by git.

## Development

Use Node.js and npm. From the repository root:

```bash
npm install
npm run type-check
npm run build
npm run dev
```

`npm run dev` starts the development server at
`http://localhost:3000`. The home page is `/` and the film page is `/film`.
The development server watches `src` TypeScript and stylesheet changes and
serves webpack output from memory.

## Validation

Before submitting a change:

1. Run `npm run type-check`.
2. Run `npm run build`.
3. Manually check the affected page in the development server when the change
   affects rendering, navigation, API handling, or CSS.

There is currently no automated test suite. `npm test` is intentionally not a
passing validation command until tests are added.

## Implementation conventions

- Keep the existing MVC separation in `src/index.ts` and `src/film.ts`:
  models own data, views own DOM rendering, and controllers coordinate API
  calls and events.
- Keep shared API and application types in the existing declaration files
  rather than duplicating interfaces in page modules.
- Use strict TypeScript types and preserve the existing `npm run type-check`
  and webpack build behavior.
- Prefer DOM APIs that create text nodes or set text content for API data.
  Do not inject API responses with `innerHTML`.
- Handle failed API requests explicitly and keep the existing user-facing
  loading and error states.
- Follow the current CSS organization: shared rules in `src/css/style.css`
  and page-specific rules in `src/css/home.css` or `src/css/film.css`.
- Keep generated files and dependency directories out of source changes:
  do not edit `dist/` or `node_modules/` directly.

## Change scope

Make focused changes that preserve the two-page experience and existing
webpack entry points (`main` and `film`). Update templates, styles, types, and
page modules together when a UI change requires it. Avoid adding dependencies
unless the existing tooling cannot support the requirement.
