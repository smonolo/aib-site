# OpenAIB design system

The idea is **one piece of ground, and the instruments that measure it**. AIB Camera records a point on the ground and AIB SITAC draws the whole situation, so every graphic is either the terrain or a tool for reading it: compass, clinometer, bearing, scale bar, survey point. If a decoration could appear on any other product’s site, leave it out.

This file describes the marketing site. AIB Camera and AIB SITAC share the neutral palette, radii and Geist; the rest reaches them only when it is deliberately ported.

## Brand kit

The public summary of these rules is the `/brand` page (`components/pages/brand.tsx`, copy in `lib/brand/copy.ts`, colour values in `lib/brand/palette.ts`). When a rule here changes, update it there too, in both languages.

| Piece       | Source                         | Rule                                                                                        |
| ----------- | ------------------------------ | ------------------------------------------------------------------------------------------- |
| Mark        | `lib/brand/mark.ts`            | A summit and its survey point. Never outlined                                               |
| Terrain     | `scripts/generate-terrain.mjs` | One sheet of ground for everything. Show different parts of it; never draw a second terrain |
| Profile     | `lib/brand/profile.ts`         | A section cut through that same terrain. It closes every page, above the footer             |
| Relief      | `public/brand/relief.svg`      | That same terrain raised and seen at an angle, always on the dark canvas                    |
| Instruments | `lib/brand/drawings.ts`        | Plain path data, shared by the site, the share cards and the exported files                 |

- `npm run brand:terrain` rebuilds the terrain, the relief and the profile, `npm run brand:kit` exports every piece as SVG (light and dark) to `brand/`, `npm run brand:icons` rebuilds the app icons and favicons, and `npm run brand:share-cards` rebuilds `public/og/`. `npm run brand:press-kit` then packs the logos, marks, share cards and the texts in `content/press/` into the ZIP offered on `/brand`. Run the last four, in this order, after changing the mark or a drawing. AIB Camera and AIB SITAC copy their app icons, splash and favicons from `brand/icons/`. Never edit the output by hand. The icons, share cards and press kit need a browser: set `PUPPETEER_EXECUTABLE_PATH` if puppeteer cannot find one.
- Terrain lines are thin, with every fourth line thicker, as on a printed map. They are always neutral, except on the sample incident map.
- Instruments use only the tones in `drawings.ts`: ink, faint, paper, solid and red, with a 1.5px line and one dash pattern. A new drawing must be a real instrument or survey sign that explains the feature next to it: no people, documents, devices or clouds.
- Each drawing has exactly one red accent, on the thing being measured or read.

## Logo

- `AibMark` (`components/brand/aib-mark.tsx`) is the trig point sign with its base left open, so it also reads as an A. It inherits `currentColor`.
- Always one colour: black on light surfaces, white on photos, dark surfaces and red. The point is never red.
- The summit never changes; only the point does: a dot for the brand, a lens ring for Camera, a diamond for SITAC.
- `AibLogo` adds the wordmark: “Open” regular, “AIB” bold. Below `sm` the header shows the mark alone.
- `lib/brand/wordmark.ts` holds the wordmark as outlines, for files that cannot load Geist.
- `ProductTitle` opens each product page: the product’s own mark, then “Camera” or “SITAC”. Screen readers still hear the full name.

## Type

| Role     | Style                    | Use                                                |
| -------- | ------------------------ | -------------------------------------------------- |
| Headings | Geist 700, tight spacing | Page, section and document headings                |
| Text     | Geist 400–600            | Body, controls, item titles                        |
| Data     | Geist Mono 500           | Measured values only: times, coordinates, readings |

Headings are sentence case. Class strings live in `lib/styles.ts`. The stamp drawn on photos stays in Geist SemiBold because that is what the app prints.

## Colour

