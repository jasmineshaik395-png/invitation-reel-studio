# Invitation Reel Studio

A warm, traditional-Indian-inspired invitation designer: pick a template, add your
details and a photo, choose colours, patterns, fonts and ornaments, and download
the finished card as PNG, JPG, SVG or PDF — or render a short animated reel.

This is the upgraded version of the original static site. The cream / brown / gold
identity, the homepage structure and the navigation are preserved; the studio is now
a full three-pane design application.

## What's included

**Templates** — 20 ready-made designs across weddings, birthdays, engagements,
anniversaries, baby showers and graduations, including traditional Indian looks
(Kanjeevaram, Sangeet Night, Mehendi Morning, Haldi Sunshine, Pichwai Blessing).
Every template is fully editable.

**Editor**
- Live preview that updates on every keystroke (one SVG renderer powers both the
  preview and every export, so the download matches the screen exactly).
- Photo upload with arch / circle / rectangle frames, zoom, and drag-to-reposition
  directly on the preview. Photos are resized in the browser before being stored.
- Typography controls: heading and body font family, heading and body size,
  left / centre / right alignment, and text colour.
- Colour controls: 17 palettes plus custom background, accent and text colours.
- Patterns: floral, damask, dots, pinstripe, paper grain, mandala, paisley and
  jali lattice, with adjustable strength.
- Ornaments: filigree corners, arch, laurel wreath, fine rules, toran garland and
  mandala medallion.
- Portrait, square and landscape formats.
- English, Telugu and Hindi — invitation wording (host line, invitation line, event
  line, message, closing, month and weekday names) and the editor interface.
- AI message writer: drafts the personal message from the occasion, names, tone and
  any extra detail. The result lands in the editable message field.
- Undo, redo and restore-default.
- Auto-save in the browser, plus named projects you can save, reopen and delete.
- Export: PNG, JPG, SVG and PDF, plus a real 6-second animated reel recorded in the
  browser with MediaRecorder (MP4 where the browser supports it, otherwise WebM).

Nothing is uploaded anywhere. Designs live in your own browser's local storage.

## How the studio works

| Area | What it does |
| --- | --- |
| Top bar | Live-save status, language (EN / TE / HI), undo, redo, restore default, export |
| Left dock | Templates, Details, Photo, Decor, Export |
| Centre stage | The live invitation; drag the photo here to reposition it |
| Right rail (large screens) | Typography, colour, format and saved projects |

On tablets and phones the stage comes first, the panels sit underneath, and every
control stays reachable.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:3000`).

Production build:

```bash
npm run build
```

## Project structure

```
src/
├── routes/
│   ├── index.jsx            # the homepage: hero, studio, gallery, how-it-works
│   ├── login.jsx            # auth pages (needed for the AI writer)
│   ├── register.jsx
│   ├── forgot-password.jsx
│   ├── reset-password.jsx
│   └── mfa.jsx
├── components/
│   ├── site/                # header, hero, category strip, gallery, footer
│   ├── studio/              # editor shell, toolbar, stage, panels
│   └── invitation/          # the SVG invitation card
├── hooks/use-studio.js      # design state, undo/redo, autosave, projects
└── lib/
    ├── studio-data.js       # palettes, patterns, ornaments, fonts, templates
    ├── i18n.js              # English / Telugu / Hindi wording
    ├── svg.js               # the single invitation renderer
    ├── export-design.js     # PNG / JPG / SVG / PDF
    ├── export-reel.js       # canvas + MediaRecorder video
    ├── photo.js             # image resize before storing
    └── server-fns.js        # AI message writer (server function)
```

## Notes and limits

- The AI writer is the only feature that needs a server call and a signed-in user
  (it uses the app's AI credits). Everything else works signed-out, offline.
- The reel export uses the browser's own video encoder. Chrome, Edge and recent
  Safari record MP4; browsers without MP4 support fall back to WebM and the button
  says so. There is no fake MP4: the file you get is the one your browser recorded.
- Photos and projects are stored in local storage, so they belong to that browser
  and device. Very large photos are downscaled automatically to keep the save small.
- Deleting a saved project cannot be undone; the working draft is separate and keeps
  auto-saving.

## Deploying

**Recommended — publish from Base44.** This build includes a small server part (the
AI message writer) and the platform's authentication, so it runs on the Base44
runtime. Use the Publish button in the editor; the app is then live on its own URL
and you can attach a custom domain.

**GitHub.** Connect the repository in Base44 to push this source into
`jasmineshaik395-png/invitation-reel-studio` instead of copying files by hand. The
old static files (`index.html`, `styles.css`, `script.js`) are superseded by this
project.

**Vercel.** The previous version was plain HTML and could be served by Vercel
directly. This version is a React application whose build target is the Base44
runtime, and its AI writer needs the platform's server, so the same code cannot be
deployed to Vercel unchanged. If a Vercel deployment is essential, keep the current
Vercel project for the old static page, and treat the Base44 build as the live app.
