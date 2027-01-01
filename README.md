<div align="center">
  <img src="./assets/banner.svg" width="100%" alt="Murilo Barbosa — Tech Lead @ mesonpi.br &amp; mesonpi.sec · Full Stack Software Engineer · Offensive Security"/>
</div>

<br/>

<div align="center">
  <a href="https://www.linkedin.com/in/mbarbosa2002/">
    <img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"/>
  </a>
  <a href="https://www.instagram.com/mul1ttle/">
    <img src="https://img.shields.io/badge/@mul1ttle-0F172A?style=for-the-badge&logo=instagram&logoColor=22D3EE" alt="Instagram: @mul1ttle"/>
  </a>
  <a href="mailto:murilo.barbosa2609@gmail.com">
    <img src="https://img.shields.io/badge/murilo.barbosa2609@gmail.com-0F172A?style=for-the-badge&logo=gmail&logoColor=22D3EE" alt="Email: murilo.barbosa2609@gmail.com"/>
  </a>
  <a href="https://wa.me/5514998858818">
    <img src="https://img.shields.io/badge/+55_14_99885--8818-0F172A?style=for-the-badge&logo=whatsapp&logoColor=22D3EE" alt="WhatsApp: +55 14 99885-8818"/>
  </a>
</div>

---

## 👨‍💻 About Me

**Tech Lead at mesonpi.br & mesonpi.sec.** Full stack software engineer since 2020, based in Brazil 🇧🇷 and working remotely.

My strongest skill is **software architecture**: I build codebases with Clean Architecture, SOLID and design patterns so they stay readable, testable and easy to grow. My other focus is **offensive security**: I pentest web apps and APIs, and I bring that attacker mindset into the code I ship.

I don't marry a stack. Every tool has trade-offs, so I pick the one that fits the problem.

---

## ⚡ Impact

- **Turned a stalled fintech project around:** led a full audit (security, architecture, UX, performance, tests, deploy) and refactored the platform to Clean Architecture. Delivery went from stuck between stages to a steady pace
- **Hardened it end to end:** fixed XSS, SQL injection, CSRF, broken access control, session/auth, file upload and Livewire-specific flaws, each one locked in by a regression test
- **Built the quality system from zero:** CI gates that block merges and releases, coverage, static analysis, Commitizen, changelogs, ADRs and full technical docs
- **Component libraries & design systems** in React and Livewire, with documented variants and states
- **Mobile apps shipped** to the App Store and Google Play with React Native, Expo and EAS Build
- **Offensive security since 2020:** pentests for clients, from scoping and recon to exploitation, risk-ranked reports and retests

---

## 🔐 Security

| Area | Tools |
| --- | --- |
| **Web & API testing** | Burp Suite · OWASP ZAP · OWASP Top 10 |
| **Recon & scanning** | Nmap · Nuclei · Nikto · FFUF · Subfinder · OpenVAS · Trivy |
| **Exploitation & post-exploitation** | Metasploit · Hydra · Hashcat · LinPEAS / WinPEAS |
| **Environment** | Kali Linux · Parrot OS |

On the defensive side: secure-by-default code, input validation, access control policies and continuous CVE monitoring.

---

## 🏛️ How I Build

- **Architecture:** Clean Architecture · Clean Code · SOLID · ADRs for every architectural decision
- **Patterns:** Repository · Use Case · Service Layer · DTO · Value Object · Specification · Unit of Work · Strategy · Pipeline · State · Adapter · Policy
- **Testing:** unit, integration, end-to-end and regression, with PHPUnit · Jest · Vitest · Playwright · Cypress · RSpec · pytest
- **Process:** Commitizen · structured changelogs · versioned releases · code review
- **Product:** UX, accessibility (keyboard, contrast, ARIA), responsive layouts and motion

### 🤖 AI-assisted engineering

I treat AI agents as part of the engineering system, not as autocomplete:

- **Context engineering:** `CLAUDE.md` as an index, with conventions loaded on demand
- **Skills & subagents:** reusable workflows and specialized reviewers with restricted tools
- **Hooks & quality gates:** deterministic lint and auto-fix on every edit, plus agent review before delivery

---

## 🚀 Featured Projects

<!-- project:murilobarbosa2002/wordlists-pt-br -->

### [wordlists-pt-br](https://github.com/murilobarbosa2002/wordlists-pt-br)

