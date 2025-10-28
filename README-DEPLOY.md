# Ikigai App — Cloudflare Pages (Git) Deployment

Date: 2025-10-28

## Steps
1. Create an empty GitHub repo.
2. Upload all files from this ZIP at repo root.
3. In Cloudflare Pages → Connect to Git:
   - Framework preset: None (or Vue if None not listed)
   - Build command: npm ci && npm run build
   - Build output directory: dist
   - Root directory: (leave empty)
4. Environment variables (Production + Preview):
   - OPENAI_API_KEY = your key
   - NODE_VERSION = 20 (optional)
5. Deploy and test /api/health then the home page.
