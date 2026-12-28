# Portfolio

Christian's portfolio site, at `christian.getmysli.app`. Astro and Tailwind, on GitHub Pages.

`docs/brief.md` is the source for the text and the facts on the site. Do not add a claim that is not there or in the project's own repository.

## Commands

- `pnpm install`
- `pnpm run dev`: local server
- `pnpm run build`: build to `dist/`
- `pnpm run preview`: serve the build
- `pnpm run check`: Biome lint and format check, then the type check. `astro check` needs TypeScript 6, not 7.
- `pnpm run format:fix`: fix what Biome can fix

## Layout

- `src/content/projects/`: one Markdown file for each project. The schema is in `src/content.config.ts`. A new project also needs a stage entry in `ProjectOpening.astro`, and the build fails without it.
- `src/pages/`: the home page (`index.astro`), the case page template (`projects/[slug].astro`), and the 404 page.
- `src/components/`: one component per section or device frame. All content and links work without JavaScript; `DeviceWatch.astro` uses a small progressive-enhancement script to load and play the silent Watch video only when reduced motion is off and autoplay succeeds.
  - `DevicePhone.astro`, `DeviceWatch.astro`, and `MacWindow.astro`: machined dark hardware and macOS window frames around real app captures, with one-shot desktop hover glass sheen and View Transition names where geometry matches. `DeviceWatch.astro` supports a silent looping MP4 (`public/media/swolemate-watch.mp4`) over its static poster.
  - `ProjectCard.astro`: shared card shell used by `Motori.astro` and `Rekku.astro`.
  - `DictationPill.astro`: CSS representation of Mysli's dictation waveform pill with gentle breathing bars and rotating rim (paused under reduced motion), paired with the native Mysli macOS screenshot.
  - `Swolemate.astro`: pure OLED black stage with a two-device rig structured so a real Apple Watch wrist photograph can drop into the watch slot later without changing the layout.
- `src/assets/`: real app screenshots with invented sample data only. Never use real training data, client names, or real listings.
  - Mysli: native macOS dark-mode captures from `scripts/snapshots.sh meeting-viewer` (`library-dark.png` -> `mysli-meetings.png`) and `scripts/snapshots.sh workspace` (`workspace-home-dark.png` -> `mysli-home.png`). Check captures for any private vault names before adding.
  - Swolemate: watchOS simulator with `-demo -demoWorkout` (`swolemate-watch-set.png`), and iOS simulator with `-demo` and `-demo-live-workout rest` (`swolemate-phone-rest.png`, `swolemate-claude-update.png`).
  - Rekku: simulator with `-demo -demoOpen a-fix-login` (`rekku-approval.png`).
  - Motori: local app in English at 402 px wide with a separate database (`motori-listings.png`), scrolled past the listing count.
- `public/share.png`: the link preview image. Its source is `docs/share-image/index.html`, with the render command. Render it again when the first screen changes.
- `src/styles/global.css`: darkroom graphite ground, surface tokens, and shared utilities. `src/styles/projects.css`: subtle per-project accent colours.
- `src/data/site.ts`: contact email and LinkedIn URL.
- `prototypes/`: archived design prototypes. Not part of the build.
- `.github/workflows/deploy.yml`: deploys to GitHub Pages on push to `main`, or manually via `workflow_dispatch`.

## Publishing

Pushes and merges to `main` deploy automatically to GitHub Pages. To trigger a deploy manually, run `gh workflow run deploy.yml --repo ChristianVilen/portfolio`.

The address is set in two places outside this repository. GitHub ignores a `CNAME` file when a workflow deploys the site.

- GitHub, Settings, Pages: the custom domain `christian.getmysli.app`. Without it, the links and styles break, because the build has no `base`.
- Cloudflare: a CNAME record from `christian` to `christianvilen.github.io`, set to "DNS only".

If GitHub does not make a certificate, remove the custom domain and set it again.

## Rules

- The site has no tests. The user decided this.
- Publishing needs the user's approval. This includes a push, a deploy run, and changes to GitHub or DNS.
