# Site brief

This is the source for the text and the facts on the site. Do not add a claim about Christian or a project that is not here or in the project's own repository.

## Goal

The site shows what Christian can do. After ten seconds, a visitor must remember: **this person takes products from idea to release, on any platform.** The projects prove it.

- Language: English, first person, plain words, sentence case.
- Address: `christian.getmysli.app`, on GitHub Pages.
- The call to action is "Get in touch", and nothing more.
- Name Reaktor. Describe client work without client names.

## Pages

- **Home:** opening, Mysli, Swolemate, Motori, Rekku, about, contact. Mysli and Swolemate are the two that Christian is most proud of, so they get the most space.
- **One case page for each project:** the problem, what I built, and the result. Do not add a section about a hard decision or problem. Christian does not like it.

## Design

Christian chose prototype D with the night version of Mysli (`prototypes/d-mix/index.html?mysli=night`) on 2026-12-26.

- **Opening:** sky blue, with an Apple Watch that visitors can use. It follows the real screens of the Swolemate Watch app: the set, the rest timer, the effort question, and the value editor. It uses the app's demo program. After a moment, an iPhone moves in beside the watch, once. It shows the real live workout view and stays in step with the watch.
- **Projects:** each one starts with the need that it answers, in very large type. The product touches the sentence and completes it.
  - Mysli: "I can listen, or I can take notes."
  - Swolemate: "My phone should stay in the gym bag."
  - Motori: "The bike, the gear and the parts belong in one place."
  - Rekku: "An agent is waiting, and I'm not at my desk."
- **Mysli:** the sky of the opening turns to night, with an aurora in the colours of the app (`#ff6b8b`, `#ffa45b`, `#7b8cff`, `#5de4c7`). The aurora and the opening with the watch and the phone are the only things on the site that move by themselves.
- **Type:** Familjen Grotesk only. Each line of a sentence fills the full width through its size.

## About text

I'm a full-stack developer at Reaktor, where I work on in-flight connectivity for one of the world's leading airlines. I build new features from the ground up and improve the old code along the way. I talk with teammates and stakeholders early.

AI is a big part of how I work. I build agentic workflows, internal tools and validation loops, and I help teams use them day to day.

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
