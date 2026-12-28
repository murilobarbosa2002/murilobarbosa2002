A **Rust** CLI to find sensitive data leaked in the **hydration payloads** of server-rendered web apps: password hashes, tokens, CPFs, other users' emails and admin flags that reach the HTML without ever showing on screen.{{^release}} *In development, no release yet.*{{/release}}{{#release}} Current version: **{{release}}**.{{/release}}

- **Works today:** reads saved **Inertia** pages (`--html`), walks every nested key and flags sensitive data by key name, showing the severity and the key path (`props.user.password`), never the value
- **Next:** Livewire, Next.js (Pages Router) and Nuxt for v0.1, then SvelteKit, Angular SSR, SolidStart and more; rules on values (bcrypt hashes, JWTs, valid CPFs, emails); JSONL output and a `wlbr` format that feeds routes and field names, never values, into [wordlists-pt-br](https://github.com/murilobarbosa2002/wordlists-pt-br)
- Offline today; the planned URL mode requests only the URLs it is given: no crawling, no path guessing

`Rust` `Inertia.js` `Livewire` `Next.js` `Nuxt` `SvelteKit` `Angular`
