# Project notes — art portfolio

A running journal. Newest entries go at the top. Plain language, written for the owner (not a coder yet).

> **This is an experiment.** Anything here can change. Every change is saved in Git history,
> so nothing is ever truly lost. See "How to go back in time" below.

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
