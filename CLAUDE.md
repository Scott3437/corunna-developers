# Notes for Claude

- Check changes locally before pushing: `npm run lint -- --max-warnings=0`, `npx tsc -b`, `npm run build`.
- Cloudflare Pages allows 500 builds a month for the whole account (shared with UGuide, SportApply and Chantello).
  As in uguide-web: start every commit on your own branch with `[CF-Pages-Skip]`, merge into `develop` with a merge
  commit of its own (`git merge --no-ff`), one push to `develop` per piece of work, and promote `develop` to `main`
  only when the owner asks.
- Never point corunnadevelopers.com at a new deployment without the owner's go-ahead.
