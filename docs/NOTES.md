# Project notes — art portfolio

A running journal. Newest entries go at the top. Plain language, written for the owner (not a coder yet).

> **This is an experiment.** Anything here can change. Every change is saved in Git history,
> so nothing is ever truly lost. See "How to go back in time" below.

---

## 2026-11-27 — Day 3 (late night, 3): identity 2 is LIVE

Merged `design/identity-2` into `main` and tagged it **`v0.4-identity-2`**. The live site now has the new look and wording.

**Still stand-ins on the live site**: the contact email, the placeholder seal, the 3D duo's art, texts and price tiers. Prices will be decided later with the duo.

**Focus from here**: the landing page first. The member and contact pages get reworked later to follow it.

**To undo going live**, ask Claude to "revert the identity 2 merge". That adds a new commit that brings back prototype 1 (tag `v0.3-prototype-1`) without erasing anything.

---

## 2026-11-27 — Day 3 (late night, 2): new wording

Still on `design/identity-2`.
- Hero: "2D illustration and 3D worlds, all in one place." / "Bring us the idea. We'll carry it the whole way."
- Roster words: **2D Illustration** (was Character Art) and **3D Production** (was 3D Generalists). These come from `discipline:` in each member file.
- The 3D role line now lists his real skills: modelling, assembly, lookdev, lighting and render.
- The wide band now shows the in-house pipeline: "From the first sketch to the final render, without leaving the studio." plus 3 stages.
- Confirmed: the 3D side is **still a duo**. Their summary now matches the skills the owner listed: model, assemble, light, render.
- **To check**: their price tiers (Character model, Game-ready asset, Rigging) were guesses and don't match those skills. Ask the duo what they actually sell.
- **Next**: make the 3D work more visible on the landing page once his renders arrive.

---

## 2026-11-27 — Day 3 (late night): identity 2 on a branch

Built on the branch **`design/identity-2`**. `main` and the live site are unchanged until the owner approves.

