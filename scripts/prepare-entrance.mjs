import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";

const videos = {
  "desktop": { count: 4, checksum: "f10ba2721634811a49a3f15c5f5dbd3e3d49539bb7c72efb7c52e9cc8e475724" },
  "portrait-hd": { count: 4, checksum: "8e44c18ef4033005bffd3fdd6a090dd7878dd15ef2a08487e1d9cc83876a4c85" },
  "portrait": { count: 3, checksum: "a1122cb81561de73007f24d75f641594d753263bc4f5a2a918c0020ca12bd4c0" },
};
const out = "public/media/entrance/v3";
mkdirSync(out, { recursive: true });
// Store the source in parts for transfer. Serve one fast-start MP4 for each rendition.
for (const [name, {count, checksum}] of Object.entries(videos)) {
  const mp4 = Buffer.concat(Array.from({length: count}, (_, i) =>
    readFileSync(`media/entrance/v3/${name}.bin${String(i).padStart(2, "0")}`)
  ));
  if (createHash("sha256").update(mp4).digest("hex") !== checksum) {
    throw new Error("Invalid entrance video: " + name);
  }
  writeFileSync(`${out}/${name}.mp4`, mp4);
}

