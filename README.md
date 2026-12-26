<img src="assets/icon.svg" width="64" height="64" alt="adamczewski.me">

# adamczewski.me

Personal website for Robert Adamczewski (`rogreyroom`), an independent frontend developer specializing in Vue, Nuxt, TypeScript, and open-source AI developer tooling.

Built with Nuxt (SSG), TypeScript, and Tailwind CSS v4. Static output is written to `.output/public` for Nginx hosting on MyDevil.net.

## Project structure

- `app/config/site.ts`: Centralized content and external links. Update `links.linkedin` (or optional `links.email`) here; `nuxt.config.ts` imports this file for meta tags and the JSON-LD `Person` schema.
- `app/components/`: Page sections (`SiteHeader`, `HeroSection`, `WorkSection`, `StackSection`, `ExperienceSection`, `ContactFooter`).
- `app/composables/useTheme.ts`: Dark/light theme state with pre-paint initialization.
- `public/`: Static SEO assets (`favicon.svg`, `og-image.svg`, `robots.txt`, `sitemap.xml`).

## Local development

```bash
pnpm install
pnpm dev
```

The dev server starts at `http://localhost:3000`.

## Typecheck and static generation

```bash
pnpm typecheck
pnpm generate
```

`pnpm generate` prerenders all routes and writes static files to `.output/public/`. Preview the generated static files locally with:

```bash
npx serve .output/public
```

## Deployment to MyDevil.net

Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which runs `pnpm typecheck`, builds `.output/public/` via `pnpm generate`, and syncs it to `~/domains/adamczewski.me/public_html/` over SSH using `rsync`.

Required GitHub repository secrets:

- `MYDEVIL_HOST` (for example `s22.mydevil.net`)
- `MYDEVIL_USER` (MyDevil SSH username)
- `MYDEVIL_SSH_KEY` (private Ed25519 deploy key whose public key is in `~/.ssh/authorized_keys` on MyDevil)
- `MYDEVIL_KNOWN_HOSTS` (pinned SSH host keys for `MYDEVIL_HOST`)

For manual deployment from your machine:

```bash
pnpm generate && rsync -avz --delete .output/public/ <user>@<server>.mydevil.net:~/domains/adamczewski.me/public_html/
```

`public/.htaccess` handles the HTTP to HTTPS redirect and 404 fallback, so `--delete` safely removes stale hashed assets from older builds.
