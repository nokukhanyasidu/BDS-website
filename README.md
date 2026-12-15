# Bergh Digital Solutions

A responsive React + TypeScript website for Bergh Digital Solutions, built with Vite, Tailwind CSS, React Router, Framer Motion and Lucide React.

## Requirements

- Node.js 20+
- npm
- A Web3Forms account and access key for contact submissions

## Local development

```sh
npm ci
cp .env.example .env.local
```

Set `VITE_WEB3FORMS_ACCESS_KEY` in `.env.local` to your Web3Forms access key, then start the development server:

```sh
npm run dev
```

The site uses `HashRouter`, so pages are available at `/#/services`, `/#/portfolio`, `/#/about` and `/#/contact`.

## Web3Forms contact form setup

1. Create or sign in to your account at [Web3Forms](https://web3forms.com/).
2. Create an access key for the inbox that should receive website enquiries. Web3Forms sends submissions to the email address associated with that key.
3. Copy `.env.example` to `.env.local` and set `VITE_WEB3FORMS_ACCESS_KEY` to the access key for local development.
4. In GitHub, add a repository Actions variable named `VITE_WEB3FORMS_ACCESS_KEY` with the same key so the Pages workflow can include it in the client build.

The form posts JSON to the official Web3Forms endpoint from the browser; no backend is needed, so it works on GitHub Pages. A Web3Forms access key used in a static client-side application is public and will be visible in the built JavaScript. Do not use private credentials as this key. The recipient is configured by Web3Forms for the access key, not by the website, and actual email delivery depends on the account and inbox configuration. The form includes Web3Forms' `botcheck` honeypot and client-side required-field validation.

## Quality checks

```sh
npm run lint
npx tsc -b --pretty false
npm run test --if-present
npm run build
```

`npm run build` runs the TypeScript project checks before producing static files in `dist/`.

## GitHub Pages deployment

The production site URL is `https://nokukhanyasidu.github.io/BDS-website/`. Vite builds with the `/BDS-website/` base path, and the app uses `HashRouter` so page links and browser refreshes work on GitHub Pages.

1. Push this project to the `main` branch of the `BDS-website` repository.
2. In **Settings → Pages**, set the source to **GitHub Actions**.
3. Add a GitHub Actions repository variable named `VITE_WEB3FORMS_ACCESS_KEY` containing your Web3Forms access key.
4. Push to `main` or manually run the **Deploy to GitHub Pages** workflow.
5. After the workflow succeeds, open the Pages URL above and verify the site.

No custom domain or DNS configuration is used. The workflow does not change repository settings, DNS, or email configuration.

The deployment workflow runs lint, TypeScript checks, any configured npm test script, and the production build before deploying. This project currently has no test script, so the optional test step is a no-op.

## Project content

The portfolio cards are representative showcase content and include no invented client testimonials or performance metrics. Replace the preview imagery, descriptions and social links with approved brand assets and destinations before launch.
