import { downloadBlob, renderCanvas } from "@/lib/export-design";
import { SIZES } from "@/lib/studio-data";

const CANDIDATES = ["video/mp4;codecs=avc1.42E01E", "video/mp4", "video/webm;codecs=vp9", "video/webm"];

// The browser's own encoder decides the container: MP4 where supported, WebM otherwise.
export function reelMime() {
  if (typeof window === "undefined" || typeof MediaRecorder === "undefined") return "";
  return CANDIDATES.find((type) => MediaRecorder.isTypeSupported?.(type)) || "";
}

export const reelFormat = () => {
  const mime = reelMime();
  if (!mime) return "";
  return mime.includes("mp4") ? "MP4" : "WebM";
};

// Renders a genuine 6-second animated reel on a canvas and records it with MediaRecorder.
export async function exportReel(design, onProgress) {
  const mime = reelMime();
  if (!mime) throw new Error("This browser can't record video. Try Chrome, Edge or Safari.");
  if (typeof MediaRecorder === "undefined") throw new Error("This browser can't record video.");

  const source = await renderCanvas(design, 2);
  const { w, h } = SIZES[design.layout] || SIZES.portrait;
  const width = 1080;
  const height = Math.round((h / w) * width / 2) * 2;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  const stream = canvas.captureStream(30);
  const recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 6000000 });
  const chunks = [];
  recorder.ondataavailable = (event) => {
    if (event.data.size) chunks.push(event.data);
  };
  const stopped = new Promise((resolve) => {
    recorder.onstop = resolve;
  });
  recorder.start(100);

  const duration = 6000;
  const start = performance.now();
  const particles = Array.from({ length: 28 }, (_, i) => ({
    x: ((i * 37) % 100) / 100,
    y: ((i * 53) % 100) / 100,
    r: 1 + ((i * 7) % 10) / 4,
    speed: 0.1 + ((i * 13) % 30) / 100,
  }));

  await new Promise((resolve) => {
    const frame = () => {
      const t = Math.min(1, (performance.now() - start) / duration);
      context.fillStyle = "#f6f1e8";
      context.fillRect(0, 0, width, height);

      const zoom = 1 + 0.06 * t;
      const fade = Math.min(1, t * 3.4);
      const dw = width * zoom * 0.94;
      const dh = dw * (source.height / source.width);
      context.globalAlpha = fade;
      context.drawImage(source, (width - dw) / 2, (height - dh) / 2, dw, dh);
      context.globalAlpha = 1;

      const sparkle = Math.sin(t * Math.PI) * 0.55;
      particles.forEach((particle) => {
        const py = 1 - ((particle.y + t * particle.speed) % 1);
        context.beginPath();
        context.fillStyle = `rgba(197,160,89,${sparkle})`;
        context.arc(particle.x * width, py * height, particle.r, 0, Math.PI * 2);
        context.fill();
      });

      const vignette = context.createRadialGradient(width / 2, height / 2, height * 0.28, width / 2, height / 2, height * 0.78);
      vignette.addColorStop(0, "rgba(44,34,30,0)");
      vignette.addColorStop(1, "rgba(44,34,30,0.18)");
      context.fillStyle = vignette;
      context.fillRect(0, 0, width, height);

      onProgress?.(t);
      if (t < 1) requestAnimationFrame(frame);
      else resolve();
    };
    requestAnimationFrame(frame);
  });

  recorder.stop();
  await stopped;
  stream.getTracks().forEach((track) => track.stop());

  const type = mime.split(";")[0];
  const extension = type === "video/mp4" ? "mp4" : "webm";
  downloadBlob(new Blob(chunks, { type }), `invitation-reel.${extension}`);
  return extension;
}