- **Neutrals** (`aib-canvas`, `aib-surface`, `aib-fg`, `aib-muted`, …) carry the interface. Primary buttons are the dark/light fill.
- **Brand red** `#AF2525` is the third colour, after the neutrals and the content itself. It marks the point being measured or read: a target, a needle, the position on the ruler, the crosses on the sheet frame. It is also used for destructive actions. Never for text, buttons, backgrounds, large areas or calls to action.
- **Tactical colours** (`lib/sitac/symbols.ts`) match the SITAC symbol catalogue. Each one means its symbol; do not use them as decoration.
- **Terrain colours** (`aib-land`, `aib-wood`, `aib-contour`) belong to maps only.

## Shape and layout

- Radii: 12px for controls, 16px for media and panels.
- Shell: `shellClass`, `max-w-5xl`. Pages scroll normally; no nested scroll panels.
- Header: the logo already says AIB, so its links are just “Camera” and “SITAC”. Every control that opens a menu has a chevron. Languages are written out, never shown as flags. Links that leave the site carry an outgoing arrow.
- Header and product tabs are solid. The header is transparent only over the hub hero, before scrolling.
- Both header bars are `fixed`, never `sticky`: a sticky bar moves with the macOS overscroll bounce and opens a gap under the header.
- The hub hero and the footer are dark in both themes. The footer closes every page.
- Camera and SITAC get equal weight wherever they appear together, Camera first.
- Sections have 72px of vertical padding on phones and 112px from `sm`. On the hub and product homes they alternate between `aib-canvas` and `aib-surface`; use `sectionClass` and `raisedSectionClass`. Documents stay on one tone.
- Lists of facts use hairline rows, not cards. Symbols use connected hairline cells (`cellGridClass`, `cellClass`) that meet the sheet frame. Features and principles use `plateGridClass` and `plateCellClass`: connected from `md`, separate boxes below it. Never put a line between a drawing and its own text, or it is unclear which text the drawing belongs to. Panels are for things you look at or operate.
- From `xl`, maps and photos may break out of the column (`wideMediaClass`), and one photo or map per page may run edge to edge. Text and captions stay in the column.

## Signature pieces

| Component       | Shows                                                                                         |
| --------------- | --------------------------------------------------------------------------------------------- |
| `StampedPhoto`  | A photo with the app's real stamp format                                                      |
| `Relief`        | The same terrain seen at an angle, for the dark hub hero. Its summit is anchored to the phone |
| `Viewfinder`    | AIB Camera on an iPhone, with four working tabs: camera, map, photos, settings                |
| `AimDemo`       | The aimed-target estimate, set by dragging the pin or with two sliders                        |
| `IncidentMap`   | A sample incident, replayed with the timeline; its marks can be selected                      |
| `ScenarioMap`   | A second, still sample incident with the app’s text labels, arrows and shapes                 |
| `SymbolDialog`  | What a SITAC symbol means, how it is drawn, and a close-up on the sample map                  |
| `TacticalBadge` | A SITAC symbol                                                                                |
| `Contours`      | Terrain lines, generated by `npm run brand:terrain`                                           |
| `SheetFrame`    | Dashed sheet edges with red crosses, well outside the text column                             |
| `Ruler`         | The graduated edge under the header; the red mark is the reading position                     |
| `CompassTape`   | A heading scale centred on the sample stamp’s 312°                                            |
| `CompassRose`   | A compass dial behind the phone                                                               |
| `SurveyPlate`   | An instrument over its own part of the terrain                                                |
| `Ridge`         | The terrain profile above the footer, with a survey point on the summit                       |
| `StampReader`   | The stamp explained; pointing at a row highlights its line on the photo                       |

`Relief`, `Contours`, `SheetFrame`, `Ruler`, `CompassTape`, `CompassRose`, `SurveyPlate` and `Ridge` are decoration: hide them from assistive technology and keep them behind the content. Only faint terrain may pass behind text, headings and the footer included, at about half the strength used elsewhere; stronger lines fade out before they reach it. The other pieces are content and need accessible names and keyboard access.

## Imagery

