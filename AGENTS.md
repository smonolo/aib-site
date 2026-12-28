<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md: OpenAIB site

Marketing site for OpenAIB, the brand behind AIB Camera and AIB SITAC, at **openaib.io**. Product apps live in sibling repos (`../aib-camera`, `../aib-sitac`).

## Product constraints

- **Names.** The brand is **OpenAIB**; the products are **AIB Camera** and **AIB SITAC**, part of OpenAIB. “AIB” alone means only antincendio boschivo. The domain is openaib.io; aib.smnl.dev is the old address and only redirects. The contact email and developer site stay on smnl.dev.
- **Public audience.** Never imply membership, affiliation, or restricted access.
- **Test status.** AIB Camera is public on iOS and coming soon on Android (in testing there); AIB SITAC is a test version. Keep the notices described in [DESIGN.md](./DESIGN.md).
- **Unofficial.** No Protezione Civile / VVF / Regione logos or endorsement language.
- **Design system.** Follow [DESIGN.md](./DESIGN.md) for type, colour, imagery and signature components. Match AIB Camera + AIB SITAC web tokens (`aib-*` colors, radii `12`/`16`, primary = dark/light fill not brand-red CTAs; brand `#AF2525` is identity/destructive only).
- **Wider layout** than the old narrow column: shell `max-w-5xl`; hairline feature lists on product homes.
- **i18n.** Italian is the primary language and has no prefix (`/camera`); English lives under `/en` (`/en/camera`). The URL alone decides the language. Every page needs a route in both `app/(it)` and `app/(en)/en`, sharing its component from `components/pages/`; build internal links with `aibLocaleHref`. `proxy.ts` redirects old `?lang=` links. Copy: `lib/ui-copy.ts` (chrome/hub), `lib/camera/copy.ts`, `lib/sitac/copy.ts`.
- **Consent.** Google Analytics loads only after the visitor accepts in the cookie banner (`lib/consent.ts`). If the site stores or sends anything new, update `lib/cookies-copy.ts`.
- **License.** Source-available, all rights reserved: see [LICENSE](./LICENSE). Never call the project open source, and do not change the license or its notices unless the owner asks.

## Stack rules

- Next.js App Router under `app/`. Shared UI in `components/`; copy and helpers in `lib/`.
- shadcn primitives in `components/ui/*` restyled to AIB tokens.
- Marketing copy for Camera: `lib/camera/copy.ts` + `content/camera/` (+ bodies). SITAC: `lib/sitac/copy.ts`.
- Page metadata goes through `pageMetadata` in `lib/metadata.ts`; share images live in `public/og/`.
- Canonical host: `https://openaib.io` (`lib/site.ts`). Old `smnl.dev/aib-*` paths redirect from the personal site.

## Commands

```bash
npm ci
npm run dev
npm run build
npm run check
npm run format
npm run brand:terrain
npm run brand:kit
npm run brand:icons
npm run brand:share-cards
npm run brand:press-kit
npm run docs:camera-guide
npm run docs:camera-changelog
```

## Accessibility and mobile

- Target WCAG 2.2 AA. One `main` with `id="contenuto-principale"`, the skip link first, labelled `nav` elements and sections.
- Icon-only controls need an accessible name from the copy files. Mark the current page with `aria-current="page"`.
- Use the helpers in `lib/focus.ts` for focus rings and 44px touch targets. Add `motion-reduce:` to transitions.
- Design for phones first: respect safe areas, stack buttons full width, and check that nothing scrolls sideways at 320px.

## Working rules

- **No code comments** (`//`, `/* */`, JSDoc, `#`, JSX), TODOs, or banners. Use clear names instead. Leave existing comments alone unless you are rewriting that code.
- **Format** with Prettier. Run `npm run check` (format, lint, typecheck) before finishing.
- **Keep it clean.** No dead code, duplicated helpers, speculative options, or needless dependencies. Do not refactor unrelated modules.
- **Git.** Do not commit or push unless the owner asks. Use one-line, lowercase Conventional Commits. Never commit secrets.
- **Source of truth.** Marketing pages live here, not in `aib-camera`, `aib-sitac`, or `mono-lo-repo/apps/site`.
