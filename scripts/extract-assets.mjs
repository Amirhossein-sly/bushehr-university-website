import fs from "node:fs";
import path from "node:path";

const sourceFile = "source-template.html";

if (!fs.existsSync(sourceFile)) {
  throw new Error("فایل source-template.html پیدا نشد.");
}

const html = fs.readFileSync(sourceFile, "utf8");

const assets = {
  "image/jpeg": {
    folder: "src/assets/images",
    names: ["hero-slide-01.jpg", "hero-slide-02.jpg"],
  },
  "image/png": {
    folder: "src/assets/images",
    names: ["university-logo.png", "bushehr-map.png"],
  },
  "image/svg+xml": {
    folder: "src/assets/icons",
    names: ["health-01.svg", "health-02.svg", "health-03.svg", "health-04.svg"],
  },
  "video/mp4": {
    folder: "src/assets/media",
    names: ["hero-video.mp4"],
  },
};

const counters = {};

const regex = /data:([^;,]+)(;base64)?,([^"]+)/g;

let match;
let extracted = 0;

while ((match = regex.exec(html)) !== null) {
  const [, mimeType, base64, data] = match;

  const config = assets[mimeType];

  if (!config) continue;

  const index = counters[mimeType] ?? 0;
  const fileName = config.names[index];

  if (!fileName) {
    throw new Error(`تعداد فایل‌های ${mimeType} بیشتر از انتظار است.`);
  }

  fs.mkdirSync(config.folder, { recursive: true });

  const content = base64
    ? Buffer.from(data, "base64")
    : Buffer.from(decodeURIComponent(data), "utf8");

  const outputPath = path.join(config.folder, fileName);

  fs.writeFileSync(outputPath, content);

  counters[mimeType] = index + 1;
  extracted++;

  console.log(`Extracted: ${outputPath}`);
}

console.log(`\nExtraction completed: ${extracted} files.`);
