# NovelVerse

A static publishing and reading website hosted on GitHub Pages.

## Stack

- Astro static site generation
- Markdown book chapters and JSON metadata
- GitHub Actions deployment to GitHub Pages
- Progressive Web App offline reading

## Development

```bash
npm install
npm run dev
```

## Publishing

Add a book under `src/content/books/`, then commit and push to `main`. GitHub Actions builds and deploys the site.
