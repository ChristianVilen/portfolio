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

- `src/content/projects/`: one Markdown file for each project. The schema is in `src/content.config.ts`. A new project also needs an entry in the map in `ProjectOpening.astro`, and the build fails without it. `titleLine` has the measured width of the title, so measure it again when the title changes.
- `src/pages/`: the home page, the case page template (`projects/[slug].astro`) and the 404 page.
- `src/components/`: one component for each section or drawn object. A sentence line (`NeedLine.astro`) fits its width through `em`, so measure `em` again when its words change.
- `src/scripts/`: plain TypeScript for the demo devices and the aurora. All text and links must work without it.
- `src/components/Devices.astro`: the watch and the iPhone of the first screen, and their opening move, which is CSS. `devices.ts` starts them with one `Workout` (`workout.ts`), which has the state and all the rules. `watch.ts` and `phone.ts` only draw it and send presses to it.
- `src/scripts/workout-program.ts`: the data and text formats of the demo. The two components use it too, so that the first screens are complete in the HTML.
- `src/components/Watch.astro` and `WorkoutPhone.astro`: follow the real screens of the Swolemate apps (`SwolemateWatch/Features/Workout/` and `Swolemate/Features/LiveWorkout/` in its repository). `stick-figure.ts` has a copy of the poses. Do not invent a layout or data.
- `src/assets/`: the app screenshots are from the real apps with invented data. Never use real training data or real listings.
  - Swolemate: the simulator, with the launch argument `-demo`. For the rest screen, add `-demo-live-workout rest`.
  - Rekku: the simulator, with `-demo -demoOpen a-fix-login`.
  - Motori: the local app in English at 402 px wide, with a separate database. Scroll past the number of listings, because the site must not claim one. The top 62 px are empty, for the status bar.
- `src/components/AuroraToggle.astro`: the pause button of the aurora. Each page with an aurora needs it. On case pages, `hasAurora` in `ProjectOpening.astro` adds both.
- `public/share.png`: the link preview image. Its source is `docs/share-image/index.html`, with the render command. Render it again when the first screen changes.
- `src/styles/projects.css`: the colours of each project. `src/styles/global.css`: shared colours, sizes and type.
- `src/data/site.ts`: the contact addresses, and the measured width of the email address.
- `prototypes/`: old HTML design prototypes. `d-mix` in its night version is the one the user chose. They are not part of the build.
- `.github/workflows/deploy.yml`: deploy to GitHub Pages, started by hand.

## Publishing

A push does not publish the site. Run the workflow: `gh workflow run deploy.yml --repo ChristianVilen/portfolio`.

The address is set in two places outside this repository. GitHub ignores a `CNAME` file when a workflow deploys the site.

- GitHub, Settings, Pages: the custom domain `christian.getmysli.app`. Without it, the links and styles break, because the build has no `base`.
- Cloudflare: a CNAME record from `christian` to `christianvilen.github.io`, set to "DNS only".

If GitHub does not make a certificate, remove the custom domain and set it again.

## Rules

- The site has no tests. The user decided this.
- Publishing needs the user's approval. This includes a push, a deploy run, and changes to GitHub or DNS.
