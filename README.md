# Portfolio

| Immersive mode | Recruiter view |
| --- | --- |
| ![A 3D studio with desks, boards and a 3D printer, and the narrator telling the story below](docs/immersive-mode.png) | ![A plain page with name, summary and skills](docs/recruiter-view.png) |

My personal portfolio, in two versions of the same content. The immersive mode is a 3D studio where a narrator tells my story in chapters. The recruiter view is a simple page, easy to scan and good for search engines and résumé (ATS) software. Both are in English and Portuguese.

There is no public demo at the moment. To see it, run it on your computer.

## Running it

You need Node.js 20.9 or newer and pnpm 11.18.0.

```bash
pnpm install
pnpm dev      # http://localhost:3000
```

It runs without any configuration, except for the chat assistant. To change the settings, copy `.env.example` to `.env.local`:

| Variable | Use |
| --- | --- |
| `GROQ_API_KEY` | Needed only by the chat assistant |
| `GROQ_MODEL` | Optional: another Groq model |
| `NEXT_PUBLIC_SITE_URL` | Public address of the site, for the sitemap and metadata. Set it before building for production; the default is `http://localhost:3000` |

Other commands:

```bash
pnpm build && pnpm start   # production build
pnpm test                  # tests (Vitest)
pnpm lint                  # Biome
pnpm format                # Biome, fixing the format
```

## How it is organized

A single Next.js application (App Router). The content and the rules do not depend on React or on the 3D scene, so both modes read the same data.

- `src/core/`: projects, skills, articles and the story, plus the interfaces and the state (Zustand). No React, Next.js or WebGL.
- `src/features/`: one folder per feature, such as `scene-3d` (React Three Fiber), `recruiter`, `storyteller`, `whiteboard` (drawn with Rough.js), `events` and `whiteboard-assistant` (AI chat).
- `src/shared/`: interface components, hooks and utilities.
- `src/app/`: the routes, `/` and `/recruiter`, and the chat API.

The reasons behind the design are in [`docs/architecture.md`](docs/architecture.md) and [`docs/decisions.md`](docs/decisions.md), in Portuguese.
