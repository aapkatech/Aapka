# Project Deployment & Workflow Rules

1. **Always verify before pushing**:
   - After making any UI, content, or backend changes in this repository, run `npm run typecheck` and `npm run build` and confirm both exit cleanly with zero errors.
   - Maintain GoDaddy Node.js Hosting contract compliance: keep `main: "server.js"`, `scripts.build`, `scripts.start`, dynamic `process.env.PORT` + `0.0.0.0` binding, `.npmrc`, and build-time packages under `"dependencies"`. Never commit `.env` files, tokens, or `node_modules`.

2. **Automatic GitHub + GoDaddy Live Publishing**:
   - Whenever the user asks for changes to go live (or unless the user explicitly asks to keep changes as a local draft/preview only):
     1. Stage, commit, and push changes directly to `origin/main`.
     2. Ensure GoDaddy updates and publishes to the live custom domain automatically:
        - First check if the GitHub Actions workflow `.github/workflows/deploy-godaddy.yml` automatically ran and published to GoDaddy (`gh run list -L 1 --branch main` / `gh run watch`) using `GDDY_PAT`.
        - If `GDDY_PAT` is not configured in GitHub Secrets (or if running manually from the local machine when `gddy auth status` is active), execute `npm run deploy:godaddy` to pull `main` into GoDaddy Preview, wait for `COMPLETED`, and promote & publish live via `gddy hosting deployment publish`.
     3. Report both the GitHub commit hash and the GoDaddy publish confirmation cleanly.
