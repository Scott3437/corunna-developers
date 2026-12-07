# Notes for Claude

- Check changes locally before pushing: `npm run lint -- --max-warnings=0`, `npx tsc -b`, `npm run build`.
- Cloudflare Pages allows 500 builds a month for the whole account (shared with UGuide, SportApply and Chantello).
  As in uguide-web: start every commit on your own branch with `[CF-Pages-Skip]`, merge into `develop` with a merge
  commit of its own (`git merge --no-ff`), one push to `develop` per piece of work, and promote `develop` to `main`
  only when the owner asks.
- Never point corunnadevelopers.com at a new deployment without the owner's go-ahead.

## CI artifacts
The Scott3437 account is on GitHub Free (0.5 GB of Actions artifact storage a month, $0 budget); when it runs out,
artifact uploads fail until the month resets. This repo is public so it doesn't count, but follow the same rules so
nothing breaks if it's made private. Caches don't count. Any workflow added to .github/workflows must follow these:
- Every `actions/upload-artifact` step gets `continue-on-error: true`, so a full quota never fails a job or skips the jobs that depend on it.
- Never upload as an artifact anything that's delivered somewhere else (a deploy, store upload or release).
- Build outputs (bundles, binaries, dist folders): upload only on develop/main pushes or manual runs, never on PRs, with `retention-days: 1`.
- Test results, logs and screenshots: upload only on failure (`if: failure()`), with `retention-days: 3`.
- `docker/build-push-action`: set `DOCKER_BUILD_RECORD_UPLOAD: false`.
- `actions/upload-pages-artifact`: keep it (deploys need it), set `retention-days: 1`, and don't add `continue-on-error`.

## Cleanup when done
The Mac's disk fills up fast. Every session removes what it created before it finishes.

**Where scratch goes.** Put every throwaway copy, worktree, build output, log folder and screenshot folder in ~/Developer/, named <prefix>-<task>, with -build, -results, -logs or -shots on the end for output folders. Never leave them loose in ~/code or the home folder.

| Project | Prefix | Main checkout (never delete) |
|---|---|---|
| RallyReign | rr- | ~/Developer/rallyreign (also keep ~/Developer/sg-worktrees) |
| Chantello | ch- | ~/code/chantello-mobile |
| UGuide | ug- | ~/code/uguide-web |
| Corunna Developers | cd- | this repo's own checkout |
| SportApply | sa- | this repo's own checkout |

**When the task is finished** (work committed and pushed, PR open or merged, and anything I asked to see already shown to me), remove what this session created:
- test copies and worktrees (for a worktree: `git worktree remove` from the main checkout, then `git worktree prune`)
- -build, -results, -logs and -shots folders, and loose files such as screenshots saved outside the repo
- iOS Simulators you created (`xcrun simctl delete <udid>`) and Android emulators/AVDs you created
- Xcode DerivedData for the copies you removed (~/Library/Developer/Xcode/DerivedData)

**Never delete:**
- the main checkout, or anything this session didn't create
- a copy with uncommitted changes, unpushed commits or new untracked source files: tell me instead
- anything a process is still using (check with `lsof +D <folder>`)
- shared caches (~/.gradle, ~/.npm, CocoaPods, Unity caches): those get cleaned on purpose, not per task

**Finish by** telling me what you removed, what you kept and why, and the free space now (`df -h /System/Volumes/Data`).

If you're unsure whether something is safe to delete, leave it and say so.
