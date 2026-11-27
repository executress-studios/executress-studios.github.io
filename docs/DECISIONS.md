# Decision log

Every real choice, why it was made, and what would make us change it.
If a decision gets reversed, **don't delete it**: mark it `REVERSED` and add the new one below. The history of *why* is the useful part.

| # | Date | Decision | Why | Revisit if… | Status |
|---|---|---|---|---|---|
| 1 | 2026-11-25 | Host on **GitHub Pages** | Free; owner's choice ("for funzies") | Need server features (payments, accounts) | Active |
| 2 | 2026-11-25 | Build with **Astro** (static site) | Fast, image-optimizing, content-as-files, free to host | Owner wants drag-and-drop layout editing | Active |
| 3 | 2026-11-25 | Post content via **Pages CMS** (planned) | Form-based dashboard, no code, works with GitHub, no server | Too limited or awkward to use day to day | Planned |
| 4 | 2026-11-25 | Core first: Gallery, Commissions, Contact. **News second** | A commissions site's job is getting hired; news can grow the scope | Owner decides news is core | Proposed |
| 5 | 2026-11-25 | **Git history + tags** for every change; experiments on branches | Experimental project, likely to change; nothing should be unrecoverable | — | Active |
| 6 | 2026-11-25 | Skills: design-taste-frontend leads design; image-to-code only with references; web-design-guidelines reviews finished code (style rules like Title Case = suggestions only) | Avoid two design skills giving conflicting rules | — | Active |
| 7 | 2026-11-26 | Studio lives in a GitHub **organization** `executress-studios`, repo `executress-studios.github.io` | Clean URL, brand separate from personal accounts, room for collaborators | Custom domain bought (add it on top, no move needed) | Active |
| 8 | 2026-11-26 | Pages publishes via **our Astro workflow only** (not GitHub's built-in Jekyll) | Jekyll overwrote the site with the README | — | Active |
| 9 | 2026-11-27 | Site is **studio-first**: landing = pitch over art → roster → "How it works" → contact. One page per member/unit (Executress, 2D animator, 3D duo as one entry) | "Studio vibe" over solo-artist vibe; roster sells the team | Visitors don't scroll past the pitch (art buried) | Active |
| 10 | 2026-11-27 | **Executor (owner) is the sole contact and contract** for every commission; every commission button leads to the contact page | One contact, one contract, one payment = selling point | — | Active |
| 11 | 2026-11-27 | Socials on member pages are labeled "Follow", not "Contact". Direct DMs to artists are fine (they redirect to Executor) | Artists are friends with public portfolios | Clients keep bypassing Executor | Active |
| 12 | 2026-11-27 | **No studio-wide open/closed banner**; availability is per member, shown on their page (maybe a small label on each roster card) | Members open/close independently | — | Active |
| 13 | 2026-11-27 | Design direction: near-neutral warm charcoal, elegant serif headings + clean sans body, tiny spaced uppercase labels and index numbers, one restrained accent (brass, later REPLACED by orange: see #18), faint line-art studio sigil. Disciplines can be listed as big type (Valve-style) | Owner wants modern, clean, dark, elegant, a subtle creative touch. Refs: Karelia, Cinematic Journal, ASC (details only), Valve careers | First prototype feels wrong | Proposed |
| 15 | 2026-11-27 | Members are **content files** (`src/content/members/*.md`) with a fixed shape (`src/content.config.ts`); a `hidden` switch hides a member | Adding or editing a member = editing one file (later one Pages CMS form) | — | Active |
| 16 | 2026-11-27 | Fonts: **Cormorant Garamond** (headings) + **Manrope** (text), self-hosted. Small uppercase labels kept although the design skill discourages them | Owner's references all use them; elegant serif + clean sans matches "classy, modern" | Prototype feels too formal or too plain | Proposed |
| 17 | 2026-11-27 | **"Projects", never "commissions"**: buttons say "Start a project", rates are "Project rates", status is "Available for projects" / "Fully booked" | More professional, studio feel | Clients who search "commission" can't find the site (could add the word to the hidden search description only) | Active |
| 18 | 2026-11-27 | Accent changed from muted brass to **vivid ember orange `#ec7322`** (plus a deep red `#c2401c` in reserve), taken from the flame mark | Owner wants a more vivid accent | — | Active |
| 14 | 2026-11-27 | "Concept to game-ready" full-pipeline packages = **later section**, not in the first build | Owner is preparing a dedicated portfolio for it; core first | That portfolio is ready | Planned |
| 19 | 2026-11-27 | **Art lives in `src/assets/<member>/`**; order + descriptions in the member's `art:` list; first listed = cover. Shown at its own shape on member pages, cropped to 4:5 on the landing | Adding art = dropping files in a folder; Astro optimizes them at build | Pages CMS needs a different image folder (it may want `public/`) | Active |
| 20 | 2026-11-27 | **Prototype 1 goes live** (tag `v0.3-prototype-1`) while contact email, 3D art and texts are still stand-ins | Owner wants to show it to the team members | Real clients start visiting before the stand-ins are replaced | Active |
