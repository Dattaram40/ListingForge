# Prompt for GitHub push + Vercel deployment

Copy the prompt below into GitHub Copilot Chat / Cursor / Claude Code while the extracted `ListingForge` folder is open in VS Code.

---

You are a senior full-stack engineer and deployment engineer. Complete and deploy my **ListingForge** final-semester project using the existing local project files.

**GitHub repository:** https://github.com/Dattaram40/ListingForge.git
**Project:** ListingForge — E-commerce Catalogue and Listing-Quality Agents for Small Sellers (Project #42).

## Mandatory safety rules
1. First inspect the entire repository, current branch, `git status`, remotes, existing files, and commit history. Do not assume the repository is empty.
2. Preserve useful existing work. Do not delete, overwrite, or force-push unrelated files or commits. If the repository already has code, compare it with this project and merge carefully. If necessary, create a branch named `listingforge-complete` and open a pull request rather than overwriting `main`.
3. Never commit `.env`, `.env.local`, API keys, passwords, tokens, or other secrets. Keep `.env.example` with placeholders only. Check `git status` and scan staged changes before committing.
4. Do not use `git push --force`, `git reset --hard`, or destructive cleanup commands.
5. Do not claim a successful build, test, push, or deployment unless the command/tool output confirms it.

## Phase 1 — inspect and complete the application
- Read `README.md`, `PROJECT_REPORT.md`, and all source files.
- This is a Next.js App Router + React + TypeScript application intended for Vercel.
- Install dependencies with `npm install`.
- Run `npm run build` and fix all TypeScript, lint, runtime, and build errors.
- Verify the main screens: Overview, Create listing, Catalogue, Quality checks, Performance, Agent activity.
- Verify image upload, notes entry, marketplace selector, generation endpoint, editable output, compliance review, human approval checkbox, and JSON export.
- Verify `/api/health` and `/api/generate`.
- Keep demo mode working when `OPENAI_API_KEY` is absent.
- When an API key is present, ensure it is accessed only on the server and never exposed to the browser. Test the agent pipeline with a small safe sample if a key is configured.
- Check the seven roles are represented: Supervisor, Product Understanding, Attribute Enrichment, SEO & Conversion, Marketplace Compliance, Catalogue Quality & Performance, and Verifier.
- Keep human approval mandatory. Do not add automatic marketplace publishing.
- Be transparent about missing external integrations: marketplace publishing, persistent database, real seller authentication, and live marketplace performance analytics must not be presented as completed unless actually implemented and tested.

## Phase 2 — GitHub
- Confirm remote `origin` points to `https://github.com/Dattaram40/ListingForge.git` (use the existing correct remote if already configured).
- Ensure the project root is the repository root, not a nested duplicate folder.
- Review `.gitignore`; ensure `.env*` (except `.env.example`), `.next`, `node_modules`, and `.vercel` are ignored.
- Run `git diff --check`, inspect `git status`, and inspect the staged diff.
- Commit with message: `Build ListingForge AI catalogue studio`.
- Push the safe working branch to GitHub. If `main` is clean and the changes are intended for it, push to `main`; otherwise push `listingforge-complete` and create a PR. Never force-push.
- Report the exact branch, commit SHA, and GitHub URL.

## Phase 3 — Vercel
- Connect/import the GitHub repository `Dattaram40/ListingForge` into the user's Vercel account. If a Vercel project already exists for this repo, inspect and reuse it rather than creating duplicates.
- Framework preset: Next.js. Root directory: repository root. Build command: `npm run build` (or Vercel's default Next.js command). Output directory: automatic/default.
- Add `OPENAI_API_KEY` only if the user supplies it, using Vercel Project Settings → Environment Variables. Do not ask the user to paste a secret into source code or commit it. `OPENAI_MODEL` is optional; default is `gpt-4.1-mini`.
- The app must deploy in demo mode if no key is supplied.
- Trigger deployment from the pushed GitHub branch. If production branch is `main`, deploy production only after confirming the intended branch. Otherwise use a Preview deployment first.
- Inspect build logs and deployment status. Open the deployed URL and test the home page, `/api/health`, and a sample generation flow.
- If deployment fails, diagnose and fix the root cause, push a follow-up commit, and redeploy. Do not state it is live until a successful deployment URL and HTTP check are confirmed.

## Final response required
Provide:
1. Build/test results (commands and pass/fail).
2. GitHub repository, branch, commit SHA, and push status.
3. Vercel project and exact deployment URL, with deployment status.
4. Environment variables the user still needs to add (never reveal secret values).
5. Any known limitations that remain.

Start by inspecting the repository and local project. Ask before any destructive or irreversible action. Do not skip verification.
