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

## Deployment

Pushes to `main` trigger [`.github/workflows/pages.yml`](.github/workflows/pages.yml), which builds the site with Jekyll and publishes it via GitHub Pages (GitHub Actions deployment). The custom domain (`gatitopirata.com`) is configured via the [`CNAME`](CNAME) file.

The repository's **Settings → Pages → Build and deployment → Source** must be set to **GitHub Actions** for this workflow's output to be published.
