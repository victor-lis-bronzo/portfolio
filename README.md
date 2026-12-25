# Portfolio

| Museum | Recruiter view |
| --- | --- |
| ![A museum room in Minecraft style, with the career steps and tools on the wall](docs/museum.png) | ![A plain page with name, summary and skills](docs/recruiter-view.png) |

My personal portfolio. The home page is a first-person 3D museum: ten rooms tell my story, with an object to try or a wall of frames in each one. The recruiter view is a simple page, easy to scan and good for search engines and résumé (ATS) software. Both are in English and Portuguese.

**[Open the live site](https://victorlisbronzo.vercel.app)**

## Running it

You need Node.js 20.9 or newer and pnpm 11.18.0.

```bash
pnpm install
pnpm dev      # http://localhost:3000
```

It runs without any configuration. To change the settings, copy `.env.example` to `.env.local`:

| Variable | Use |
| --- | --- |
| `GOOGLE_SITE_VERIFICATION` | Optional: the Google Search Console code that proves the site is yours |
| `NEXT_PUBLIC_SITE_URL` | Public address of the site, for the sitemap and metadata. Set it before building for production; the default is `http://localhost:3000` |

Other commands:

```bash
pnpm build && pnpm start   # production build
pnpm test                  # tests (Vitest)
pnpm check:content         # checks what you edited in src/content
pnpm lint                  # Biome
pnpm format                # Biome, fixing the format
```

## How it is organized

A single Next.js application (App Router).

- `src/content/`: everything I edit in the museum: projects, posts, events, career, room stories and achievements. No 3D or interface code. The guide is in [`src/content/README.md`](src/content/README.md), in Portuguese.
- `src/features/museum/`: the museum, in layers: rules, theme, 3D objects, engine (Three.js) and React shell. A test enforces which layer may import which.
- `src/features/recruiter/` and `src/core/`: the recruiter page and its data.
- `src/features/site/`: titles, structured data and the content search engines read.
- `src/shared/`: interface components, languages and utilities.
- `src/app/`: the routes. Each page has one address per language: `/` and `/pt`, `/recruiter` and `/pt/recruiter`.

The reasons behind the design are in [`docs/architecture.md`](docs/architecture.md) and [`docs/decisions.md`](docs/decisions.md), in Portuguese.
