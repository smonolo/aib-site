# OpenAIB site

Home of **OpenAIB**, the brand behind AIB Camera and AIB SITAC: [aib.smnl.dev](https://aib.smnl.dev).

| Path       | Product                                                                                           |
| ---------- | ------------------------------------------------------------------------------------------------- |
| `/`        | Hub                                                                                               |
| `/camera`  | [AIB Camera](https://aib.smnl.dev/camera)                                                         |
| `/sitac`   | [AIB SITAC](https://aib.smnl.dev/sitac) · app at [sitac.aib.smnl.dev](https://sitac.aib.smnl.dev) |
| `/brand`   | Brand specifications                                                                              |
| `/cookies` | Site privacy and cookies                                                                          |

Italian is the primary language; the English version of each page is under `/en`.

Independent, unofficial tools. Not affiliated with Protezione Civile, Vigili del Fuoco, or other institutions.

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS v4 · shadcn/base-ui · Prettier

## Commands

```bash
npm ci
npm run dev
npm run build
npm run format
npm run check      # format, lint, typecheck
npm run brand:terrain
npm run brand:kit
npm run brand:icons
npm run brand:share-cards
npm run brand:press-kit
npm run docs:camera-guide
npm run docs:camera-changelog
```

Camera guide/changelog markdown lives in `content/camera/`. Regenerated HTML bodies go to `content/camera/bodies/`; PDFs to `public/docs/`.

## Design

Brand and design system: [DESIGN.md](./DESIGN.md).

## License

The code is public for transparency, not for reuse. All rights reserved: see [LICENSE](./LICENSE). To report a problem, see [CONTRIBUTING.md](./CONTRIBUTING.md) and [SECURITY.md](./SECURITY.md).
