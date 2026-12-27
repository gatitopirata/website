# Gatito Pirata Technologies — website

Marketing site for Gatito Pirata Technologies, built with [Jekyll](https://jekyllrb.com/) and deployed to GitHub Pages.

- `/` — Spanish (default)
- `/en/` — English

Both pages are rendered from the same layout and includes, driven by bilingual copy in [`_data/es.yml`](_data/es.yml) and [`_data/en.yml`](_data/en.yml).

## Local development

```bash
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.

## Logo

[`logo/`](logo/) holds the logo files and the script that draws them. It is not published with the site. After changing `logo/build.mjs`, run it to regenerate the logo files, the link preview and the iPhone icon (it needs `brew install librsvg`):

```bash
node logo/build.mjs
```

The nav icon (`_includes/cat-icon.svg`) and `favicon.ico` are not written by the script.

## Deployment

Pushes to `main` trigger [`.github/workflows/pages.yml`](.github/workflows/pages.yml), which builds the site with Jekyll and publishes it via GitHub Pages (GitHub Actions deployment). The custom domain (`gatitopirata.com`) is configured via the [`CNAME`](CNAME) file.

The repository's **Settings → Pages → Build and deployment → Source** must be set to **GitHub Actions** for this workflow's output to be published.
