# Muhammad Suleman: portfolio

Live: **https://suleman96.github.io/portfolio/** · Older one-page CV: https://suleman96.github.io/cv_portfolio/

React, TypeScript, Vite and Motion. English and German.

## See it on your computer

    npm install      (first time only)
    npm run dev      then open the link it prints

## Change the content

All text, numbers, projects and jobs are in `src/data.ts`.
Each text is `['English', 'German']`. Colours are at the top of `src/styles.css`.
The photo is `public/images/portrait.webp`.

## Publish

1. Once, before the first merge: GitHub repo, Settings, Pages, Source: **GitHub Actions**.
2. Merge into `main`. The workflow in `.github/workflows/deploy.yml` builds and deploys.
