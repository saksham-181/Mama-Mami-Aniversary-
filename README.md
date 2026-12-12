# The Foreververse ❤️ — Happy Anniversary Mama & Mami

A cinematic anniversary universe built with React, Vite, Framer Motion and CSS.
It uses deep burgundy, champagne gold, floating photographs and a connected
constellation. The experience is frontend-only: no backend,
database, paid service or account is required.

Your original files in **`images/` are never modified or deleted.** The website
copy lives in `public/assets/` and is generated from `images/` by
`scripts/prepare_media.py` (HEIC → JPG conversion included; see `MEDIA_INVENTORY.md`).

## Run locally

```powershell
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Re-prepare media (after adding photos to images/)

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python scripts\prepare_media.py
```

## Edit text & photos

- **Letter:** `src/data/letter.js`
- **All 28 original-photo assignments:** `src/data/media-registry.json`
- **Photo registry and derived experiences:** `src/data/media.js`
- **Scene components:** `src/pages/`
- **Shared animation/navigation components:** `src/components/`
- **Music:** place your MP3 at `public/assets/audio/anniversary-music.mp3`.
  No file was supplied yet, so the player stays hidden until one exists.
  Music never autoplays — it starts from the “Open Our Story” click or the
  player button and continues while navigating.

The image registry assigns 14 photographs to the Memory Universe and 14 to the
Constellation exactly once. `npm run validate-media` checks the original folder,
output files, assignments, duplicates and omissions before every build.

The website uses hash-based routes (`#/universe`, `#/constellation`, `#/letter`,
`#/surprise`) so refreshing any scene works on GitHub Pages without a server
rewrite.

## Publish on GitHub Pages (your shareable link)

1. Create a GitHub repository, then push this project to its `main` branch:

   ```powershell
   git init
   git add .
   git commit -m "Our Beautiful Journey - Happy Anniversary Mama & Mami"
   git branch -M main
   git remote add origin https://github.com/<YOUR-USERNAME>/<REPO-NAME>.git
   git push -u origin main
   ```

2. In the repo: **Settings → Pages → Source: GitHub Actions**.
   The included workflow (`.github/workflows/deploy.yml`) builds and deploys
   automatically on every push to `main`, setting Vite's base path from the
   repository name so all photo and music paths work after deployment.
3. When the **Actions** tab shows a green ✔, your link is:

   `https://<YOUR-USERNAME>.github.io/<REPO-NAME>/`

   Share that link with Mama & Mami — it opens on any phone browser.

### Manual upload alternative

1. Run `$env:VITE_BASE='/<REPO-NAME>/' ; npm run build`.
2. Upload the contents of `dist/` to a `gh-pages` branch (not the `dist/` folder
   itself).
3. In the repository, open **Settings → Pages** and select the `gh-pages` branch.
4. Open `https://<YOUR-USERNAME>.github.io/<REPO-NAME>/`.

## Mobile check

Run `npm run dev`, then open `http://<your-PC-IP>:5173` on your phone (same Wi-Fi),
or test the deployed GitHub Pages link directly.
