---
name: invitation-reel-studio
description: Create polished short-form wedding, engagement, birthday, and event invitation reels from client details. Use when asked to create, automate, template, or produce invitation reels in Royal, Minimal, or Floral styles, including multiple style options from the same event data.
---

# Invitation Reel Studio

Create a client-ready invitation reel from one structured event brief. Prioritize correct event details, elegant motion, readable typography, and a finished export. Do not promise a fixed turnaround or price; those depend on the assets, revisions, and environment.

## Core behavior

- Reuse the same event data across all requested styles. Never retype or independently invent event facts for each version.
- Produce three distinct directions when requested: **Royal**, **Minimal**, and **Floral**.
- Keep the invite itself the focus. Avoid clutter, excessive transitions, random decorative graphics, and AI-looking faces or fake photographs.
- Never invent names, dates, venue, RSVP contacts, family names, religious details, or event timings.
- Preserve spelling, capitalization, date format, and wording exactly as provided. If two details conflict, ask before rendering.
- Use user-provided photos, logos, and assets when supplied. Do not alter people's identity or facial features. If no photos are supplied, use typography, tasteful abstract shapes, or non-photorealistic illustration instead of generating fake couple portraits.
- Do not publish, send, or message a client without explicit approval.

## Intake

Collect only missing essential information. The event brief should include:

- Event type and names
- Date and time
- Venue and city
- RSVP/contact details, if desired
- Preferred language(s)
- Desired duration and aspect ratio (default: 20 seconds, vertical 9:16)
- Photos, logo, reference, or brand assets (optional)
- Any exact wording that must appear

If the user provides a caption, message, document, or image with the event details, extract from that source and confirm uncertain text rather than guessing.

## Workflow

### 1. Normalize the brief

Create a single source-of-truth data object. Keep unknown fields empty and omit them from the video.

Example:

```json
{
  "event_type": "wedding",
  "names": ["Name One", "Name Two"],
  "date": "DD Month YYYY",
  "time": "",
  "venue": "Venue, City",
  "rsvp": "",
  "language": "English",
  "duration_seconds": 20,
  "aspect_ratio": "9:16"
}
```

Before rendering, show the extracted details for approval if the source is unclear or if the output is intended for a real client.

### 2. Build a short storyboard

Use a simple 4–6 scene structure, adjusted to the event and duration:

1. Opening: a quiet visual cue or short invitation line
2. Names / main announcement
3. Event date and time
4. Venue
5. RSVP or closing invitation
6. Optional end card

Each scene should have one main message. Keep names and dates on screen long enough to read. Use transitions that support the style, not a transition on every cut.

### 3. Create three style directions

**Royal**
- Deep burgundy, midnight navy, warm ivory, restrained gold accents
- Elegant serif headline paired with a clean supporting font
- Slow reveal, subtle shimmer or ornamental linework
- Use decorative motifs sparingly; avoid ornate frames that reduce readability

**Minimal**
- Warm white, black, muted neutral, one accent color
- Strong typographic hierarchy and generous negative space
- Smooth cuts, gentle scale or fade motion
- No unnecessary icons, mockups, or busy backgrounds

**Floral**
- Soft cream or pastel background, botanical illustration or supplied florals
- Refined serif names with clean event details
- Gentle drift or reveal; keep floral elements away from text
- Avoid overly dense bouquets or decorative clutter

Do not mix the three styles into one reel. Make each option visually coherent.

### 4. Produce the reel

Choose the best available production path:

- If a video editor or design tool is connected, use it to build the scenes and render.
- If local project files and FFmpeg are available, create a reproducible project using HTML/CSS/SVG or image layers and render with FFmpeg.
- If no rendering tool is available, provide a complete scene-by-scene edit plan and assets rather than claiming an MP4 was created.

Default export:
- 1080 × 1920 pixels
- 9:16 vertical
- 30 fps
- H.264 MP4
- 20 seconds unless specified
- AAC audio when a licensed or user-supplied track is available

Use safe margins for text so it remains visible in Reels, Shorts, and Stories interfaces.

### 5. Music and audio

- Use user-supplied music, a properly licensed track, or a platform-cleared audio option.
- Do not download or reuse copyrighted music without permission.
- If audio is unavailable, render a silent version and clearly say so.
- Keep music below any supplied voiceover. Avoid abrupt starts and endings.

### 6. Quality check

Before delivery, verify:

- Names, date, time, venue, and RSVP are correct
- All text is readable on a phone
- No text is clipped or hidden by platform UI
- No spelling errors or accidental placeholder text remain
- Faces and photos are not distorted
- Audio is licensed/supplied and levels are comfortable
- The export plays from beginning to end
- All three versions use the exact same event data

If a render fails, report the failure and provide the project files or a corrected export. Never claim success without checking the output.

## Deliverables

When the environment supports rendering, provide:
- Royal, Minimal, and Floral MP4s (or the styles requested)
- A preview/contact sheet
- Editable project/source files
- A short note listing the exact event data used and any omitted fields

When rendering is unavailable, provide:
- A scene-by-scene storyboard with timing
- On-screen copy for each scene
- Style and motion directions
- A production-ready project structure or editor instructions

## Client-facing positioning

Describe the service as a streamlined invitation-reel workflow. Avoid guaranteed claims such as “20 minutes,” “five clients a day,” or “₹1,500 per reel” unless the user explicitly provides and approves those terms for their business. These are marketing claims, not technical guarantees.
