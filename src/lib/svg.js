// Builds the invitation as a standalone SVG string. The same markup powers the
// live preview, the SVG download, and the PNG / JPG / PDF / reel exports, so what
// you see on screen is exactly what gets downloaded.

import { PALETTES, SIZES, fontStack } from "@/lib/studio-data";
import { copyFor, formatDate, formatTime } from "@/lib/i18n";

const esc = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const wrap = (text, maxChars) => {
  const words = String(text || "").split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  words.forEach((word) => {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  });
  if (line) lines.push(line);
  return lines.length ? lines : [""];
};

const flower = (accent) => {
  const petals = [0, 72, 144, 216, 288]
    .map((angle) => `<g transform="rotate(${angle})"><path d="M0 -10C6 -6 6 4 0 9C-6 4 -6 -6 0 -10Z" fill="${accent}" opacity=".8"/></g>`)
    .join("");
  return `<g transform="translate(28,28) scale(.9)">${petals}<circle r="1.8" fill="${accent}"/></g>`;
};

const patternDefs = (kind, accent) => {
  if (!kind || kind === "none") return "";
  if (kind === "dots") {
    return `<pattern id="pat" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="15" cy="15" r="2.1" fill="${accent}"/></pattern>`;
  }
  if (kind === "grain") {
    return `<pattern id="pat" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1" fill="${accent}"/><circle cx="13" cy="12" r=".9" fill="${accent}"/></pattern>`;
  }
  if (kind === "lines") {
    return `<pattern id="pat" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="18" stroke="${accent}" stroke-width="1"/></pattern>`;
  }
  if (kind === "damask") {
    return `<pattern id="pat" width="78" height="78" patternUnits="userSpaceOnUse"><g fill="none" stroke="${accent}" stroke-width="1.1"><path d="M39 12c9 8 15 15 15 24 0 10-7 17-15 17s-15-7-15-17c0-9 6-16 15-24Z"/><path d="M39 22v26M28 35h22"/></g></pattern>`;
  }
  if (kind === "lattice") {
    return `<pattern id="pat" width="46" height="46" patternUnits="userSpaceOnUse"><g fill="none" stroke="${accent}" stroke-width="1"><path d="M23 2L44 23L23 44L2 23Z"/><circle cx="23" cy="23" r="3"/></g></pattern>`;
  }
  if (kind === "mandala") {
    return `<pattern id="pat" width="128" height="128" patternUnits="userSpaceOnUse"><g transform="translate(64,64)" fill="none" stroke="${accent}" stroke-width="1.1"><circle r="42"/><circle r="30"/><circle r="16"/><path d="M0 -44V-30M0 44V30M-44 0H-30M44 0H30M-30 -30L-21 -21M30 30L21 21M30 -30L21 -21M-30 30L-21 21"/></g>${flower(accent)}</pattern>`;
  }
  if (kind === "paisley") {
    return `<pattern id="pat" width="96" height="96" patternUnits="userSpaceOnUse"><g fill="none" stroke="${accent}" stroke-width="1.2"><path d="M30 74c-16-4-24-20-18-34 6-13 22-17 32-8 9 8 6 22-5 25-8 2-13-4-11-10"/><path d="M24 52c6-2 10-8 9-14"/></g><g transform="translate(66,34) scale(.55)" fill="none" stroke="${accent}" stroke-width="1.6"><path d="M30 74c-16-4-24-20-18-34 6-13 22-17 32-8 9 8 6 22-5 25-8 2-13-4-11-10"/></g></pattern>`;
  }
  return `<pattern id="pat" width="110" height="110" patternUnits="userSpaceOnUse">${flower(accent)}<g transform="translate(78,80) scale(.72)">${flower(accent)}</g></pattern>`;
};

const filigree = (accent, k) => `<g fill="none" stroke="${accent}" stroke-width="${1.5 * k}" stroke-linecap="round">
  <path d="M4 66C4 31 31 4 66 4"/>
  <path d="M4 45C4 22 22 4 45 4"/>
  <path d="M14 14c11 0 19 8 19 19 0 6-4 10-9 10"/>
  <circle cx="4" cy="66" r="${2.2 * k}" fill="${accent}" stroke="none"/>
</g>`;