- Share cards show the terrain and one instrument, not photos.
- Photos only appear as something the camera shot, stamped or inside the phone, or once per page as context. The hub hero uses the terrain relief, never a photo.
- Show the product or what it produces. Use real photos of real fires, never AI-generated ones, with no identifiable people.
- Photos live in `public/photos` and `lib/photos.ts`, with author, source and licence. Only use photos whose licence allows it, and show `PhotoCredit` near each one.
- Marks on sample maps are drawn as the app draws them: straight segments between tapped points, a solid arrowhead, the badge in the middle. The app has no freehand tool, so never imitate one.
- Sample data on stamps and maps carries the visible note from `uiCopy().demo.note`.
- Never show institutional logos, uniforms or vehicles in a way that suggests endorsement.

## Motion and interaction

Interactions explain the product: each one lets people try or read something real from the apps, and stays simple. Check behaviour and wording against `../aib-camera` and `../aib-sitac` before adding one.

Motion only follows a user's action, scrolling and pointing included. Every transition has a `motion-reduce` fallback.

- The ruler mark and the compasses follow the scroll position through `useScrollMotion`. Do not use CSS scroll timelines: some mobile browsers lack them, and the instruments stand still.
- `Arrival` plays once, when a piece below the first screen is scrolled into view: a drawing is plotted and its red mark settles, the stamp prints line by line, the ridge gets its survey point. Without JavaScript or with reduced motion everything is already in place. Never use it on text people need to read.
- Buttons give slightly when pressed. The arrow on outgoing and download links moves the way it points.
- The incident replay is a page control, outside the map panel, because the app has no play button. It starts only on request and can be paused.
- Demo controls behave like the app: same timing, colours and labels. Keep the screen's inactive parts out of the accessibility tree.
- The phone is drawn in iPhone points: `PhoneFrame` sets `--pt` and rescales `--spacing`, so inside it `size-10` is 40pt. The screen is 402 × 874pt with a thin black bezel; do not add grey rings around it. The tab bar is the floating iOS capsule, icons only, like the app's native tabs.
- Language and theme in the phone's settings change the site itself.

## Accessibility

- Target WCAG 2.2 AA. Font sizes are in `rem` so they follow the reader's browser setting.
- Focus is a solid 2px ring in the foreground colour (white over photos), from `lib/focus.ts`. Never lower its opacity.
- Touch targets are at least 44px. Compact link rows are only for a mouse (`pointer-fine`). Accessible names start with the visible text.
- Wide tables go in `TableRegion`. Stepper buttons use `aria-disabled` at the ends so keyboard focus is not lost.
- Text over photos gets its contrast from a smooth dark gradient on the photo. Never use a text shadow outside the app's own photo stamp.
- Below 480px of height (the `short` variant: landscape phones, strong zoom) the sub-bar scrolls away and dialogs use a shallower map.
- High-contrast mode drops shadows and backgrounds, so focus and selected states also get an outline there (`app/globals.css`).
- Anything a pointer can do on a map also works from a labelled button or slider outside the map.
- Theme-dependent images switch in CSS (`dark:`), so they are right before JavaScript loads.

## Writing

- Headings are specific to the section (“Dallo scatto al registro”), never generic (“Cosa fa”). Italian is written first, then English.
- Say what a feature does for the person in the field, in one or two short sentences. Product homes list at most six features.
- Leave implementation terms (protocols, storage, file tags) to the guide and privacy pages.
- AIB Camera is public on the App Store for iPhone and coming soon to Android. Never say it is available on Android or link Google Play until it is published there. Its product page and guide say it does not replace calling 112.
- AIB SITAC is a test version. Its hub section, product page, guide and terms say it is not for managing real emergencies, and its buttons say "Prova l’app".

## Tried and rejected

These were built, then dropped. Do not propose them again without a new reason.

- **Dot grids** beside the content: too close to the text and not specific to AIB.
- **Mixed illustrations** of people, files or devices: they made the site a collection instead of a brand.
- **Grey ring around the phone** and a flat row of tab icons: neither looks like a current iPhone.
- **Repeating “AIB”** in the header links, bare two-letter language labels on wide screens, and menus without a chevron.
- **A fire photo as the hub hero:** it did not match the brand and competed with the photo inside the phone.
- **The smoke photo redrawn as contour lines:** nobody could tell what it was. Contour lines are for ground; a real fire needs a real photo. A drawing must be understood without its caption.
