# Aman Kashyap: Portfolio · *dum spiro, vinco*

Personal site: work, role-based views, live projects, blog and life memories.
Built with **Astro 7 + Tailwind CSS v4 + MDX**. It is fully static, ships close to zero JavaScript, and is hosted free on **GitHub Pages**.

## Run locally
```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production build into dist/
```

## Where to edit things

| What | File |
|---|---|
| Name, links, headline, stats, education | `src/data/profile.ts` |
| Work experience bullets (each tagged with roles) | `src/data/experience.ts` |
| Role pages (SDE, AI, Full-Stack, Backend, Fintech, Security) | `src/data/roles.ts` |
| Resume PDFs per role | `public/resumes/` (file names are listed in `roles.ts`) |
| Your portrait | replace `src/assets/portrait.jpg` (4:5 ratio looks best) |
| Projects | `src/content/projects/*.md` |
| Blog posts | `src/content/blog/*.mdx` |
| Life memories + photos | `src/content/life/<memory>/` |

### Put a hosted project in "Try it live"
Add `live:` (and optionally `liveNote:`) to the project's frontmatter:
```yaml
live: https://neeche.vercel.app
liveNote: Installable PWA. Open it on your phone.
```
The project then appears automatically in the **Try it live** section on the home and projects pages, gets a ● Live badge, an "Open live app" button, and an entry in search (Ctrl K).

### Write a blog post
Create `src/content/blog/my-post.mdx`:
```mdx
---
title: My post
description: One-line summary for cards and SEO.
date: 2026-12-01
tags: [backend, billing]
cover: ./my-post-cover.jpg     # optional, image file next to the post
draft: false                   # true = hidden
---

Write in Markdown here.
```

### Add a memory (school, college, work…)
1. Make a folder: `src/content/life/my-memory/`
2. Drop your photos in it (JPG/PNG/WebP, any size; they are resized and converted to WebP at build time).
3. Create `index.mdx` in that folder:
```mdx
---
title: Farewell at R.P.M. Academy
chapter: school            # school | college | work | travel | family | misc
order: 1                   # position within the chapter (no dates are shown)
featured: false            # true = big card at the top of its chapter
place: Gorakhpur
summary: One or two lines shown on the card.
cover: ./cover.jpg
coverAlt: Our class on the last day
gallery:
  - { src: ./img1.jpg, caption: "The gang" }
  - { src: ./img2.jpg, caption: "Last bench forever" }
---

Tell the story here.
```
The five starter memories use **placeholder images**. Replace `cover.jpg` / `photo-*.jpg` with real photos (keep the names, or update the frontmatter).

## Deploy to GitHub Pages (account: `dumspirovinco`)
1. Create a repo on GitHub. Name it **`dumspirovinco.github.io`** for the clean URL `https://dumspirovinco.github.io`. Any other name works too and is served at `/<repo-name>`, with the base path set automatically.
2. Push this folder:
   ```bash
   git init && git add . && git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/dumspirovinco/dumspirovinco.github.io.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Every push to `main` now rebuilds and redeploys (about 1 minute).

Custom domain later? Add it in Settings → Pages, then set `SITE_URL` in the workflow to your domain and `BASE_PATH` to `/`.

## Updating the live site (after the first deploy)

Every `git push` to `main` rebuilds and redeploys the site in about 1–2 minutes. Watch progress in the repo's **Actions** tab: a green tick means it's live, and a red cross means the build failed and the old site stays up.

```bash
npm run dev                      # optional: preview at http://localhost:4321
git add .
git commit -m "Describe the change"
git push
```

| I want to… | Do this |
|---|---|
| Fix my bio, links, phone, stats | Edit `src/data/profile.ts` |
| Change a job bullet / add a work project | Edit `src/data/experience.ts` (tag each bullet with roles) |
| Tweak a role page (SDE, AI, …) | Edit `src/data/roles.ts` |
| Add a resume PDF | Drop it in `public/resumes/` with the name from `roles.ts` |
| Add a project | Copy any file in `src/content/projects/`, edit it. Add `live:` for the "Try it live" section |
| Write a blog post | New file in `src/content/blog/` (see "Write a blog post" above). `draft: true` hides it |
| Add photos to an existing memory | Put images in that memory's folder and list them under `gallery:` in its `index.mdx` |
| Add a new memory | New folder in `src/content/life/` (see "Add a memory" above) |
| Replace my portrait | Overwrite `src/assets/portrait.jpg` |

Quick fixes without a laptop: open the file on github.com, click ✏️, edit and commit. It deploys the same way.

Tips: keep photos under ~5 MB each (phone photos are fine). Never commit passwords or `.env` files.
