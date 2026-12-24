# Asterfold Press

**Stories in their own orbit.**

Asterfold Press is an independent digital publishing and reading space hosted on GitHub Pages. It uses plain HTML, CSS, JavaScript, and JSON, with no database or build step required.

## Site

https://shreebalaji767.github.io/book-publishing/

## Features

- Responsive book catalogue with search and genre filters
- Individual book pages and chapter reader
- Adjustable reading text size and bookmarks
- Dark mode
- Progressive Web App shell and offline caching for saved books

## Publishing a book

1. Add a book entry to `data/books.json` with a unique `slug`, author, description, genres, and chapter file name.
2. Add its chapter JSON file under `data/chapters/`.
3. Set the book's `published` value to `true`.
4. Set `published` to `true` for each chapter that should be visible.
5. Commit and push to `main`. GitHub Pages publishes the updated static files.

The sample book is intentionally unpublished until you replace it with your own title and chapter content.
