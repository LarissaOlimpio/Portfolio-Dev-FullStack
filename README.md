# Larissa Olimpio Portfolio

A bilingual personal portfolio for a full-stack developer.

## Stack

React, TypeScript, Vite, Tailwind CSS, and Vercel serverless functions.

## Run locally

Install dependencies from the repository root, then start the portfolio:

```bash
pnpm install
pnpm dev
```

You can also run `pnpm dev` from `artifacts/larissa-portfolio`. Local Vite defaults to port 5173 and base path `/`; no extra environment variables are needed to run the site.

## Environment variables

Set these in Vercel for the contact form:

- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL`

## Deploy

Deploy on Vercel with the Root Directory set to `artifacts/larissa-portfolio`. Add the environment variables above in the Vercel project settings.
