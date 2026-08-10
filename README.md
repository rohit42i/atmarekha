# Atma Rekha

Clean GitHub-ready frontend for the **Atma Rekha** manga website.

## What was cleaned

- Removed the legacy Express/MongoDB backend.
- Removed backend uploads, PDFs, image uploads, server configuration, and test API files.
- Removed the committed Vite `dist` build output.
- Removed backend-dependent admin screens from the public frontend.
- Removed the frontend's Axios/backend API dependency.
- Kept the existing visual design, navigation, animations, reader flow, reviews, comments, theme toggle, and content pages.
- Added a small local data layer so the frontend works without a server.
- Added a Supabase-ready `.env.example` without adding Supabase credentials or secrets.

## Run locally

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Build for production

```bash
npm run build
npm run preview
```

## Supabase phase

The project is intentionally **not connected to Supabase yet**. The next phase can move stories, chapters, announcements, reviews, authentication, and manga page files into:

- Supabase Database
- Supabase Auth
- Supabase Storage

No secrets are included in this repository.

## Project structure

```text
.
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   └── data/
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```
