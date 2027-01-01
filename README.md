# Nikon D60 Guide

Interactive manual mode simulator, mode dial walkthrough, real-life occasions guide, and printable cheat sheet for the Nikon D60 DSLR.

## View on GitHub Pages

This project builds into a pure static HTML/CSS/JS web application with relative paths (`base: './'`) so it works seamlessly on GitHub Pages.

### Option 1: Instant (using the pre-built `docs/` folder)
1. Push/sync this repository to GitHub.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select branch **`main`** and folder **`/docs`**, then click **Save**.

### Option 2: Automatic builds (using GitHub Actions)
1. Open **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. Every push to `main` automatically runs `.github/workflows/deploy.yml` and publishes the latest HTML build.

## Local Development

```bash
npm install
npm run dev
```

To rebuild the static HTML site manually:

```bash
npm run build
```
