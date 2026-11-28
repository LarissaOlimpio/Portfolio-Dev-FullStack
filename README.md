<div align="center">

# 👩‍💻 larissa.dev

### Personal portfolio of a Full Stack Developer

Bilingual (PT/EN), responsive, with a contact form that sends real emails through a secure serverless function.

[![Live site](https://img.shields.io/badge/🌐_Live_site-larissa--portfolio--seven.vercel.app-2548e8?style=for-the-badge)](https://larissa-portfolio-seven.vercel.app)



https://github.com/user-attachments/assets/b0476120-f632-4e6d-8273-f48bfa0f4d49



</div>

---

## ✨ Features

- 🌗 **Light and dark mode**, with readable typography and AA contrast
- 🌍 **Bilingual interface** (Portuguese and English) with a language switch
- 📱 **Fully responsive** layout
- 🗂️ Sections for **About, Projects, Volunteer work and Contact**
- 📬 **Contact form** with client and server validation, honeypot spam protection and clear success/error states
- 🔐 **Serverless API** (`/api/contact`) that sends messages to my inbox via Resend, so the API key never reaches the browser
- ♿ **Accessible** form (labels, keyboard navigation)

## 🛠️ Tech stack

| Area | Technology |
| ---- | ---------- |
| 🎨 Frontend | React, TypeScript, Vite |
| ⚙️ Backend (serverless) | Vercel Functions (Node.js, TypeScript) |
| 📧 Email | Resend REST API |
| 📦 Package manager | pnpm (workspace) |
| ☁️ Hosting | Vercel |

## 📬 How the contact form works

<img width="2400" height="960" alt="contact-flow" src="https://github.com/user-attachments/assets/22fa1512-fdf1-440f-8844-574213a44fb0" />



1. The visitor fills in name, email and message.
2. The form is validated in the browser, then sent as JSON to `/api/contact`.
3. The function ignores bot submissions (hidden honeypot field), validates everything again on the server, and sends a **plain-text** email through Resend with `reply_to` set to the visitor's address.
4. The page shows a success or error message.

**🔒 Security decisions**

- The Resend key lives only in Vercel environment variables (never with the `VITE_` prefix, which would expose it in the browser).
- Server-side validation with length limits, so security does not depend on the frontend.
- Emails are sent as plain text, so visitors cannot inject HTML into my inbox.

## 🗂️ Project structure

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

## 🚀 Getting started

### 📋 Requirements

- Node.js 20 or newer
- [pnpm](https://pnpm.io/) (`npm i -g pnpm`)

### ▶️ Run locally

```bash
git clone git@github.com:LarissaOlimpio/Portfolio-Dev-FullStack.git
cd Portfolio-Dev-FullStack
pnpm install
pnpm dev
```

Open the address shown in the terminal (usually `http://localhost:5173`).

> [!NOTE]
> `pnpm dev` runs the frontend only. The Vite dev server does not execute the `api/` folder, so the contact form will not send emails locally.

### 🧪 Test the contact form locally

```bash
npm i -g vercel
vercel link
vercel env pull .env.local
vercel dev
```

`vercel dev` runs the frontend and the `api/` function together.

## 🔐 Environment variables

Copy `.env.example` and fill in the values, or set them in Vercel under **Settings → Environment Variables**.

| Variable | Description |
| -------- | ----------- |
| `RESEND_API_KEY` | API key created in the Resend dashboard |
| `CONTACT_TO_EMAIL` | Email address that receives the messages |

> [!WARNING]
> Never commit real keys. `.env` and `.env.local` are ignored by git.

> [!TIP]
> With the default `onboarding@resend.dev` sender, Resend only delivers to the email used to create the Resend account. To send to any address, verify your own domain in Resend and change the `from` field in `api/contact.ts`.





## 👩‍💻 Author

**Larissa** · Full Stack Developer (Java/Spring Boot, React, TypeScript)
