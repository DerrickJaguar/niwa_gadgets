import sharp from "sharp";
import { readdirSync } from "node:fs";
import { join, extname, basename } from "node:path";

const dir = "src/assets/images";
const files = readdirSync(dir).filter((f) => extname(f).toLowerCase() === ".jpg");

for (const file of files) {
  const input = join(dir, file);
  const output = join(dir, `${basename(file, extname(file))}.webp`);
  await sharp(input).webp({ quality: 78 }).toFile(output);
  console.log(`${file} -> ${output}`);
}
