## Shabeer Mohamed — Portfolio (Next.js + TypeScript + Tailwind)

### Getting Started (Local)

1. Install dependencies:

```bash
npm install
```

2. Run the dev server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### Update Content

- Edit `data/profileData.json` to change your profile, experience, education, skills, projects, and social links.
- The site automatically reads from this JSON; no code changes needed.

### Tech

- Next.js (Pages Router), TypeScript, Tailwind CSS (dark mode), Framer Motion (animations), next-themes (theme toggle).

### Project Structure

```
pages/
  _app.tsx        # Theme provider + global CSS
  index.tsx       # Main page with sections
components/       # Modular UI components
data/profileData.json
styles/globals.css
```

### SEO

- Title: `<name> — <headline>`
- Description: from `about` (first ~300 chars)

### Create GitHub Repo and Push

```bash
git init
git add .
git commit -m "feat: initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/shabeer-portfolio.git
git push -u origin main
```

### Deploy to Vercel

1. Create a Vercel account at `https://vercel.com` and install the Vercel CLI (optional).
2. Push your code to GitHub.
3. In Vercel dashboard: New Project → Import your repo → Framework: Next.js → Deploy.
4. Subsequent pushes to `main` will auto-deploy.

### Deploy to GitHub Pages (Static Export)

Note: Next.js Pages Router can be exported as static if you avoid server-only features.

```bash
npm run build
```

Use a static hosting solution or configure `next export` if you adapt for full static export.

### License

MIT


