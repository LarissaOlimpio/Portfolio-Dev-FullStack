# larissa.dev - Personal Portfolio

Bilingual (PT/EN) portfolio of a Full Stack Developer, with a working contact form that sends real emails through a serverless function.

**Live site:** https://[larissa-portfolio-seven.vercel.app](https://larissa-portfolio-seven.vercel.app/)

## Features

- Responsive layout with **light and dark mode**
- **Bilingual interface** (Portuguese and English) with a language switch
- Sections for About, Projects, Volunteer work and Contact
- **Contact form** with client and server validation, honeypot spam protection and clear success/error states
- **Serverless API** (`/api/contact`) that sends the message to my inbox via Resend, so the API key never reaches the browser
- Accessible form (labels, keyboard navigation) and readable typography with AA contrast

## Tech stack

| Area                 | Technology                             |
| -------------------- | -------------------------------------- |
| Frontend             | React, TypeScript, Vite                |
| Backend (serverless) | Vercel Functions (Node.js, TypeScript) |
| Email                | Resend REST API                        |
| Package manager      | pnpm (workspace)                       |
| Hosting              | Vercel                                 |

## How the contact form works

```
Browser (React form) -> POST /api/contact -> Vercel function -> Resend -> my inbox
                                                  |
                                    secrets live here (server only)
```

1. The visitor fills in name, email and message.
2. The form is validated in the browser, then sent as JSON to `/api/contact`.
3. The function ignores bot submissions (hidden honeypot field), validates everything again on the server, and sends a **plain-text** email through Resend with `reply_to` set to the visitor's address.
4. The page shows a success or error message.

Security decisions:

- The Resend key is stored only in Vercel environment variables (never with the `VITE_` prefix, which would expose it in the browser).
- Server-side validation, with length limits, does not rely on the frontend.
- Emails are sent as plain text, so visitors cannot inject HTML into my inbox.

## Project structure

```
.
├── artifacts/
│   └── larissa-portfolio/
│       ├── api/
│       │   ├── contact.ts        # Serverless function (Resend)
│       │   └── tsconfig.json     # Lets Vercel compile the api folder
│       ├── public/               # Static assets
│       ├── src/                  # React app
│       ├── .env.example          # Required environment variables
│       ├── vercel.json
│       └── vite.config.ts
├── AGENTS.md                     # Instructions for AI coding agents
├── pnpm-workspace.yaml
└── README.md
```

## Getting started

### Requirements

- Node.js 20 or newer
- [pnpm](https://pnpm.io/) (`npm i -g pnpm`)

### Run locally

```bash
git clone <repository-url>
cd Portfolio-Dev-FullStack
pnpm install
pnpm dev
```

Open the address shown in the terminal (usually `http://localhost:5173`).

> `pnpm dev` runs the frontend only. The `api/` folder is not executed by the Vite dev server, so the contact form will not send emails locally. See below to test it.

### Test the contact form locally

```bash
npm i -g vercel
vercel link
vercel env pull .env.local
vercel dev
```

`vercel dev` runs the frontend and the `api/` function together.

### Environment variables

Copy `.env.example` and fill in the values (or set them in Vercel under **Settings -> Environment Variables**):

| Variable           | Description                              |
| ------------------ | ---------------------------------------- |
| `RESEND_API_KEY`   | API key created in the Resend dashboard  |
| `CONTACT_TO_EMAIL` | Email address that receives the messages |

Never commit real keys. `.env` and `.env.local` are ignored by git.

> With the default `onboarding@resend.dev` sender, Resend only delivers to the email used to create the Resend account. To send to any address, verify your own domain in Resend and change the `from` field in `api/contact.ts`.

## Deployment (Vercel)

1. Import the repository in Vercel.
2. Set **Root Directory** to `artifacts/larissa-portfolio`.
3. Add the two environment variables above.
4. Deploy. Every push to `main` creates a new production deployment.
5. Make sure **Deployment Protection** does not block the public URL (Settings -> Deployment Protection).

## Challenges and lessons learned

| Problem                                            | Cause                                                                              | Solution                                        |
| -------------------------------------------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------- |
| `pnpm install` failed on Windows                   | A `preinstall` script used `sh`, which Windows does not have                       | Replaced it with a cross-platform approach      |
| Vercel build error: `api/contact.ts: Emit skipped` | The Vite `tsconfig.json` has `noEmit: true`, and Vercel applied it to the function | Added a separate `api/tsconfig.json`            |
| Contact form returned 502                          | The email provider rejected the request, and the log did not say why               | Logged Resend's response to find the real cause |
| Public link asked for a Vercel login               | Deployment Protection was enabled                                                  | Adjusted the protection settings                |

## Author

**Larissa** - Full Stack Developer (Java/Spring Boot, React, TypeScript)
