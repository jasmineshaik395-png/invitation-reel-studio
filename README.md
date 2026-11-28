# Invitation Reel Studio

A responsive, interactive invitation-design website with a live preview and downloadable SVG / print-to-PDF output. Built with plain HTML, CSS and JavaScript so it can be deployed directly to Vercel without a build step.

## Live locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

For a local development server, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to Vercel

1. Push the repository to GitHub.
2. In Vercel, choose **Add New → Project** and import this GitHub repository.
3. Set **Framework Preset** to `Other`.
4. Leave **Build Command** empty.
5. Leave **Output Directory** as `.` (the repository root).
6. Deploy. Vercel will serve `index.html` automatically.

If this repository was already imported into Vercel, push the updated files to the connected GitHub branch. Vercel should create a new deployment automatically.

## Features

- Wedding, engagement, birthday, anniversary, baby shower, graduation and other event types.
- Editable names, date, time, venue, host line and personal message.
- Royal, Minimal and Floral visual themes.
- Five accent colour choices and portrait, square and landscape layouts.
- Live invitation preview.
- Saves the current draft in browser local storage.
- Download design as SVG and print / save as PDF.
- Responsive layout for desktop and mobile.

## Project structure

```text
invitation-reel-studio/
├── index.html
├── styles.css
├── script.js
├── README.md
├── SKILL.md
└── references/
    └── example-brief.md
```

## Important scope note

This is a front-end invitation designer. It does not currently render animated MP4 reels, upload user photos, use an AI API, or store projects in a cloud database. The included `SKILL.md` is a separate Claude workflow resource. Do not claim video-generation functionality until a video-rendering service has been integrated.

## Original resource

The Claude Skill documentation and example brief are retained from the supplied resource archive. Check the original creator's license and attribution requirements before redistributing those files publicly.
