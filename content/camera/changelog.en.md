<!-- Regenerate body HTML: npm run docs:aib-camera-changelog (from apps/site) → assets/changelog.en.body.html -->

# Changelog: AIB Camera

## 1.4.2 (28 December 2026)

- **New address:** the field guide, privacy policy, terms and the OpenAIB link in Settings now open on [openaib.io](https://openaib.io/en). Old links keep working.

## 1.4.1 (25 December 2026)

- **New icon:** AIB Camera is now part of **OpenAIB**, together with AIB SITAC. The app icon and launch screen change; photos, settings and the «AIB Camera» album stay as they were.
- **Settings:** new link to the OpenAIB site.

## 1.4.0 (23 December 2026)

- **First-launch permissions:** prompts are now **sequenced** (Camera → Location → Photos) instead of overlapping, so the system Photos dialog appears reliably without blocking the camera preview.
- **Consistent Photos access:** uses a single read/write permission request aligned with **Settings**, so saving to the «AIB Camera» album, deleting copies, and the status shown in Settings always agree.
- **Non-blocking notice:** if Photos permission is denied, the camera shows a one-time notice per session letting you know the photo is saved in the app only and that enabling Photos in Settings syncs a copy to your phone gallery.
- **Map, Android crash fixed:** the app could close when you opened the Map tab with a position already available, because the stamp was drawn at zero size on the first frame.
- **Another Android crash fixed:** after changing the phone’s text size or language with the app open, opening Aim or Stamp settings could close the app.
- **Complete delete:** deleting a photo in the app also deletes its gallery copy, and the first photo is no longer duplicated. If you decline the phone’s confirmation, the photo stays in both.
- **Offline map:** the map is now built into the app. Your position and pins show without a network, with a notice if the background is missing; if the map can’t start, a **Reload map** button appears.
- **Easier to read:** the map stamp has a light background, credits are always visible, and a button recenters the map after you pan.
- **Position:** the app uses high-accuracy GPS, picks up by itself when you grant permission later, and no longer reuses positions older than 5 minutes.
- **Aimed target:** locking is immediate even offline, **Lock target** explains when GPS or compass is missing, and an invalid drag puts the pin back.
- **Faster shutter:** the photo is taken right away, without waiting for a position. If the camera is busy you get a message with **Try again**; if stamping fails, the app tells you.
- **Gallery and capture log:** safer saving if the app closes suddenly or you shoot in quick succession; on iOS, photos stay visible after an app update.
- **Status bar (iPhone):** the clock and battery stay readable when the app theme differs from the phone’s.
- **Weather credit:** Settings now links to Open-Meteo, which provides the wind data.
- **Battery and memory:** the camera and map are released while you use another tab.

## 1.3.1 (16 December 2026)

- **Navigation bar:** on **iOS**, switches to `NativeTabs` for native Apple **Liquid Glass** with Solar icons (icons only); on **Android**, a standard non-floating docked bottom bar with a pill active indicator and Solar icons; unified spacing between the camera viewfinder, shutter button, and navbar on both platforms.
- **Map:** non-scrolling flex layout so panning the map or dragging the aimed pin never scrolls the page; **OpenTopoMap** tiles always stay in light theme (with matching high-contrast stamp overlay) even when the app is in dark theme.
- **Camera (Android):** disabled `expo-camera`’s native full-screen white shutter flash on capture, keeping only the clean viewfinder shutter feedback.
- **Older & low-power hardware reliability:** safe downscaling of oversized high-resolution photos under GPU texture limits during Skia stamping with a CPU raster fallback; automatic Map WebView recovery when the OS kills the renderer process; automatic cleanup of temporary cache JPEGs after capture; no repeated Photos permission prompts when permanently denied; document-file JSON storage for captures and the audit log (avoiding Android’s 2 MB SQLite row limit); native base64 writes for map snapshots.

## 1.3.0 (9 December 2026)

- **In-app theme:** **Theme** selector in Settings (**System**, **Light**, or **Dark**), stored on device and synced with the OS theme when set to System.
- **Camera / zoom:** compact zoom menu next to the shutter (shows the live factor above 2×); on **Android**, 1× / 2× / 4× chips use `expo-camera`’s linear mapping (`zoom` 0–1 × an assumed ~8× device max) so 2× and 4× no longer look like 1× / ~2×; on **iOS**, mapping aligned to `expo-camera`’s exponential curve and zoom logic extracted into `useCameraZoom`.
- **Map:** **OpenTopoMap** tiles with Retina/HiDPI support (`detectRetina`), safe over-zoom beyond native zoom 17, simplified Leaflet/WebView with a larger keep-buffer, load-after-zoom, retry, and safe offline fallback; fewer GPS injects while panning; button label **Maps** (was “Open in Maps”); map “Save as photo” stamps the save time instead of a stale GPS tick.
- **Tab bar:** frosted glass capsule adapted for both light and dark themes; on Android below API 31, opaque wash only (no unstable native blur).
- **Photos gallery:** within each day, captures sort newest → oldest (latest shot top-left), matching the viewer.
- **Stability / memory:** explicit disposal of native Skia objects after each photo stamp and clean map WebView recovery on low-memory devices.

## 1.2.2 (8 November 2026)

- **Current wind** on the stamp (Camera and Map): speed and direction from Open-Meteo for the effective point (Me or Aimed).
- **Wind** toggle in Stamp settings; local cache; omitted offline; shutter never waits on the network request.
- Altitude on the stamp without the “a.s.l.” / «s.l.m.» suffix (meters only).
- Place on the stamp: wider wrap (typically at most **2 lines**).
- Aim sheet label: **Distance** (no “(m)”; the `m` suffix stays on the field).
- Aimed target: removed the **50 km** distance cap (typed distance and map drag).

## 1.2.1 (7 November 2026)

- **Unified map**: Leaflet + OpenStreetMap HOT on **iOS and Android** (no Apple Maps / Google Maps SDK; no API key). Dark mode no longer uses CARTO (their tiles require a key since 2026).
- Taller map with the same **live stamp** overlay as Camera (replacing the separate info card).
- Map actions: **Copy**, **Open in Maps**, **Save as photo** (map + pins + stamp into the in-app gallery, same path as a camera shot).
- Gallery: **3 columns** in portrait, **5** in landscape.
- **Photos** permission requested early after Camera (like Location), to sync the «AIB Camera» album.
- Light theme: clearer camera chrome and tab selection; zoom chip black (light) / white (dark).
- **Android zoom**: correct mapping to the device max zoom; 1× / 2× / 4× chips and more reliable pinch.
- **Aimed target**: distance presets **1 / 2 / 5 / 10 km**; custom meters field with an **m** suffix; larger pin touch target for dragging.
- **Coordinate format** in stamp settings (N/E, decimal, DMS), alongside date format.

## 1.2.0 (5 November 2026)

- **Map tab**: live map of the effective point (Me or Aimed), with stamp-parity location lines, copy/share, and open in the system Maps app.
- Aimed red pin is **draggable** on the map; on drop, meters and bearing update from live GPS.
- Same **Aim** sheet from Camera and Map.
- **Photo viewer** with swipe between shots and a bottom filmstrip (share/delete the current shot).

## 1.1.0 (3 November 2026)

- **Device rotation** support (portrait and landscape).
- Adaptive letterbox viewfinder: in landscape, controls move to the **side rails**.
- Compass heading on the stamp is **corrected** for screen orientation so it tracks the camera in landscape.
- Fix for the `expo-screen-orientation` dependency in native builds.

## 1.0.2 (3 November 2026)

- Shared floating **glass tab bar** on iOS and Android (`expo-blur`), replacing iOS-only native liquid glass.
- **Solar Linear** icons unified on both platforms.
- Updated Android adaptive icon.

## 1.0.1 (29 October 2026)

- **Aimed target**: distance (presets or custom meters) + GPS + compass to estimate coordinates of what you point at; stamp label “Aimed target (estimated)”.
- **English** UI selectable in Settings (Italian remains the default).
- **Terms of use** published on the site.
- Share **multiple images** from the gallery.
- GPS/compass/place improvements: heading accuracy gate, circular smoothing, stickier place labels.
- PolyForm Noncommercial license, privacy/store URLs, and local build/submit flow.

## 1.0.0 (23 October 2026)

First public release.

- Field camera with letterboxed viewfinder and **live stamp** (date/time Europe/Rome, GPS, altitude, heading, place, custom text).
- Stamp **burned into** the JPEG (Skia) and best-effort EXIF (capture ID, GPS, JSON UserComment).
- **In-app gallery** as source of truth; optional Photos album “AIB Camera”.
- On-device **capture log** (UUID) with CSV export; install ID in Settings.
- Stamp field toggles in Settings; pinch-to-zoom on the viewfinder.
- Offline-first, no account or cloud sync; shutter works without GPS.
- Expo SDK 58, brand icon and splash.
