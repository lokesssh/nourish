// Run with: node scripts/generate-icons.js
// Generates all required PWA icon sizes from a base SVG/canvas drawing

import { createCanvas } from "canvas";
import fs from "fs";
import path from "path";

const SIZES = [72, 96, 128, 144, 152, 192, 384, 512];
const OUTPUT_DIR = path.join(process.cwd(), "public", "icons");

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

function drawIcon(size) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext("2d");
  const r = size * 0.18; // corner radius

  // Background — terracotta
  ctx.fillStyle = "#c96b3e";
  ctx.beginPath();
  ctx.moveTo(r, 0);
  ctx.lineTo(size - r, 0);
  ctx.quadraticCurveTo(size, 0, size, r);
  ctx.lineTo(size, size - r);
  ctx.quadraticCurveTo(size, size, size - r, size);
  ctx.lineTo(r, size);
  ctx.quadraticCurveTo(0, size, 0, size - r);
  ctx.lineTo(0, r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.closePath();
  ctx.fill();

  // Plate emoji — draw as text
  ctx.font = `${size * 0.56}px serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("🍽", size / 2, size / 2 + size * 0.04);

  return canvas.toBuffer("image/png");
}

console.log("Generating PWA icons...");
for (const size of SIZES) {
  const buffer = drawIcon(size);
  const outPath = path.join(OUTPUT_DIR, `icon-${size}.png`);
  fs.writeFileSync(outPath, buffer);
  console.log(`  ✓ icon-${size}.png`);
}
console.log("Done! Icons saved to public/icons/");
