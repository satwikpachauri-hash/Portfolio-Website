# WORKSPACE RULES & PERMANENT DIRECTORY PROTECTION

## AUTHORISED PROJECT ROOT
All portfolio development must occur exclusively within:
`C:\Users\Asus\Desktop\Portfolio Website`

All future tasks must use this directory:
- Starting development servers.
- Editing source code.
- Adding features or fixing bugs.
- Running tests and builds.
- Preparing deployments.

## OFFICIAL GIT BASELINE
- **Branch:** `main`
- **Permanent Baseline Commit:** `5165a785b0ab62368159b2988b68d0b0eea28cbf`
- **Historical Approved Source:** `8445a9fef434582f3f9ca47aca497979216f4aa2` (Nov 10, 2026)
- All future changes must build upon this restored `main` branch.
- **Strictly Forbidden:**
  - Never reset or revert to the broken November 13 version.
  - Never reapply experimental navigation fixes or pointer event wrappers.
  - Never reintroduce the broken custom scroll-restoration implementation.

## FORBIDDEN & NON-ACTIVE DIRECTORIES
1. **Forbidden OneDrive Duplicate:**
   - Never read, edit, create, delete, rename, or execute project files inside: `C:\Users\Asus\OneDrive\Desktop\Portfolio Website`.
2. **Historical Recovery Worktree:**
   - Located at: `C:\Users\Asus\Desktop\Portfolio Website\recovery-worktree`.
   - Historical reference only. Never use as the active development source.
   - Do not delete or modify without explicit user authorization.

## PROTECTED NAVIGATION FUNCTIONALITY
The restored navigation is an approved permanent baseline:
- Homepage project cards (Plex, Cubicon, YouTube).
- Dedicated Projects page navigation (`/projects`).
- Case-study floating Home button.
- End-of-case-study recommendation cards.
- React Router configuration and existing transitions.
- All case-study links must open reliably on the first intentional click.
- Never modify navigation infrastructure as part of unrelated tasks.

## SCROLL RESTORATION POLICY
- The custom scroll-restoration implementation was intentionally removed during recovery.
- Do not automatically reintroduce it.
- Default to native/Lenis top reset. Reliable navigation takes precedence.
- Only revisit scroll restoration if explicitly instructed by the user in a dedicated task.

## MANDATORY PRE-TASK VERIFICATION
Before executing every coding task:
1. Verify the absolute project root is `C:\Users\Asus\Desktop\Portfolio Website`.
2. Verify the terminal working directory (`cwd`) is `C:\Users\Asus\Desktop\Portfolio Website`.
3. Verify that the active Git branch is `main`.
4. Verify HEAD is the restoration baseline `5165a78` or a valid successor.
5. Verify that any target file resides strictly within `C:\Users\Asus\Desktop\Portfolio Website`.
6. Verify that the active development server serves from `C:\Users\Asus\Desktop\Portfolio Website` (port 5173).

If any path points to OneDrive or `recovery-worktree`, **STOP IMMEDIATELY**.

## DEVELOPMENT SERVER
- Start Vite development servers only from `C:\Users\Asus\Desktop\Portfolio Website`.
- Command: `npm run dev` (Vite port 5173).
- Before starting a server, check for existing Vite processes.
- Never start a development server from the OneDrive copy or `recovery-worktree`.

## FUTURE CODE CHANGES WORKFLOW
Whenever modifying the portfolio:
1. Work exclusively in `C:\Users\Asus\Desktop\Portfolio Website`.
2. Inspect current source before modifying.
3. Preserve the restored first-click navigation behavior.
4. Modify only the requested components.
5. Verify changes and check for regressions.
6. Report files changed and build results.

## DEPLOYMENT POLICY
- Deploy only when explicitly requested by the user.
- Verify workspace is `C:\Users\Asus\Desktop\Portfolio Website` on `main`.
- Verify production build succeeds (`npm run build`).
- Verify navigation remains 100% functional before deploying.
- Never deploy the recovery worktree or an earlier broken commit.
