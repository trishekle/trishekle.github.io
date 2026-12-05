# Trisha Dandapat’s portfolio

A static Astro site about applied AI, data science, and product. The homepage contains project write-ups, experience, interests, an about section, questions for future notes, and contact links.

## Run locally

Use Node.js 22.12+ (22.x) or 24 LTS and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Astro, usually http://localhost:4321.

```sh
npm run check
npm run build
npm run preview
```

`npm run check` checks Astro and TypeScript files. The production preview serves the generated files from `dist/`.

## Edit content

- `src/content.ts` holds the headline, current focus, project copy and links, Bayes project status, experience, education, interests, biography, and note topics.
- To replace the About portrait, put the new image in `public/` and update `site.profileImage` and its alt text. The display crop is square and aligned to the right for the current landscape photo.
- Fill in `site.contact.linkedin` with the full LinkedIn URL and `site.contact.email` with an email address when ready. Each link appears once its value is set.
- `src/styles/global.css` holds the type, color, and layout styles. `src/components/ProjectVisual.astro` contains the conceptual project diagrams.

## Deploy

### GitHub Pages

For the account site, use the repository `trishekle.github.io`. In **Settings → Pages**, select **GitHub Actions** as the source. The workflow at `.github/workflows/pages.yml` type-checks, builds, and deploys each push to `main`. It reads the live origin and base path from Pages.

If you own a custom domain, add it under **Settings → Pages → Custom domain** and configure its DNS using the [GitHub Pages custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Once Pages confirms the DNS setup, enable HTTPS and rerun the workflow to refresh the canonical URL.

### Other static hosts

Use the Astro preset on a static host. Set the build command to `npm run build` and the publish directory to `dist`. You can also upload the contents of `dist/` to a static server. Configure the host to serve `404.html` with HTTP status 404 for missing routes if it does not do so automatically.

Before building, set the host’s `SITE_URL` environment variable to the production origin, such as `https://example.com`, to generate the canonical and Open Graph URLs. For subpath hosting, also set `SITE_BASE_PATH` to the path, such as `/portfolio/`, so the 404 links and assets resolve correctly.
