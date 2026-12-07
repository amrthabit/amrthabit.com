# Project Structure

This is a personal website built with SvelteKit, laid out like an encyclopedia article.

## Root Files
- `deploy.sh` - Deploys the site: build, S3 sync (immutable cache headers for hashed assets), extensionless `/ar` copy, CloudFront invalidation. Uses the scoped `amrthabit-deploy` AWS profile.
- `package.json` - Project dependencies and scripts (note: `overrides` pins `cookie` to a patched version)
- `svelte.config.js` - SvelteKit configuration (adapter-static; every route is prerendered)
- `vite.config.ts` - Vite bundler configuration
- `tsconfig.json` - TypeScript configuration
- `.gitignore` - Files to be ignored by git

## Directories

### /src
The main source code directory.

#### /src/app.html
The main HTML template for the entire application. Contains:
- Viewport and theme-color meta tags
- An inline script that applies saved appearance settings (theme, text size, width, from the `appearance` localStorage key) before first paint
- Head/body placeholders for SvelteKit

Fonts are served from `static/fonts`: Archivo, and IBM Plex Sans Arabic for Arabic letters.

#### /src/hooks.server.js
Rewrites `<html lang="en">` to `<html lang="ar" dir="rtl">` for the `/ar` route. Runs at prerender time, so the built Arabic HTML is a proper RTL Arabic document.

#### /src/app.d.ts
TypeScript declarations for the project.

#### /src/routes
SvelteKit uses file-based routing.

- `/src/routes/+layout.js` - Exports `prerender = true` (the whole site is static)
- `/src/routes/+layout.svelte` - The main layout that wraps all pages
- `/src/routes/+page.svelte` - The main page of the site (English Wikipedia-style article)
- `/src/routes/ar/+page.svelte` - Arabic version of the article (RTL, linked via the language bar)
- `/src/routes/styles.scss` - Global styles: reset, theme tokens, and the shared article skin

#### /src/lib
Custom components and utilities, imported via `$lib`.

- `/src/lib/components/Appearance.svelte` - the Appearance panel beside the language link (text size, color, width); persists to localStorage and syncs the theme-color meta
- `/src/lib/feel.js` - how the page feels: a short vibration on controls, and the card pop (a mouse resting on a card fades it out, grows it, fades in the fuller version, dims the page and holds scrolling still). Motion styles are in `styles.scss`; the springy curve comes from version 7 of the site
- `/src/lib/stacks.js` - the Stack column of the opened Projects card, a hand-kept snapshot
- `/src/lib/history.js` - the list behind the Previous versions card

Anything with the class `more` is hidden on the page and shown only in an opened card.

### /static
Static assets, copied into the build output as-is.

- `/static/history/NN/` - built snapshots of earlier versions. `deploy.sh` also uploads each `index.html` under its folder address
- `/static/LICENSE.txt` - the content licence (no AI training)
- `/static/design/proposals.html` - 20 landing page mockups, served at `/design/proposals.html`

## Styling Approach
- Theme tokens as CSS custom properties in `styles.scss`; light is the default, `data-theme="dark"` or `"system"` (set by the Appearance panel) changes it
- The article skin is written with CSS logical properties so the same rules render LTR on `/` and mirrored RTL on `/ar`
- No borders or rules: flat fills on rounded cards; the side cards unfloat below 720px

## Build Output
When built (`npm run build`), every route is prerendered into the `/build` directory as plain static files, ready for any web server.
