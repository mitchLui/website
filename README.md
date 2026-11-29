# mitchlui.dev

![deploy-to-production](https://github.com/mitchLui/website/actions/workflows/build-and-deploy.yml/badge.svg)

![website](docs/website.png)

Mitch Lui's personal site and portfolio: [https://mitchlui.dev](https://mitchlui.dev).

## Layout

- `apps/website`: the site, built with React Router and prerendered to static HTML.
- `packages/components`: the design system: tokens, components and their Storybook stories.
- `packages/storybook-config`: Storybook setup shared by both.

## Working on it

```sh
pnpm install
pnpm --filter @mitchlui/website exec playwright install chromium
pnpm dev
```

The build uses Playwright's Chromium to render the share cards and the CV PDF, so install it once before `pnpm build`.

| command | what it does |
| --- | --- |
| `pnpm dev` | runs the site and the components Storybook |
| `pnpm build` | prerenders the site into `apps/website/build/client` |
| `pnpm test` | component stories, then the website's integration suite against the built site |
| `pnpm lint`, `pnpm typecheck`, `pnpm knip` | checks run in CI before every deploy |

## Editing the CV

The CV lives in `apps/website/content/cv.md`. It's plain Markdown:

- Front matter holds the name and contact details.
- `##` headings are sections. `###` headings are organisations, each ending with its line on the route map: `{wise}`, `{education}` or `{early}`.
- Bullets written as `Title | dates` are roles. A plain line starts a labelled group, and the bullets after it are its points.

Run `pnpm --filter @mitchlui/website cv` to rebuild and open the PDF. The build fails if the CV runs past one A4 page or a role's dates disagree with the rest of the site.

## Deploying

Every push to `main` is checked and deployed to Namecheap by GitHub Actions.
