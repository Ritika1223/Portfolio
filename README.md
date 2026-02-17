# Portfolio

A beautiful, responsive portfolio built with **React**, **Tailwind CSS**, and **Vite**. All content is driven by a single JSON file—update your info without touching code.

## Features

- **Light & dark mode** — Toggle in the header; preference is saved.
- **JSON-driven content** — Edit `public/data/portfolio.json` to change biodata, experience, projects, and contact.
- **Sections**: About (biodata), Experience, Projects, Contact (email).

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Updating your data

Edit **`public/data/portfolio.json`**:

- **biodata** — name, tagline, headline, bio, location, email, social links, skills
- **experience** — list of jobs (title, company, period, description, tags)
- **projects** — list of projects (title, description, image, url, github, tags)
- **contact** — heading, subheading, email, CTA text

No code changes needed. Refresh the page after saving the JSON.

## Build for production

```bash
npm run build
npm run preview
```

Built files go to `dist/`.
"# Portfolio" 
