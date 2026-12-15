# Deployment checklist

- [ ] Extract project ZIP and open the `ListingForge` directory in VS Code.
- [ ] Install Node.js 20.9+.
- [ ] Run `npm install` and `npm run build`.
- [ ] Run `npm run dev` and test the workflow in demo mode.
- [ ] (Optional) add `OPENAI_API_KEY` to `.env.local` for live AI. Never commit it.
- [ ] Review GitHub repository contents and commit history before merging.
- [ ] Push changes to `https://github.com/Dattaram40/ListingForge.git` without force-pushing.
- [ ] Import/connect the repository in Vercel.
- [ ] Add `OPENAI_API_KEY` in Vercel Environment Variables if live AI is required.
- [ ] Deploy and verify `/`, `/api/health`, and `/api/generate`.
