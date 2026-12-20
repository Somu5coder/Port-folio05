# Somu Maity — Personal Portfolio

Animated personal portfolio built with React, TypeScript, Tailwind CSS, and Framer Motion, configured to deploy cleanly to **GitHub Pages (`github.io`)**.

## Deploy to GitHub Pages

1. Push this repository to GitHub (`Somu5coder/PortFolio` or `Somu5coder.github.io`).
2. If you see an extra `.github/workflows/static.yml` file in your repo, **delete it** so only `.github/workflows/deploy.yml` runs.
3. In your GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. Every push to `main` automatically installs dependencies with Bun, builds `./dist`, and deploys live.

## Local Development

```bash
bun install
bun run dev
```

## Production Build

```bash
bun run build
bun run preview
```