[![CI](https://github.com/murilobarbosa2002/wordlists-pt-br/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/murilobarbosa2002/wordlists-pt-br/actions/workflows/ci.yml) [![Release](https://img.shields.io/github/v/release/murilobarbosa2002/wordlists-pt-br?include_prereleases&sort=semver)](https://github.com/murilobarbosa2002/wordlists-pt-br/releases) [![Last commit](https://img.shields.io/github/last-commit/murilobarbosa2002/wordlists-pt-br)](https://github.com/murilobarbosa2002/wordlists-pt-br/commits)

Brazilian Portuguese wordlists for web fuzzing, plus **`wlbr`**, a **Rust** CLI that builds a wordlist from the target's own URLs and points out the passwords, keys and documents it recognizes in them. *In development.* Current version: **v0.1.0-rc.6**, with prebuilt binaries for Windows and Linux.

- Business vocabulary missing from SecLists' Portuguese list (`cpf`, `boleto`, `pix`, `nfe`), with terms for finance, healthcare, education, e-commerce, government, HR and ERP systems, plus **263 per-technology lists**, including Brazilian systems like TOTVS, SEI and PJe
- Measured in December 2026 on routes from 545 public Brazilian projects held out from term selection: on average, the **first 100 lines cover 37.7%** of a project's routes, against 13.9% for `raft-medium-directories`
- `wlbr target` turns a test's recon output (Burp, `gau`, `katana`, logs, whole folders) into a target-specific list, offline and optionally limited to the target's host, and points out the lines with documents, e-mails, passwords, private keys or long tokens
- Own lists written from general vocabulary, official docs and public code, with no site scraping; 26 ADRs, CI on Linux and Windows, CodeQL and a [documentation site](https://murilobarbosa2002.github.io/wordlists-pt-br/) with a step-by-step guide to running the lists in a test

`Rust` `ffuf` `feroxbuster` `Burp Suite` `Web Fuzzing` `Offensive Security`

<!-- /project -->

<!-- project:murilobarbosa2002/hydraleak -->

### [hydraleak](https://github.com/murilobarbosa2002/hydraleak)

[![CI](https://github.com/murilobarbosa2002/hydraleak/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/murilobarbosa2002/hydraleak/actions/workflows/ci.yml) [![Release](https://img.shields.io/github/v/release/murilobarbosa2002/hydraleak?include_prereleases&sort=semver)](https://github.com/murilobarbosa2002/hydraleak/releases) [![Last commit](https://img.shields.io/github/last-commit/murilobarbosa2002/hydraleak)](https://github.com/murilobarbosa2002/hydraleak/commits)

A **Rust** CLI to find sensitive data in what a web app's server sends to the browser, in the **hydration payloads** of the HTML and in the responses of a recorded browsing session: password hashes, tokens, CPFs, other users' emails and admin flags. *In development.* Current version: **v0.1.0**.

- **Works today:** reads saved **Inertia**, **Livewire** (3 and 4), **Next.js** (Pages Router) and **Nuxt** (3 and 4) pages (`--html`) and the responses in a **HAR** file exported from the browser (`--har`), API JSON included, walks every nested key and flags sensitive data by key name and by the shape of the value (bcrypt and argon2 hashes, PEM private keys, two-factor setup URLs, Stripe secret keys, GitHub tokens, AWS access key IDs, URLs with a password, JWTs, valid CPFs, also without punctuation in a document field, emails), plus administrator flags that are on (`is_admin: true`), showing the severity and the key path (`props.user.password`), and the value only with `--show-values`, as text or as JSON Lines (`--format jsonl`). For a recorded response it also shows the host and the route, with `…` in place of a path segment that does not look like a route, and without the query string
- **Next:** SvelteKit, Angular SSR, SolidStart and more; more rules (Django hashes) and your own rules in YAML; a `wlbr` format with routes and field names, never values, for `wlbr target` from [wordlists-pt-br](https://github.com/murilobarbosa2002/wordlists-pt-br)
- Offline today: no address in a HAR file is ever requested. The planned URL mode requests only the URLs it is given: no crawling, no path guessing

`Rust` `Inertia.js` `Laravel` `Livewire` `Next.js` `Nuxt` `HAR` `SSR Hydration` `Sensitive Data Exposure` `AppSec` `Offensive Security`

<!-- /project -->

---

## 🛠️ Tech Stack

<div align="center">

### Languages & Frameworks

<img src="https://skillicons.dev/icons?i=ts,js,php,python,ruby,rust,react,nextjs,nodejs,nestjs,laravel,rails&theme=dark" alt="TypeScript, JavaScript, PHP, Python, Ruby, Rust, React, Next.js, Node.js, NestJS, Laravel, Ruby on Rails"/>

### Data & Infrastructure

<img src="https://skillicons.dev/icons?i=postgres,mysql,mongodb,redis,prisma,docker,githubactions,vercel,cloudflare&theme=dark" alt="PostgreSQL, MySQL, MongoDB, Redis, Prisma, Docker, GitHub Actions, Vercel, Cloudflare"/>

</div>

**Also worked with:** React Native · Expo · Electron · Vue · Angular · Svelte · SolidJS · Livewire · Inertia.js · CodeIgniter · Express · Fastify · GraphQL · Tailwind CSS · Framer Motion · Eloquent · TypeORM · Drizzle · Zod
