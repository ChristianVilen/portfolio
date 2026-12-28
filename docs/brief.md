# Site brief

This is the source for the text and the facts on the site. Do not add a claim about Christian or a project that is not here or in the project's own repository.

## Goal

Show the real products Christian builds across macOS, iOS, watchOS, and the web, without pitch slogans or gimmicks.

- Language: English, first person, plain words, sentence case.
- Address: `christian.getmysli.app`, on GitHub Pages.
- The call to action is "Get in touch", and nothing more.
- Name Reaktor. Describe client work without client names.

## Pages

- **Home:** intro, Mysli, Swolemate, Motori and Rekku side by side, about, contact. Mysli leads on the first screen, and Mysli and Swolemate get the most space.
- **One case page for each project:** the problem, what I built, and the result. Do not add a section about a hard decision or problem. Christian does not like it.

## Design

Christian chose a blend of ideas 3 and 7 from `prototypes/ideas/index.html` on 2026-12-28.

- **Ground:** low-glare darkroom graphite (`#0a0b0e`) across the home page and all four case pages, so the dark native apps (Mysli, Swolemate, Rekku) sit naturally without looking like black boxes pasted on white.
- **Opening:** plain role headline ("Full-stack developer at Reaktor.") and two short factual sentences, placing Mysli immediately visible in the first viewport.
- **Surfaces:** each product sits in a stage suited to its material.
  - **Mysli:** dark anodized aluminum stage with a native dark-mode macOS screenshot (`mysli-meetings.png` on home, `mysli-home.png` on its case page) and the dictation pill.
  - **Swolemate:** pure OLED black stage (`#040506`) with non-interactive real Watch and iPhone captures inside machined dark titanium hardware frames (`DeviceWatch.astro` and `DevicePhone.astro`), plus a silent looping watchOS demo recording (`public/media/swolemate-watch.mp4`) with static poster fallback for reduced motion, laid out so a real wrist photograph can replace the watch frame later.
  - **Motori:** darkroom card framing the sunlit Finnish forest road photograph (`motorcycle-forest-road-1600w.webp`), paired with `motori-listings.png` on the case page.
  - **Rekku:** deep terminal slate stage framing the real iPhone command approval screen (`rekku-approval.png`).
- **Motion:** subtle CSS motion on Mysli's dictation pill, cross-document View Transitions into case pages, one-shot glass sheen and depth on home card hover, and a silent watchOS demo loop on Swolemate that loads and plays only when reduced motion is off and autoplay succeeds.
- **Type:** Familjen Grotesk for headings and body, system monospace for small platform metadata.

## About text

I'm a full-stack developer at Reaktor, where I work on in-flight connectivity for one of the world's leading airlines. I build new features from the ground up, improve old code along the way, and talk with teammates and stakeholders early.

AI is a big part of how I work. I build agentic workflows, internal tools, and validation loops, and I help teams use them day to day.

## Contact

- Email: `christian@getmysli.app`
- LinkedIn: <https://www.linkedin.com/in/christianvilen>
- Photo: `src/assets/christian-vilen.webp`, in the about section. Christian sent it on 2026-12-26.

## Projects

### Mysli

- A macOS menu bar app for AI meeting notes and hold-to-talk dictation, with a launcher, screenshots, clipboard history, window tiling, and Keep Awake. Swift.
- It records and transcribes calls on the Mac. The AI tool that the user chose writes the summary, with context from the user's own notes. Nothing is saved to those notes until the user approves it.
- "Mysli" is Finnish for muesli: many small things in one bowl.
- Free and open source, macOS 26 or later. Do not write "signed and notarized" on the site. Christian finds it unnecessary.
- Always name the other tools too, not only meetings and dictation.
- Links: <https://getmysli.app> and <https://github.com/ChristianVilen/mysli>

### Swolemate

- A gym tracker for Apple Watch and iPhone. Swift, HealthKit.
- You log each set on the watch, so the phone can stay in the bag. A rest timer starts between sets.
- Training data goes to the user's own iCloud Drive. Claude can suggest changes to the program from there. The app shows each change, and nothing changes until the user taps Apply.
- Personal project. The code is not public yet, so there is no code link and no download. Do not say when it will be public.
- Use only screenshots from the app's demo mode. Never use real training or health data.

### Motori

- A marketplace for motorcycles, riding gear, and parts in Finland, in Finnish and English.
- React 19, TanStack Start, Postgres, on a Hetzner server.
- Online and open source. Do not claim users, sales, or listings.
- Links: <https://motori.fi> and <https://github.com/ChristianVilen/motori>

### Rekku

- An iPhone and iPad app that follows the coding agents that run on your Mac. You see which agent needs you, read its chat, and approve a command with a tap. A push arrives when an agent needs you.
- Swift app, Go server, private connection through Tailscale. There is no Rekku cloud service.
- An unofficial companion to Chasm. Early software, open source.
- Link: <https://github.com/ChristianVilen/rekku>
