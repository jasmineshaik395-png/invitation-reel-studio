import { buildSvg } from "@/lib/svg";
import { SIZES } from "@/lib/studio-data";

const FAMILIES = [
  "Cormorant Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600",
  "Playfair Display:ital,wght@0,400;0,500;0,600;1,400",
  "Great Vibes",
  "Marcellus",
  "Italiana",
  "Plus Jakarta Sans:wght@400;500;600;700",
  "Noto Serif Telugu:wght@400;500;600",
  "Noto Serif Devanagari:wght@400;500;600",
];

let fontCssCache;

const toBase64 = (blob) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] || "");
    reader.onerror = () => reject(new Error("Could not embed the font."));
    reader.readAsDataURL(blob);
  });

// Fonts are embedded into the exported file so PNG/JPG/PDF match the screen exactly.
export async function getFontCss() {
  if (fontCssCache !== undefined) return fontCssCache;
  try {
    const sheets = await Promise.all(
      FAMILIES.map(async (family) => {
        try {
          const url = `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}&display=swap`;
          const response = await fetch(url);
          if (!response.ok) return "";
          return await response.text();
        } catch {
          return "";
        }
      }),
    );
    const css = sheets.join("\n");
    const urls = Array.from(new Set(css.match(/https:\/\/fonts\.gstatic\.com\/[^)"']+/g) || []));
    const pairs = await Promise.all(
      urls.map(async (url) => {
        try {
          const blob = await fetch(url).then((r) => r.blob());
          return [url, await toBase64(blob)];
        } catch {
          return [url, ""];
        }
      }),
    );
    const map = new Map(pairs);
    fontCssCache = css.replace(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g, (match, url) =>
      map.get(url) ? `url(data:font/woff2;base64,${map.get(url)})` : match,
    );
  } catch {
    fontCssCache = "";
  }
  return fontCssCache;
}

const loadImage = (markup) =>
  new Promise((resolve, reject) => {
    const blob = new Blob([markup], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("The design could not be rendered. Please try again."));
    };
    image.src = url;
  });

export async function renderCanvas(design, scale = 2) {
  const fontCss = await getFontCss();
  const markup = buildSvg(design, { fontCss });
  const { w, h } = SIZES[design.layout] || SIZES.portrait;
  const image = await loadImage(markup);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const context = canvas.getContext("2d");
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas;
}

export const canvasToBlob = (canvas, type, quality) =>
  new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("The export failed. Please try again."))), type, quality);
  });

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export async function exportImage(design, format) {
  const canvas = await renderCanvas(design, 2);
  const blob = await canvasToBlob(canvas, format === "jpg" ? "image/jpeg" : "image/png", 0.95);
  downloadBlob(blob, `invitation.${format}`);
}

export async function exportSvg(design) {
  const fontCss = await getFontCss();
  const markup = buildSvg(design, { fontCss });
  downloadBlob(new Blob([markup], { type: "image/svg+xml;charset=utf-8" }), "invitation.svg");
}

export async function exportPdf(design) {
  const canvas = await renderCanvas(design, 2);
  const { w, h } = SIZES[design.layout] || SIZES.portrait;
  const { jsPDF } = await import("jspdf");
  const pdf = new jsPDF({
    unit: "px",
    format: [w, h],
    orientation: w > h ? "landscape" : "portrait",
    hotfixes: ["px_scaling"],
  });
  pdf.addImage(canvas.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, w, h);
  pdf.save("invitation.pdf");
}