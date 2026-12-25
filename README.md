# Victor Lis Bronzo · Portfolio

My portfolio is a 3D museum you walk through in the browser. Ten rooms tell my story as a back-end developer, and many have something to try: open a smart locker, attack an MQTT broker, toss a bottle cap.

**[Visit the museum](https://victorlisbronzo.vercel.app)** · **[Read the text version](https://victorlisbronzo.vercel.app/recruiter)** · **[Download my CV](https://victorlisbronzo.vercel.app/cv.pdf)** · [Em português](https://victorlisbronzo.vercel.app/pt)

[![The museum reception: career steps and main tools on the wall](docs/images/reception.png)](https://victorlisbronzo.vercel.app)

| Smart lockers, from my work at StarSeg | Projects on the wall |
| --- | --- |
| ![A face reader next to a wall of lockers, with one door open and a parcel inside](docs/images/starseg.png) | ![Six framed projects on a wall](docs/images/projects.png) |
| **Eco-Play, my capstone project** | **Text version, for a quick read** |
| ![A bottle cap toss game with a target and a scoreboard](docs/images/eco-play.png) | ![A plain page with photo, name, summary and career](docs/images/recruiter-view.png) |

## What is in it

- **Two ways to read it.** The museum, or a plain page with the same story that is quick to scan and easy for résumé (ATS) software to read.
- **English and Portuguese**, each with its own address.
- **Works without 3D.** If the browser has no WebGL, the full story appears as text. If the visitor prefers reduced motion, the camera doesn't travel between rooms.
- **Ready for search engines.** Static pages, sitemap and structured data.

## Built with

Next.js 16, React 19, TypeScript, Three.js, Tailwind CSS 4, Vitest and Biome. GitHub Actions runs lint, tests and build on every pull request, and the site is hosted on Vercel.

## How the code is organized

| Folder | What it holds |
| --- | --- |
| `src/content` | The museum's text, projects and events. No 3D or interface code |
| `src/features/museum` | The museum: rules, 3D objects, engine and React interface |
| `src/features/recruiter` | The text version |
| `src/features/site` | Page titles, structured data and the text search engines read |
| `src/core` | Detailed data for the text version |
| `src/shared` | Languages, components and utilities |
| `src/app` | Routes |

Two choices worth a look:

- **Content is separate from code.** I can change a project or a story by editing one file, and `pnpm check:content` tells me what is wrong and where.
- **The museum is split into layers.** The tour's rules know nothing about 3D or React, and [a test](src/features/museum/architecture.test.ts) fails if a layer imports one it shouldn't.

More detail, in Portuguese: [architecture](docs/architecture.md), [decisions](docs/decisions.md) and [how to edit the content](src/content/README.md).

## Run it locally

You need Node.js 22 and pnpm 11.

```bash
pnpm install
pnpm dev      # http://localhost:3000
```

No configuration is needed. The two optional variables are explained in [`.env.example`](.env.example).

| Command | What it does |
| --- | --- |
| `pnpm test` | Runs the tests |
| `pnpm check:content` | Checks the files in `src/content` |
| `pnpm lint` | Checks code style |
| `pnpm build && pnpm start` | Builds and serves the production version |

## Contact

[LinkedIn](https://www.linkedin.com/in/victor-lis-bronzo/) · [GitHub](https://github.com/victor-lis-bronzo) · [dev.to](https://dev.to/victorlisbronzo)

The block textures and items belong to Mojang. This project is not affiliated with Mojang or Microsoft.
