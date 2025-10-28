# Deploy Your Ikigai App to Cloudflare (Free)

## Quick Deployment Steps

### 1. Prerequisites
- Node.js installed on your computer (download from nodejs.org)
- Your Cloudflare account (✅ Done!)

### 2. Open Terminal/Command Prompt

**Windows:** Press `Win + R`, type `cmd`, press Enter
**Mac:** Press `Cmd + Space`, type "terminal", press Enter

### 3. Install Wrangler CLI

```bash
npm install -g wrangler
```

Wait for it to finish installing.

### 4. Login to Cloudflare

```bash
wrangler login
```

A browser window will open - click "Allow Access"

### 5. Navigate to Your Project

```bash
cd /path/to/ikigai-project
```

Replace `/path/to/ikigai-project` with where you downloaded the files.

### 6. Install Dependencies

```bash
npm install
```

### 7. Build the Project

```bash
npm run build
```

### 8. Deploy to Cloudflare Pages

```bash
npx wrangler pages deploy dist/client --project-name=my-ikigai-app
```

You can change "my-ikigai-app" to any name you want.

### 9. Add Your OpenAI API Key

```bash
npx wrangler pages secret put OPENAI_API_KEY --project-name=my-ikigai-app
```

When prompted, paste your OpenAI API key and press Enter.

### 10. Done! 🎉

Wrangler will output your live URL, something like:
```
✨ Deployment complete!
🌎 Your site is live at: https://my-ikigai-app.pages.dev
```

Visit that URL and your app is live!

## Troubleshooting

**"npm command not found"**
- Install Node.js from https://nodejs.org/

**"wrangler command not found"**
- Run: `npm install -g wrangler` first

**"Project already exists"**
- Use a different project name or go to Cloudflare dashboard to delete the old one

## Updating Your App Later

Just run:
```bash
npm run build
npx wrangler pages deploy dist/client --project-name=my-ikigai-app
```

## Support

If you get stuck, the Cloudflare docs are here:
https://developers.cloudflare.com/pages/
