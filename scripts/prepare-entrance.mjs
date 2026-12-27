import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";

const videos = {
  desktop: "f10ba2721634811a49a3f15c5f5dbd3e3d49539bb7c72efb7c52e9cc8e475724",
};
const out = "public/media/entrance/v3";
mkdirSync(out, { recursive: true });
// Store the source in parts for transfer. Serve one fast-start MP4 for both orientations.
for (const [name, checksum] of Object.entries(videos)) {
  const mp4 = Buffer.concat(["00", "01", "02", "03"].map(part =>
    readFileSync(`media/entrance/v3/${name}.bin${part}`)
  ));
  if (createHash("sha256").update(mp4).digest("hex") !== checksum) {
    throw new Error("Invalid entrance video: " + name);
  }
  writeFileSync(`${out}/${name}.mp4`, mp4);
}

