// Reads an uploaded photo, shrinks it and returns a JPEG data URL small enough to
// live in local storage alongside the project.
export async function preparePhoto(file) {
  if (!file) throw new Error("Please choose an image.");
  if (!file.type.startsWith("image/")) throw new Error("That file isn't an image. Please choose a JPG or PNG.");
  if (file.size > 15 * 1024 * 1024) throw new Error("That photo is larger than 15MB. Please choose a smaller one.");

  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("That photo could not be read."));
    reader.readAsDataURL(file);
  });

  const image = await new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("That photo could not be opened."));
    img.src = dataUrl;
  });

  const max = 1400;
  const scale = Math.min(1, max / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.width * scale));
  canvas.height = Math.max(1, Math.round(image.height * scale));
  canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.86);
}