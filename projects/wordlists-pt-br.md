Brazilian Portuguese wordlists for web fuzzing, plus **`wlbr`**, a **Rust** CLI that builds a wordlist from the target's own vocabulary.{{^release}} *In development, no release yet.*{{/release}}{{#release}} Current version: **{{release}}**, with prebuilt binaries for Windows and Linux.{{/release}}

- Business vocabulary the common lists miss (`cpf`, `boleto`, `pix`, `nfe`), split by sector, plus **{{count:**/frameworks/**/*.txt}} per-technology lists**, including Brazilian systems like TOTVS, SEI and PJe
- Measured in December 2026 on routes from 545 public Brazilian projects held out from term selection: the **first 100 lines cover 37.7%** of routes, against 13.9% for `raft-medium-directories`
- `wlbr target` turns a test's recon output (Burp, `gau`, `katana`, logs, whole folders) into a target-specific list, offline and filtered by host, and flags the personal data and credentials it finds
- Built from public sources only, with no site scraping; {{count:docs/adr/0*.md}} ADRs, CI on Linux and Windows, CodeQL and a [documentation site](https://murilobarbosa2002.github.io/wordlists-pt-br/)

`Rust` `ffuf` `feroxbuster` `Burp Suite` `Web Fuzzing` `Offensive Security`
