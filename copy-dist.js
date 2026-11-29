import fs from "node:fs";
import path from "node:path";

const srcDir = path.resolve(".output", "public");
const destDir = path.resolve("dist");

if (fs.existsSync(srcDir)) {
  fs.mkdirSync(destDir, { recursive: true });
  fs.cpSync(srcDir, destDir, { recursive: true });
  console.log(`[build] Successfully copied ${srcDir} to ${destDir} for static publishing.`);
} else {
  console.warn(`[build] Warning: Source directory ${srcDir} not found.`);
}