const motif = (cx, y, accent, k) => `<g transform="translate(${cx},${y}) scale(${k})" fill="none" stroke="${accent}" stroke-width="1.4">
  <path d="M0 -14 L10 0 L0 14 L-10 0 Z"/>
  <path d="M-11 0H-25M11 0H25"/>
  <circle cx="-27" cy="0" r="2.2" fill="${accent}" stroke="none"/>
  <circle cx="27" cy="0" r="2.2" fill="${accent}" stroke="none"/>
</g>`;

const mandala = (cx, cy, accent, k) => `<g transform="translate(${cx},${cy}) scale(${k})" fill="none" stroke="${accent}" stroke-width="1.2">
  <circle r="26"/><circle r="19"/><circle r="7"/>
  ${[0, 45, 90, 135, 180, 225, 270, 315]
    .map((angle) => `<path d="M0 -19C5 -15 5 -9 0 -5C-5 -9 -5 -15 0 -19Z" transform="rotate(${angle})" fill="${accent}" opacity=".5" stroke="none"/>`)
    .join("")}
</g>`;

const toran = (w, inset, accent, k) => {
  const start = inset + 26 * k;
  const span = w - (inset + 26 * k) * 2;
  const count = 15;
  const leaves = Array.from({ length: count }, (_, i) => {
    const x = start + (span / (count - 1)) * i;
    const size = (i % 2 === 0 ? 7 : 5) * k;
    return `<ellipse cx="${x}" cy="${inset + 30 * k + size}" rx="${size * 0.55}" ry="${size}" fill="${accent}" opacity=".5"/>`;
  }).join("");
  return `<line x1="${start - 8 * k}" y1="${inset + 22 * k}" x2="${w - start + 8 * k}" y2="${inset + 22 * k}" stroke="${accent}" stroke-width="${1.2 * k}" opacity=".7"/>${leaves}`;
};

const laurel = (x, y, accent, flip, k) => {
  const leaves = [0, 1, 2, 3, 4]
    .map((i) => {
      const px = 4 + i * 7.5;
      const py = 34 - i * 8;
      return `<path d="M${px} ${py}c7-5 8-13 2-17-7 3-9 11-2 17Z" fill="${accent}" opacity=".55" stroke="none"/>`;
    })
    .join("");
  return `<g transform="translate(${x},${y}) scale(${flip * k},${k})" fill="none" stroke="${accent}" stroke-width="1.2">
    <path d="M0 40C6 22 18 8 34 0"/>${leaves}
  </g>`;
};

const rule = (cx, y, accent, align, k) => {
  const len = 46 * k;
  const gap = 12 * k;
  const d = 6 * k;
  const lines =
    align === "center"
      ? `<line x1="${cx - len}" y1="${y}" x2="${cx - gap}" y2="${y}"/><line x1="${cx + gap}" y1="${y}" x2="${cx + len}" y2="${y}"/>`
      : `<line x1="${cx}" y1="${y}" x2="${cx + (align === "left" ? len * 2 : -len * 2)}" y2="${y}"/>`;
  return `<g stroke="${accent}" stroke-width="1.2"><g>${lines}</g><path d="M${cx} ${y - d}l${d} ${d}-${d} ${d}-${d}-${d}Z" fill="${accent}" stroke="none"/></g>`;
};

const textLines = ({ x, y, lines, size, font, fill, anchor, spacing = 0, italic = false, weight = 400, opacity = 1, lh = 1.35 }) => {
  const tspans = lines
    .map((line, i) => `<tspan x="${x}"${i ? ` dy="${size * lh}"` : ""}>${esc(line)}</tspan>`)
    .join("");
  return `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}"${italic ? ' font-style="italic"' : ""}${spacing ? ` letter-spacing="${spacing}"` : ""} opacity="${opacity}">${tspans}</text>`;
};

