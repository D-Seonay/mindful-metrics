# Mindful Metrics

Eight quick browser tests for your reflexes, typing speed, aim, memory and color vision. Each run ends with a grade and a challenge link you can send to a friend.

## Features

- **Eight tests**: reaction time, typing speed, aim trainer, color memory, time perception, peripheral vision, circle memory and color sensitivity.
- **Shareable results**: every result gets a grade (S to D), and a link such as `/r/reflexes/212` with its own preview image. Opening the link shows the score to beat and starts the same test in challenge mode.
- **Brain score**: the best result of each test is converted to 0–100 points and averaged into one score, shown with a radar chart on the profile page. Once five tests are done, the profile can be shared as a link (`/p/<code>`) with its own preview image.
- **Daily challenge**: one test per day, the same for everyone, rotating through seven of the tests. Finishing it advances the streak; opening the app does not. The targets, texts and delays inside the test are still random for each player.
- **A page per test that explains itself**: each test page has its own title, description and structured data, plus how it works, the grade scale and what influences the score.
- **English and French**: the interface follows the browser language and can be switched from the header.
- **Local profile**: history, streak and activity heatmap are stored in the browser (localStorage). There are no accounts and no backend. History can be exported as JSON.
- **Installable**: ships a web app manifest and a service worker.

The "better than about X %" line shown for reaction time and typing is an estimate from a normal distribution built on commonly cited averages (see `src/lib/tests.ts`). It is not measured from this app's players.

## Getting started

Requires [Node.js](https://nodejs.org/) 20 or newer.

```sh
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm test` | Run the unit tests (Vitest) |
| `npm run typecheck` | Type-check with TypeScript |
| `npm run lint` | Lint with ESLint |

Set `NEXT_PUBLIC_SITE_URL` when the site is served from a domain other than `https://mindful-metrics.vercel.app`; it is used for canonical URLs, the sitemap and share images.

## Project layout

- `src/app` — routes (one folder per test, `/profile`, and `/r/[test]/[score]` for challenge links).
- `src/views` — the test screens.
- `src/lib/tests.ts` — the registry of tests: names, grade thresholds and score formatting.
- `src/lib/profile.ts` — points per test, brain score and the share code of a profile.
- `src/lib/daily.ts` — test of the day and streak rules.
- `src/lib/testContent.ts` — search titles and the explanatory text of each test, in both languages.
- `src/lib/testStyle.ts` — signal colour and icon of each test.
- `src/lib/i18n.tsx` — locale provider and the `useT` hook. Each screen keeps its own `{ en, fr }` dictionary.
- `src/components/ResultShare.tsx` — grade, share buttons and challenge banner.

## Design

The look borrows from sports timing: navy ink, chalk text and stopwatch yellow, with a condensed signage face (Big Shoulders) for scores and headings and Hanken Grotesk for text. Colours are tokens in `src/app/globals.css`; each test also has its own signal colour. The landing page opens on a playable start-light reaction test.

Pages are server-rendered in English and switch to French in the browser, so search engines index the English text only.

## Tech stack

[Next.js](https://nextjs.org/) (App Router), [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Tailwind CSS](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/), [Serwist](https://serwist.pages.dev/) and [Vitest](https://vitest.dev/).