**What changed** (details in DECISIONS #21–23)
- **Font**: Instrument Sans for headings, Manrope for text. Cormorant is gone.
- **Logo**: the studio seal, redrawn in code (`src/components/Seal.astro`). It is a **placeholder**: send the original seal file and it gets swapped in. It's also the new tab icon (`public/favicon.svg`).
- **Landing hero**: a full screen with "Executress / Studios" huge, one of her pieces shown whole, and a blurred copy of it behind. The 01–05 numbers on the right flip between her first five pieces (the first five in her `art:` list). They only change when clicked.
- **The artists**: the discipline words are giant. Hovering one shows that artist's cover art *through the letters*. On phones it always shows. The 3D duo shows a tinted glow until they have art.
- **Wide band**: the couch-foxes piece, edge to edge, with "One contact. One contract. Every project." The band picks the first *wide* piece automatically.
- **Member pages**: the giant name over a blurred copy of their cover. The role line is orange, no longer in italics.
- The top bar is see-through over the hero and turns solid when you scroll.

**To try it**: ask Claude to "show identity 2". **To keep it**: say so, and it gets merged and goes live (tag `v0.4-identity-2`). **To drop it**: say so, and the branch is left alone. Nothing on `main` changes.

**Watch for**: the beach wolf (`8.jpeg`, 700px) looks soft when it's the big hero piece. Bigger exports would help.

---

## 2026-11-27 — Day 3 (night): prototype 1 is LIVE

Merged `design/prototype-1` into `main` and tagged it **`v0.3-prototype-1`**. The live site at https://executress-studios.github.io now shows the designed version so the team can see it.

**Still stand-ins on the live site** (fine for showing the team, not yet for clients):
- The contact email `projects@executress.example` is fake, so the "Email the Executor" button goes nowhere.
- The 3D duo has no art and no real names; prices are all "Quote on request"; the "about" texts are placeholders.

**To undo going live**, ask Claude to "revert the go-live merge". That adds a new commit that puts back the blank starter (tag `v0.2-online`) without erasing anything.

---

## 2026-11-27 — Day 3 (evening): the Executress's real art is in

Still on `design/prototype-1`.

**How adding art works now**
1. Drop images (`.jpg`, `.png`, `.webp`) into `src/assets/<member>/`. The folder name must match the member's file: `src/assets/executress/` ↔ `src/content/members/executress.md`. For the 3D duo it will be `src/assets/3d-duo/`.
2. Optional but recommended: in the member's file, list them under `art:` with a one-line description (`alt`) each. **The first one listed is the cover** (the landing page hero and roster). Unlisted images still appear, after the listed ones, with a generic description.
3. Astro shrinks and converts every image automatically when the site is built, so a 3000px original doesn't slow the site down.

**What uses it**: the hero and roster show the cover (the hiker piece); the Executress's page shows all five at their own shapes. The 3D duo has no art yet, so they keep the stand-in panels.

**To check later**
- `8.jpeg` (beach wolf) is only 700px wide and `2.jpeg` (waterfall) 1280px: fine in the grid, soft if ever shown large. Send bigger exports if they exist.
- The alt descriptions were written by Claude from looking at the pieces; the Executress may want to reword them.
- Her watermark seal (flame + "Executress Studios, Estd 2024") is a real studio logo. The site still uses the placeholder line sigil; worth deciding whether the seal becomes the site logo.

---

## 2026-11-27 — Day 3 (later): first design prototype

Built on the branch **`design/prototype-1`**; `main` and the live site are unchanged.

**What exists**
- Landing page (`src/pages/index.astro`): hero → "The artists" big-type roster (hovering a name swaps the art beside it) → "How it works" (4 steps, all through the Executor) → closing contact button.
- One page per member (`src/pages/artists/[slug].astro`): name, role, open/closed, portfolio grid, about, tools, prices.
- Contact page (`src/pages/contact.astro`): an email button plus "what to include in your request".
- **Members are plain files** in `src/content/members/` (one `.md` each). Edit the text there; the pages update themselves. The 2D animator's file exists but has `hidden: true`.
- The look lives in `src/styles/global.css` (colours and fonts at the top). The studio sigil is drawn in code (`src/components/Sigil.astro`; replaced by `Seal.astro` in identity 2).

**Stand-ins (must be replaced before going public)**
- All art is **tinted stand-in panels**. Real art files are needed for the hero, the roster and each portfolio.
- The email is a fake `commissions@executress.example`.
- Price tiers (Bust, Full body, Reference sheet; Character model, Game-ready asset, Rigging) are guesses and all say "Quote on request".
- The 3D duo's names; member "about" texts; Follow links.

**How to see it**: ask Claude to "show the prototype" (it starts a preview on your PC).

---

## 2026-11-27 — Day 3: design debate

**Who's who**
- **Executor** (owner): runs the business; the sole contact and contract for every commission.
- **Executress**: lead character artist, the studio's namesake.
- Affiliates: a 2D animator, and a duo of 3D generalists (shown as one roster entry).

**Agreed** (details in DECISIONS #9–14)
- Studio-first landing: pitch over art → roster → "How it works" (every commission goes through the Executor) → contact.
- A page per member/unit with portfolio, prices, info and "Follow" socials.
- No studio-wide open/closed banner; each member shows their own availability.
- Full-pipeline "concept to game-ready" packages come later (portfolio in progress).

**Design references**
- Karelia (green tiles, thin spaced type, line-art ornament): calm, elegant, modular.
- Cinematic Journal (warm brown, serif headings, brass accent): classy.
- ASC (black/orange engineering firm): too loud overall; borrow only the small labels (`[ 02 ]`, `01 / 04`) and stat rows.
- Valve careers page: big list of disciplines as huge type over a darkened photo, one accent color.

**Learned**
- A tinted background changes how the art's colors look (see glossary: simultaneous contrast).

**Not done yet**
- Contact method still open (email link, Discord, or a form service).
- First prototype of the design (on a branch).

---

## 2026-11-26 — Day 2: the site is online

**What happened**
- Studio name: **Executress Studios**.
- Created the GitHub **organization** `executress-studios` (a free studio account owned by personal accounts, instead of a second login).
- Created the public repo `executress-studios/executress-studios.github.io` and uploaded the project.
- Live address: **https://executress-studios.github.io** (still the blank "Astro" starter page).
- Added **auto-publish** (`.github/workflows/deploy.yml`): every save to `main` rebuilds and republishes in about 30 seconds.

**Hiccups (and what they taught us)**
- Two GitHub accounts exist: `c-flores-r` (made the org, browser login) and `ChristianFloresR` (Claude's tool login). Fixed by making ChristianFloresR an admin of the org.
- New orgs block outside apps by default, and editing automation files needs an extra `workflow` permission. Both were granted.
- GitHub first published the site with its old built-in tool (Jekyll), which turned the README into the homepage. Pages is now set to use **only** our Astro workflow.

**Not done yet**
- No design yet. Next: 2–3 reference sites.
- Pages CMS not connected yet.
- Open: which account is the long-term "owner" (`c-flores-r` or `ChristianFloresR`)? Save points are currently signed as ChristianFloresR (private noreply email).

---

## 2026-11-25 — Day 1: project created

**What happened**
- Picked the stack: **Astro** (builds the site) + **Pages CMS** (dashboard for posting, added later) + **GitHub Pages** (free hosting).
- Created an empty Astro starter project in `C:\Users\Flores\Projects\art-portfolio`.
- Confirmed it builds (1 page, under a second).
- Started Git history. First save point: "Day 1: empty Astro starter + notes".

**Not done yet**
- No design yet. Waiting on 2–3 reference sites the owner likes.
- Not on GitHub yet (local only). Needs a repo name first.
- Pages CMS not connected yet (comes after the site has content types).

**Open questions**
- Studio name / site name?
- Contact method: form, email link, Discord?
- Which sections first? Proposed core: Gallery, Commissions (prices + terms + open/closed), Contact. News second.

---

## How to go back in time

Every meaningful change gets a **save point** (a Git "commit") with a short message.
Big milestones also get a **tag** (a named bookmark, like `v0.1-starter`) so they're easy to find.

- See all save points: `git log --oneline`
- See bookmarks: `git tag`
- Try an old version without losing anything: ask Claude, "show me the site as it was at <tag>"
- Experiments that might not work happen on a **branch** (a parallel copy). If it fails, we delete the branch and the main version never changed.

## Glossary (concepts as they come up)

- **Static site** — pages are pre-built ahead of time, not generated per visit. Why it's free to host and fast.
- **Repo (repository)** — the project folder plus its full history.
- **Commit** — a save point. **Tag** — a named bookmark on a save point. **Branch** — a parallel copy for experiments.
- **Layout shift (CLS)** — page content jumping as images load. Prevented by giving images a width and height (Astro does this automatically).
- **Checksum** — a file's fingerprint. Used to confirm a downloaded file wasn't altered.
- **Simultaneous contrast** — colors look different depending on what surrounds them. A green background makes reds look stronger and greens look duller, so art portfolios use near-neutral backgrounds to keep the art's colors honest.
