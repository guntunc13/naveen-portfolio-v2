# Naveen Chowdary Guntu — AI Engineer Portfolio

A premium, production-ready personal portfolio built with **React + TypeScript + Vite**, **Tailwind CSS v4**, **Three.js / React Three Fiber / Drei**, **Framer Motion** and **Lucide** icons.

- Interactive 3D neural-network hero (lazy-loaded, paused off-screen, static fallback)
- Background-removed portrait in a holographic frame with 3D tilt
- Skills ecosystem with brand logos, experience timeline with expandable cards
- Project gallery with animated architecture diagrams and detail modals
- Interactive enterprise RAG reference architecture
- **Ask My Portfolio**: a local assistant that answers only from verified portfolio content (no API key)
- Dark (default) / light mode, reduced-motion support, SEO + Open Graph + JSON-LD

---

## 1. Quick start

Requires **Node.js 20+**.

```bash
npm install
npm run dev        # http://localhost:5173
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev server with hot reload |
| `npm run build` | Type-check and build production files into `dist/` |
| `npm run preview` | Serve the production build locally (http://localhost:4173) |
| `npm run typecheck` | TypeScript check only |

---

## 2. Updating your content

**All content lives in one file: [`src/data/portfolio.ts`](src/data/portfolio.ts).**
The site and the assistant both read from it, so edit it and everything updates.

Placeholders to fill in (marked `TODO` in that file):

| Field | Why it's empty |
| --- | --- |
| `contact.github` | No GitHub URL in the resume or LinkedIn export. GitHub icons stay hidden until you add it. |
| `education[0].school` / `period` | The resume says only "Bachelor's in Computer Science from India". |
| `certifications` | None listed. Add entries and the Certifications block appears automatically. |
| `personalProjects[].github`, `projects[].github` | Add repo links once published. |
| `experience[].logo` | Optional. Put logo files in `public/logos/` and set e.g. `"logos/citi.svg"`. Make sure you're allowed to use them; monograms are shown until then. |
| `person.availability` | Optional status pill text, e.g. "Open to Senior GenAI roles". |

Other files you might replace:

- `public/Naveen_Chowdary_Resume.pdf`: the downloadable resume. Keep the same name or update `contact.resumeUrl`.
- `src/assets/naveen-portrait.webp` (+ `-480` version): the transparent portrait (PNG/WebP with alpha works best).
- `public/og-image.jpg`: the 1200×630 social-sharing preview.

---

## 3. Contact form

The form never shows a fake "sent" message.

- **Without configuration:** it opens the visitor's email app with the message pre-filled.
- **With Formspree (free):** create a form at https://formspree.io, copy the form ID (e.g. `xyzabcde`), and set
  `VITE_FORMSPREE_ID` in `.env.local` (local), or as an environment variable in Vercel/Netlify/GitHub. Messages are then sent directly, with a real success or error state.

The Formspree ID is public by design. **Never put secret API keys in `VITE_*` variables**: anything with that prefix ends up in the browser bundle.

---

## 4. Deploying

### Vercel (recommended)
1. Push this folder to a GitHub repository.
2. On https://vercel.com, choose **Add New → Project** and import the repo.
3. Vercel detects Vite (`vercel.json` is included). Optionally add `VITE_FORMSPREE_ID` under Environment Variables.
4. Click **Deploy**.

CLI alternative: `npm i -g vercel && vercel --prod`

### Netlify
Import the repo at https://app.netlify.com. `netlify.toml` already sets the build command (`npm run build`) and publish folder (`dist`).

### GitHub Pages
1. Push to a repository's `main` branch:
   ```bash
   git init && git add . && git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo>.git
   git push -u origin main
   ```
2. In the repo go to **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The included workflow `.github/workflows/deploy-gh-pages.yml` builds and publishes on every push to `main`.
   It sets `VITE_BASE=/<repo>/` automatically. If you use a custom domain or a `<username>.github.io` repo, change it to `/` in the workflow.
4. Optional: add `VITE_FORMSPREE_ID` as a repository **variable** (Settings → Secrets and variables → Actions → Variables).

After deploying, update `robots.txt`/canonical metadata with your final URL if you want.

---

## 5. Project structure

```
├── .github/workflows/deploy-gh-pages.yml   GitHub Pages CI
├── public/                                 Static files (resume PDF, OG image, favicon)
├── src/
│   ├── assets/                             Portrait images (bundled + hashed)
│   ├── components/
│   │   ├── sections/                       Hero, About, Skills, Experience, Projects,
│   │   │                                   Architecture, Education, Contact
│   │   ├── three/NeuralBackground.tsx      R3F neural-network scene (lazy-loaded)
│   │   ├── ui/                             Shared UI (headings, tech logos, flow diagrams)
│   │   ├── Assistant.tsx                   "Ask My Portfolio" chat UI
│   │   ├── BelowFold.tsx                   Code-split content below the hero
│   │   ├── Navbar.tsx / Footer.tsx
│   ├── data/portfolio.ts                   ← ALL CONTENT
│   ├── data/types.ts                       Content types
│   ├── hooks/                              Theme, active section, 3D capability check
│   ├── lib/assistant.ts                    Local Q&A engine
│   ├── lib/techIcons.ts                    Skill name → brand logo mapping
│   ├── index.css                           Design tokens, Tailwind layers
│   └── App.tsx / main.tsx
├── index.html                              SEO, Open Graph, JSON-LD
├── vite.config.ts  tsconfig*.json  vercel.json  netlify.toml  .env.example
```

---

## 6. Performance & accessibility notes

- Three.js (~244 KB gzipped) loads **only** after the page has finished loading and the browser is idle, and only on
  devices ≥768px wide with ≥4 CPU cores, WebGL and no reduced-motion or data-saver preference. Everyone else gets a static gradient.
  The scene pauses when scrolled off-screen and lowers its resolution if frame rate drops.
- Content below the hero is code-split; fonts are self-hosted (no third-party requests).
- All animations respect `prefers-reduced-motion`. Every control is keyboard-accessible, with visible focus and a skip link.

**Measured Lighthouse scores** (local production build via `vite preview`, Lighthouse 12):

| Preset | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- |
| Desktop | 100 | 100 | 100 | 100 |
| Mobile (simulated slow 4G, 4× CPU throttle) | 88 | 100 | 100 | 100 |

Scores on a real CDN (Vercel/Netlify) will differ. Re-test after deploying.

---

## 7. Upgrading the assistant to a real LLM (optional)

`src/lib/assistant.ts` is fully local. To use an LLM later, create a **serverless function** (e.g. `api/ask.ts` on Vercel)
that holds your API key in a server-side environment variable, sends the question plus the content of `portfolio.ts`
as grounding context, and instructs the model to answer only from that context. Call that endpoint from `Assistant.tsx`.
Never call an LLM API directly from the browser with a key.
