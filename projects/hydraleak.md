A **Rust** CLI to find sensitive data leaked in the **hydration payloads** of server-rendered web apps: password hashes, tokens, CPFs, other users' emails and admin flags that reach the HTML without ever showing on screen.{{^release}} *Early stage, no release yet.*{{/release}}{{#release}} Current version: **{{release}}**.{{/release}}

- Planned coverage: Inertia, Livewire, Next.js (Pages and App Router), Nuxt, SvelteKit, Angular SSR and SolidStart, with Remix, Astro, Leptos and React on Rails under study
- Rules on key names and values (bcrypt hashes, JWTs, valid CPFs, emails) in a YAML file you can extend, with text or JSONL output
- Requests only the URLs it is given: no crawling, no path guessing

`Rust` `Inertia.js` `Livewire` `Next.js` `Nuxt` `SvelteKit` `Angular`
