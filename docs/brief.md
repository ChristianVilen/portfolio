# Site brief

This is the source for the text and the facts on the site. Do not add a claim about Christian or a project that is not here or in the project's own repository.

## Goal

Show the real products Christian builds across macOS, iOS, watchOS, and the web, without pitch slogans or gimmicks.

- Language: English, first person, plain words, sentence case.
- Address: `christian.getmysli.app`, on GitHub Pages.
- The call to action is "Get in touch", and nothing more.
- Name Reaktor and past employers (SOK, Siili, PHZ Full Stack). Describe airline and retail client work without client names. Public-sector projects (LUDOS for the Finnish National Agency for Education, Natural Resources Institute Finland, and Business Finland's Visit Finland DataHub) and satellite connectivity providers (Starlink, Viasat, SES) can be named.

## Pages

- **Home:** intro, Mysli, Swolemate, Motori and Rekku side by side, about, contact. Mysli leads on the first screen, and Mysli and Swolemate get the most space.
- **One case page for each project:** the problem, what I built, and the result. Do not add a section about a hard decision or problem. Christian does not like it.

## Design

Darkroom surface design chosen on 2026-12-28.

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

### Intro

I'm a full-stack developer at Reaktor in Helsinki, with six years of consulting work across airlines, retail, and the Finnish public sector. I build new products from scratch, improve existing code in small steps, and talk plainly with teammates and stakeholders early.

Outside client work, I design and ship my own software across macOS, iOS, watchOS, and the web.

### What I do

- **Full-stack web development:** I work across the frontend, backend, database, and cloud infrastructure, from early prototypes to production systems. I set up automated end-to-end tests and CI checks so teams catch problems before release. Keywords: TypeScript, React, Node.js, Postgres, AWS, Azure, Cloudflare, Playwright.
- **In-flight connectivity:** I build passenger Wi-Fi portals and wireless in-flight entertainment for major airlines across Starlink, Viasat, and SES satellite networks. The work requires high-availability distributed systems and close coordination with designers, product owners, architects, and airline operations. Keywords: Wi-Fi portals, W-IFE, Starlink, Viasat, SES, Distributed systems.
- **Consulting and ways of working:** I work directly inside client teams instead of behind a ticket queue. As a Certified Scrum Master who also uses Kanban, I help cross-functional teams improve how they plan, split work, and ship in steady steps. In a new domain I ask questions early, mentor teammates, and join workshops and user interviews. Keywords: Kanban, Scrum, Cross-functional teams, Mentoring, Workshops.
- **AI workflows:** AI coding agents are part of my daily work, and I review their output as strictly as my own. I use spec-first planning, parallel agents in git worktrees, project rules and skills, and automated checks as the gate, and I help teams put these workflows into daily use. Keywords: Claude, Spec-first planning, Parallel worktrees, Automated gates.

### Experience

- **Reaktor, Full-stack software engineer (2026 to present):** In-flight Wi-Fi portal and wireless in-flight entertainment for a major airline.
- **SOK (S-Group), Full-stack engineer (2025 to 2026):** Space Apps team, owning three web applications for store spaces, layouts, and logistics across Prisma, S-Market, and Sokos Hotels.
- **Reaktor, Software developer (2023 to 2025):** In-flight Wi-Fi portals for major airlines, a Google Analytics 4 migration for a large European retailer, and [LUDOS](https://github.com/Opetushallitus/ludos), a content management system for the Finnish National Agency for Education built from scratch to pilot.
- **Siili, Software consultant (2021 to 2023):** Full-stack web apps and Azure infrastructure for the Natural Resources Institute Finland, where I also mentored teammates and improved team processes, and admin, curation, and acceptance testing tools for Business Finland's Visit Finland DataHub.
- **PHZ Full Stack, Software consultant (2020 to 2021):** Started as a three-month intern and continued full time on client consulting and internal web projects.

### Certificates and education

- Certified Scrum Master (2023)
- AWS Certified Solutions Architect, Associate (2020)
- Bachelor of Business Administration in Business Information Technology, Laurea University of Applied Sciences (2017 to 2020)

## Contact

- Email: `christian@getmysli.app`
- LinkedIn: <https://www.linkedin.com/in/christianvilen>
- GitHub: <https://github.com/ChristianVilen>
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