const shapePath = (shape, x, y, w, h) => {
  if (shape === "circle") {
    const r = Math.min(w, h) / 2;
    const cx = x + w / 2;
    const cy = y + h / 2;
    return `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  }
  if (shape === "rect") {
    const r = Math.min(10, w / 8);
    return `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
  }
  const r = w / 2;
  return `M${x} ${y + h}V${y + r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h}Z`;
};

export function buildSvg(design, options = {}) {
  const size = SIZES[design.layout] || SIZES.portrait;
  const { w, h } = size;
  const k = size.scale;
  const palette = PALETTES.find((p) => p.id === design.paletteId) || PALETTES[0];
  const bg = design.background || palette.bg;
  const accent = design.accent || palette.accent;
  const ink = design.textColor || palette.ink;
  const lang = design.language || "en";
  const copy = copyFor(lang, design.occasion);
  const heading = fontStack(design.fontHeading);
  const body = fontStack(design.fontBody);
  const hs = Number(design.headingScale) || 1;
  const bs = Number(design.bodyScale) || 1;
  const align = design.align || "center";
  const anchor = align === "center" ? "middle" : align === "left" ? "start" : "end";
  const padX = Math.round(w * 0.12);
  const cx = align === "center" ? w / 2 : align === "left" ? padX : w - padX;

  const partner1 = (design.partner1 || "").trim();
  const partner2 = (design.partner2 || "").trim();
  const couple = ["wedding", "engagement", "anniversary"].includes(design.occasion) && !!partner2;
  const host = (design.hostLine || "").trim() || copy.host;
  const invite = (design.inviteLine || "").trim() || copy.invite;
  const event = (design.eventLabel || "").trim() || copy.event;
  const message = (design.message || "").trim() || copy.message;
  const closing = (design.closing || "").trim() || copy.closing;
  const dateText = formatDate(design.date, lang);
  const timeText = formatTime(design.time);
  const venue = (design.venue || "").trim();

  const photo = design.photo?.url ? design.photo : null;
  const photoW = Math.min(w * (design.layout === "landscape" ? 0.3 : 0.5), 350 * k);
  const photoH = design.layout === "landscape" ? photoW * 0.68 : photoW * 0.76;

  const longest = Math.max(partner1.length, partner2.length, 1);
  const nameFit = longest > 16 ? 0.64 : longest > 12 ? 0.78 : longest > 9 ? 0.9 : 1;
  const nameSize = Math.round((couple ? 74 : 62) * k * hs * nameFit);
  const ampSize = Math.round(38 * k * hs);
  const hostSize = Math.round(14 * k * bs);
  const inviteSize = Math.round(12 * k * bs);
  const eventSize = Math.round(27 * k * hs * (event.length > 18 ? 0.78 : 1));
  const dateSize = Math.round(15 * k * bs);
  const venueSize = Math.round(19 * k * hs * (venue.length > 30 ? 0.85 : 1));
  const messageSize = Math.round(17 * k * bs);
  const closingSize = Math.round(12 * k * bs);
  const maxTextW = w - padX * 2;

  const hostLines = wrap(host, Math.max(22, Math.floor(maxTextW / (hostSize * 0.62))));
  const inviteLines = wrap(invite, Math.max(24, Math.floor(maxTextW / (inviteSize * 0.58))));
  const messageLines = wrap(message, Math.max(18, Math.floor(maxTextW / (messageSize * 0.52))));
  const venueLines = wrap(venue, Math.max(16, Math.floor(maxTextW / (venueSize * 0.56))));

  const heights = [
    photo ? photoH + 44 * k : 0,
    hostLines.length * hostSize * 1.7,
    48 * k,
    nameSize * 1.14,
    couple ? ampSize * 1.3 : 0,
    couple ? nameSize * 1.14 : 0,
    46 * k,
    inviteLines.length * inviteSize * 1.7 + 8 * k,
    eventSize * 1.6,
    dateText ? dateSize * 1.95 : 0,
    timeText ? dateSize * 1.8 : 0,
    venueLines.length * venueSize * 1.45 + 6 * k,
    messageLines.length * messageSize * 1.6 + 16 * k,
    closingSize * 2.3,
  ];
  const total = heights.reduce((a, b) => a + b, 0);
  let y = Math.max(72 * k, (h - total) / 2);

  const parts = [];

  // Photo
  if (photo) {
    const fx = (w - photoW) / 2;
    const fy = y + 8 * k;
    const clip = shapePath(photo.shape, fx, fy, photoW, photoH);
    const zoom = Math.max(1, Number(photo.zoom) || 1);
    const dx = (((Number(photo.x) || 50) - 50) / 100) * photoW * (zoom - 1) * 1.15;
    const dy = (((Number(photo.y) || 50) - 50) / 100) * photoH * (zoom - 1) * 1.15;
    const iw = photoW * zoom;
    const ih = photoH * zoom;
    parts.push(`<clipPath id="photoClip"><path d="${clip}"/></clipPath>`);
    parts.push(`<g data-photo="1" clip-path="url(#photoClip)">
      <image x="${fx + (photoW - iw) / 2 + dx}" y="${fy + (photoH - ih) / 2 + dy}" width="${iw}" height="${ih}" href="${esc(photo.url)}" preserveAspectRatio="xMidYMid slice"/>
    </g>`);
    parts.push(`<path d="${clip}" fill="none" stroke="${accent}" stroke-width="${1.8 * k}" opacity=".85"/>`);
    y += photoH + 44 * k;
  }

  // Host line
  parts.push(textLines({ x: cx, y: y + hostSize, lines: hostLines, size: hostSize, font: body, fill: accent, anchor, spacing: 2.4 * k, weight: 500, lh: 1.7 }));
  y += hostLines.length * hostSize * 1.7;

  // Motif + optional laurel
  if (design.ornament === "mandala") {
    parts.push(mandala(cx, y + 26 * k, accent, k));
  } else {
    parts.push(motif(cx, y + 24 * k, accent, k));
  }
  if (design.ornament === "wreath") {
    parts.push(laurel(cx - 62 * k, y + 18 * k, accent, -1, k * 0.9));
    parts.push(laurel(cx + 62 * k, y + 18 * k, accent, 1, k * 0.9));
  }
  y += 48 * k;

  // Names
  parts.push(textLines({ x: cx, y: y + nameSize * 0.86, lines: [partner1], size: nameSize, font: heading, fill: ink, anchor, weight: 500 }));
  y += nameSize * 1.14;
  if (couple) {
    parts.push(textLines({ x: cx, y: y + ampSize * 0.8, lines: ["&"], size: ampSize, font: heading, fill: accent, anchor, italic: true }));
    y += ampSize * 1.3;
    parts.push(textLines({ x: cx, y: y + nameSize * 0.86, lines: [partner2], size: nameSize, font: heading, fill: ink, anchor, weight: 500 }));
    y += nameSize * 1.14;
  }

  // Rule
  parts.push(rule(cx, y + 22 * k, accent, align, k));
  y += 46 * k;

  // Invite line
  parts.push(textLines({ x: cx, y: y + inviteSize, lines: inviteLines, size: inviteSize, font: body, fill: ink, anchor, opacity: 0.72, spacing: 1.1 * k, lh: 1.7 }));
  y += inviteLines.length * inviteSize * 1.7 + 8 * k;

  // Event
  parts.push(textLines({ x: cx, y: y + eventSize * 0.9, lines: [event.toUpperCase()], size: eventSize, font: heading, fill: accent, anchor, spacing: 3.4 * k, weight: 500 }));
  y += eventSize * 1.6;

  if (dateText) {
    parts.push(textLines({ x: cx, y: y + dateSize, lines: [dateText.toUpperCase()], size: dateSize, font: body, fill: ink, anchor, opacity: 0.88, spacing: 1.4 * k, lh: 1.9 }));
    y += dateSize * 1.95;
  }
  if (timeText) {
    parts.push(textLines({ x: cx, y: y + dateSize, lines: [timeText], size: dateSize, font: body, fill: ink, anchor, opacity: 0.88, lh: 1.8 }));
    y += dateSize * 1.8;
  }
  if (venue) {
    parts.push(textLines({ x: cx, y: y + venueSize, lines: venueLines, size: venueSize, font: heading, fill: ink, anchor, lh: 1.45 }));
    y += venueLines.length * venueSize * 1.45 + 6 * k;
  }

  parts.push(textLines({ x: cx, y: y + messageSize, lines: messageLines, size: messageSize, font: heading, fill: ink, anchor, italic: true, opacity: 0.8, lh: 1.6 }));
  y += messageLines.length * messageSize * 1.6 + 16 * k;

  parts.push(textLines({ x: cx, y: y + closingSize, lines: [closing.toUpperCase()], size: closingSize, font: body, fill: accent, anchor, spacing: 3.2 * k, weight: 500, lh: 2.3 }));

  // Frame + ornaments
  const inset = Math.round(28 * k);
  const frame = `<rect x="${inset}" y="${inset}" width="${w - inset * 2}" height="${h - inset * 2}" fill="none" stroke="${accent}" stroke-width="${1.8 * k}" opacity=".8"/>
    <rect x="${inset + 9 * k}" y="${inset + 9 * k}" width="${w - (inset + 9 * k) * 2}" height="${h - (inset + 9 * k) * 2}" fill="none" stroke="${accent}" stroke-width="${0.8 * k}" opacity=".35"/>`;

  const cornerArcs = `<g fill="none" stroke="${accent}" stroke-width="1" opacity=".14">
    <circle cx="${inset}" cy="${inset}" r="${58 * k}"/>
    <circle cx="${w - inset}" cy="${h - inset}" r="${58 * k}"/>
  </g>`;

  let ornaments = "";
  if (design.ornament === "corners") {
    const f = filigree(accent, k);
    ornaments = `<g transform="translate(${inset + 14 * k},${inset + 14 * k})">${f}</g>
      <g transform="translate(${w - inset - 14 * k},${inset + 14 * k}) scale(-1,1)">${f}</g>
      <g transform="translate(${inset + 14 * k},${h - inset - 14 * k}) scale(1,-1)">${f}</g>
      <g transform="translate(${w - inset - 14 * k},${h - inset - 14 * k}) scale(-1,-1)">${f}</g>`;
  } else if (design.ornament === "arch") {
    const ax = inset + 26 * k;
    const aw = w - ax * 2;
    const ay = inset + 26 * k;
    const ah = h - ay * 2;
    const ar = aw / 2;
    ornaments = `<path d="M${ax} ${ay + ah}V${ay + ar}A${ar} ${ar} 0 0 1 ${ax + aw} ${ay + ar}V${ay + ah}" fill="none" stroke="${accent}" stroke-width="${1.2 * k}" opacity=".55"/>`;
  } else if (design.ornament === "toran") {
    ornaments = toran(w, inset, accent, k);
  } else if (design.ornament === "rule") {
    ornaments = `<line x1="${inset + 34 * k}" y1="${inset + 40 * k}" x2="${w - inset - 34 * k}" y2="${inset + 40 * k}" stroke="${accent}" stroke-width="1" opacity=".45"/>
      <line x1="${inset + 34 * k}" y1="${h - inset - 40 * k}" x2="${w - inset - 34 * k}" y2="${h - inset - 40 * k}" stroke="${accent}" stroke-width="1" opacity=".45"/>`;
  }

  const fontCss = options.fontCss ? `<style>${options.fontCss}</style>` : "";
  const pattern = design.pattern && design.pattern !== "none" ? patternDefs(design.pattern, accent) : "";
  const patternRect = pattern
    ? `<rect width="${w}" height="${h}" fill="url(#pat)" opacity="${Number(design.patternOpacity ?? 0.35)}"/>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Invitation design preview">
  <defs>${fontCss}${pattern}</defs>
  <rect width="${w}" height="${h}" fill="${bg}"/>
  ${patternRect}
  ${cornerArcs}
  ${frame}
  ${ornaments}
  ${parts.join("\n  ")}
</svg>`;
}

export const svgDataUrl = (markup) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;