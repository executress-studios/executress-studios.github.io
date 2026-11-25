# Art portfolio — instructions for Claude

Art commissions portfolio site. Owner is a trainee: explain concepts plainly, push back on weak ideas.

- Stack: Astro (static) → GitHub Pages; Pages CMS for posting (planned). See `docs/DECISIONS.md`.
- **Experimental project: everything is reversible.**
  - Commit after every meaningful change with a plain-language message.
  - Tag milestones (`v0.x-name`). Do risky experiments on a branch.
  - Never rewrite or force-push history.
- Update `docs/NOTES.md` (newest on top) at the end of each work session; log real choices in `docs/DECISIONS.md` (mark reversed ones `REVERSED`, never delete).
- Also follow `AGENTS.md` (Astro's own notes: run the dev server in background mode).
