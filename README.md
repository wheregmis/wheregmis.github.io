# Sabin Regmi — Portfolio

React, built with Vite. Requires Node.js 22.12+.

```sh
npm ci
npm run dev
npm test
npm run build
```

## Where things live

- `src/data.js`: profile links, featured projects, the open-source list, private work themes, work history and toolkit.
- `src/App.jsx`: page sections. `src/SpringDemo.jsx` is the small spring playground shown beside Dioxus Motion.
- `src/style.css`: all styles. Light and dark themes share one set of tokens; the toggle persists the choice.
- `src/blog-data.js` and `src/content/blog/`: articles, rendered at `#/blog/<slug>` so direct links and refresh work on GitHub Pages.
- `src/github-stats.json`: snapshot of public GitHub and crates.io numbers shown on the page.

## GitHub stats

`npm run stats` rewrites `src/github-stats.json` from the public GitHub API and crates.io. It counts only public, non-fork repositories, and keeps the existing snapshot if either API fails. The deploy workflow runs it before each build and once a week, so the published numbers stay current without a commit.

## Private work

Private projects are described by theme only in `privateThemes` (`src/data.js`). Do not add private repository names, links or details there; `tests/data.test.mjs` checks the shape.

## Deployment

GitHub Actions builds on pushes to `master` and publishes `dist` to `gh-pages/docs`. The repository's Pages source must be `gh-pages` and `/docs`.

## Tests

`npm test` covers content, the stats summary, navigation, theme and blog rendering. Two optional browser suites need Playwright and Chromium; start `npm run preview` or `npm run dev` first and set `PORTFOLIO_URL` if the port differs:

```sh
node tests/browser-smoke.cjs       # layout, projects, spring playground, theme, article
node tests/navigation-browser.cjs  # deep links, Back/Forward, article contents
```

Screenshots are written to `SCREENSHOT_DIR` or the OS temporary directory.

The previous Dioxus portfolio is preserved in `backup/portfolio-before-react-2026-09-10/`; its SHA-256 manifest is checked by `npm test` and it is not part of the production build.
